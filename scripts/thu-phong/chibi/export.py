import cv2, numpy as np, ink
out = '../../../public/thu-phong/'
for name, fn in (('quan-van', ink.quan_van), ('quan-vo', ink.quan_vo)):
    ink.CLOSED = False; o = fn(); ink.CLOSED = True; c = fn()
    a = np.maximum(o[..., 3], c[..., 3]); ys, xs = np.where(a > 8)
    y0, y1, x0, x1 = ys.min() - 4, ys.max() + 5, xs.min() - 4, xs.max() + 5
    for img, suf in ((o, ''), (c, '-nham')):
        im = img[y0:y1, x0:x1].astype(np.float32)
        # warm it slightly toward the sepia scene
        warm = np.array([150, 190, 225], np.float32)
        im[..., :3] = im[..., :3] * 0.9 + warm * 0.1 * (im[..., :3] / 255)
        im = cv2.resize(im, None, fx=0.62, fy=0.62, interpolation=cv2.INTER_AREA)
        cv2.imwrite(out + name + suf + '.webp', im.clip(0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 88])
    print(name, x1 - x0, y1 - y0)
