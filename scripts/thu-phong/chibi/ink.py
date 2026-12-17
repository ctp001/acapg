"""Chibi vẽ nét mực: viền bút lông dày mỏng, tô màu phẳng kiểu màu nước."""
import sys, math, numpy as np, cv2, cairocffi as cairo
sys.path.insert(0, '/home/claude/studio')
from lib import fbm, vnoise, blur

W, H = 660, 790
def hexc(h): h = h.lstrip('#'); return tuple(int(h[i:i+2], 16) / 255 for i in (0, 2, 4))
INK = hexc('#231d1a')

def cr(pts, closed=True, n=14):
    P = [np.array(p, float) for p in pts]
    if closed: P = [P[-1]] + P + [P[0], P[1]]
    else: P = [P[0]] + P + [P[-1]]
    out = []
    for i in range(1, len(P) - 2):
        p0, p1, p2, p3 = P[i - 1], P[i], P[i + 1], P[i + 2]
        for k in range(n):
            t = k / n; t2, t3 = t * t, t * t * t
            out.append(0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3))
    if not closed: out.append(P[-2])
    return np.array(out)

class Pen:
    def __init__(s, seed=1):
        s.cs = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H); s.cc = cairo.Context(s.cs)
        s.kc = s.cc  # one layer: each shape's ink sits on its own fill, later shapes cover it
        s.cc.set_antialias(cairo.ANTIALIAS_BEST); s.cc.translate(0, 60)
        s.rng = np.random.RandomState(seed)

    def brush(s, pts, w=6.5, taper=(0.3, 0.3), col=INK, ctx=None):
        c = ctx or s.kc
        pts = np.asarray(pts, float); n = len(pts)
        if n < 2: return
        t = np.linspace(0, 1, n)
        prof = np.ones(n)
        a, b = taper
        if a: prof *= np.clip(t / a, 0.25, 1) ** 0.7
        if b: prof *= np.clip((1 - t) / b, 0.25, 1) ** 0.7
        wob = 1 + 0.18 * np.sin(t * 9 + s.rng.rand() * 6) + 0.1 * s.rng.randn(n).cumsum() / max(1, math.sqrt(n))
        wd = w * prof * np.clip(wob, .6, 1.4) / 2
        d = np.gradient(pts, axis=0); L = np.hypot(d[:, 0], d[:, 1]) + 1e-6
        nx, ny = -d[:, 1] / L, d[:, 0] / L
        left = np.c_[pts[:, 0] + nx * wd, pts[:, 1] + ny * wd]
        right = np.c_[pts[:, 0] - nx * wd, pts[:, 1] - ny * wd]
        poly = np.vstack([left, right[::-1]])
        c.set_source_rgb(*col)
        c.move_to(*poly[0])
        for p in poly[1:]: c.line_to(*p)
        c.close_path(); c.fill()
        for i in (0, n - 1):
            c.arc(pts[i, 0], pts[i, 1], wd[i], 0, 7); c.fill()

    def line(s, pts, w=6, closed=False, taper=(0.3, 0.3)):
        s.brush(cr(pts, closed), w, taper)

    def shape(s, pts, fill, w=6.5, ink=True, gap=True, fill_shift=(1.5, 1.5)):
        P = cr(pts, True)
        c = s.cc
        c.set_source_rgb(*hexc(fill))
        c.move_to(*(P[0] + fill_shift))
        for p in P[1:]: c.line_to(*(p + fill_shift))
        c.close_path(); c.fill()
        if not ink: return
        n = len(P); k = s.rng.randint(0, n)
        P = np.roll(P, -k, axis=0)
        if gap and n > 30:
            m = int(n * s.rng.uniform(.45, .6))
            s.brush(P[:m + 3], w, (0.12, 0.2)); s.brush(P[m - 2:], w, (0.15, 0.12))
        else:
            s.brush(np.vstack([P, P[:2]]), w, (0.08, 0.08))

    def ellipse(s, cx, cy, rx, ry, fill, w=6, rot=0, ink=True, n=12):
        pts = [(cx + rx * math.cos(a) * math.cos(rot) - ry * math.sin(a) * math.sin(rot),
                cy + rx * math.cos(a) * math.sin(rot) + ry * math.sin(a) * math.cos(rot)) for a in np.linspace(0, 2 * math.pi, n, endpoint=False)]
        s.shape(pts, fill, w, ink)

    def soft(s, cx, cy, rx, ry, rgba):
        c = s.cc; c.save(); c.translate(cx, cy); c.scale(1, ry / rx)
        g = cairo.RadialGradient(0, 0, 0, 0, 0, rx); g.add_color_stop_rgba(0, *rgba); g.add_color_stop_rgba(1, *rgba[:3], 0)
        c.set_source(g); c.arc(0, 0, rx, 0, 7); c.fill(); c.restore()

    def text(s, x, y, txt, size=46, rot=0, col=INK):
        c = s.kc; c.save(); c.translate(x, y); c.rotate(rot)
        c.select_font_face("Itim"); c.set_font_size(size); c.set_source_rgb(*col)
        c.move_to(0, 0); c.show_text(txt); c.restore()

    def render(s):
        a = np.frombuffer(s.cs.get_data(), np.uint8).reshape(H, W, 4).astype(np.float32) / 255
        A = a[..., 3]; bgr = np.where(A[..., None] > 0, a[..., :3] / np.maximum(A[..., None], 1e-4), 0)
        lum = bgr.mean(axis=2, keepdims=True)
        paint = np.clip((lum - 0.18) / 0.12, 0, 1)          # leave the ink black, texture the colour
        tex = 0.93 + 0.11 * fbm(W, H, 40, 5, 3)[..., None] + 0.05 * (vnoise(W, H, 3, 2)[..., None] - .5)
        bgr = bgr * (1 - paint + paint * tex)
        return np.dstack([np.clip(bgr * 255, 0, 255), A * 255]).astype(np.uint8)

