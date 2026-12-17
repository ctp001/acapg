"""Rút gọn font Noto Serif TC (đậm 700) chỉ còn các chữ Hán/Nôm dùng trên trang cuộn thư.

Cách chạy (cần `pip install fonttools brotli`):
    npm pack @fontsource/noto-serif-tc && tar xzf fontsource-noto-serif-tc-*.tgz
    python3 scripts/build-nom-font.py package/files
Kết quả: components/opening/fonts/nom-*.woff2 và nom-font.css.
"""
import glob, os, re, sys
from fontTools.ttLib import TTFont
from fontTools import subset

src = sys.argv[1]
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out = os.path.join(root, "components", "opening", "fonts")
text = ""
for p in ["lib/nom.ts", "components/opening/Opening.tsx"]:
    text += open(os.path.join(root, p), encoding="utf-8").read()
chars = sorted({c for c in text if 0x3400 <= ord(c) <= 0x9FFF or 0x20000 <= ord(c) <= 0x3FFFF})
print("chữ cần:", "".join(chars))
for f in glob.glob(os.path.join(out, "nom-[0-9]*.woff2")):
    os.remove(f)
left, css = set(chars), []
for f in sorted(glob.glob(os.path.join(src, "*-700-normal.woff2"))):
    cmap = TTFont(f).getBestCmap()
    have = sorted(c for c in left if ord(c) in cmap)
    if not have:
        continue
    left -= set(have)
    name = f"nom-{len(css)}.woff2"
    opts = subset.Options(); opts.flavor = "woff2"; opts.layout_features = ["*"]; opts.name_IDs = ["*"]
    font = TTFont(f)
    s = subset.Subsetter(opts); s.populate(text="".join(have)); s.subset(font)
    font.flavor = "woff2"; font.save(os.path.join(out, name))
    rng = ",".join(f"U+{ord(c):X}" for c in have)
    css.append(f'@font-face {{ font-family: "ACAPG Nom"; font-weight: 400 900; font-display: swap; src: url("./{name}") format("woff2"); unicode-range: {rng}; }}')
open(os.path.join(out, "nom-font.css"), "w", encoding="utf-8").write(
    "/* Tạo bởi scripts/build-nom-font.py — bản rút gọn Noto Serif TC (SIL OFL 1.1) */\n" + "\n".join(css) + "\n"
    + '/* 𡨸 (chữ Nôm "chữ") cho con dấu: nét từ Nom Na Tong (MIT, github.com/nomfoundation/font), dựng bằng scripts/thu-phong/nom-chu.py */\n'
    + '@font-face { font-family: "ACAPG Nom"; font-weight: 400 900; font-display: swap; src: url("./nom-chu.woff2") format("woff2"); unicode-range: U+21A38; }\n')
print("thiếu:", "".join(sorted(left)) or "không")
