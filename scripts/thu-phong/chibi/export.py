import cv2, numpy as np, ink
out = '/home/claude/scorepath/public/thu-phong/'
def ve(fn, closed=False, raise_=0):
    ink.CLOSED = closed; ink.RAISE = raise_
    o = fn(); ink.CLOSED = False; ink.RAISE = 0; return o
for name, fn, extra in (('quan-van', ink.quan_van, []), ('quan-vo', ink.quan_vo, [('-dung', 46)])):
    imgs = [('', ve(fn)), ('-nham', ve(fn, True))] + [(suf, ve(fn, False, r)) for suf, r in extra]
    a = np.max([im[..., 3] for _, im in imgs], axis=0); ys, xs = np.where(a > 8)
    y0, y1, x0, x1 = ys.min() - 4, ys.max() + 5, xs.min() - 4, xs.max() + 5
    for suf, img in imgs:
        im = img[y0:y1, x0:x1].astype(np.float32)
        warm = np.array([150, 190, 225], np.float32)
        im[..., :3] = im[..., :3] * 0.9 + warm * 0.1 * (im[..., :3] / 255)
        im = cv2.resize(im, None, fx=0.62, fy=0.62, interpolation=cv2.INTER_AREA)
        cv2.imwrite(out + name + suf + '.webp', im.clip(0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 88])
    print(name, x1 - x0, y1 - y0)
