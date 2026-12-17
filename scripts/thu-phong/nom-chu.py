from fontTools import t1Lib
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.t2CharStringPen import T2CharStringPen
f = t1Lib.T1Font('/tmp/nnt/font.pfa'); f.parse(); gs = f.getGlyphSet()
want = {0x21A38: 'u21A38'}   # 𡨸 chữ (Nôm)
order = ['.notdef'] + list(want.values())
cs = {}
for n in order:
    pen = T2CharStringPen(1000, None)
    if n != '.notdef': gs[n].draw(pen)
    cs[n] = pen.getCharString()
fb = FontBuilder(1000, isTTF=False)
fb.setupGlyphOrder(order)
fb.setupCharacterMap(want)
fb.setupCFF('ACAPGNomChu', {'FullName': 'ACAPG Nom Chu', 'FamilyName': 'ACAPG Nom Chu'}, cs, {})
fb.setupHorizontalMetrics({n: (1000, 0) for n in order})
fb.setupHorizontalHeader(ascent=880, descent=-120)
fb.setupNameTable({'familyName': 'ACAPG Nom Chu', 'styleName': 'Regular', 'copyright': 'Glyph from Nom Na Tong, (c) The Vietnamese Nom Preservation Foundation; MIT License (github.com/nomfoundation/font)'})
fb.setupOS2(sTypoAscender=880, sTypoDescender=-120, usWinAscent=953, usWinDescent=698)
fb.setupPost()
fb.font.flavor = 'woff2'
fb.save('/home/claude/scorepath/components/opening/fonts/nom-chu.woff2')
print('ok')
