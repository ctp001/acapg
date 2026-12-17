import sys; sys.path.insert(0, __import__('os').path.dirname(__file__))
from lib import *

def flat(w, h, seed):
    s, c = canvas(w, h)
    gray(c, .95); c.rectangle(0, 0, w, h); c.fill()
    g = np.random.RandomState(seed)
    cols = int((w - 120) / 34)
    for col in range(cols):
        x = w - 50 - col * 34
        rows = g.randint(2, max(3, int((h - 90) / 28)))
        for row in range(rows):
            gray(c, .5, .55); glyph(c, x, 48 + row * 28, 19, g, .2)
    gray(c, .55, .8); c.rectangle(30, h - 70, 22, 22); c.fill()
    L, A = LA(s)
    L = L * (0.97 + 0.06 * fbm(w, h, 30, seed, 3))
    return L

def bend(Lsrc, out_w, out_h, P, Q, n=90, shade=None):
    h, w = Lsrc.shape
    src = np.dstack([Lsrc, Lsrc, Lsrc, np.ones_like(Lsrc)])
    img = (src * 255).astype(np.uint8)[..., [2, 1, 0, 3]].copy()
    buf = bytearray(img.tobytes()); surf_src = cairo.ImageSurface.create_for_data(buf, cairo.FORMAT_ARGB32, w, h, w * 4)
    s, c = canvas(out_w, out_h)
    for i in range(n):
        u0, u1 = i / n, (i + 1) / n
        p0, p1, q0 = np.array(P(u0)), np.array(P(u1)), np.array(Q(u0))
        # affine mapping src strip -> dest parallelogram
        sx0 = u0 * w; sw = (u1 - u0) * w
        a = (p1 - p0) / sw; b = q0 / h
        m = cairo.Matrix(a[0], a[1], b[0], b[1], p0[0] - a[0] * sx0, p0[1] - a[1] * sx0)
        c.save(); c.transform(m)
        c.rectangle(sx0 - .6, 0, sw + 1.2, h); c.clip()
        c.set_source_surface(surf_src, 0, 0); c.paint()
        if shade:
            k = shade(u0)
            if k < 0: c.set_source_rgba(0, 0, 0, -k)
            else: c.set_source_rgba(1, 1, 1, k)
            c.rectangle(sx0 - .6, 0, sw + 1.2, h); c.fill()
        c.restore()
    return LA(s)

man = {}
specs = {
    # name: (flat size, out size, P, Q, shade, scene pos)
    'paperA': ((620, 460), (760, 620),
               lambda u: (60 + u * 640, 140 + 70 * math.sin(math.pi * u * 1.3) - 110 * u),
               lambda u: (40 - 120 * u, 420 - 60 * math.sin(math.pi * u)),
               lambda u: -.22 * math.cos(math.pi * u * 1.3) + .05, (2080, 640)),
    'paperB': ((420, 320), (560, 460),
               lambda u: (40 + u * 450, 120 - 60 * math.sin(math.pi * u * 1.6) + 40 * u),
               lambda u: (70 * u, 280 + 40 * math.cos(math.pi * u)),
               lambda u: .18 * math.sin(math.pi * u * 1.6) - .08, (900, 760)),
    'paperC': ((300, 220), (420, 340),
               lambda u: (30 + u * 330, 90 + 50 * math.sin(math.pi * u * 1.1)),
               lambda u: (-50 + 30 * u, 200),
               lambda u: -.16 * math.cos(math.pi * u * 1.1), (2380, 420)),
}
for i, (name, (fs, os_, P, Q, sh, pos)) in enumerate(specs.items()):
    Lf = flat(*fs, 30 + i)
    L, A = bend(Lf, *os_, P, Q, shade=sh)
    # soft drop of depth: slight blur, thin edge darkening
    L, A = blurLA(L, A, 0.9 if name != 'paperA' else 1.6)
    m = save_rgba(f'out/{name}.webp', np.clip(L, 0, 1), A, q=82)
    m['sx'], m['sy'] = pos[0] + m['x'], pos[1] + m['y']
    man[name] = m
print(man); json.dump(man, open('out/paper.json', 'w'))