CLOSED = False
def face(p, cx, cy, mood="cuoi"):
    """Mochi face: wide puffy cheeks, small chin; the hat covers everything above cy-40."""
    for sx in (-1, 1):   # ears, low on the head
        p.ellipse(cx + sx * 156, cy + 34, 20, 26, "#f6d9c4", 5.5)
        p.line([(cx + sx * 158, cy + 24), (cx + sx * 163, cy + 36), (cx + sx * 156, cy + 46)], 3.2)
    pts = [(cx - 146, cy - 70), (cx - 158, cy - 10), (cx - 160, cy + 44), (cx - 140, cy + 96), (cx - 96, cy + 128), (cx - 40, cy + 142),
           (cx, cy + 144), (cx + 40, cy + 142), (cx + 96, cy + 128), (cx + 140, cy + 96), (cx + 160, cy + 44), (cx + 158, cy - 10), (cx + 146, cy - 70), (cx, cy - 92)]
    p.shape(pts, "#fbe3cf", 7)
    for sx in (-1, 1):   # blush with little hatching
        p.soft(cx + sx * 108, cy + 82, 30, 15, (.93, .6, .55, .35))
    for sx in (-1, 1):   # big tall oval eyes
        ex, ey = cx + sx * 62, cy + 34
        if CLOSED:
            p.brush([(ex - 24, ey + 2), (ex, ey + 8), (ex + 24, ey + 2)], 6, (0.15, 0.15))
            continue
        c = p.cc
        c.save(); c.translate(ex, ey); c.scale(.85, 1)
        g = cairo.LinearGradient(0, -26, 0, 26); g.add_color_stop_rgb(0, *hexc('#1f1816')); g.add_color_stop_rgb(1, *hexc('#4a3427'))
        c.set_source(g); c.arc(0, 0, 26, 0, 7); c.fill(); c.restore()
        if mood == "nghiem":
            p.brush([(ex - 26, ey - 14), (ex, ey - 20), (ex + 26, ey - 14)], 6.5, (0.1, 0.1))
        c.set_source_rgb(1, 1, 1); c.arc(ex - 7, ey - 9, 7, 0, 7); c.fill()
    for sx in (-1, 1):   # brows
        if mood == "nghiem":
            p.brush([(cx + sx * 24, cy - 2), (cx + sx * 56, cy - 16), (cx + sx * 92, cy - 24)], 11, (0.02, 0.35))
        else:
            p.brush([(cx + sx * 34, cy - 10), (cx + sx * 62, cy - 18), (cx + sx * 90, cy - 14)], 10, (0.1, 0.35))
    mx, my = cx, cy + 104
    if mood == "nghiem":    # firm closed mouth under a short moustache, chin beard
        p.brush([(mx - 14, my + 6), (mx, my + 4), (mx + 14, my + 6)], 5, (0.1, 0.1))
        for sx in (-1, 1): p.brush([(mx + sx * 4, my - 10), (mx + sx * 22, my - 12), (mx + sx * 36, my - 4)], 8, (0.1, 0.5))
        p.shape([(mx - 34, cy + 132), (mx, cy + 140), (mx + 34, cy + 132), (mx + 22, cy + 160), (mx, cy + 168), (mx - 22, cy + 160)], "#2b2522", 4.5, gap=False)
    else:                   # grin under a thin scholar moustache, little goatee
        p.shape([(mx - 18, my - 2), (mx, my - 4), (mx + 18, my - 2), (mx + 10, my + 12), (mx, my + 14), (mx - 10, my + 12)], "#6e2622", 4, gap=False)
        for sx in (-1, 1): p.brush([(mx + sx * 4, my - 12), (mx + sx * 24, my - 14), (mx + sx * 38, my - 22)], 5, (0.05, 0.6))
        p.shape([(mx - 8, cy + 138), (mx + 8, cy + 138), (mx + 4, cy + 166), (mx, cy + 172), (mx - 4, cy + 166)], "#2b2522", 3.5, gap=False)

