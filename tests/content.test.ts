import { describe, expect, it } from "vitest";
import { PRACTICE_TESTS, QUESTIONS, QUESTION_MAP, isCorrect, normaliseGridIn } from "@/lib/content";
import { estimateSectionScore, scoreFullTest } from "@/lib/scoring/score";
import { VOCAB } from "@/lib/content/vocab";
import { COURSE } from "@/lib/content/learn";

describe("question bank", () => {
  it("has the digital SAT module sizes", () => {
    const t = PRACTICE_TESTS[0];
    expect(t.modules.map((m) => m.questionIds.length)).toEqual([27, 27, 22, 22]);
    expect(t.modules.map((m) => m.minutes)).toEqual([32, 32, 35, 35]);
  });
  it("has unique ids and valid answers", () => {
    expect(new Set(QUESTIONS.map((q) => q.id)).size).toBe(QUESTIONS.length);
    for (const q of QUESTIONS) {
      expect(q.explanation.length).toBeGreaterThan(10);
      if (q.type === "mcq") {
        expect(q.answer).toBeGreaterThanOrEqual(0);
        expect(q.answer).toBeLessThan(4);
        expect(new Set(q.choices).size).toBe(4);
      } else {
        expect(q.answers.length).toBeGreaterThan(0);
        q.answers.forEach((a) => expect(normaliseGridIn(a)).not.toBeNull());
      }
    }
  });
  it("R&W items are in R&W modules, math in math", () => {
    for (const m of PRACTICE_TESTS[0].modules) for (const id of m.questionIds) expect(QUESTION_MAP.get(id)!.section).toBe(m.section);
  });
  it("course lessons point at domains with questions", () => {
    for (const u of COURSE) for (const l of u.lessons) expect(QUESTIONS.some((q) => q.domain === l.domain)).toBe(true);
  });
  it("vocabulary words are unique", () => {
    expect(new Set(VOCAB.map((v) => v.word)).size).toBe(VOCAB.length);
  });
});

describe("math answer keys (recomputed)", () => {
  const key = (id: string) => {
    const q = QUESTION_MAP.get(id)!;
    return q.type === "mcq" ? q.choices[q.answer] : q.answers[0];
  };
  it("module 1", () => {
    expect(key("m1-01")).toBe(String((22 - 7) / 3));
    expect(key("m1-02")).toBe(String(2 * 4 - 3));
    expect(key("m1-03")).toBe(String((21 - 6 * 1.5) / 4));
    expect(key("m1-04")).toBe(String(0.4 * 250));
    expect(key("m1-05")).toBe(String((4 + 8 + 10 + 14) / 4));
    expect(key("m1-06")).toBe(String((10 - 2) / (5 - 1)));
    expect(key("m1-07")).toBe(String((10 + 4) / 2));
    expect(key("m1-09")).toBe(String(8 * 5));
    expect(key("m1-10").replace(",", "")).toBe(String(500 * 2 ** (9 / 3)));
    expect(key("m1-11")).toBe(String((9 / 3) * 2));
    expect(key("m1-12")).toBe(String((-3) ** 2 + 1));
    expect(key("m1-17")).toBe(String(2 + -5));
    expect(key("m1-18")).toBe(String(Math.hypot(6, 8)));
    expect(key("m1-20")).toBe(String(1.2 * 10 + 3));
    const a = [...Array(21).keys()].find((n) => 12 * n + 8 * (20 - n) === 200);
    expect(key("m1-21")).toBe(String(a));
  });
  it("module 2", () => {
    expect(key("m2-01")).toBe(String(18 / 2));
    expect(key("m2-02")).toBe(String(12 / 6));
    expect(key("m2-04")).toBe(String(-16 * 4 + 64 * 2));
    expect(key("m2-07")).toBe(`${((92 - 80) / 80) * 100}%`);
    expect(key("m2-08")).toBe(String(Math.sqrt(12 + 9 + 4)));
    expect(key("m2-09")).toBe(String((7 + 9) / 2));
    expect(key("m2-11")).toBe(String(Math.sqrt(64)));
    expect(key("m2-12")).toBe(String(Math.round((27 * 25) / 9)));
    expect(key("m2-14")).toBe(String((120 / 400) * 2000));
    expect(key("m2-17")).toBe(String(7 + -2));
    expect(key("m2-19")).toBe(String(300 * 27));
  });
});

describe("grading and scoring", () => {
  it("grid-in accepts equivalent forms", () => {
    const q = QUESTION_MAP.get("m1-14")!;
    for (const v of ["1/2", "0.5", ".5", " 2/4 "]) expect(isCorrect(q, v)).toBe(true);
    expect(isCorrect(q, "0.4")).toBe(false);
    expect(isCorrect(QUESTION_MAP.get("m1-17")!, "−3")).toBe(true);
    expect(isCorrect(QUESTION_MAP.get("m2-19")!, "8,100")).toBe(true);
  });
  it("estimated section scores span 200–800", () => {
    expect(estimateSectionScore(0, 54)).toBe(200);
    expect(estimateSectionScore(54, 54)).toBe(800);
    expect(estimateSectionScore(27, 54)).toBe(500);
  });
  it("perfect answers give 1600", () => {
    const answers: Record<string, string> = {};
    for (const q of QUESTIONS) answers[q.id] = q.type === "mcq" ? String(q.answer) : q.answers[0];
    expect(scoreFullTest(PRACTICE_TESTS[0].modules, answers).totalScore).toBe(1600);
  });
});
