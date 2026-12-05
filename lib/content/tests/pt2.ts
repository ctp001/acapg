import { defineTest } from "../define";
import { RW1, RW2E, RW2H, M1, M2E, M2H } from "../imported/pt2";

export default defineTest({
  id: "pt2",
  title: "US November · A",
  description: "US November test, form A. Module 1 and Module 2 (Harder) come from the uploaded file; Module 2 (Easier) is written by ACAPG.",
  rw: { module1: RW1, module2Easier: RW2E, module2Harder: RW2H },
  math: { module1: M1, module2Easier: M2E, module2Harder: M2H },
});
