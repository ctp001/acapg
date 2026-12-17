import sys; sys.path.insert(0, __import__('os').path.dirname(__file__))
from lib import *
rng = np.random.RandomState(3)
FY = 1010
CX, CY, R = 1600, 575, 430
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)

# ---- wall light field
d = np.hypot(xx - CX, (yy - CY) * 1.15)
L = 0.30 + 0.42 * np.exp(-(d / 1000) ** 2) + 0.16 * np.exp(-(d / 560) ** 2)
L *= 0.84 + 0.16 * np.clip(yy / 650, 0, 1)
L += (fbm(W, H, 256, 5) - .5) * .07 + (fbm(W, H, 24, 9, 3) - .5) * .035

# ---- floor
fl = yy >= FY
fd = np.hypot((xx - CX) / 1.0, (yy - FY) * 2.4)
floorL = 0.24 + 0.30 * np.exp(-(fd / 900) ** 2) + 0.08 * np.clip((yy - FY) / 420, 0, 1) * 0
floorL += (fbm(W, H, 40, 21, 3) - .5) * .05
L = np.where(fl, floorL, L)

s, c = canvas()
# plank lines radiating from a vanishing point at eye level
VP = (CX, 640)
for i in range(-26, 27):
    x = CX + i * 120
    dx, dy = x - VP[0], FY - VP[1]
    t = (H + 40 - VP[1]) / dy
    gray(c, 0.12, 0.28); c.set_line_width(2.2)
    c.move_to(x, FY); c.line_to(VP[0] + dx * t, VP[1] + dy * t); c.stroke()
# board seams across (perspective spacing)
for k in range(1, 9):
    y = FY + 28 * k ** 1.55
    gray(c, 0.12, 0.06); c.set_line_width(1.5); c.move_to(0, y); c.line_to(W, y); c.stroke()
# baseboard
gray(c, 0.16, 0.7); c.rectangle(0, FY - 22, W, 24); c.fill()
gray(c, 0.55, 0.35); c.rectangle(0, FY - 24, W, 3); c.fill()
Lt, At = LA(s); At = blur(At, 0.8); L = L * (1 - At) + Lt * At

# ---- pillars, beam
s, c = canvas()
for px in (590, 2770):
    gray(c, 0.2); c.rectangle(px - 46, 0, 92, FY); c.fill()
    lit = 1 if px < CX else -1
    lg = cairo.LinearGradient(px - 46, 0, px + 46, 0)
    for o, l, a in ((0, .5, .0), (.5, .45, .25), (1, .6, 0)) if lit < 0 else ((0, .6, 0), (.5, .45, .25), (1, .5, .0)):
        lg.add_color_stop_rgba(o, l, l, l, a)
    c.set_source(lg); c.rectangle(px - 46, 0, 92, FY); c.fill()
    edge = px + 46 * lit
    gray(c, 0.62, 0.55); c.rectangle(edge - (6 if lit > 0 else 0), 0, 6, FY); c.fill()
gray(c, 0.17); c.rectangle(0, 0, W, 64); c.fill()
gray(c, 0.45, 0.4); c.rectangle(0, 62, W, 4); c.fill()
gray(c, 0.2); c.rectangle(0, 118, W, 18); c.fill()
Lt, At = LA(s)
grain = fbm(W, H, 6, 31, 2)
Lt = Lt + (vnoise(W, H, 3, 7) - .5) * .06 * (1 + 0 * grain)
Lt = Lt * (0.9 + 0.2 * vnoise(W, H, 40, 41)) # wood grain wobble
L = L * (1 - At) + Lt * At

# ---- bookshelf (left)
s, c = canvas()
bx0, bx1, by0 = 90, 520, 170
gray(c, 0.16); c.rectangle(bx0, by0, bx1 - bx0, FY - by0); c.fill()
gray(c, 0.26); c.rectangle(bx0 + 18, by0 + 18, bx1 - bx0 - 36, FY - by0 - 36); c.fill()
shelves = [by0 + 18, 360, 545, 730, 900]
for i in range(len(shelves) - 1):
    top, bot = shelves[i] + 14, shelves[i + 1]
    x = bx0 + 26
    while x < bx1 - 40:
        kind = rng.rand()
        if kind < .2:  # stack of scrolls, end-on
            for r_ in range(3):
                for k in range(3 - r_):
                    cx_ = x + 18 + k * 30 + r_ * 15; cy_ = bot - 16 - r_ * 27
                    gray(c, .62); c.arc(cx_, cy_, 14, 0, 6.3); c.fill()
                    gray(c, .3); c.arc(cx_, cy_, 5, 0, 6.3); c.fill()
            x += 110
        elif kind < .35:  # lying books
            for k in range(rng.randint(3, 6)):
                gray(c, rng.uniform(.3, .55)); c.rectangle(x, bot - 14 * (k + 1), 120 - k * 4, 13); c.fill()
            x += 130
        else:
            bw = rng.uniform(16, 34); bh = (bot - top) * rng.uniform(.62, .95)
            tilt = rng.normal(0, .02) if rng.rand() < .2 else 0
            c.save(); c.translate(x, bot); c.rotate(tilt)
            gray(c, rng.uniform(.22, .58)); c.rectangle(0, -bh, bw, bh); c.fill()
            gray(c, .75, .35); c.rectangle(0, -bh * .8, bw, 3); c.rectangle(0, -bh * .25, bw, 3); c.fill()
            c.restore(); x += bw + 2
    gray(c, .18); c.rectangle(bx0, bot, bx1 - bx0, 16); c.fill()
    gray(c, .45, .5); c.rectangle(bx0, bot, bx1 - bx0, 2); c.fill()
