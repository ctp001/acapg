export type Section = "rw" | "math";

export type Domain =
  | "information-ideas"
  | "craft-structure"
  | "expression-ideas"
  | "conventions"
  | "algebra"
  | "advanced-math"
  | "data-analysis"
  | "geometry-trig";

export type Difficulty = "easy" | "medium" | "hard";

interface QuestionBase {
  id: string;
  section: Section;
  domain: Domain;
  skill: string;
  difficulty: Difficulty;
  /**
   * Optional passage shown on the left (R&W) or above (math).
   * Lines starting with "| " form a table (cells separated by " | ", first row is the header).
   * Wrap text in [u]…[/u] to underline it.
   */
  passage?: string;
  /** Optional figure (graph, chart, diagram), a path under /public, e.g. "figures/pt2-m1-12.png" */
  image?: string;
  prompt: string;
  explanation: string;
}

export interface MultipleChoiceQuestion extends QuestionBase {
  type: "mcq";
  choices: [string, string, string, string];
  /** index 0–3 */
  answer: number;
}

export interface GridInQuestion extends QuestionBase {
  type: "spr";
  /** Accepted answers as strings, compared after normalisation (e.g. "3/4", ".75", "0.75") */
  answers: string[];
}

export type Question = MultipleChoiceQuestion | GridInQuestion;

export type ModuleStage = "m1" | "m2-easier" | "m2-harder";

export interface ModuleDef {
  id: string;
  title: string;
  section: Section;
  /** 1 or 2 */
  number: 1 | 2;
  stage: ModuleStage;
  minutes: number;
  questionIds: string[];
}

export interface SectionModules {
  m1: ModuleDef;
  easier: ModuleDef;
  harder: ModuleDef;
}

export interface PracticeTest {
  id: string;
  title: string;
  description: string;
  /**
   * Adaptive routing, like the real digital SAT: after Module 1, students who
   * answer at least `threshold` of it correctly get the harder Module 2.
   * The College Board does not publish its routing rule, so this is an
   * adjustable approximation.
   */
  routing: { threshold: number; easierCap: number };
  sections: Record<Section, SectionModules>;
}

/* ───── User data ───── */

export type AttemptKind = "full" | "module" | "set" | "continuous";

export interface ModuleResult {
  moduleId: string;
  stage?: ModuleStage;
  correct: number;
  total: number;
  /** seconds actually used */
  secondsUsed: number;
  secondsLimit: number;
}

export interface Attempt {
  id: string;
  userId: string;
  kind: AttemptKind;
  refId: string;
  title: string;
  startedAt: string;
  completedAt: string;
  /** All questions in the session, in order */
  questionIds: string[];
  /** questionId → given answer (choice index as string, or grid-in text) */
  answers: Record<string, string>;
  /** questionId → seconds spent */
  times: Record<string, number>;
  modules: ModuleResult[];
  correct: number;
  total: number;
  rwScore: number | null;
  mathScore: number | null;
  totalScore: number | null;
}

export interface Profile {
  id: string;
  email: string;
  fullName: string;
  targetScore: number | null;
  testDate: string | null;
}

export type VocabStatus = "new" | "learning" | "mastered";
