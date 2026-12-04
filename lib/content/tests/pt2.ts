import { defineTest } from "../define";
import { RW1, RW2E, RW2H, M1, M2E, M2H } from "../imported/pt2";

export default defineTest({
  id: "pt2",
  title: "Practice Test 2",
  description: "Full-length adaptive digital SAT. Module 1 and Module 2 (Harder) come from the uploaded Practice Test 2; Module 2 (Easier) is written for ACAPG.",
  rw: { module1: RW1, module2Easier: RW2E, module2Harder: RW2H },
  math: { module1: M1, module2Easier: M2E, module2Harder: M2H },
});