Lt, At = LA(s)
shade = 0.75 + 0.25 * np.clip((xx - bx0) / (bx1 - bx0), 0, 1)
L = L * (1 - At) + Lt * shade * At

# ---- hanging scroll left of window, faint calligraphy right of window
s, c = canvas()
sx0, sx1, sy0, sy1 = 790, 970, 175, 880
gray(c, .32); c.rectangle(sx0 - 10, sy0, sx1 - sx0 + 20, sy1 - sy0); c.fill()
gray(c, .8); c.rectangle(sx0 + 14, sy0 + 70, sx1 - sx0 - 28, sy1 - sy0 - 150); c.fill()
gray(c, .18); c.rectangle(sx0 - 22, sy0 - 12, sx1 - sx0 + 44, 16); c.rectangle(sx0 - 26, sy1 - 6, sx1 - sx0 + 52, 20); c.fill()
gray(c, .2, .8); c.set_line_width(1.5); c.move_to(sx0 + 30, sy0 - 12); c.line_to((sx0 + sx1) / 2, sy0 - 80); c.line_to(sx1 - 30, sy0 - 12); c.stroke()
g = np.random.RandomState(12)
for row in range(7):
    gray(c, .2, .85); glyph(c, (sx0 + sx1) / 2, sy0 + 120 + row * 78, 62, g, .3)
gray(c, .45, .9); c.rectangle(sx1 - 52, sy1 - 150, 26, 26); c.fill()
# big faint cursive on right wall
g = np.random.RandomState(5)
for col in range(4):
    x = 2610 - col * 125
    for row in range(5):
        gray(c, .2, .5); glyph(c, x + g.normal(0, 8), 230 + row * 150 + col * 20, 130, g, 1.2)
Lt, At = LA(s)
Lt, At = blurLA(Lt, At, 1.1)
mask = np.where(xx > 2050, 0.3, 1.0)
At = At * mask
L = L * (1 - At) + Lt * At

# ---- vase on stand (right of right pillar)
s, c = canvas()
vx = 3010
gray(c, .2); c.rectangle(vx - 110, 760, 220, 22); c.rectangle(vx - 96, 782, 16, FY - 782); c.rectangle(vx + 80, 782, 16, FY - 782); c.rectangle(vx - 100, 930, 200, 12); c.fill()
c.move_to(vx - 22, 520); c.curve_to(vx - 25, 600, vx - 95, 620, vx - 92, 690); c.curve_to(vx - 90, 740, vx - 50, 760, vx, 760)
c.curve_to(vx + 50, 760, vx + 90, 740, vx + 92, 690); c.curve_to(vx + 95, 620, vx + 25, 600, vx + 22, 520); c.close_path()
lg = cairo.LinearGradient(vx - 95, 0, vx + 95, 0)
for o, l in ((0, .6), (.35, .78), (.7, .5), (1, .32)): lg.add_color_stop_rgb(o, l, l, l)
c.set_source(lg); c.fill()
gray(c, .3, .7); c.set_line_width(3); c.move_to(vx - 60, 660); c.curve_to(vx - 20, 640, vx + 20, 690, vx + 62, 662); c.stroke()
# dry branch
def twig(x, y, a, ln, w, dep):
    n = 8; pts = [(x, y)]
    for i in range(n):
        a += g.normal(0, .25); x += math.cos(a) * ln / n; y += math.sin(a) * ln / n; pts.append((x, y))
        if dep and g.rand() < .3: twig(x, y, a + g.choice([-1, 1]) * g.uniform(.4, .9), ln * .5, w * .6, dep - 1)
    gray(c, .17)
    for i in range(n):
        ww = w * (1 - i / n * .7); c.set_line_width(ww); c.set_line_cap(cairo.LINE_CAP_ROUND)
        c.move_to(*pts[i]); c.line_to(*pts[i + 1]); c.stroke()
        if dep <= 1 and g.rand() < .4:
            gray(c, .92); c.arc(pts[i + 1][0] + g.normal(0, 6), pts[i + 1][1] + g.normal(0, 6), g.uniform(5, 9), 0, 6.3); c.fill(); gray(c, .17)
