import type { Attempt, ModuleDef } from "../types";
import { isCorrect, questionsFor } from "../content";

/**
 * ESTIMATED scaled score. The official SAT uses item-response-theory scoring
 * that depends on which questions are answered correctly and on module
 * adaptivity. ScorePath does not have that model, so it maps the share of
 * correct answers linearly onto 200–800 and rounds to the nearest 10.
 * The UI always labels these numbers as estimates.
 */
export function estimateSectionScore(correct: number, total: number): number {
  if (total <= 0) return 200;
  const raw = 200 + 600 * (correct / total);
  return Math.max(200, Math.min(800, Math.round(raw / 10) * 10));
}

export function gradeModules(modules: ModuleDef[], answers: Record<string, string>) {
  return modules.map((m) => {
    const qs = questionsFor(m.questionIds);
    const correct = qs.filter((q) => isCorrect(q, answers[q.id])).length;
    return { module: m, correct, total: qs.length };
  });
}

export function scoreFullTest(modules: ModuleDef[], answers: Record<string, string>) {
  const graded = gradeModules(modules, answers);
  const sum = (s: "rw" | "math") => graded.filter((g) => g.module.section === s).reduce((a, g) => ({ c: a.c + g.correct, t: a.t + g.total }), { c: 0, t: 0 });
  const rw = sum("rw");
  const math = sum("math");
  const rwScore = estimateSectionScore(rw.c, rw.t);
  const mathScore = estimateSectionScore(math.c, math.t);
  return { rwScore, mathScore, totalScore: rwScore + mathScore, graded };
}

export function accuracy(a: Pick<Attempt, "correct" | "total">): number {
  return a.total ? a.correct / a.total : 0;
}
