import { t as tr } from "./i18n";
import type { AttemptKind, Domain, ModuleDef, Question } from "./types";
import { ALL_MODULES, DOMAIN_LABEL, PRACTICE_TESTS, QUESTIONS, QUESTION_MAP } from "./content";
import { COURSE } from "./content/learn";

export interface SessionSpec {
  kind: AttemptKind;
  refId: string;
  title: string;
  modules: ModuleDef[];
  /** Timed like the real test (countdown, no answers shown until the end) */
  timed: boolean;
  /** Adaptive full tests: placeholder module id → the two Module 2 options */
  routes?: Record<string, { easier: ModuleDef; harder: ModuleDef; threshold: number }>;
  testId?: string;
}

/** Placeholder replaced by the easier or harder Module 2 once Module 1 is finished. */
export function routePlaceholder(section: "rw" | "math"): ModuleDef {
  return { id: `route:${section}`, title: section === "rw" ? "Reading and Writing · Module 2" : "Math · Module 2", section, number: 2, stage: "m2-harder", minutes: section === "rw" ? 32 : 35, questionIds: [] };
}

export type SetLevel = "foundation" | "challenge" | "mixed";

export function setQuestions(domain: Domain, level: SetLevel): Question[] {
  const qs = QUESTIONS.filter((q) => q.domain === domain);
  if (level === "foundation") return qs.filter((q) => q.difficulty !== "hard");
  if (level === "challenge") return qs.filter((q) => q.difficulty !== "easy");
  return qs;
}

export const SET_LEVEL_LABEL: Record<SetLevel, string> = { foundation: "Foundations", challenge: "Challenge", mixed: "Full review" };

function untimedModule(id: string, title: string, section: "rw" | "math", qs: Question[]): ModuleDef {
  return { id, title, section, number: 1, stage: "m1", minutes: 0, questionIds: qs.map((q) => q.id) };
}

/** Resolves a test-session query string into the modules to run. */
export function resolveSession(params: URLSearchParams, savedIds: string[] = [], missedIds: string[] = []): SessionSpec | null {
  const test = params.get("test");
  if (test) {
    const t = PRACTICE_TESTS.find((x) => x.id === test);
    if (!t) return null;
    const { rw, math } = t.sections;
    return {
      kind: "full",
      refId: t.id,
      testId: t.id,
      title: tr(t.title),
      timed: true,
      modules: [rw.m1, routePlaceholder("rw"), math.m1, routePlaceholder("math")],
      routes: {
        "route:rw": { easier: rw.easier, harder: rw.harder, threshold: t.routing.threshold },
        "route:math": { easier: math.easier, harder: math.harder, threshold: t.routing.threshold },
      },
    };
  }
  const mod = params.get("module");
  if (mod) {
    const m = ALL_MODULES.find((x) => x.id === mod);
    return m ? { kind: "module", refId: m.id, title: `${tr(m.testTitle)} · ${m.title}`, modules: [m], timed: true } : null;
  }
  const set = params.get("set");
  if (set) {
    const [domain, level] = set.split(":") as [Domain, SetLevel];
    if (!DOMAIN_LABEL[domain]) return null;
    const qs = setQuestions(domain, level ?? "mixed");
    const section = qs[0]?.section ?? "rw";
    const title = `${DOMAIN_LABEL[domain]} · ${SET_LEVEL_LABEL[level ?? "mixed"]}`;
    return { kind: "set", refId: `set:${domain}:${level}`, title, modules: [untimedModule(`set-${domain}`, title, section, qs)], timed: false };
  }
  const lesson = params.get("lesson");
  if (lesson) {
    const l = COURSE.flatMap((u) => u.lessons).find((x) => x.id === lesson);
    if (!l) return null;
    let qs = QUESTIONS.filter((q) => q.domain === l.domain && (!l.skill || q.skill === l.skill));
    if (qs.length < 3) qs = QUESTIONS.filter((q) => q.domain === l.domain);
    qs = qs.slice(0, 6);
    return { kind: "set", refId: `lesson:${l.id}`, title: `Lesson practice · ${l.title}`, modules: [untimedModule(`lesson-${l.id}`, l.title, qs[0].section, qs)], timed: false };
  }
  if (params.get("saved")) {
    const qs = savedIds.map((id) => QUESTION_MAP.get(id)).filter((q): q is Question => !!q);
    if (!qs.length) return null;
    return { kind: "set", refId: "saved", title: "Saved questions", modules: [untimedModule("saved", "Saved questions", qs[0].section, qs)], timed: false };
  }
  if (params.get("missed")) {
    const qs = missedIds.map((id) => QUESTION_MAP.get(id)).filter((q): q is Question => !!q).slice(0, 20);
    if (!qs.length) return null;
    return { kind: "set", refId: "missed", title: "Review missed questions", modules: [untimedModule("missed", "Missed questions", qs[0].section, qs)], timed: false };
  }
  return null;
}
