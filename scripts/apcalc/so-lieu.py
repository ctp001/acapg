# Tính các số liệu dùng trong câu hỏi máy tính và FRQ của AP Calc (chạy: python3 scripts/apcalc/so-lieu.py)
from sympy import *
x,t,y=symbols('x t y', real=True)
N_=lambda e: N(e,8)
print("1-c1 table", [N_( (v**3-8)/(v-2)) for v in [Rational(19,10),Rational(199,100),Rational(1999,1000),Rational(2001,1000),Rational(201,100),Rational(21,10)]])
print("2-c1 avg", N_((log(10)-log(1))/3), "f'(3)", N_(diff(log(x**2+1),x).subs(x,3)))
d=diff(x**sin(x),x); print("3-c2", N_(d.subs(x,2)), N_(2**sin(2)))
print("4-c1 v(3)", N_((2*sin(t)+cos(2*t)).subs(t,3)), "a(3)", N_(diff(2*sin(t)+cos(2*t),t).subs(t,3)))
print("5-c1 zeros x cos x^2", N_(sqrt(pi/2)), N_(sqrt(3*pi/2)))
A=2*x*exp(-x**2); xs=solve(diff(A,x),x); print("5-c2", xs, [N_(A.subs(x,s)) for s in xs])
print("6-c1", N_(Integral(exp(-x**2),(x,0,2))))
print("6-c2", N_(integrate(20*sin(t/3),(t,0,6))), N_(20*sin(2)))
print("7-c1", N_(200*exp(Rational(3,2))))
print("7-c2", N_(log(2)/8))
a=nsolve(cos(x)-x**2,x,0.8); print("8-c1 a",a, N_(2*sin(a)-2*a**3/3))
print("8-c2", N_(pi*integrate(x**2-x**4,(x,0,1))), pi*integrate(x**2-x**4,(x,0,1)))
# FRQ 1
R=30+15*sin(t/2); D=4*t+10
print("F1a", N_(integrate(R,(t,0,8))))
print("F1b R5 D5", N_(R.subs(t,5)), D.subs(t,5))
ts=nsolve(R-D,t,4); print("F1c t*", ts)
Aint=lambda T: 500+Integral(R-D,(t,0,T)).evalf(10)
print("F1c A(0) A(t*) A(8)", 500, Aint(ts), Aint(8))
# FRQ 2
v=2*sin(t)-t/2
print("F2a a2", N_(diff(v,t).subs(t,2)), "v2", N_(v.subs(t,2)))
print("F2b x6", N_(4+integrate(v,(t,0,6))))
r=nsolve(v,t,2.5); print("F2 root", r)
print("F2c dist", N_(Integral(abs(v),(t,0,6))), N_(integrate(v,(t,0,r))-integrate(v,(t,r,6))))
print("F2d x(r)", N_(4+integrate(v,(t,0,r))))
# FRQ 4 implicit
yy=Function('y')(x)
F=x**2+x*yy+yy**2-12
dy=solve(diff(F,x),diff(yy,x))[0]
d2=diff(dy,x).subs(diff(yy,x),dy)
print("F4 dy", simplify(dy), "d2 at (2,2)", simplify(d2.subs(yy,2).subs(x,2)))
# FRQ5
Y=2*exp(sin(x))-1; print("F5 check", simplify(diff(Y,x)-(Y+1)*cos(x)), Y.subs(x,0), N_(Y.subs(x,Rational(1,5))))
# FRQ6
print("F6", integrate(sqrt(x)-x/2,(x,0,4)), pi*integrate(x-x**2/4,(x,0,4)), integrate((sqrt(x)-x/2)**2,(x,0,4)), pi*integrate((2-x/2)**2-(2-sqrt(x))**2,(x,0,4)))
# FRQ3
H=[(0,20),(4,32),(9,41),(15,46),(20,47)]
tr=sum((H[i+1][0]-H[i][0])*(H[i][1]+H[i+1][1])/2 for i in range(4)); print("F3 trap", tr, tr/20)
# Kiểm đáp án các câu không máy tính
def kt(ten, a, b): print(("OK  " if simplify(a-b)==0 else "SAI ")+ten, a)
kt("c1-01", limit((x**2-9)/(x-3),x,3), 6)
kt("c1-02", limit(sin(5*x)/x,x,0), 5)
kt("c1-03", limit((4*x**3-x+2)/(2*x**3+7*x**2),x,oo), 2)
kt("c2-01", diff(x**4,x).subs(x,2), 32)
kt("c2-02", diff(3*x**2*cos(x),x), 6*x*cos(x)-3*x**2*sin(x))
kt("c2-03", diff(exp(x)/x,x), exp(x)*(x-1)/x**2)
kt("c3-01", diff(sin(2*x)**3,x), 6*sin(2*x)**2*cos(2*x))
kt("c3-04", diff(atan(3*x),x), 3/(1+9*x**2))
kt("c3-05", diff(x*exp(x),x,2), (x+2)*exp(x))
kt("c4-04", limit((1-cos(x))/x**2,x,0), Rational(1,2))
kt("c5-04", Max(*[ (x**3-3*x).subs(x,v) for v in [0,1,3]]), 18)
kt("c6-01", integrate(2*x+1,(x,1,3)), 10)
kt("c6-02", diff(integrate(sin(t),(t,0,x**2)),x), 2*x*sin(x**2))
kt("c6-03", diff(exp(x**2)/2,x), x*exp(x**2))
kt("c6-05", integrate(cos(x),(x,0,pi/2)), 1)
kt("c7-01", diff(3*exp(x**2/2),x)-x*3*exp(x**2/2), 0)
kt("c8-01", integrate(x**2,(x,0,3))/3, 3)
kt("c8-02", integrate(x-x**2,(x,0,1)), Rational(1,6))
kt("c8-03", integrate(4-t**2,(t,0,2))+integrate(t**2-4,(t,2,3)), Rational(23,3))
kt("c8-04", pi*integrate(x,(x,0,4)), 8*pi)
kt("c8-05", integrate(4*y,(y,0,4)), 32)
