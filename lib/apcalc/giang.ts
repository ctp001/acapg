import type { MucGiangCalc } from "./types";

// Bài giảng AP Calculus AB, Unit 1–8. Mỗi mục: lời giảng ngắn, kho công thức (KaTeX), một hình minh hoạ
// ý nghĩa hình học và bảng lỗi sai kinh điển trong bài thi AP. Nội dung do ACAPG soạn theo khung CED.
const r = String.raw;

export const GIANG_CALC: Record<number, MucGiangCalc[]> = {
  1: [
    {
      id: "1-1", tieuDe: "What a limit is", chuDe: "1.1–1.4", hinh: "gioi-han",
      doan: [
        r`A limit describes the value a function approaches as the input approaches a point, whether or not the function is defined there. We write $\lim_{x\to c}f(x)=L$ when the outputs can be made as close to $L$ as we like by taking $x$ close enough to $c$, from both sides.`,
        r`The value $f(c)$ plays no part. A graph can have a hole at $x=c$, or a point plotted somewhere else, and still have a limit there. What matters is the height the curve heads toward.`,
        r`The two-sided limit exists only when both one-sided limits exist and agree. Tables help: read the outputs as $x$ closes in from the left, then from the right.`,
      ],
      congThuc: [
        { ten: "Two-sided limit", tex: r`\lim_{x\to c}f(x)=L \iff \lim_{x\to c^-}f(x)=L=\lim_{x\to c^+}f(x)` },
      ],
      hinhHoc: r`Trace the graph toward $x=c$ from both sides with two fingers. If they meet at the same height $L$, the limit is $L$, even when the point at $c$ is missing or misplaced.`,
      loiSai: [
        { sai: r`Writing $\lim_{x\to c}f(x)=f(c)$ without checking continuity.`, dung: r`A limit ignores $f(c)$; the two are equal only when $f$ is continuous at $c$.` },
        { sai: r`Concluding a limit from one side of a table.`, dung: r`Check values approaching from the left and from the right.` },
      ],
    },
    {
      id: "1-2", tieuDe: "Computing limits", chuDe: "1.5–1.9", hinh: "gioi-han",
      doan: [
        r`Try direct substitution first. If it gives a real number, that is the limit for polynomials, rational functions where the denominator is not zero, and the other continuous functions on the course.`,
        r`If substitution gives $\frac00$, the limit is still undecided. Factor and cancel, rationalize with a conjugate, or rewrite a trigonometric expression, then substitute again.`,
        r`The Squeeze Theorem handles functions trapped between two others: if $g\le f\le h$ near $c$ and $g$ and $h$ share the limit $L$, so does $f$. It gives the key limit $\frac{\sin x}{x}\to1$.`,
      ],
      congThuc: [
        { ten: "Special trig limits", tex: r`\lim_{x\to0}\frac{\sin x}{x}=1 \qquad \lim_{x\to0}\frac{1-\cos x}{x}=0` },
        { ten: "Squeeze Theorem", tex: r`g(x)\le f(x)\le h(x),\ \lim_{x\to c}g=\lim_{x\to c}h=L\ \Rightarrow\ \lim_{x\to c}f=L` },
      ],
      hinhHoc: r`A $\frac00$ result means the graph has a hole, not that the limit fails. Algebra removes the factor that made the hole and shows the height of the gap.`,
      loiSai: [
        { sai: r`Writing $\frac00=0$ or "the limit does not exist" after substituting.`, dung: r`$\frac00$ is indeterminate: simplify first.` },
        { sai: r`Dropping the $\lim$ notation in the middle of the work.`, dung: r`Keep writing $\lim_{x\to c}$ on every line until you substitute.` },
      ],
    },
    {
      id: "1-3", tieuDe: "Continuity, asymptotes and the IVT", chuDe: "1.10–1.16", hinh: "ivt",
      doan: [
        r`$f$ is continuous at $c$ when three things hold: $f(c)$ is defined, $\lim_{x\to c}f(x)$ exists, and they are equal. Removable discontinuities are holes; jump and infinite discontinuities cannot be fixed by redefining one point.`,
        r`Vertical asymptotes come from infinite limits, usually where a denominator is zero and the numerator is not. Horizontal asymptotes describe end behavior: compare the leading terms as $x\to\pm\infty$.`,
        r`The Intermediate Value Theorem: if $f$ is continuous on $[a,b]$ and $N$ is between $f(a)$ and $f(b)$, then $f(c)=N$ for some $c$ in $(a,b)$. On the exam, state that $f$ is continuous and that $N$ lies between the endpoint values.`,
      ],
      congThuc: [
        { ten: "Continuity at a point", tex: r`\lim_{x\to c}f(x)=f(c)` },
        { ten: "Horizontal asymptote (equal degrees)", tex: r`\lim_{x\to\pm\infty}\frac{a_nx^n+\cdots}{b_nx^n+\cdots}=\frac{a_n}{b_n}` },
      ],
      hinhHoc: r`A continuous curve that starts below a horizontal line and ends above it must cross the line somewhere in between. It cannot jump over.`,
      loiSai: [
        { sai: r`Citing the IVT without saying $f$ is continuous.`, dung: r`Name the hypothesis: "$f$ is continuous on $[a,b]$ and $N$ is between $f(a)$ and $f(b)$."` },
        { sai: r`Calling every zero of a denominator a vertical asymptote.`, dung: r`A factor that cancels gives a hole, not an asymptote.` },
      ],
    },
  ],
  2: [
    {
      id: "2-1", tieuDe: "The derivative as a limit", chuDe: "2.1–2.4", hinh: "cat-tuyen",
      doan: [
        r`The average rate of change on $[a,b]$ is the slope of the secant line, $\frac{f(b)-f(a)}{b-a}$. Shrink the interval to zero width and the secant becomes the tangent: its slope is the derivative.`,
        r`From a table, estimate $f'(c)$ with the difference quotient of the two nearest points around $c$. Always state units: output units per input unit.`,
        r`Differentiability implies continuity, but not the reverse. Corners, cusps, vertical tangents and discontinuities are where $f'$ fails to exist.`,
      ],
      congThuc: [
        { ten: "Definition of the derivative", tex: r`f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}` },
        { ten: "Derivative at a point", tex: r`f'(a)=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}` },
      ],
      hinhHoc: r`Zoom in on a smooth graph and it looks like a straight line. The slope of that line is $f'(c)$; a corner never straightens out, so there is no single slope.`,
      loiSai: [
        { sai: r`Mixing up the average rate on an interval with the instantaneous rate at a point.`, dung: r`Average: secant slope. Instantaneous: derivative.` },
        { sai: r`Failing to recognize $\lim_{h\to0}\frac{(a+h)^n-a^n}{h}$ as a derivative.`, dung: r`It is $f'(a)$ for $f(x)=x^n$.` },
      ],
    },
    {
      id: "2-2", tieuDe: "Rules of differentiation", chuDe: "2.5–2.10", hinh: "cat-tuyen",
      doan: [
        r`The power rule handles $x^n$ for every real $n$, including roots and reciprocals rewritten as powers. Constants factor out, and the derivative of a sum is the sum of the derivatives.`,
        r`Products and quotients need their own rules. The quotient rule's order matters because of the subtraction.`,
        r`Know the six trig derivatives, plus $e^x$ and $\ln x$. Every rule here is a special case to combine with the chain rule in Unit 3.`,
      ],
      congThuc: [
        { ten: "Power rule", tex: r`\frac{d}{dx}x^n=nx^{n-1}` },
        { ten: "Product and quotient rules", tex: r`(uv)'=u'v+uv' \qquad \left(\frac uv\right)'=\frac{u'v-uv'}{v^2}` },
        { ten: "Trig, exponential and log", tex: r`(\sin x)'=\cos x,\ (\cos x)'=-\sin x,\ (\tan x)'=\sec^2x,\ (e^x)'=e^x,\ (\ln x)'=\tfrac1x` },
        { ten: "Reciprocal trig", tex: r`(\sec x)'=\sec x\tan x,\ (\csc x)'=-\csc x\cot x,\ (\cot x)'=-\csc^2x` },
      ],
      hinhHoc: r`The derivative graph records the slope of $f$ at each $x$: where $f$ rises, $f'$ is above the axis; at a peak or valley of a smooth $f$, $f'$ crosses zero.`,
      loiSai: [
        { sai: r`$(uv)'=u'v'$.`, dung: r`Use $u'v+uv'$.` },
        { sai: r`Reversing the numerator of the quotient rule.`, dung: r`"Low d-high minus high d-low": $u'v-uv'$.` },
      ],
    },
  ],
  3: [
    {
      id: "3-1", tieuDe: "The chain rule", chuDe: "3.1", hinh: "chuoi",
      doan: [
        r`A composite $f(g(x))$ changes because $g$ changes and $f$ responds. Its rate is the product of the two rates: the outside derivative, evaluated at the inside, times the inside derivative.`,
        r`Work from the outside in, one layer at a time, and leave the inside alone while differentiating each outer layer.`,
      ],
      congThuc: [
        { ten: "Chain rule", tex: r`\frac{d}{dx}f(g(x))=f'(g(x))\,g'(x) \qquad \frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}` },
      ],
      hinhHoc: r`Gears in a row: if $u$ turns 3 times as fast as $x$ and $y$ turns 2 times as fast as $u$, then $y$ turns 6 times as fast as $x$.`,
      loiSai: [
        { sai: r`Using $f'(x)\,g'(x)$ instead of $f'(g(x))\,g'(x)$.`, dung: r`Evaluate the outer derivative at the inner function's value.` },
        { sai: r`Forgetting the inside derivative, as in $(\sin 3x)'=\cos 3x$.`, dung: r`$(\sin3x)'=3\cos3x$.` },
      ],
    },
    {
      id: "3-2", tieuDe: "Implicit, inverse and higher derivatives", chuDe: "3.2–3.6", hinh: "chuoi",
      doan: [
        r`When $y$ is tangled with $x$, differentiate both sides with respect to $x$, treating $y$ as a function: every $y$ term picks up a factor $\frac{dy}{dx}$. Then solve for $\frac{dy}{dx}$.`,
        r`If $g=f^{-1}$, then $g'(a)=\frac{1}{f'(g(a))}$. Find the input of $f$ that produces $a$ first; that usually means reading a table backward.`,
        r`The second derivative is the derivative of the derivative. For implicit curves, substitute $\frac{dy}{dx}$ back in after differentiating again.`,
      ],
      congThuc: [
        { ten: "Inverse function", tex: r`\left(f^{-1}\right)'(a)=\frac{1}{f'\!\left(f^{-1}(a)\right)}` },
        { ten: "Inverse trig", tex: r`(\arcsin x)'=\frac{1}{\sqrt{1-x^2}} \quad (\arctan x)'=\frac{1}{1+x^2} \quad (\arccos x)'=-\frac{1}{\sqrt{1-x^2}}` },
      ],
      hinhHoc: r`A function and its inverse are mirror images across $y=x$. Reflection swaps rise and run, so the tangent slopes at matching points are reciprocals.`,
      loiSai: [
        { sai: r`Evaluating $f'$ at $a$ instead of at $f^{-1}(a)$.`, dung: r`Find $f^{-1}(a)$ first.` },
        { sai: r`Forgetting $\frac{dy}{dx}$ when differentiating $y^2$ or $xy$.`, dung: r`$(y^2)'=2y\frac{dy}{dx}$ and $(xy)'=y+x\frac{dy}{dx}$.` },
      ],
    },
  ],
  4: [
    {
      id: "4-1", tieuDe: "Motion and rates in context", chuDe: "4.1–4.3", hinh: "dau-dao-ham",
      doan: [
        r`Position $x(t)$, velocity $v(t)=x'(t)$, acceleration $a(t)=v'(t)$. The particle is at rest when $v=0$, moves right when $v>0$, and changes direction when $v$ changes sign.`,
        r`Speed is $|v|$. It increases when $v$ and $a$ have the same sign and decreases when their signs differ.`,
        r`An interpretation of $f'(a)$ needs four things: the time or input $a$, the quantity, increasing or decreasing, and the rate with units.`,
      ],
      congThuc: [
        { ten: "Motion", tex: r`v(t)=x'(t) \qquad a(t)=v'(t)=x''(t)` },
      ],
      hinhHoc: r`On a velocity graph, the particle speeds up wherever the graph moves away from the $t$-axis and slows down wherever it moves toward it.`,
      loiSai: [
        { sai: r`"Speed decreases because $a<0$."`, dung: r`Compare the signs of $v$ and $a$.` },
        { sai: r`Interpreting $f'(5)$ as a total change.`, dung: r`It is a rate at one instant, in units per unit time.` },
      ],
    },
    {
      id: "4-2", tieuDe: "Related rates, linearization and L'Hospital", chuDe: "4.4–4.7", hinh: "tuyen-tinh",
      doan: [
        r`Related rates: draw the picture, write an equation linking the quantities, differentiate with respect to $t$, and only then substitute the instant's values.`,
        r`The tangent line is the best linear approximation near the point. If the graph is concave up there the approximation is an underestimate; concave down, an overestimate.`,
        r`L'Hospital's rule turns $\frac00$ or $\frac\infty\infty$ into a limit of derivatives. State the indeterminate form before using it.`,
      ],
      congThuc: [
        { ten: "Linearization", tex: r`L(x)=f(a)+f'(a)(x-a)` },
        { ten: "L'Hospital's rule", tex: r`\lim_{x\to c}\frac{f(x)}{g(x)}=\lim_{x\to c}\frac{f'(x)}{g'(x)}\ \text{ if the first limit is } \tfrac00 \text{ or } \tfrac{\infty}{\infty}` },
      ],
      hinhHoc: r`Near the point of tangency the curve and its tangent line are nearly the same; concavity tells you which side of the line the curve bends toward.`,
      loiSai: [
        { sai: r`Substituting values before differentiating in a related-rates problem.`, dung: r`Differentiate first, substitute after.` },
        { sai: r`Using the quotient rule inside L'Hospital's rule.`, dung: r`Differentiate the numerator and denominator separately.` },
      ],
    },
  ],
  5: [
    {
      id: "5-1", tieuDe: "MVT, extrema and the first derivative test", chuDe: "5.1–5.5", hinh: "mvt",
      doan: [
        r`Mean Value Theorem: if $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$, some $c$ in $(a,b)$ has $f'(c)$ equal to the average rate of change. State both hypotheses.`,
        r`Critical points are where $f'=0$ or $f'$ does not exist. A relative extremum needs $f'$ to change sign there. For an absolute extremum on a closed interval, compare $f$ at the critical points and the endpoints: the candidates test.`,
      ],
      congThuc: [
        { ten: "Mean Value Theorem", tex: r`f'(c)=\frac{f(b)-f(a)}{b-a}\ \text{ for some } c\in(a,b)` },
        { ten: "Extreme Value Theorem", tex: r`f\ \text{continuous on } [a,b]\ \Rightarrow\ f \text{ has an absolute max and min on } [a,b]` },
      ],
      hinhHoc: r`Slide the secant line from $a$ to $b$ parallel to itself: somewhere between, it touches the curve as a tangent. That point is the $c$ the MVT promises.`,
      loiSai: [
        { sai: r`"Relative max because $f'(c)=0$."`, dung: r`Say $f'$ changes from positive to negative at $c$.` },
        { sai: r`Forgetting the endpoints in an absolute extremum problem.`, dung: r`Evaluate $f$ at every critical point and both endpoints.` },
      ],
    },
    {
      id: "5-2", tieuDe: "Concavity and the shape of f", chuDe: "5.6–5.9", hinh: "lom",
      doan: [
        r`$f$ is concave up where $f'$ is increasing, which happens where $f''>0$. An inflection point is where concavity changes, so $f''$ must change sign, not just equal zero.`,
        r`Second derivative test: if $f'(c)=0$ and $f''(c)<0$, $f$ has a relative maximum at $c$; if $f''(c)>0$, a relative minimum. If $f''(c)=0$ the test says nothing.`,
        r`Reading one graph to learn about another is a staple of the exam. From the graph of $f'$: $f$ increases where $f'$ is above the axis, and $f$ is concave up where $f'$ rises.`,
      ],
      congThuc: [
        { ten: "Second derivative test", tex: r`f'(c)=0,\ f''(c)<0\Rightarrow\text{rel. max};\quad f'(c)=0,\ f''(c)>0\Rightarrow\text{rel. min}` },
      ],
      hinhHoc: r`Concave up holds water like a cup; concave down spills it like a cap. Tangent lines lie below a concave-up graph and above a concave-down one.`,
      loiSai: [
        { sai: r`Calling every zero of $f''$ an inflection point.`, dung: r`$f''$ must change sign there.` },
        { sai: r`Reading the graph of $f'$ as if it were the graph of $f$.`, dung: r`Check which function the graph shows before answering.` },
      ],
    },
    {
      id: "5-3", tieuDe: "Optimization", chuDe: "5.10–5.12", hinh: "mvt",
      doan: [
        r`Write the quantity to optimize as a function of one variable, using any constraint to remove the others. State the domain.`,
        r`Find the critical points in the domain, then justify the extremum: a sign chart of the derivative, the second derivative test, or the candidates test on a closed interval.`,
      ],
      congThuc: [
        { ten: "The recipe", tex: r`Q(x)\ \to\ Q'(x)=0\ \to\ \text{justify}\ \to\ \text{answer the question asked}` },
      ],
      hinhHoc: r`The best design sits at the top of the hill, where the graph of the quantity has a horizontal tangent and turns from rising to falling.`,
      loiSai: [
        { sai: r`Finding the $x$ that maximizes but not the maximum value asked for.`, dung: r`Reread the question: is it the input or the output?` },
        { sai: r`Skipping the justification.`, dung: r`Show why the critical point gives the max or min.` },
      ],
    },
  ],
  6: [
    {
      id: "6-1", tieuDe: "Riemann sums and the definite integral", chuDe: "6.1–6.3", hinh: "riemann",
      doan: [
        r`Accumulated change is rate times time, added over small pieces. A Riemann sum adds rectangles; the trapezoidal sum adds trapezoids. Widths can differ from one subinterval to the next.`,
        r`The definite integral is the limit of Riemann sums as the widths shrink to zero. It measures signed area: regions below the axis count as negative.`,
        r`For a function that is increasing on the interval, a left sum underestimates and a right sum overestimates.`,
      ],
      congThuc: [
        { ten: "Definite integral", tex: r`\int_a^bf(x)\,dx=\lim_{n\to\infty}\sum_{i=1}^{n}f(x_i^*)\,\Delta x,\qquad \Delta x=\frac{b-a}{n}` },
        { ten: "Trapezoidal sum", tex: r`T=\sum \frac{f(x_{i-1})+f(x_i)}{2}\,\Delta x_i` },
      ],
      hinhHoc: r`Each rectangle's area is a little piece of accumulation. More, thinner rectangles hug the curve tighter; in the limit the error disappears.`,
      loiSai: [
        { sai: r`Using equal widths when the table's intervals are unequal.`, dung: r`Multiply each height by its own width.` },
        { sai: r`Treating an integral of a rate as the rate.`, dung: r`The integral of a rate is an amount of change, with units of amount.` },
      ],
    },
    {
      id: "6-2", tieuDe: "The Fundamental Theorem of Calculus", chuDe: "6.4–6.7", hinh: "tich-luy",
      doan: [
        r`Part 1: the accumulation function $g(x)=\int_a^xf(t)\,dt$ has derivative $f(x)$. With a variable upper limit $u(x)$, multiply by $u'(x)$.`,
        r`Part 2: to evaluate $\int_a^bf(x)\,dx$, find any antiderivative $F$ and compute $F(b)-F(a)$.`,
        r`The net change theorem: $f(b)=f(a)+\int_a^bf'(x)\,dx$. It is the most used idea on the free-response section.`,
      ],
      congThuc: [
        { ten: "FTC part 1", tex: r`\frac{d}{dx}\int_a^{u(x)}f(t)\,dt=f(u(x))\,u'(x)` },
        { ten: "FTC part 2", tex: r`\int_a^bf(x)\,dx=F(b)-F(a),\quad F'=f` },
        { ten: "Net change", tex: r`f(b)=f(a)+\int_a^bf'(x)\,dx` },
        { ten: "Properties", tex: r`\int_a^b f=\int_a^c f+\int_c^b f,\qquad \int_a^b f=-\int_b^a f` },
      ],
      hinhHoc: r`Sweep a vertical line from $a$ to $x$: the area collected so far is $g(x)$, and it grows at a rate equal to the height of the curve at the moving edge.`,
      loiSai: [
        { sai: r`Forgetting the chain rule factor when the upper limit is $x^2$.`, dung: r`Multiply by $\frac{d}{dx}(x^2)=2x$.` },
        { sai: r`Omitting the initial value: $f(b)=\int_a^bf'(x)\,dx$.`, dung: r`$f(b)=f(a)+\int_a^bf'(x)\,dx$.` },
      ],
    },
    {
      id: "6-3", tieuDe: "Antiderivatives and substitution", chuDe: "6.8–6.14", hinh: "tich-luy",
      doan: [
        r`Antidifferentiation reverses the derivative rules. Indefinite integrals need $+C$; definite integrals do not.`,
        r`Substitution reverses the chain rule. Choose $u$ as an inner function whose derivative also appears, up to a constant. For a definite integral, change the limits to $u$-values or switch back to $x$ before evaluating.`,
        r`Improper fractions call for long division first; quadratic denominators may need completing the square to reach an arctangent.`,
      ],
      congThuc: [
        { ten: "Basic antiderivatives", tex: r`\int x^n\,dx=\frac{x^{n+1}}{n+1}+C\ (n\ne-1),\quad \int\frac1x\,dx=\ln|x|+C,\quad \int e^x\,dx=e^x+C` },
        { ten: "Substitution", tex: r`\int f(g(x))\,g'(x)\,dx=\int f(u)\,du,\quad u=g(x)` },
        { ten: "Arctangent form", tex: r`\int\frac{dx}{a^2+x^2}=\frac1a\arctan\frac xa+C` },
      ],
      hinhHoc: r`All antiderivatives of $f$ are vertical shifts of one another: the same slopes at every $x$, different starting heights. That is what $+C$ records.`,
      loiSai: [
        { sai: r`Leaving off $+C$.`, dung: r`Every indefinite integral ends with $+C$.` },
        { sai: r`Keeping the old $x$-limits after substituting $u$.`, dung: r`Change the limits to $u(a)$ and $u(b)$.` },
      ],
    },
  ],
  7: [
    {
      id: "7-1", tieuDe: "Slope fields and verifying solutions", chuDe: "7.1–7.4", hinh: "truong-huong",
      doan: [
        r`A differential equation states a rule for the slope. To verify a proposed solution, differentiate it and substitute into both sides.`,
        r`A slope field draws a short segment with that slope at each grid point. A solution curve follows the segments like a leaf on a current.`,
      ],
      congThuc: [
        { ten: "Reading a slope field", tex: r`\frac{dy}{dx}=F(x,y):\ \text{slope at }(x_0,y_0)=F(x_0,y_0)` },
      ],
      hinhHoc: r`Where the formula gives zero the segments are flat; where it depends only on $x$, every column has the same slope.`,
      loiSai: [
        { sai: r`Drawing segments with the slope at only a few points or with the wrong sign.`, dung: r`Compute $F(x,y)$ at every requested point.` },
      ],
    },
    {
      id: "7-2", tieuDe: "Separation of variables and exponential models", chuDe: "7.6–7.8", hinh: "tang-truong",
      doan: [
        r`Separate: move every $y$ to the $dy$ side and every $x$ to the $dx$ side, integrate both sides, add $+C$ right away, use the initial condition to find $C$, then solve for $y$.`,
        r`The model $\frac{dy}{dt}=ky$ means the rate is proportional to the amount. Its solutions are $y=y_0e^{kt}$: growth when $k>0$, decay when $k<0$.`,
      ],
      congThuc: [
        { ten: "Separation", tex: r`\frac{dy}{dx}=g(x)h(y)\ \Rightarrow\ \int\frac{dy}{h(y)}=\int g(x)\,dx` },
        { ten: "Exponential model", tex: r`\frac{dy}{dt}=ky\ \Rightarrow\ y=y_0e^{kt}` },
      ],
      hinhHoc: r`The bigger the population, the steeper its curve: exponential growth bends upward because its slope is its own height times $k$.`,
      loiSai: [
        { sai: r`Adding $+C$ only after solving for $y$.`, dung: r`Add it when you integrate; it becomes a multiplier after exponentiating.` },
        { sai: r`Not separating before integrating.`, dung: r`Earning the separation point requires every $y$ on one side.` },
      ],
    },
  ],
  8: [
    {
      id: "8-1", tieuDe: "Average value, motion and accumulation", chuDe: "8.1–8.3", hinh: "trung-binh",
      doan: [
        r`Average value of $f$ on $[a,b]$ is the integral divided by the length. It is the height of the rectangle with the same area as the region under $f$.`,
        r`Displacement is $\int v\,dt$; total distance is $\int|v|\,dt$. Position at time $b$ is the starting position plus the displacement.`,
        r`For rates in and out, the amount at time $t$ is the initial amount plus the integral of (rate in minus rate out).`,
      ],
      congThuc: [
        { ten: "Average value", tex: r`f_{\text{avg}}=\frac{1}{b-a}\int_a^bf(x)\,dx` },
        { ten: "Distance and position", tex: r`\text{distance}=\int_a^b|v(t)|\,dt,\qquad x(b)=x(a)+\int_a^bv(t)\,dt` },
      ],
      hinhHoc: r`Pour the region under the curve into a rectangle over $[a,b]$; the water level is the average value.`,
      loiSai: [
        { sai: r`Integrating $v$ to get total distance when $v$ changes sign.`, dung: r`Integrate $|v|$, or split at the sign changes.` },
        { sai: r`Averaging the endpoint values of $f$.`, dung: r`Use the integral formula for average value.` },
      ],
    },
    {
      id: "8-2", tieuDe: "Area between curves", chuDe: "8.4–8.6", hinh: "dien-tich-giua",
      doan: [
        r`Area is the integral of top minus bottom over the $x$-interval, or right minus left over the $y$-interval. Find intersections first; if the curves cross, split the integral.`,
      ],
      congThuc: [
        { ten: "Area", tex: r`A=\int_a^b\big(f(x)-g(x)\big)\,dx\ \ (f\ge g),\qquad A=\int_c^d\big(x_R(y)-x_L(y)\big)\,dy` },
      ],
      hinhHoc: r`Each thin vertical strip has height top minus bottom and width $dx$; the integral adds the strips.`,
      loiSai: [
        { sai: r`Subtracting in the wrong order and getting a negative area.`, dung: r`Check which curve is on top on each interval.` },
      ],
    },
    {
      id: "8-3", tieuDe: "Volumes: cross sections, discs and washers", chuDe: "8.7–8.12", hinh: "dia",
      doan: [
        r`Volume is the integral of cross-sectional area. For known cross sections, write the side or diameter as the distance across the base region and use the shape's area formula.`,
        r`Revolving around an axis gives circular slices: discs of area $\pi R^2$, or washers of area $\pi(R^2-r^2)$. Radii are distances from the axis of rotation, so revolving around $y=k$ shifts them by $k$.`,
      ],
      congThuc: [
        { ten: "Cross sections", tex: r`V=\int_a^bA(x)\,dx;\ \ \text{square: }s^2,\ \ \text{semicircle: }\tfrac{\pi}{8}d^2,\ \ \text{equilateral triangle: }\tfrac{\sqrt3}{4}s^2` },
        { ten: "Washers", tex: r`V=\pi\int_a^b\big(R(x)^2-r(x)^2\big)\,dx` },
      ],
      hinhHoc: r`Slice the solid like a loaf: each slice is a thin plate of area $A(x)$ and thickness $dx$. A washer is a disc with a hole where the inner curve sits.`,
      loiSai: [
        { sai: r`$\pi\int(R-r)^2\,dx$.`, dung: r`Square each radius separately: $\pi\int(R^2-r^2)\,dx$.` },
        { sai: r`Using $f(x)$ as the radius when revolving around $y=k$.`, dung: r`The radius is $|f(x)-k|$.` },
      ],
    },
  ],
};
