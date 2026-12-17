# vân gỗ sáng cho giá sách bên trái (lặp theo chiều dọc)
import cv2, numpy as np, sys
sys.path.insert(0, '/home/claude/studio')
from lib import fbm
W, H = 320, 1200
y = np.arange(H, dtype=np.float32)[:, None]
x = np.arange(W, dtype=np.float32)[None, :]
wob = cv2.resize(fbm(16, 60, 6, 3, 2), (W, H), interpolation=cv2.INTER_CUBIC) - 0.5     # vân uốn nhẹ theo chiều dọc
fib = cv2.resize(np.random.RandomState(4).rand(H // 40, W).astype(np.float32), (W, H), interpolation=cv2.INTER_LINEAR)  # sợi gỗ dọc
xx = x + wob * 38
ring = np.abs(np.sin(xx * 0.075 + 0.6 * np.sin(xx * 0.013)))
ring = ring ** 0.35
v = 0.55 * (1 - ring) + 0.3 * fib + 0.15 * (fbm(W, H, 70, 4, 6))
v = (v - v.min()) / (v.max() - v.min())
# cross-fade đầu/cuối để lặp không thấy nối
k = 120
t = np.linspace(0, 1, k, dtype=np.float32)[:, None]
v[:k] = v[:k] * t + v[H - k:] * (1 - t)
v = v[:H - k]
lo = np.array([150, 192, 222], np.float32)   # BGR sáng  ~ #dec096
hi = np.array([118, 158, 196], np.float32)   # BGR tối   ~ #c49e76
img = lo + (hi - lo) * np.clip(v, 0, 1)[..., None]
cv2.imwrite('public/thu-phong/go.webp', img.astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 82])
cv2.imwrite('/tmp/go.png', img[:400].astype(np.uint8))
