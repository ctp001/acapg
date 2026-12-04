import { defineTest } from "../define";
import { RW1, RW2E, RW2H, M1, M2E, M2H } from "../imported/pt2b";

export default defineTest({
  id: "pt2b",
  title: "Practice Test 2B",
  description: "Variant of Practice Test 2 with different passages and numbers. Module 2 (Easier) is written for ACAPG.",
  rw: { module1: RW1, module2Easier: RW2E, module2Harder: RW2H },
  math: { module1: M1, module2Easier: M2E, module2Harder: M2H },
});