g = np.random.RandomState(8)
twig(vx, 530, -1.75, 330, 9, 3); twig(vx + 5, 530, -1.2, 280, 7, 2); twig(vx - 5, 535, -2.3, 260, 7, 2)
Lt, At = LA(s); Lt, At = blurLA(Lt, At, 1.0)
L = L * (1 - At) + Lt * At

# ---- moon window
s, c = canvas()
c.arc(CX, CY, R, 0, 2 * math.pi); c.clip()
gray(c, 0.94); c.paint()
# outside: soft bamboo
g = np.random.RandomState(4)
for i in range(16):
    x = CX - R + g.uniform(0, 2 * R); w = g.uniform(8, 18)
    gray(c, g.uniform(.78, .88)); c.rectangle(x, CY - R, w, 2 * R); c.fill()
    for k in range(5):
        y = CY - R + g.uniform(0, 2 * R)
        c.save(); c.translate(x + w / 2, y); c.rotate(g.choice([-1, 1]) * g.uniform(.4, 1.1))
        c.scale(1, .22); c.arc(0, 0, g.uniform(40, 70), 0, 6.3); c.restore(); c.fill()
Lt, At = LA(s); Lt = blur(Lt, 9)
s, c = canvas()
c.arc(CX, CY, R - 16, 0, 2 * math.pi); c.clip()
gray(c, .3); 
# lattice: vertical bars + offset horizontal frets
for i in range(-6, 7):
    c.rectangle(CX + i * 70 - 5, CY - R, 10, 2 * R)
for j in range(-6, 7):
    y = CY + j * 70
    for i in range(-6, 6):
        if (i + j) % 2 == 0: c.rectangle(CX + i * 70, y - 5, 70, 10)
c.fill()
c.reset_clip()
c.set_line_width(46); gray(c, .3); c.arc(CX, CY, R + 20, 0, 6.3); c.stroke()
rg = cairo.LinearGradient(0, CY - R, 0, CY + R)
rg.add_color_stop_rgb(0, .35, .35, .35); rg.add_color_stop_rgb(1, .78, .78, .78)
c.set_source(rg); c.set_line_width(26); c.arc(CX, CY, R - 4, 0, 6.3); c.stroke()
c.set_line_width(6); gray(c, .62); c.arc(CX, CY, R + 1, 0, 6.3); c.stroke()
c.set_line_width(4); gray(c, .2); c.arc(CX, CY, R + 44, 0, 6.3); c.stroke()
Lw, Aw = LA(s)
inside = (np.hypot(xx - CX, yy - CY) < R).astype(np.float32)
L = L * (1 - inside) + Lt * inside
L = L * (1 - Aw) + Lw * Aw

# ---- light: bloom, shafts, floor reflection
s, c = canvas()
for k in range(6):
    a0 = CX - 300 + k * 110; spread = 90 + k * 20
    c.move_to(a0, CY + 120); c.line_to(a0 + 60, CY + 120)
    c.line_to(a0 + 640 + spread, H); c.line_to(a0 + 380, H); c.close_path()
    gray(c, 1, .09 + .04 * (k % 2)); c.fill()
Ls, As = LA(s); As = blur(As, 26)
L = L + As * 0.55 * (1 - L)
refl = np.exp(-(((xx - CX - 120) / 520) ** 2 + ((yy - FY - 170) / 110) ** 2))
L = L + 0.28 * refl * (yy > FY)
win = blur(inside, 30)
L = L + 0.22 * np.exp(-(np.hypot(xx - CX, yy - CY) / (R * 1.45)) ** 2)
bright = np.clip((L - .84) / .16, 0, 1)
L = L + .2 * blur(bright, 22) * (0.4 + 0.6 * win) + .30 * blur(bright, 90) + .18 * blur(bright, 260)
# orton glow: screen a blurred copy for a painted, dreamy finish
Lb = blur(np.clip(L, 0, 1), 16)
L = 1 - (1 - np.clip(L, 0, 1)) * (1 - 0.42 * Lb * Lb)
L = 0.72 * L + 0.28 * Lb
L = 1 - (1 - np.clip(L, 0, None)) * 1.0
L = np.clip(L, 0, 1.15)
L = L / (1 + 0.25 * np.clip(L - .9, 0, None) * 4)  # soft shoulder
# vignette
vg = np.hypot((xx - CX) / (W * .62), (yy - CY) / (H * .78))
L = L * (1 - 0.32 * np.clip(vg, 0, 1.4) ** 2)
L = blur(L, 1.3) + (vnoise(W, H, 2, 99) - .5) * .025
L = np.clip(L, 0, 1)
rgb = colorize(L)
cv2.imwrite('out/bg.webp', rgb[..., ::-1].astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 78])
cv2.imwrite('out/bg_prev.jpg', cv2.resize(rgb[..., ::-1], (1600, 720)).astype(np.uint8))
print(os.path.getsize('out/bg.webp') // 1024, 'KB')
