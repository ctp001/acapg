import type { Attempt, Domain, Question } from "./types";
import { ALL_MODULES, DOMAINS, QUESTION_MAP, isCorrect } from "./content";
import { VOCAB } from "./content/vocab";
import type { VocabStatus } from "./types";

export const DAY = 86_400_000;

const idsOf = (a: Attempt) => (a.questionIds?.length ? a.questionIds : Object.keys(a.answers));

export function fullTests(attempts: Attempt[]): Attempt[] {
  return attempts.filter((a) => a.kind === "full" && a.totalScore !== null).sort((a, b) => a.completedAt.localeCompare(b.completedAt));
}

export function moduleAttempts(attempts: Attempt[]): Attempt[] {
  return attempts.filter((a) => a.kind === "module").sort((a, b) => a.completedAt.localeCompare(b.completedAt));
}

export function withinDays(a: Attempt, days: number, now = Date.now()): boolean {
  return now - new Date(a.completedAt).getTime() <= days * DAY;
}

export function best(attempts: Attempt[], key: "totalScore" | "rwScore" | "mathScore"): number | null {
  const v = attempts.map((a) => a[key]).filter((x): x is number => x !== null);
  return v.length ? Math.max(...v) : null;
}

/** Monday 00:00 local time of the current week */
export function startOfWeek(now = new Date()): Date {
  const d = new Date(now);
  const day = (d.getDay() + 6) % 7;
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - day);
  return d;
}

export interface PlanStep {
  id: string;
  title: string;
  detail: string;
  href: string;
  done: boolean;
  progress: string;
}

export function weeklyPlan(attempts: Attempt[], vocab: Record<string, VocabStatus>): PlanStep[] {
  const since = startOfWeek().getTime();
  const week = attempts.filter((a) => new Date(a.completedAt).getTime() >= since);
  const timed = week.filter((a) => a.kind === "full" || a.kind === "module").length;
  const sets = week.filter((a) => a.kind === "set" && !a.refId.startsWith("lesson:")).length;
  const lessons = week.filter((a) => a.kind === "set" && a.refId.startsWith("lesson:")).length;
  const cont = week.filter((a) => a.kind === "continuous").reduce((s, a) => s + a.total, 0);
  const words = VOCAB.filter((w) => vocab[w.word] && vocab[w.word] !== "new").length;
  return [
    { id: "timed", title: "Take a timed module or full test", detail: "Builds pacing under real test conditions.", href: "/sat/practice-modules/", done: timed >= 1, progress: `${Math.min(timed, 1)}/1` },
    { id: "lesson", title: "Complete a course lesson", detail: "Read a lesson and finish its practice.", href: "/sat/course/", done: lessons >= 1, progress: `${Math.min(lessons, 1)}/1` },
    { id: "sets", title: "Finish 2 problem sets", detail: "Target your weakest domains.", href: "/sat/problem-sets/", done: sets >= 2, progress: `${Math.min(sets, 2)}/2` },
    { id: "cont", title: "Answer 20 continuous-practice questions", detail: "Mixed questions, one at a time.", href: "/sat/continuous-practice/", done: cont >= 20, progress: `${Math.min(cont, 20)}/20` },
    { id: "vocab", title: "Learn 10 vocabulary words", detail: "Mark words as learning or mastered.", href: "/sat/vocabulary/", done: words >= 10, progress: `${Math.min(words, 10)}/10` },
  ];
}

export interface DomainStat {
  domain: Domain;
  label: string;
  section: "rw" | "math";
  correct: number;
  total: number;
}

export function domainStats(attempts: Attempt[]): DomainStat[] {
  const acc = new Map<Domain, { c: number; t: number }>();
  for (const a of attempts) {
    for (const qid of idsOf(a)) {
      const given = a.answers[qid];
      const q = QUESTION_MAP.get(qid);
      if (!q) continue;
      const cur = acc.get(q.domain) ?? { c: 0, t: 0 };
      cur.t += 1;
      if (isCorrect(q, given)) cur.c += 1;
      acc.set(q.domain, cur);
    }
  }
  return DOMAINS.map((d) => ({ domain: d.id, label: d.label, section: d.section, correct: acc.get(d.id)?.c ?? 0, total: acc.get(d.id)?.t ?? 0 }));
}

/** Questions answered incorrectly most recently, newest first */
export function missedQuestions(attempts: Attempt[]): Question[] {
  const latest = new Map<string, boolean>();
  for (const a of [...attempts].sort((x, y) => x.completedAt.localeCompare(y.completedAt))) {
    for (const qid of idsOf(a)) {
      const given = a.answers[qid];
      const q = QUESTION_MAP.get(qid);
      if (q) latest.set(qid, isCorrect(q, given));
    }
  }
  return [...latest.entries()].filter(([, ok]) => !ok).map(([id]) => QUESTION_MAP.get(id)!).reverse();
}

export function moduleTitle(id: string): string {
  return ALL_MODULES.find((m) => m.id === id)?.title ?? id;
}

export function fmtMinutes(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.round(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}
