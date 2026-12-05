import type { ModuleDef, ModuleStage, PracticeTest, Question, Section } from "../types";

export interface TestInput {
  /** Short unique id used in links, e.g. "pt2" */
  id: string;
  title: string;
  description?: string;
  /**
   * Leave out module2Easier to make a non-adaptive test: everyone takes the same Module 2
   * (given as module2Harder), and scores are not capped.
   */
  rw: { module1: Question[]; module2Easier?: Question[]; module2Harder: Question[] };
  math: { module1: Question[]; module2Easier?: Question[]; module2Harder: Question[] };
  /** Share of Module 1 that must be correct to get the harder Module 2 (default 0.6 = 60%) */
  routingThreshold?: number;
  /** Highest section score possible on the easier route (default 650) */
  easierCap?: number;
}

const SECTION_NAME: Record<Section, string> = { rw: "Reading and Writing", math: "Math" };
/** Digital SAT timing: 32 min for 27 R&W questions, 35 min for 22 Math questions. */
const MINUTES: Record<Section, number> = { rw: 32, math: 35 };
const SIZE: Record<Section, number> = { rw: 27, math: 22 };
/** Paper practice books add unscored pretest items (33 R&W / 27 Math per module, 39 / 43 minutes). */
const BOOK_SIZE: Record<Section, number> = { rw: 33, math: 27 };

function mod(testId: string, section: Section, stage: ModuleStage, qs: Question[], adaptive = true): ModuleDef {
  const suffix = stage === "m1" ? "1" : stage === "m2-easier" ? "2e" : "2h";
  const label = stage === "m1" ? "Module 1" : !adaptive ? "Module 2" : stage === "m2-easier" ? "Module 2 (Easier)" : "Module 2 (Harder)";
  return {
    id: `${testId}-${section === "rw" ? "rw" : "m"}${suffix}`,
    title: `${SECTION_NAME[section]} · ${label}`,
    section,
    number: stage === "m1" ? 1 : 2,
    stage,
    minutes: Math.round((qs.length * MINUTES[section]) / SIZE[section]),
    questionIds: qs.map((q) => q.id),
  };
}

/** Builds a practice test and checks its shape. Throws a readable error if something is off. */
export function defineTest(input: TestInput): { test: PracticeTest; questions: Question[] } {
  const problems: string[] = [];
  for (const section of ["rw", "math"] as const) {
    const s = input[section];
    for (const [k, qs] of Object.entries(s).filter(([, v]) => v) as [string, Question[]][]) {
      if (qs.length !== SIZE[section] && qs.length !== BOOK_SIZE[section])
        problems.push(`${input.id}: ${section}.${k} has ${qs.length} questions, expected ${SIZE[section]} (or ${BOOK_SIZE[section]} for a paper-book test)`);
      for (const q of qs) if (q.section !== section) problems.push(`${input.id}: ${q.id} is a ${q.section} question inside ${section}.${k}`);
    }
  }
  for (const section of ["rw", "math"] as const)
    if (input[section].module1.length !== input[section].module2Harder.length)
      problems.push(`${input.id}: ${section} Module 1 and Module 2 (Harder) must have the same number of questions`);
  const adaptive = !!(input.rw.module2Easier && input.math.module2Easier);
  if (!adaptive && (input.rw.module2Easier || input.math.module2Easier))
    problems.push(`${input.id}: give module2Easier for both sections, or for neither (non-adaptive test)`);
  if (problems.length) throw new Error(`Invalid test definition:\n${problems.join("\n")}`);
  const sec = (section: Section) => {
    const s = input[section];
    const harder = mod(input.id, section, "m2-harder", s.module2Harder, adaptive);
    // Non-adaptive: the "easier" route is the same Module 2, so routing never changes what is taken.
    const easier = adaptive ? mod(input.id, section, "m2-easier", s.module2Easier!) : { ...harder, id: harder.id.replace(/2h$/, "2e"), stage: "m2-easier" as const };
    return { m1: mod(input.id, section, "m1", s.module1, adaptive), easier, harder };
  };
  const test: PracticeTest = {
    id: input.id,
    title: input.title,
    description:
      input.description ??
      (adaptive
        ? "Full-length adaptive digital SAT: Module 2 of each section adapts to your Module 1 performance."
        : "Full-length digital SAT. Everyone takes the same Module 2 in each section."),
    routing: adaptive ? { threshold: input.routingThreshold ?? 0.6, easierCap: input.easierCap ?? 650 } : { threshold: 0, easierCap: 800 },
    sections: { rw: sec("rw"), math: sec("math") },
  };
  const questions = [input.rw, input.math].flatMap((s) => [...s.module1, ...(s.module2Easier ?? []), ...s.module2Harder]);
  return { test, questions };
}

export function allModulesOf(t: PracticeTest): ModuleDef[] {
  return (["rw", "math"] as const).flatMap((s) => [t.sections[s].m1, t.sections[s].easier, t.sections[s].harder]);
}
