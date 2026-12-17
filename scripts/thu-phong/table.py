import sys; sys.path.insert(0, __import__('os').path.dirname(__file__))
from lib import *
man = {}
VPX = 1600
def lerp(a, b, t): return a + (b - a) * t
s, c = canvas()
# floor shadow
# table geometry
fy, ny = 1085, 1205
fl, fr, nl, nr = 1060, 1930, 905, 2085
th = 36
# back legs
gray(c, .2)
for x in (fl + 40, fr - 40):
    c.rectangle(x - 14, fy, 28, 105); c.fill()
# front legs (curved, horse-hoof style)
for x, sgn in ((nl + 34, -1), (nr - 34, 1)):
    c.move_to(x - 22, ny + th); c.line_to(x + 22, ny + th)
    c.curve_to(x + 22, ny + th + 60, x + 10 + sgn * 6, ny + th + 90, x + 14 + sgn * 18, ny + th + 118)
    c.line_to(x - 14 + sgn * 18, ny + th + 118); c.curve_to(x - 14, ny + th + 80, x - 22, ny + th + 50, x - 22, ny + th); c.close_path()
    gray(c, .24); c.fill()
# apron under top
gray(c, .22); c.rectangle(nl + 20, ny + th, nr - nl - 40, 22); c.fill()
# top surface
c.move_to(fl, fy); c.line_to(fr, fy); c.line_to(nr, ny); c.line_to(nl, ny); c.close_path()
lg = cairo.LinearGradient(0, fy, 0, ny)
lg.add_color_stop_rgb(0, .74, .74, .74); lg.add_color_stop_rgb(.25, .6, .6, .6); lg.add_color_stop_rgb(1, .46, .46, .46)
c.set_source(lg); c.fill()
# planks
for k in range(1, 7):
    t = k / 7
    gray(c, .3, .45); c.set_line_width(1.6)
    c.move_to(lerp(fl, fr, t), fy); c.line_to(lerp(nl, nr, t), ny); c.stroke()
# front face
gray(c, .3); c.rectangle(nl, ny, nr - nl, th); c.fill()
gray(c, .55, .7); c.rectangle(nl, ny, nr - nl, 3); c.fill()
gray(c, .9, .7); c.set_line_width(3); c.move_to(fl, fy + 1); c.line_to(fr, fy + 1); c.stroke()  # back rim light
# cabinet on the table (right)
cx0, cx1, cbot, ctop = 1730, 1950, 1150, 955
dx = -0.06; dep = 70
gray(c, .28); c.rectangle(cx0, ctop, cx1 - cx0, cbot - ctop); c.fill()
c.move_to(cx0, ctop); c.line_to(cx1, ctop); c.line_to(cx1 + (VPX - cx1) * .07, ctop - dep * .45); c.line_to(cx0 + (VPX - cx0) * .07, ctop - dep * .45); c.close_path()
gray(c, .72); c.fill()
c.move_to(cx0, ctop); c.line_to(cx0 + (VPX - cx0) * .07, ctop - dep * .45); c.line_to(cx0 + (VPX - cx0) * .07, cbot - dep * .45); c.line_to(cx0, cbot); c.close_path()
gray(c, .5); c.fill()
for r in range(3):
    y0 = ctop + 14 + r * 62
    gray(c, .38); c.rectangle(cx0 + 12, y0, cx1 - cx0 - 24, 52); c.fill()
    gray(c, .6, .6); c.rectangle(cx0 + 12, y0, cx1 - cx0 - 24, 2.5); c.fill()
    gray(c, .82); c.arc((cx0 + cx1) / 2, y0 + 26, 6, 0, 6.3); c.fill()
gray(c, .85, .8); c.rectangle(cx0, ctop - 1, cx1 - cx0, 3); c.fill()
# books stack (left)
for k, (w_, l_) in enumerate(((250, .5), (232, .66), (240, .42), (214, .7))):
    y = 1150 - (k + 1) * 24; x = 1110 + k * 6
    gray(c, l_); c.rectangle(x, y, w_, 22); c.fill()
    gray(c, l_ + .2, .8); c.rectangle(x, y, w_, 3); c.fill()
    gray(c, .9, .8); c.rectangle(x + w_ - 16, y + 3, 12, 17); c.fill()
# lying sheet with writing
c.save(); c.translate(1420, 1120); c.rotate(-.06); c.scale(1, .42)
gray(c, .93); c.rectangle(0, 0, 230, 160); c.fill()
g = np.random.RandomState(2)
for col in range(5):
    for row in range(5):
        gray(c, .35, .8); glyph(c, 200 - col * 42, 22 + row * 28, 22, g, .2)
c.restore()
# ink stone + brush
c.save(); c.translate(1650, 1170); c.scale(1, .45); gray(c, .14); c.arc(0, 0, 46, 0, 6.3); c.fill(); gray(c, .05); c.arc(-6, -4, 28, 0, 6.3); c.fill(); c.restore()
gray(c, .3); c.set_line_width(7); c.set_line_cap(cairo.LINE_CAP_ROUND); c.move_to(1590, 1135); c.line_to(1700, 1120); c.stroke()
gray(c, .12); c.set_line_width(11); c.move_to(1700, 1120); c.line_to(1730, 1116); c.stroke()
# teacup
c.move_to(1325, 1100); c.curve_to(1325, 1135, 1385, 1135, 1385, 1100); c.close_path(); gray(c, .82); c.fill()
c.save(); c.translate(1355, 1100); c.scale(1, .28); gray(c, .55); c.arc(0, 0, 30, 0, 6.3); c.fill(); c.restore()
L, A = LA(s)
ss, sc = canvas(); sc.save(); sc.translate(1500, 1300); sc.scale(1, .14); gray(sc, .05, .32); sc.arc(0, 0, 640, 0, 6.3); sc.fill(); sc.restore()
Ls, As = LA(ss); As = blur(As, 22)
L, A = over(Ls, As, L, A)
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
L = L * (0.95 + 0.1 * vnoise(W, H, 6, 5)) + (fbm(W, H, 80, 6, 3) - .5) * .06
# backlight: things closer to the window are brighter
L = L * (0.85 + 0.25 * np.exp(-((xx - 1600) / 700) ** 2))
L, A = blurLA(L, A, 1.8)
man['table'] = save_rgba('out/table.webp', np.clip(L, 0, 1), A)
print(man)
json.dump(man, open('out/table.json', 'w'))
