/**
 * TEMPLATE FOR A NEW PRACTICE TEST
 * ────────────────────────────────
 * 1. Copy this file to lib/content/tests/pt2.ts (any short id).
 * 2. Fill in the six question lists below:
 *      Reading & Writing: 27 questions in each of module1, module2Easier, module2Harder
 *      Math:              22 questions in each of module1, module2Easier, module2Harder
 * 3. Open lib/content/tests/index.ts, import the file and add it to REGISTERED_TESTS.
 * 4. Run `npm test`. It tells you exactly what is wrong if a list has the wrong size,
 *    an id is used twice, or a question is in the wrong section.
 *
 * Question ids must be unique across ALL tests: prefix them with the test id (pt2-rw1-01 …).
 *
 * mc(id, domain, skill, difficulty, passage, prompt, [A, B, C, D], correctIndex, explanation)
 *    correctIndex: 0 = A, 1 = B, 2 = C, 3 = D. Use undefined for passage if there is none.
 * spr(id, domain, skill, difficulty, prompt, [accepted answers], explanation)
 *    Student-produced (grid-in) math answer; "3/4" also accepts 0.75 and .75 automatically.
 *
 * Domains — R&W: "craft-structure" | "information-ideas" | "conventions" | "expression-ideas"
 *           Math: "algebra" | "advanced-math" | "data-analysis" | "geometry-trig"
 * Difficulty: "easy" | "medium" | "hard"
 * BLANK inserts the ______ blank used in fill-in questions.
 */
import { defineTest } from "../define";
import { BLANK, mc, spr } from "../helpers";
import type { Question } from "../../types";

const RW_MODULE_1: Question[] = [
  mc("pt2-rw1-01", "craft-structure", "Words in Context", "easy",
    `The scientist’s notes were so ${BLANK} that anyone could repeat her experiment.`,
    "Which choice completes the text with the most logical and precise word or phrase?",
    ["detailed", "brief", "careless", "secret"], 0,
    "Notes that let anyone repeat the experiment must be complete — “detailed.”"),
  // …26 more Reading & Writing questions
];
const RW_MODULE_2_EASIER: Question[] = [/* 27 questions */];
const RW_MODULE_2_HARDER: Question[] = [/* 27 questions */];

const MATH_MODULE_1: Question[] = [
  spr("pt2-m1-01", "algebra", "Linear equations in one variable", "easy",
    "If 2x + 3 = 11, what is the value of x?", ["4"],
    "Subtract 3: 2x = 8. Divide by 2: x = 4."),
  // …21 more Math questions
];
const MATH_MODULE_2_EASIER: Question[] = [/* 22 questions */];
const MATH_MODULE_2_HARDER: Question[] = [/* 22 questions */];

export default defineTest({
  id: "pt2",
  title: "Practice Test 2",
  rw: { module1: RW_MODULE_1, module2Easier: RW_MODULE_2_EASIER, module2Harder: RW_MODULE_2_HARDER },
  math: { module1: MATH_MODULE_1, module2Easier: MATH_MODULE_2_EASIER, module2Harder: MATH_MODULE_2_HARDER },
  // Optional: share of Module 1 correct needed for the harder Module 2 (default 0.6)
  // routingThreshold: 0.6,
  // Optional: highest section score on the easier route (default 650)
  // easierCap: 650,
});
