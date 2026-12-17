"""Chibi vẽ nét mực: viền bút lông dày mỏng, tô màu phẳng kiểu màu nước."""
import sys, math, numpy as np, cv2, cairocffi as cairo
sys.path.insert(0, __import__('os').path.join(__import__('os').path.dirname(__file__), '..'))
from lib import fbm, vnoise, blur

W, H = 660, 720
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
        s.cc.set_antialias(cairo.ANTIALIAS_BEST)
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

def quan_van():
    p = Pen(3); cx, cy = 330, 330
    robe = "#5a6fae"
    for sx in (-1, 1): p.ellipse(cx + sx * 48, 676, 38, 18, "#3a3533", 6)
    p.shape([(cx - 70, 462), (cx - 108, 520), (cx - 118, 600), (cx - 108, 666), (cx - 40, 678), (cx + 40, 678), (cx + 108, 666), (cx + 118, 600), (cx + 108, 520), (cx + 70, 462)], robe, 7)
    p.shape([(cx - 110, 642), (cx, 656), (cx + 110, 642), (cx + 108, 668), (cx, 680), (cx - 108, 668)], "#41528a", 5.5)
    p.shape([(cx - 42, 462), (cx + 20, 534), (cx + 36, 520), (cx - 12, 460)], "#f2f0ea", 5)
    p.shape([(cx + 42, 462), (cx - 6, 514), (cx - 22, 500), (cx + 12, 460)], "#f2f0ea", 5)
    p.shape([(cx - 36, 534), (cx + 36, 534), (cx + 36, 592), (cx - 36, 592)], "#d9b45c", 5, gap=False)
    p.shape([(cx - 27, 541), (cx + 27, 541), (cx + 27, 585), (cx - 27, 585)], "#2f4a7a", 3, ink=False)
    p.brush([(cx - 15, 577), (cx - 6, 556), (cx + 7, 552), (cx + 15, 562)], 3.2, (0, 0), hexc('#f4ecd8'))
    p.cc.set_source_rgb(*hexc('#d94b38')); p.cc.arc(cx - 16, 548, 3.5, 0, 7); p.cc.fill()
    p.shape([(cx - 116, 604), (cx, 616), (cx + 116, 604), (cx + 116, 624), (cx, 636), (cx - 116, 624)], "#b5402f", 5.5)
    for k in range(-3, 4): p.ellipse(cx + k * 30, 621 - abs(k) * 1.5, 6.5, 6.5, "#e9e2c4", 3, n=8)
    # arm holding a book against the body (viewer right)
    p.shape([(cx + 74, 474), (cx + 126, 500), (cx + 142, 570), (cx + 124, 600), (cx + 96, 590), (cx + 92, 540), (cx + 78, 510)], robe, 7)
    p.shape([(cx + 86, 540), (cx + 158, 528), (cx + 170, 598), (cx + 98, 610)], "#8a4a2e", 6, gap=False)
    p.shape([(cx + 95, 547), (cx + 152, 537), (cx + 162, 592), (cx + 104, 602)], "#efe3c8", 3, ink=False)
    p.line([(cx + 128, 532), (cx + 134, 604)], 4)
    p.ellipse(cx + 108, 596, 17, 15, "#fbe3cf", 5)
    # hat: flat wings, crown, low brim over the brows
    for sx in (-1, 1):
        p.shape([(cx + sx * 100, 170), (cx + sx * 190, 158), (cx + sx * 246, 156), (cx + sx * 256, 180), (cx + sx * 246, 204), (cx + sx * 190, 204), (cx + sx * 100, 214)], "#4a4643", 6.5)
    p.shape([(cx - 118, 250), (cx - 122, 140), (cx - 84, 84), (cx, 70), (cx + 84, 84), (cx + 122, 140), (cx + 118, 250)], "#55504c", 7)
    face(p, cx, cy, "cuoi")
    p.shape([(cx - 166, 300), (cx - 160, 236), (cx - 86, 206), (cx, 200), (cx + 86, 206), (cx + 160, 236), (cx + 166, 300), (cx + 86, 280), (cx, 276), (cx - 86, 280)], "#4a4643", 7)
    p.brush([(cx - 98, 134), (cx - 40, 118), (cx + 40, 118), (cx + 98, 134)], 5, (0.15, 0.15), hexc('#f4efe6'))
    # raised arm with a short writing brush (viewer left)
    p.shape([(cx - 74, 474), (cx - 120, 470), (cx - 156, 430), (cx - 160, 396), (cx - 130, 390), (cx - 110, 424), (cx - 82, 440)], robe, 7)
    p.shape([(cx - 176, 452), (cx - 164, 456), (cx - 132, 350), (cx - 144, 346)], "#d8b676", 5, gap=False)
    p.shape([(cx - 144, 346), (cx - 132, 350), (cx - 126, 322), (cx - 134, 298), (cx - 146, 322)], "#2b2522", 4.5)
    p.ellipse(cx - 148, 400, 20, 18, "#fbe3cf", 5.5)
    sparkles(p, [(cx + 186, 120, -0.6)])
    return p.render()

