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
  /** Optional passage or figure description shown on the left (R&W) or above (math) */
  passage?: string;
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

export interface ModuleDef {
  id: string;
  title: string;
  section: Section;
  /** 1 or 2 */
  number: 1 | 2;
  minutes: number;
  questionIds: string[];
}

export interface PracticeTest {
  id: string;
  title: string;
  description: string;
  modules: ModuleDef[];
}

/* ───── User data ───── */

export type AttemptKind = "full" | "module" | "set" | "continuous";

export interface ModuleResult {
  moduleId: string;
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
