import sys; sys.path.insert(0, __import__('os').path.dirname(__file__))
from lib import *

def flower(c, x, y, s, rng, back=False):
    c.save(); c.translate(x, y); c.rotate(rng.uniform(0, 6.3)); c.scale(1, rng.uniform(.5, 1.0) if rng.rand() < .55 else 1)
    base = rng.uniform(0, 6.3)
    for k in range(5):
        a = base + k * 2 * math.pi / 5 + rng.normal(0, .08)
        c.save(); c.rotate(a); c.translate(s * .52, 0); c.scale(1, .86)
        rg = cairo.RadialGradient(-s * .3, 0, 0, 0, 0, s * .6)
        hi = .86 if back else .99
        rg.add_color_stop_rgba(0, hi - .14, hi - .14, hi - .14, 1); rg.add_color_stop_rgba(.7, hi, hi, hi, 1); rg.add_color_stop_rgba(1, hi - .04, hi - .04, hi - .04, 1)
        c.set_source(rg); c.arc(0, 0, s * .52, 0, 6.3); c.fill()
        gray(c, .7, .22); c.set_line_width(max(.6, s * .025)); c.arc(0, 0, s * .52, 0, 6.3); c.stroke()
        c.restore()
    if not back:
        gray(c, .62); c.arc(0, 0, s * .17, 0, 6.3); c.fill()
        n = 12
        for k in range(n):
            a = k * 2 * math.pi / n + rng.normal(0, .15); ln = s * rng.uniform(.28, .48)
            gray(c, .42, .6); c.set_line_width(max(.5, s * .02)); c.move_to(0, 0); c.line_to(math.cos(a) * ln, math.sin(a) * ln); c.stroke()
            gray(c, .35, .8); c.arc(math.cos(a) * ln, math.sin(a) * ln, max(.6, s * .04), 0, 6.3); c.fill()
    c.restore()

def bud(c, x, y, s):
    gray(c, .95); c.arc(x, y, s * .3, 0, 6.3); c.fill()
    gray(c, .25); c.arc(x, y + s * .22, s * .14, 0, 6.3); c.fill()

def tree(w, h, seed, roots, fsize, density=1.0, bark_hi=.62, clusters=30):
    """roots: list of (x, y, angle, length, width, depth). returns L, A"""
    rng = np.random.RandomState(seed)
    segs, blossoms, cand = [], [], []
    def grow(x, y, a, ln, wd, dep, bend):
        n = max(4, int(ln / 22)); pts = [(x, y)]; ws = [wd]
        for i in range(n):
            a += rng.normal(0, .2) + bend
            if rng.rand() < .12: a += rng.choice([-1, 1]) * rng.uniform(.25, .5)  # angular plum kinks
            st = ln / n; x += math.cos(a) * st; y += math.sin(a) * st
            pts.append((x, y)); ws.append(wd * (1 - (i + 1) / n * .6))
            if dep > 0 and i > 1 and rng.rand() < .2:
                grow(x, y, a + rng.choice([-1, 1]) * rng.uniform(.35, .95), ln * rng.uniform(.32, .58), ws[-1] * .7, dep - 1, rng.normal(0, .02))
            if dep <= 1 and i > n * .3: cand.append((x, y))
        if dep <= 2: cand.append((x, y)); cand.append((x, y))
        segs.append((pts, ws))
    for r in roots: grow(*r, 0.0)
    idx = rng.choice(len(cand), min(len(cand), int(clusters)), replace=False)
    for i in idx:
        x, y = cand[i]
        for _ in range(rng.randint(2, 7)):
            blossoms.append((x + rng.normal(0, fsize * .5), y + rng.normal(0, fsize * .5), fsize * rng.uniform(.55, 1.12), rng.rand()))
    # bark
    s, c = canvas(w, h); sh, ch = canvas(w, h)
    for pts, ws in segs:
        P = np.array(pts); Wd = np.array(ws)
        for i in range(len(P) - 1):
            (x0, y0), (x1, y1) = P[i], P[i + 1]
            gray(c, .16); c.set_line_cap(cairo.LINE_CAP_ROUND); c.set_line_width(Wd[i]); c.move_to(x0, y0); c.line_to(x1, y1); c.stroke()
            # highlight along the upper side (snowy dry-brush)
            dx, dy = x1 - x0, y1 - y0; ln = math.hypot(dx, dy) or 1
            nx, ny = dy / ln, -dx / ln
            if ny > 0: nx, ny = -nx, -ny
            off = Wd[i] * .28
            gray(ch, bark_hi); ch.set_line_cap(cairo.LINE_CAP_ROUND); ch.set_line_width(Wd[i] * .32)
            ch.move_to(x0 + nx * off, y0 + ny * off); ch.line_to(x1 + nx * off, y1 + ny * off); ch.stroke()
    L, A = LA(s); Lh, Ah = LA(sh)
    tex = fbm(w, h, 10, seed + 3, 3)
    streak = cv2.resize(vnoise(w, h // 4 + 1, 3, seed + 5), (w, h))[:h]
    Ah = Ah * np.clip((tex - .42) * 3.2, 0, 1) * A
    L = L * (.8 + .5 * streak)
    L = L * (1 - Ah) + Lh * Ah
    # blossoms on top
    s, c = canvas(w, h)
    for (x, y, sz, r) in sorted(blossoms, key=lambda b: b[3]):
        if r < .12: bud(c, x, y, sz)
        else: flower(c, x, y, sz, rng, back=r < .3)
    Lf, Af = LA(s)
    return over(L, A, Lf, Af)

def feather(A, left=0, right=0, top=0, bottom=0):
    h, w = A.shape; yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    m = np.ones_like(A)
    if left: m *= np.clip(xx / left, 0, 1)
    if right: m *= np.clip((w - xx) / right, 0, 1)
    if top: m *= np.clip(yy / top, 0, 1)
    if bottom: m *= np.clip((h - yy) / bottom, 0, 1)
    return A * m

def save(name, L, A, blurs=0, crop=True, fade=None):
    if blurs: L, A = blurLA(L, A, blurs)
    if fade: A = feather(A, **fade)
    return save_rgba(f'out/{name}.webp', np.clip(L, 0, 1), np.clip(A, 0, 1), q=80, crop=crop)

if __name__ == '__main__':
    man = {}
    # mid branches framing the window (scene coords, sharp-ish)
    L, A = tree(1400, 900, 11, [(-40, 120, -0.05, 900, 26, 3), (-40, 380, -0.25, 640, 18, 2)], 24, clusters=60)
    man['midL'] = save('midL', L, A, 1.7)
    L, A = tree(1300, 860, 23, [(1340, 60, math.pi + 0.12, 860, 26, 3), (1340, 330, math.pi + 0.35, 560, 16, 2)], 24, clusters=44)
    man['midR'] = save('midR', L, A, 1.7)
    # foreground: viewport-anchored, big and blurred
    L, A = tree(1100, 1440, 37, [(60, 1560, -1.74, 880, 150, 2), (30, 620, -0.32, 900, 50, 2)], 58, bark_hi=.5, clusters=44)
    man['fgL'] = save('fgL', L, A, 10, crop=False, fade=dict(right=260, top=120))
    L, A = tree(1300, 1000, 41, [(1360, -60, math.pi * .8, 1000, 70, 3), (1360, 240, math.pi * .97, 760, 38, 2)], 54, bark_hi=.5, clusters=44)
    man['fgR'] = save('fgR', L, A, 10, crop=False, fade=dict(left=300, bottom=260))
    print(man)
    json.dump(man, open('out/branch.json', 'w'))
