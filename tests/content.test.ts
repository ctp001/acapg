import { describe, expect, it } from "vitest";
import { PRACTICE_TESTS, QUESTIONS, QUESTION_MAP, isCorrect, normaliseGridIn } from "@/lib/content";
import { chooseRoute, estimateSectionScore, scoreFullTest } from "@/lib/scoring/score";
import { allModulesOf, defineTest } from "@/lib/content/define";
import { resolveSession } from "@/lib/session";
import { VOCAB } from "@/lib/content/vocab";
import { COURSE } from "@/lib/content/learn";

describe("question bank", () => {
  it("has the digital SAT module sizes", () => {
    const t = PRACTICE_TESTS[0];
    expect(allModulesOf(t).map((m) => m.questionIds.length)).toEqual([27, 27, 27, 22, 22, 22]);
    expect(allModulesOf(t).map((m) => m.minutes)).toEqual([32, 32, 32, 35, 35, 35]);
    expect(allModulesOf(t).map((m) => m.stage)).toEqual(["m1", "m2-easier", "m2-harder", "m1", "m2-easier", "m2-harder"]);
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
    for (const m of allModulesOf(PRACTICE_TESTS[0])) for (const id of m.questionIds) expect(QUESTION_MAP.get(id)!.section).toBe(m.section);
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
  it("module 2 (easier)", () => {
    expect(key("m2e-01")).toBe(String(12 + 8));
    expect(key("m2e-02")).toBe(String(28 / 4));
    expect(key("m2e-03")).toBe(`$${40 * 0.75}`);
    expect(key("m2e-04")).toBe(String(5 * 3 + 2));
    expect(key("m2e-05")).toBe(String(150 / 3));
    expect(key("m2e-06")).toBe(String(4 * 7));
    expect(key("m2e-07")).toBe(`(1, ${3 * 1 - 1})`);
    expect(key("m2e-11")).toBe(String(180 - 50 - 60));
    expect(key("m2e-13")).toBe(String(9 / 3));
    expect(key("m2e-14")).toBe(String(5 ** 2 - 4));
    expect(key("m2e-17")).toBe(String(Math.sqrt(49)));
    expect(key("m2e-18")).toBe(`${(18 / 30) * 100}%`);
    expect(key("m2e-19")).toBe(String(2 * 2 ** 3));
    expect(key("m2e-20")).toBe(String(Math.sqrt(13 ** 2 - 5 ** 2)));
    expect(key("m2e-22")).toBe(String(4 * 3 * 2));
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
  const perfect = () => {
    const answers: Record<string, string> = {};
    for (const q of QUESTIONS) answers[q.id] = q.type === "mcq" ? String(q.answer) : q.answers[0];
    return answers;
  };
  it("harder route can reach 1600; easier route is capped", () => {
    const t = PRACTICE_TESTS[0];
    const { rw, math } = t.sections;
    expect(scoreFullTest(t, [rw.m1, rw.harder, math.m1, math.harder], perfect()).totalScore).toBe(1600);
    const easy = scoreFullTest(t, [rw.m1, rw.easier, math.m1, math.easier], perfect());
    expect(easy.rwScore).toBe(t.routing.easierCap);
    expect(easy.mathScore).toBe(t.routing.easierCap);
  });
  it("routing follows the Module 1 threshold", () => {
    expect(chooseRoute(17, 27, 0.6)).toBe("harder");
    expect(chooseRoute(16, 27, 0.6)).toBe("easier");
    expect(chooseRoute(0, 0, 0.6)).toBe("easier");
  });
  it("full-test session starts with Module 1 and two route placeholders", () => {
    const s = resolveSession(new URLSearchParams("test=pt1"))!;
    expect(s.modules.map((m) => m.id)).toEqual(["pt1-rw1", "route:rw", "pt1-m1", "route:math"]);
    expect(s.routes!["route:rw"].harder.id).toBe("pt1-rw2h");
    expect(s.routes!["route:math"].easier.id).toBe("pt1-m2e");
  });
  it("defineTest rejects a module with the wrong size", () => {
    const rw = QUESTIONS.filter((q) => q.section === "rw").slice(0, 27);
    const m = QUESTIONS.filter((q) => q.section === "math").slice(0, 22);
    expect(() => defineTest({ id: "bad", title: "Bad", rw: { module1: rw, module2Easier: rw, module2Harder: rw.slice(1) }, math: { module1: m, module2Easier: m, module2Harder: m } })).toThrow(/26 questions, expected 27/);
  });
});

describe("imported practice tests", () => {
  const byId = Object.fromEntries(PRACTICE_TESTS.map((t) => [t.id, t]));
  it("registers Practice Tests 2, 2B and 5 with the right module sizes and times", () => {
    expect(PRACTICE_TESTS.map((t) => t.id)).toEqual(["pt1", "pt2", "pt2b", "pt5", "usdec"]);
    const dec = allModulesOf(byId.usdec);
    expect(dec.map((m) => m.questionIds.length)).toEqual([27, 27, 27, 22, 22, 22]);
    expect(dec[1].questionIds).toEqual(dec[2].questionIds); // non-adaptive: same Module 2 on both routes
    expect(byId.usdec.routing).toEqual({ threshold: 0, easierCap: 800 });
    for (const id of ["pt2", "pt2b"]) expect(allModulesOf(byId[id]).map((m) => m.questionIds.length)).toEqual([27, 27, 27, 22, 22, 22]);
    const pt5 = allModulesOf(byId.pt5);
    expect(pt5.map((m) => m.questionIds.length)).toEqual([33, 27, 33, 27, 22, 27]);
    expect(pt5.map((m) => m.minutes)).toEqual([39, 32, 39, 43, 35, 43]);
  });
  it("every figure referenced by a question exists", async () => {
    const fs = await import("node:fs");
    for (const q of QUESTIONS) if (q.image) expect(fs.existsSync(`public/${q.image}`), q.id).toBe(true);
  });
  it("keeps the answer keys that were checked by hand", () => {
    const key = (id: string) => {
      const q = QUESTION_MAP.get(id)!;
      return q.type === "mcq" ? "ABCD"[q.answer] : q.answers[0];
    };
    expect(key("pt2-m1-05")).toBe("-24");
    expect(key("pt2-m2h-22")).toBe("-294");
    expect(key("pt2b-m2h-09")).toBe("2700");
    expect(key("pt5-m1-21")).toBe("336");
    expect(key("pt5-m1-27")).toBe("25");
    expect(key("pt5-m2h-27")).toBe("4176");
    expect(key("pt5-m2h-19")).toBe("D");
    expect(key("pt5-rw1-16")).toBe("B");
    expect(key("pt5-rw2h-14")).toBe("D");
    // US December: keys corrected from the source file
    expect(key("usdec-m1-12")).toBe("B"); // 3/252 of 1,260 = 15
    expect(key("usdec-m2-12")).toBe("C"); // 26 of 40 = 65%
    expect(key("usdec-m2-20")).toBe("C");
    expect(key("usdec-m2-22")).toBe("D");
    expect(key("usdec-rw1-13")).toBe("B"); // "one of their left legs"
  });
  it("underline markers are balanced and tables are well formed", () => {
    for (const q of QUESTIONS) {
      const p = q.passage ?? "";
      expect((p.match(/\[u\]/g) ?? []).length, q.id).toBe((p.match(/\[\/u\]/g) ?? []).length);
      const rows = p.split("\n").filter((l) => l.startsWith("| "));
      if (rows.length) for (const r of rows) expect(r.split(" | ").length, q.id).toBe(rows[0].split(" | ").length);
    }
  });
});
