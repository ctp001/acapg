import { defineTest } from "../define";
import { RW1 } from "../rw1";
import { RW2 } from "../rw2";
import { RW2E } from "../rw2e";
import { M1, M2 } from "../math";
import { M2E } from "../math2e";

export default defineTest({
  id: "pt1",
  title: "Practice Test 1",
  rw: { module1: RW1, module2Easier: RW2E, module2Harder: RW2 },
  math: { module1: M1, module2Easier: M2E, module2Harder: M2 },
});
