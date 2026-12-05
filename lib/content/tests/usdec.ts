import { defineTest } from "../define";
import { RW1, RW2, M1, M2 } from "../imported/usdec";

/** From Practice_Set_180.pdf. Not adaptive: the file has one Module 2 per section. */
export default defineTest({
  id: "usdec",
  title: "US December",
  description: "Full-length digital SAT from the US December test (27 Reading & Writing and 22 Math questions per module). Everyone takes the same Module 2.",
  rw: { module1: RW1, module2Harder: RW2 },
  math: { module1: M1, module2Harder: M2 },
});
