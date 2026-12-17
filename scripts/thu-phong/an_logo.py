# GCH logo, giữ nguyên hình, in lại như một dấu son (mực đỏ trên giấy)
import cv2, numpy as np, sys
sys.path.insert(0, '/home/claude/studio')
from lib import fbm
im = cv2.imread('components/ui/logo.png', cv2.IMREAD_UNCHANGED)
im = cv2.resize(im, (512, 512), interpolation=cv2.INTER_CUBIC)
g = cv2.cvtColor(im[..., :3], cv2.COLOR_BGR2GRAY).astype(np.float32)
a = np.clip((214 - g) / 30, 0, 1)
# vân giấy: mực không ăn đều
a *= np.clip(0.78 + 0.35 * fbm(512, 512, 10, 3, 5), 0, 1)
a *= (fbm(512, 512, 3, 2, 8) > 0.2).astype(np.float32) * 0.15 + 0.85
out = np.zeros((512, 512, 4), np.uint8)
out[..., :3] = (34, 42, 168)  # BGR của son #a82a22
out[..., 3] = (np.clip(a, 0, 1) * 255).astype(np.uint8)
cv2.imwrite('public/thu-phong/an-gch.webp', cv2.resize(out, (160, 160), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_WEBP_QUALITY, 90])
bg = np.full((512, 512, 3), (221, 238, 246), np.float32); al = out[..., 3:4] / 255
cv2.imwrite('/tmp/an.png', cv2.resize((bg * (1 - al) + out[..., :3] * al).astype(np.uint8), (256, 256)))
