import type { Attempt, ModuleDef, PracticeTest, Section } from "../types";
import { isCorrect, questionsFor } from "../content";

/**
 * ESTIMATED scaled score. The official SAT uses item-response-theory scoring
 * that depends on which questions are answered correctly and on the module
 * route. This app approximates it transparently:
 *   • harder Module 2 route: 200 + 600 × (share correct), so up to 800
 *   • easier Module 2 route: 200 + (easierCap − 200) × (share correct), so up to easierCap
 * rounded to the nearest 10. The UI always labels these numbers as estimates.
 */
export function estimateSectionScore(correct: number, total: number, cap = 800): number {
  if (total <= 0) return 200;
  const raw = 200 + (cap - 200) * (correct / total);
  return Math.max(200, Math.min(cap, Math.round(raw / 10) * 10));
}

/** Routing rule applied after Module 1 of a section. */
export function chooseRoute(correct: number, total: number, threshold: number): "easier" | "harder" {
  return total > 0 && correct / total >= threshold ? "harder" : "easier";
}

export function gradeModules(modules: ModuleDef[], answers: Record<string, string>) {
  return modules.map((m) => {
    const qs = questionsFor(m.questionIds);
    const correct = qs.filter((q) => isCorrect(q, answers[q.id])).length;
    return { module: m, correct, total: qs.length };
  });
}

/** Scores a full adaptive test from the modules the student actually took. */
export function scoreFullTest(test: PracticeTest, taken: ModuleDef[], answers: Record<string, string>) {
  const graded = gradeModules(taken, answers);
  const section = (s: Section) => {
    const g = graded.filter((x) => x.module.section === s);
    const c = g.reduce((a, x) => a + x.correct, 0);
    const t = g.reduce((a, x) => a + x.total, 0);
    const easier = g.some((x) => x.module.stage === "m2-easier");
    return estimateSectionScore(c, t, easier ? test.routing.easierCap : 800);
  };
  const rwScore = section("rw");
  const mathScore = section("math");
  return { rwScore, mathScore, totalScore: rwScore + mathScore, graded };
}

export function accuracy(a: Pick<Attempt, "correct" | "total">): number {
  return a.total ? a.correct / a.total : 0;
}