def sparkles(p, pts, col="#e8b84a"):
    for (x, y, a) in pts:
        for k in (-1, 0, 1):
            r = a + k * 0.45
            p.brush([(x + math.cos(r) * 10, y + math.sin(r) * 10), (x + math.cos(r) * 30, y + math.sin(r) * 30)], 5, (0, 0.3), hexc(col))

def ao_dai(p, cx, robe, hem, top=462):
    """Áo dài/áo thụng triều Nguyễn: cổ đứng thấp, vạt mở chéo sang bên phải người mặc (bên trái người xem), cúc đồng."""
    p.shape([(cx - 70, top), (cx - 108, top + 58), (cx - 118, top + 138), (cx - 108, top + 204), (cx - 40, top + 216), (cx + 40, top + 216), (cx + 108, top + 204), (cx + 118, top + 138), (cx + 108, top + 58), (cx + 70, top)], robe, 7)
    p.shape([(cx - 110, top + 180), (cx, top + 194), (cx + 110, top + 180), (cx + 108, top + 206), (cx, top + 218), (cx - 108, top + 206)], hem, 5.5)
    # standing collar
    p.shape([(cx - 40, top - 6), (cx + 40, top - 6), (cx + 42, top + 12), (cx, top + 16), (cx - 42, top + 12)], "#f1ede2", 5, gap=False)
    # diagonal front opening to the wearer's right + brass buttons
    p.line([(cx - 6, top + 14), (cx - 44, top + 26), (cx - 78, top + 46), (cx - 96, top + 62)], 4.5, taper=(0.05, 0.4))
    for (bx, by) in ((cx - 4, top + 12), (cx - 40, top + 30), (cx - 74, top + 50)):
        p.ellipse(bx, by, 5.5, 5.5, "#e2b247", 2.4, n=8)

