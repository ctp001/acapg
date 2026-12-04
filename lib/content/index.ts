import type { Domain, PracticeTest, Question, Section } from "../types";
import { RW1 } from "./rw1";
import { RW2 } from "./rw2";
import { M1, M2 } from "./math";

export const QUESTIONS: Question[] = [...RW1, ...RW2, ...M1, ...M2];
export const QUESTION_MAP = new Map(QUESTIONS.map((q) => [q.id, q]));

export const PRACTICE_TESTS: PracticeTest[] = [
  {
    id: "pt1",
    title: "Practice Test 1",
    description: "Full-length digital SAT: 2 Reading & Writing modules and 2 Math modules.",
    modules: [
      { id: "pt1-rw1", title: "Reading and Writing · Module 1", section: "rw", number: 1, minutes: 32, questionIds: RW1.map((q) => q.id) },
      { id: "pt1-rw2", title: "Reading and Writing · Module 2", section: "rw", number: 2, minutes: 32, questionIds: RW2.map((q) => q.id) },
      { id: "pt1-m1", title: "Math · Module 1", section: "math", number: 1, minutes: 35, questionIds: M1.map((q) => q.id) },
      { id: "pt1-m2", title: "Math · Module 2", section: "math", number: 2, minutes: 35, questionIds: M2.map((q) => q.id) },
    ],
  },
];

export const ALL_MODULES = PRACTICE_TESTS.flatMap((t) => t.modules.map((m) => ({ ...m, testId: t.id, testTitle: t.title })));

export const SECTION_LABEL: Record<Section, string> = { rw: "Reading & Writing", math: "Math" };

export const DOMAINS: { id: Domain; section: Section; label: string; description: string }[] = [
  { id: "craft-structure", section: "rw", label: "Craft and Structure", description: "Words in context, text structure and purpose, cross-text connections." },
  { id: "information-ideas", section: "rw", label: "Information and Ideas", description: "Central ideas, command of evidence, inferences." },
  { id: "conventions", section: "rw", label: "Standard English Conventions", description: "Sentence boundaries, agreement, verb forms, modifiers." },
  { id: "expression-ideas", section: "rw", label: "Expression of Ideas", description: "Transitions and rhetorical synthesis." },
  { id: "algebra", section: "math", label: "Algebra", description: "Linear equations, inequalities, functions and systems." },
  { id: "advanced-math", section: "math", label: "Advanced Math", description: "Quadratics, exponentials, polynomials and equivalent expressions." },
  { id: "data-analysis", section: "math", label: "Problem-Solving and Data Analysis", description: "Ratios, percentages, statistics and probability." },
  { id: "geometry-trig", section: "math", label: "Geometry and Trigonometry", description: "Area, volume, circles, triangles and trigonometry." },
];

export const DOMAIN_LABEL = Object.fromEntries(DOMAINS.map((d) => [d.id, d.label])) as Record<Domain, string>;

export function questionsFor(ids: string[]): Question[] {
  return ids.map((id) => QUESTION_MAP.get(id)).filter((q): q is Question => !!q);
}

/** Normalise a grid-in answer: trims, removes spaces/commas, evaluates simple fractions. */
export function normaliseGridIn(v: string): number | null {
  const s = v.replace(/[\s,]/g, "").replace(/−/g, "-");
  if (!s) return null;
  const frac = s.match(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);
  if (frac) {
    const d = Number(frac[2]);
    return d === 0 ? null : Number(frac[1]) / d;
  }
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

export function isCorrect(q: Question, given: string | undefined): boolean {
  if (given === undefined || given === "") return false;
  if (q.type === "mcq") return Number(given) === q.answer;
  const g = normaliseGridIn(given);
  if (g === null) return false;
  return q.answers.some((a) => {
    const n = normaliseGridIn(a);
    return n !== null && Math.abs(n - g) < 1e-4;
  });
}
