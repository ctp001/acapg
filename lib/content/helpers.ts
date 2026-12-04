import type { Difficulty, Domain, GridInQuestion, MultipleChoiceQuestion } from "../types";

export function mc(
  id: string,
  domain: Domain,
  skill: string,
  difficulty: Difficulty,
  passage: string | undefined,
  prompt: string,
  choices: [string, string, string, string],
  answer: number,
  explanation: string,
): MultipleChoiceQuestion {
  const section = ["algebra", "advanced-math", "data-analysis", "geometry-trig"].includes(domain) ? "math" : "rw";
  return { id, type: "mcq", section, domain, skill, difficulty, passage, prompt, choices, answer, explanation };
}

export function spr(
  id: string,
  domain: Domain,
  skill: string,
  difficulty: Difficulty,
  prompt: string,
  answers: string[],
  explanation: string,
  passage?: string,
): GridInQuestion {
  return { id, type: "spr", section: "math", domain, skill, difficulty, passage, prompt, answers, explanation };
}

export const BLANK = "______";
