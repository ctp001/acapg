import type { DonViCalc } from "./types";

// Tám Unit của AP Calculus AB theo Course and Exam Description; tỷ trọng đề thi lấy từ CED.
// `truoc`: các Unit cần nắm trước, dùng để vẽ bản đồ khái niệm (Unit 8 cũng dựa trên Unit 6; mũi tên cong vẽ riêng).
export const DON_VI_CALC: DonViCalc[] = [
  { so: 1, ten: "Limits and Continuity", tyTrong: "10–12%", truoc: [],
    tomLuoc: "What a function approaches, how to compute it, when a graph has no breaks, and the guarantees continuity gives.",
    chuDe: ["Limit notation and estimates from graphs and tables", "Limit laws and algebraic manipulation", "Squeeze theorem", "Types of discontinuity and continuity at a point", "Infinite limits and limits at infinity", "Intermediate Value Theorem"] },
  { so: 2, ten: "Differentiation: Definition and Fundamental Properties", tyTrong: "10–12%", truoc: [1],
    tomLuoc: "From average to instantaneous rate of change: the derivative as a limit, then the rules that make it fast.",
    chuDe: ["Average and instantaneous rate of change", "The derivative as a limit", "Differentiability and continuity", "Power, sum and constant multiple rules", "Derivatives of sin, cos, e^x and ln x", "Product and quotient rules", "Derivatives of tan, cot, sec, csc"] },
  { so: 3, ten: "Differentiation: Composite, Implicit, and Inverse Functions", tyTrong: "9–13%", truoc: [2],
    tomLuoc: "The chain rule and everything it unlocks: implicit curves, inverse functions, inverse trig and higher derivatives.",
    chuDe: ["The chain rule", "Implicit differentiation", "Derivatives of inverse functions", "Inverse trigonometric derivatives", "Higher-order derivatives"] },
  { so: 4, ten: "Contextual Applications of Differentiation", tyTrong: "10–15%", truoc: [3],
    tomLuoc: "The derivative read in context: motion, rates in science and economics, related rates, linear approximation and L'Hospital's rule.",
    chuDe: ["Meaning of the derivative in context", "Position, velocity, acceleration", "Related rates", "Local linearity and linearization", "L'Hospital's rule"] },
  { so: 5, ten: "Analytical Applications of Differentiation", tyTrong: "15–18%", truoc: [4],
    tomLuoc: "What f' and f'' say about the shape of f: the Mean Value Theorem, extrema, concavity and optimization.",
    chuDe: ["Mean Value Theorem and Extreme Value Theorem", "Increasing and decreasing intervals", "First derivative test", "Candidates test for absolute extrema", "Concavity and the second derivative test", "Connecting f, f' and f''", "Optimization", "Behavior of implicit relations"] },
  { so: 6, ten: "Integration and Accumulation of Change", tyTrong: "17–20%", truoc: [2],
    tomLuoc: "Accumulation as area: Riemann sums, the definite integral, both parts of the Fundamental Theorem, and antiderivatives by substitution.",
    chuDe: ["Accumulation of change", "Riemann and trapezoidal sums", "Definite integral notation", "Fundamental Theorem and accumulation functions", "Properties of definite integrals", "Antiderivatives and basic rules", "Substitution", "Long division and completing the square"] },
  { so: 7, ten: "Differential Equations", tyTrong: "6–12%", truoc: [6],
    tomLuoc: "Equations about rates: verifying solutions, reading slope fields, separation of variables and exponential models.",
    chuDe: ["Modeling with differential equations", "Verifying solutions", "Slope fields", "Separation of variables", "Particular solutions from initial conditions", "Exponential models"] },
  { so: 8, ten: "Applications of Integration", tyTrong: "10–15%", truoc: [],
    tomLuoc: "Integrals that measure: average value, motion, accumulation in context, area between curves and volumes.",
    chuDe: ["Average value of a function", "Motion with integrals", "Accumulation in applied contexts", "Area between curves", "Volumes with square, rectangle, triangle and semicircle cross sections", "Disc and washer methods"] },
];

export const donViCalc = (so: number) => DON_VI_CALC.find((d) => d.so === so);