def bo_tu(p, cx, y, kind):
    """Bổ tử thời Gia Long: văn quan nhất–tam phẩm thêu hạc nền vàng; võ quan nhất–tam phẩm thêu kỳ lân.
    Bố cục bổ tử: mặt trời đỏ ở góc trên, mây cuộn, sóng nước và núi đá ở đáy, con vật ở giữa."""
    W2, Ht = 52, 88
    p.shape([(cx - W2, y), (cx + W2, y), (cx + W2, y + Ht), (cx - W2, y + Ht)], "#a8762a", 5, gap=False)
    p.shape([(cx - W2 + 7, y + 7), (cx + W2 - 7, y + 7), (cx + W2 - 7, y + Ht - 7), (cx - W2 + 7, y + Ht - 7)], "#efcc62", 2.4, ink=False)
    sx = 1 if kind == "hac" else -1            # mặt trời: hạc ngóc về phải, lân ngoảnh về trái
    p.cc.set_source_rgb(*hexc('#d4412f')); p.cc.arc(cx + sx * 35, y + 16, 6, 0, 7); p.cc.fill()
    # mây cuộn
    p.brush(cr([(cx - sx * 36, y + 22), (cx - sx * 30, y + 15), (cx - sx * 22, y + 20), (cx - sx * 26, y + 25)], False), 2.2, (0.1, 0.3), hexc('#7a5a2a'))
    # sóng + núi đá
    p.shape([(cx - 10, y + 80), (cx - 4, y + 68), (cx + 4, y + 66), (cx + 10, y + 80)], "#7d9a8c", 2.2, gap=False)
    for k in range(3):
        yy = y + 74 + k * 0
        for dx in (-34, -20, 20, 34):
            p.brush(cr([(cx + dx - 7, y + 80), (cx + dx - 3, y + 73), (cx + dx + 3, y + 73), (cx + dx + 7, y + 80)], False), 2, (0.1, 0.1), hexc('#3d5290'))
    if kind == "hac":
        wh = "#fbf8ef"
        # cánh trái (sau) và cánh phải (trước) xoè lên, chót cánh đen
        p.shape([(cx - 8, y + 48), (cx - 26, y + 30), (cx - 40, y + 14), (cx - 26, y + 18), (cx - 6, y + 38)], wh, 2.2)
        p.shape([(cx - 38, y + 15), (cx - 30, y + 13), (cx - 27, y + 21), (cx - 34, y + 22)], "#2b2522", 1.4, ink=False)
        p.shape([(cx - 2, y + 46), (cx + 2, y + 26), (cx + 10, y + 12), (cx + 12, y + 26), (cx + 6, y + 44)], wh, 2.2)
        p.shape([(cx + 8, y + 13), (cx + 12, y + 12), (cx + 12, y + 22), (cx + 7, y + 22)], "#2b2522", 1.4, ink=False)
        # thân
        p.ellipse(cx - 2, y + 50, 15, 8, wh, 2.2, rot=-0.25, n=12)
        # đuôi lông đen
        p.shape([(cx - 16, y + 52), (cx - 26, y + 58), (cx - 22, y + 50)], "#2b2522", 1.4)
        # cổ đen cong, đầu trắng, mào đỏ, mỏ dài
        p.brush(cr([(cx + 10, y + 46), (cx + 18, y + 42), (cx + 22, y + 36), (cx + 26, y + 34)], False), 3.6, (0, 0), hexc('#2b2522'))
        p.ellipse(cx + 28, y + 33, 4.5, 3.8, wh, 1.6, n=8)
        p.cc.set_source_rgb(*hexc('#d4412f')); p.cc.arc(cx + 28, y + 29.5, 2.2, 0, 7); p.cc.fill()
        p.line([(cx + 32, y + 33), (cx + 42, y + 36)], 1.8)
        # chân dài duỗi về sau
        p.line([(cx - 8, y + 56), (cx - 24, y + 66)], 1.6); p.line([(cx - 4, y + 57), (cx - 18, y + 69)], 1.6)
    else:
        jade, flame = "#5f9a8a", "#d8633a"
        # đuôi xoè lửa
        p.shape([(cx - 22, y + 46), (cx - 34, y + 40), (cx - 38, y + 30), (cx - 30, y + 34), (cx - 30, y + 26), (cx - 22, y + 38)], flame, 1.8)
        # bốn chân, móng guốc
        for dx in (-16, -8, 8, 16):
            p.shape([(cx + dx - 3, y + 54), (cx + dx + 3, y + 54), (cx + dx + 3, y + 66), (cx + dx - 3, y + 66)], jade, 1.6, gap=False)
            p.shape([(cx + dx - 4, y + 65), (cx + dx + 4, y + 65), (cx + dx + 4, y + 70), (cx + dx - 4, y + 70)], "#3a3533", 1.2, gap=False)
        # thân có vảy
        p.shape([(cx - 22, y + 46), (cx - 16, y + 38), (cx + 12, y + 37), (cx + 22, y + 42), (cx + 20, y + 56), (cx - 20, y + 56)], jade, 2.2)
        for (vx, vy) in ((-12, 46), (-4, 44), (4, 46), (12, 46), (-8, 51), (0, 51), (8, 51)):
            p.brush(cr([(cx + vx - 3, y + vy), (cx + vx, y + vy + 3), (cx + vx + 3, y + vy)], False), 1.2, (0, 0), hexc('#2f6b5e'))
        # lửa ở khuỷu chân
        for dx in (-14, 14): p.shape([(cx + dx - 4, y + 56), (cx + dx + 6, y + 58), (cx + dx + 2, y + 62)], flame, 1.2, ink=False)
        # cổ + đầu ngoảnh lại nhìn mặt trời (góc trái); đầu to kiểu đầu rồng
        p.shape([(cx + 10, y + 40), (cx + 16, y + 30), (cx + 26, y + 28), (cx + 24, y + 42)], jade, 2)
        for (mx, my) in ((30, 14), (33, 22), (32, 31), (28, 38)):           # bờm lửa sau gáy
            p.shape([(cx + mx - 6, y + my - 4), (cx + mx + 6, y + my - 2), (cx + mx - 2, y + my + 5)], flame, 1.4)
        p.ellipse(cx + 19, y + 23, 12, 10, jade, 2.2, rot=0.15, n=12)
        p.shape([(cx + 9, y + 19), (cx - 1, y + 22), (cx + 1, y + 28), (cx + 10, y + 29)], jade, 1.8)   # mõm
        p.shape([(cx + 4, y + 30), (cx + 12, y + 30), (cx + 6, y + 37)], flame, 1.2)                   # râu cằm
        p.line([(cx + 20, y + 14), (cx + 22, y + 4)], 2.4)                                             # một sừng
        p.line([(cx + 1, y + 26), (cx + 8, y + 26)], 1.2)                                              # miệng
        p.cc.set_source_rgb(*hexc('#1e1a18')); p.cc.arc(cx + 14, y + 20, 1.8, 0, 7); p.cc.fill()

