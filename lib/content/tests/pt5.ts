import { defineTest } from "../define";
import { RW1, RW2E, RW2H, M1, M2E, M2H } from "../imported/pt5";

export default defineTest({
  id: "pt5",
  title: "Practice Test 5",
  description: "College Board SAT Practice Test 5 (paper version: 33 R&W and 27 Math questions per module, 39 and 43 minutes). Module 2 (Easier) is written for ACAPG.",
  rw: { module1: RW1, module2Easier: RW2E, module2Harder: RW2H },
  math: { module1: M1, module2Easier: M2E, module2Harder: M2H },
});