def quan_vo():
    p = Pen(7); cx, cy = 330, 330
    robe, bronze = "#b84a38", "#c9984f"
    # đao held upright beside him (viewer left): pole planted, blade high
    px = cx - 176
    p.shape([(px - 7, 676), (px + 7, 676), (px + 7, 150), (px - 7, 150)], "#8a5a32", 5, gap=False)
    p.shape([(px - 8, 156), (px - 30, 110), (px - 26, 52), (px + 2, 10), (px + 4, 60), (px + 16, 110), (px + 8, 156)], "#e6e2d8", 6)
    p.line([(px - 12, 140), (px - 14, 90), (px - 2, 40)], 3)
    p.shape([(px - 14, 150), (px + 14, 150), (px + 14, 166), (px - 14, 166)], bronze, 4, gap=False)
    for k in range(4):
        p.brush(cr([(px + 4, 168), (px + 18 + k * 5, 190), (px + 12 + k * 8, 226)], False), 6, (0, 0.4), hexc('#d6463a'))
    # boots
    p.ellipse(cx - 50, 676, 40, 18, "#3a3533", 6); p.ellipse(cx + 50, 676, 40, 18, "#3a3533", 6)
    # body
    p.shape([(cx - 72, 462), (cx - 112, 520), (cx - 122, 600), (cx - 110, 662), (cx - 40, 672), (cx + 40, 672), (cx + 110, 662), (cx + 122, 600), (cx + 112, 520), (cx + 72, 462)], robe, 7)
    for i, x in enumerate(range(-96, 97, 32)):
        p.shape([(cx + x - 16, 604), (cx + x + 16, 604), (cx + x + 14, 658), (cx + x, 666), (cx + x - 14, 658)], bronze if i % 2 else "#b88740", 4.5, gap=False)
    p.shape([(cx - 64, 478), (cx + 64, 478), (cx + 76, 536), (cx + 64, 596), (cx - 64, 596), (cx - 76, 536)], bronze, 6.5)
    for row in range(4):
        for col in range(-3, 4):
            x = cx + col * 19 + (9 if row % 2 else 0); y = 494 + row * 24
            if abs(x - cx) < 64: p.brush([(x - 8, y), (x, y + 7), (x + 8, y)], 2.3, (0, 0))
    p.ellipse(cx, 534, 24, 24, "#f2e4b8", 5); p.ellipse(cx, 534, 12, 12, "#e3c47a", 3); p.soft(cx - 8, 526, 9, 9, (1, 1, 1, .9))
    p.shape([(cx - 118, 592), (cx, 604), (cx + 118, 592), (cx + 118, 612), (cx, 624), (cx - 118, 612)], "#6e2a1e", 5.5)
    p.ellipse(cx, 614, 15, 15, "#e6b552", 4.5)
    for sx in (-1, 1):
        p.shape([(cx + sx * 46, 468), (cx + sx * 104, 452), (cx + sx * 142, 490), (cx + sx * 122, 520), (cx + sx * 66, 506)], bronze, 6)
    # right arm (viewer left) grips the pole firmly at chest height
    p.shape([(cx - 92, 494), (cx - 130, 512), (cx - 162, 500), (cx - 170, 470), (cx - 140, 458), (cx - 104, 470)], robe, 6.5)
    p.ellipse(cx - 176, 474, 21, 24, "#fbe3cf", 5.5)
    p.line([(cx - 192, 466), (cx - 160, 468)], 3); p.line([(cx - 192, 480), (cx - 160, 482)], 3)
    # left fist on the hip
    p.shape([(cx + 92, 494), (cx + 136, 520), (cx + 146, 566), (cx + 120, 584), (cx + 100, 560), (cx + 96, 524)], robe, 6.5)
    p.ellipse(cx + 116, 586, 19, 17, "#fbe3cf", 5)
    # helmet: side flaps, dome, low brim, plume
    for sx in (-1, 1):
        p.shape([(cx + sx * 150, 270), (cx + sx * 176, 340), (cx + sx * 170, 398), (cx + sx * 144, 392), (cx + sx * 138, 300)], bronze, 6)
    p.shape([(cx - 40, 96), (cx - 76, 50), (cx - 128, 30), (cx - 170, 44), (cx - 120, 56), (cx - 84, 84), (cx - 34, 116)], "#d0473a", 6)
    face(p, cx, cy, "nghiem")
    p.shape([(cx - 168, 300), (cx - 164, 196), (cx - 100, 128), (cx, 110), (cx + 100, 128), (cx + 164, 196), (cx + 168, 300), (cx + 90, 278), (cx, 272), (cx - 90, 278)], bronze, 7)
    p.shape([(cx - 166, 284), (cx - 90, 260), (cx, 254), (cx + 90, 260), (cx + 166, 284), (cx + 166, 304), (cx + 90, 282), (cx, 276), (cx - 90, 282), (cx - 166, 304)], "#7a2c20", 5)
    p.brush([(cx - 104, 176), (cx - 62, 148), (cx - 20, 138)], 7, (0.2, 0.3), hexc('#f4e6c4'))
    p.ellipse(cx, 108, 18, 14, "#e6b552", 5)
    return p.render()

def to_bgr(img): return np.dstack([img[..., 2], img[..., 1], img[..., 0], img[..., 3]])

if __name__ == '__main__':
    A, B = quan_van(), quan_vo()
    cv2.imwrite('van3.png', A); cv2.imwrite('vo3.png', B)
    sheet = np.full((H + 40, W * 2 + 20, 3), (226, 240, 247), np.float32)
    sheet += (fbm(W * 2 + 20, H + 40, 60, 2, 3)[..., None] - .5) * 14
    def put(img, x, y):
        h, w = img.shape[:2]; a = img[..., 3:4] / 255
        sheet[y:y+h, x:x+w] = sheet[y:y+h, x:x+w] * (1 - a) + img[..., :3] * a
    put(A, 0, 10); put(B, W + 20, 10)
    cv2.imwrite('sheet3.png', sheet.astype(np.uint8))