def quan_van():
    p = Pen(3); cx, cy = 330, 330
    robe = "#4f67a8"
    for sx in (-1, 1): p.ellipse(cx + sx * 48, 676, 38, 18, "#3a3533", 6)
    ao_dai(p, cx, robe, "#3d5290")
    bo_tu(p, cx, 512, "hac")
    p.shape([(cx - 116, 604), (cx, 616), (cx + 116, 604), (cx + 116, 624), (cx, 636), (cx - 116, 624)], "#a83a2c", 5.5)
    for k in range(-3, 4): p.ellipse(cx + k * 30, 621 - abs(k) * 1.5, 6.5, 6.5, "#e9e2c4", 3, n=8)
    # hai tay áo thụng rộng khép vào giữa ngực
    for sx in (-1, 1):
        p.shape([(cx + sx * 74, 474), (cx + sx * 114, 500), (cx + sx * 126, 544), (cx + sx * 104, 590), (cx + sx * 34, 598), (cx + sx * 30, 570), (cx + sx * 86, 560), (cx + sx * 92, 522)], robe, 7)
    # mũ cánh chuồn triều Nguyễn: thân mã vĩ đen, cánh bịt vàng, bác sơn vàng phía trước
    for sx in (-1, 1):
        p.shape([(cx + sx * 100, 172), (cx + sx * 186, 160), (cx + sx * 236, 156), (cx + sx * 246, 180), (cx + sx * 236, 204), (cx + sx * 186, 202), (cx + sx * 100, 214)], "#3f3b39", 6.5)
        p.ellipse(cx + sx * 244, 180, 14, 25, "#e0aa3e", 5, n=10)
        p.brush(cr([(cx + sx * 150, 192), (cx + sx * 168, 172), (cx + sx * 192, 176), (cx + sx * 200, 190)], False), 4, (0.1, 0.3), hexc('#e0aa3e'))
    p.shape([(cx - 118, 250), (cx - 122, 140), (cx - 84, 84), (cx, 70), (cx + 84, 84), (cx + 122, 140), (cx + 118, 250)], "#4a4643", 7)
    for y in (112, 140, 168): p.brush([(cx - 100, y + 14), (cx, y), (cx + 100, y + 14)], 1.6, (0.1, 0.1), hexc('#6a6460'))
    face(p, cx, cy, "cuoi")
    p.shape([(cx - 166, 300), (cx - 160, 236), (cx - 86, 206), (cx, 200), (cx + 86, 206), (cx + 160, 236), (cx + 166, 300), (cx + 86, 280), (cx, 276), (cx - 86, 280)], "#3f3b39", 7)
    p.brush(cr([(cx - 156, 288), (cx - 86, 270), (cx, 266), (cx + 86, 270), (cx + 156, 288)], False), 5, (0.05, 0.05), hexc('#e0aa3e'))
    p.shape([(cx - 46, 236), (cx - 40, 208), (cx - 20, 198), (cx, 168), (cx + 20, 198), (cx + 40, 208), (cx + 46, 236), (cx, 228)], "#e0aa3e", 5)
    p.ellipse(cx, 212, 9, 9, "#c9402f", 3, n=8)
    # thẻ hốt ngà dựng thẳng giữa ngực, hai tay chắp cầm phía dưới
    hw = 12
    p.shape([(cx - hw, 596), (cx + hw, 596), (cx + hw - 1, 540), (cx + hw - 3, 494), (cx, 484), (cx - hw + 3, 494), (cx - hw + 1, 540)], "#efe6cf", 5)
    p.brush([(cx - 8, 506), (cx + 8, 506)], 2, (0.1, 0.1), hexc('#b89a62'))
    p.ellipse(cx - 2, 584, 24, 15, "#fbe3cf", 5.5)
    p.ellipse(cx + 2, 566, 22, 13, "#fbe3cf", 5.5)
    p.line([(cx - 12, 572), (cx + 14, 574)], 2.4)
    sparkles(p, [(cx + 186, 120, -0.6)])
    return p.render()

