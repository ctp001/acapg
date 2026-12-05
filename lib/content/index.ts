import type { Domain, PracticeTest, Question, Section } from "../types";
import { REGISTERED_TESTS } from "./tests";
import { allModulesOf } from "./define";

export const QUESTIONS: Question[] = REGISTERED_TESTS.flatMap((t) => t.questions);
export const QUESTION_MAP = new Map(QUESTIONS.map((q) => [q.id, q]));
if (QUESTION_MAP.size !== QUESTIONS.length) {
  const seen = new Set<string>();
  const dup = QUESTIONS.find((q) => (seen.has(q.id) ? true : (seen.add(q.id), false)));
  throw new Error(`Duplicate question id: ${dup?.id}. Every question id must be unique across all tests.`);
}

export const PRACTICE_TESTS: PracticeTest[] = REGISTERED_TESTS.map((t) => t.test);

export const ALL_MODULES = PRACTICE_TESTS.flatMap((t) => allModulesOf(t).map((m) => ({ ...m, testId: t.id, testTitle: t.title })));

/** Modules to list for separate practice: a non-adaptive test's "easier" route is the same Module 2, so it is listed once. */
export const LISTED_MODULES = ALL_MODULES.filter((m) => !(m.stage === "m2-easier" && PRACTICE_TESTS.find((t) => t.id === m.testId)?.routing.threshold === 0));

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
