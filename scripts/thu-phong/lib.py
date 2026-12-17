import numpy as np, cv2, cairocffi as cairo, math, json, os
W, H = 3200, 1440

def canvas(w=W, h=H):
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, w, h)
    c = cairo.Context(s); c.set_antialias(cairo.ANTIALIAS_BEST)
    return s, c

def LA(s):
    w, h = s.get_width(), s.get_height()
    a = np.frombuffer(s.get_data(), np.uint8).reshape(h, s.get_stride() // 4, 4)[:, :w].astype(np.float32) / 255
    A = a[..., 3].copy()
    L = np.where(A > 1e-4, a[..., 2] / np.maximum(A, 1e-4), 0).astype(np.float32)
    return L, A

def gray(c, l, a=1.0):
    c.set_source_rgba(l, l, l, a)

def over(L, A, Lt, At):
    """premultiplied-style 'over' on luminance+alpha arrays"""
    Ao = At + A * (1 - At)
    Lo = np.where(Ao > 1e-5, (Lt * At + L * A * (1 - At)) / np.maximum(Ao, 1e-5), 0)
    return Lo.astype(np.float32), Ao.astype(np.float32)

def vnoise(w, h, cell, seed):
    rs = np.random.RandomState(seed)
    gw, gh = w // cell + 3, h // cell + 3
    g = rs.rand(gh, gw).astype(np.float32)
    big = cv2.resize(g, (gw * cell, gh * cell), interpolation=cv2.INTER_CUBIC)
    return big[cell:cell + h, cell:cell + w]

def fbm(w, h, cell, seed, oct=4):
    out = np.zeros((h, w), np.float32); amp = 1; tot = 0
    for i in range(oct):
        out += amp * vnoise(w, h, max(2, cell >> i), seed + i * 17); tot += amp; amp *= 0.5
    return out / tot

def blur(x, s):
    if s <= 0: return x
    return cv2.GaussianBlur(x, (0, 0), s)

def blurLA(L, A, s):
    P = blur(L * A, s); Ab = blur(A, s)
    return np.where(Ab > 1e-4, P / np.maximum(Ab, 1e-4), 0).astype(np.float32), Ab

STOPS = [(0, (30, 21, 14)), (0.22, (70, 47, 29)), (0.42, (122, 86, 54)), (0.6, (172, 133, 90)),
         (0.76, (214, 182, 138)), (0.88, (238, 220, 186)), (1.0, (255, 250, 238))]
def lut():
    xs = np.linspace(0, 1, 1024); out = np.zeros((1024, 3), np.float32)
    for ch in range(3):
        out[:, ch] = np.interp(xs, [s[0] for s in STOPS], [s[1][ch] for s in STOPS])
    return out
LUT = lut()
def colorize(L):
    i = np.clip((L * 1023).astype(np.int32), 0, 1023)
    return LUT[i]  # RGB float 0..255

def save_rgba(path, L, A, q=82, crop=True, pad=4):
    rgb = colorize(L)
    if crop:
        ys, xs = np.where(A > 0.01)
        y0, y1 = max(0, ys.min() - pad), min(A.shape[0], ys.max() + pad + 1)
        x0, x1 = max(0, xs.min() - pad), min(A.shape[1], xs.max() + pad + 1)
    else:
        y0, x0, y1, x1 = 0, 0, A.shape[0], A.shape[1]
    img = np.dstack([rgb[y0:y1, x0:x1, ::-1], A[y0:y1, x0:x1, None] * 255]).clip(0, 255).astype(np.uint8)
    cv2.imwrite(path, img, [cv2.IMWRITE_WEBP_QUALITY, q])
    return dict(x=int(x0), y=int(y0), w=int(x1 - x0), h=int(y1 - y0), kb=os.path.getsize(path) // 1024)

def brush_dots(c, pts, widths):
    for (x, y), w in zip(pts, widths):
        c.arc(x, y, max(0.3, w), 0, 2 * math.pi); c.fill()

def bez(p0, p1, p2, p3, n):
    t = np.linspace(0, 1, n)[:, None]; u = 1 - t
    P = [np.array(p, float) for p in (p0, p1, p2, p3)]
    return u**3 * P[0] + 3 * u * u * t * P[1] + 3 * u * t * t * P[2] + t**3 * P[3]

def glyph(c, x, y, s, rng, cursive=0.5):
    """pseudo-calligraphy: a few tapered brush strokes inside a cell of size s"""
    n = rng.randint(3, 7)
    for _ in range(n):
        p0 = (x + rng.uniform(-.45, .45) * s, y + rng.uniform(-.45, .3) * s)
        ang = rng.choice([0, math.pi / 2, math.pi / 4, -math.pi / 4, math.pi * .6]) + rng.normal(0, .25)
        ln = s * rng.uniform(.25, .75)
        p3 = (p0[0] + math.cos(ang) * ln, p0[1] + math.sin(ang) * ln)
        bend = rng.normal(0, .25 * s * (1 + cursive))
        p1 = (p0[0] + (p3[0] - p0[0]) * .33 + bend, p0[1] + (p3[1] - p0[1]) * .33 - bend)
        p2 = (p0[0] + (p3[0] - p0[0]) * .66 - bend * .5, p0[1] + (p3[1] - p0[1]) * .66 + bend * .5)
        pts = bez(p0, p1, p2, p3, 26)
        t = np.linspace(0, 1, 26)
        wmax = s * rng.uniform(.045, .09)
        wd = wmax * (0.55 + 0.6 * np.sin(np.pi * np.clip(t * 1.1, 0, 1)) ** .6) * (1 - .5 * t)
        brush_dots(c, pts, wd)