RAISE = 0
def quan_vo():
    p = Pen(7); cx, cy = 330, 330
    robe = "#b3432f"
    R = RAISE
    # đao dựng thẳng bên người (bên trái người xem)
    px = cx - 176
    p.shape([(px - 7, 676 - R), (px + 7, 676 - R), (px + 7, 150 - R), (px - 7, 150 - R)], "#8a5a32", 5, gap=False)
    p.shape([(px - 8, 158 - R), (px - 8, 96 - R), (px - 14, 52 - R), (px - 30, 22 - R), (px + 4, 34 - R), (px + 36, 70 - R), (px + 50, 112 - R), (px + 40, 146 - R), (px + 10, 160 - R)], "#e6e2d8", 6)
    p.line([(px - 1, 150 - R), (px - 1, 98 - R), (px - 6, 60 - R), (px - 16, 38 - R)], 3)
    p.ellipse(px + 20, 130 - R, 5, 5, "#c9984f", 2.4, n=8)
    p.shape([(px - 14, 150 - R), (px + 14, 150 - R), (px + 14, 166 - R), (px - 14, 166 - R)], "#c9984f", 4, gap=False)
    for k in range(4):
        p.brush(cr([(px + 4, 168 - R), (px + 18 + k * 5, 190 - R), (px + 12 + k * 8, 226 - R)], False), 6, (0, 0.4), hexc('#d6463a'))
    # boots + leg wraps (xà cạp)
    for sx in (-1, 1):
        p.shape([(cx + sx * 50 - 22, 640), (cx + sx * 50 + 22, 640), (cx + sx * 50 + 20, 668), (cx + sx * 50 - 20, 668)], "#e8e1cf", 4, gap=False)
        p.line([(cx + sx * 50 - 20, 650), (cx + sx * 50 + 20, 658)], 2.6)
        p.ellipse(cx + sx * 50, 676, 40, 18, "#3a3533", 6)
    ao_dai(p, cx, robe, "#8e3226")
    bo_tu(p, cx, 512, "lan")
    # đai lưng
    p.shape([(cx - 118, 600), (cx, 612), (cx + 118, 600), (cx + 118, 622), (cx, 634), (cx - 118, 622)], "#5a2a1c", 5.5)
    for k in range(-3, 4): p.shape([(cx + k * 30 - 7, 612 - abs(k) * 1.5), (cx + k * 30 + 7, 612 - abs(k) * 1.5), (cx + k * 30 + 7, 626 - abs(k) * 1.5), (cx + k * 30 - 7, 626 - abs(k) * 1.5)], "#e2b247", 2.6, gap=False)
    # tay phải nắm cán đao, tay trái chống hông
    p.shape([(cx - 78, 482), (cx - 130, 506 - R * 0.6), (cx - 162, 496 - R), (cx - 170, 466 - R), (cx - 140, 456 - R), (cx - 100, 466 - R * 0.5)], robe, 6.5)
    p.ellipse(cx - 176, 474 - R, 21, 24, "#fbe3cf", 5.5)
    p.line([(cx - 192, 466 - R), (cx - 160, 468 - R)], 3); p.line([(cx - 192, 480 - R), (cx - 160, 482 - R)], 3)
    p.shape([(cx + 78, 482), (cx + 136, 520), (cx + 146, 566), (cx + 120, 584), (cx + 100, 560), (cx + 96, 524)], robe, 6.5)
    p.ellipse(cx + 116, 586, 19, 17, "#fbe3cf", 5)
    face(p, cx, cy, "nghiem")
    # khăn vấn chữ nhân: vòng khăn quấn ôm đầu, thấp và dẹt; hai lớp khăn bắt chéo hình chữ 人 giữa trán
    p.shape([(cx - 170, 300), (cx - 176, 238), (cx - 146, 186), (cx - 80, 160), (cx, 154), (cx + 80, 160), (cx + 146, 186), (cx + 176, 238), (cx + 170, 300), (cx + 90, 282), (cx, 278), (cx - 90, 282)], "#7a2a22", 7)
    for y in (200, 240):
        p.brush(cr([(cx - 168, y + 44), (cx - 92, y + 14), (cx, y + 8), (cx + 92, y + 14), (cx + 168, y + 44)], False), 3, (0.05, 0.05), hexc('#46170f'))
    p.shape([(cx - 18, 166), (cx + 8, 162), (cx - 58, 284), (cx - 86, 280)], "#93372b", 4.5, gap=False)
    p.shape([(cx - 8, 162), (cx + 18, 166), (cx + 86, 280), (cx + 58, 284)], "#86302a", 4.5, gap=False)
    return p.render()

def to_bgr(img): return np.dstack([img[..., 2], img[..., 1], img[..., 0], img[..., 3]])

if __name__ == '__main__':
    A, B = quan_van(), quan_vo()
    cv2.imwrite('/home/claude/studio/chibi/van3.png', A); cv2.imwrite('/home/claude/studio/chibi/vo3.png', B)
    sheet = np.full((H + 40, W * 2 + 20, 3), (226, 240, 247), np.float32)
    sheet += (fbm(W * 2 + 20, H + 40, 60, 2, 3)[..., None] - .5) * 14
    def put(img, x, y):
        h, w = img.shape[:2]; a = img[..., 3:4] / 255
        sheet[y:y+h, x:x+w] = sheet[y:y+h, x:x+w] * (1 - a) + img[..., :3] * a
    put(A, 0, 10); put(B, W + 20, 10)
    cv2.imwrite('/home/claude/studio/chibi/sheet3.png', sheet.astype(np.uint8))
