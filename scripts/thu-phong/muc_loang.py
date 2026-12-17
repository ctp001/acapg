import numpy as np, cv2, sys
sys.path.insert(0, '/home/claude/studio')
from lib import fbm
N = 900
y, x = np.mgrid[0:N, 0:N].astype(np.float32); c = N / 2
r = np.hypot(x - c, y - c) / (N / 2)
ang = np.arctan2(y - c, x - c)
lobes = 0.03 * np.sin(ang * 3 + 1.3) + 0.015 * np.sin(ang * 7 + 0.4)
n = (fbm(N, N, 140, 5, 7) - 0.5) + 0.35 * (fbm(N, N, 25, 3, 11) - 0.5)
edge = 0.82 + lobes + 0.18 * n
a = np.clip((edge - r) / 0.035, 0, 1)
wash = np.clip((edge + 0.06 - r) / 0.08, 0, 1) * 0.35
alpha = np.maximum(a, wash).astype(np.float32)
rng = np.random.RandomState(3)
for k in range(70):
    t = rng.uniform(0, 2 * np.pi); d = rng.uniform(0.86, 1.0) * (N / 2); rr = rng.uniform(2, 9)
    cv2.circle(alpha, (int(c + np.cos(t) * d), int(c + np.sin(t) * d)), int(rr), float(rng.uniform(0.5, 0.9)), -1, cv2.LINE_AA)
alpha = cv2.GaussianBlur(alpha, (0, 0), 1.2)
col = np.zeros((N, N, 4), np.float32)
col[..., :3] = np.array([16, 22, 31], np.float32) + (fbm(N, N, 30, 4, 9)[..., None] - 0.5) * 18
col[..., 3] = np.clip(alpha, 0, 1) * 255
cv2.imwrite('/home/claude/scorepath/public/thu-phong/muc-loang.webp', col.clip(0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 80])
al = col[..., 3:4] / 255; prev = np.full((N, N, 3), (226, 240, 247), np.float32)
cv2.imwrite('/tmp/blot.png', cv2.resize((prev * (1 - al) + col[..., :3] * al).astype(np.uint8), (450, 450)))
