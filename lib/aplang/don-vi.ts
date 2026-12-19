import type { DonVi } from "./types";

// Chín Unit của AP English Language and Composition. Khung kỹ năng xoắn ốc: Unit nào cũng trở lại
// bốn trụ cột, mỗi lần sâu hơn. Tên và tóm lược do ACAPG viết lại theo Course and Exam Description.
export const DON_VI: DonVi[] = [
  { so: 1, ten: "The rhetorical situation", tomLuoc: "Who is writing, to whom, why now, and what they want: the exigence, purpose and audience behind every choice, and the claim that holds an argument together.", kyNang: ["rs", "ce"] },
  { so: 2, ten: "Audience, evidence and the line of reasoning", tomLuoc: "Writers choose evidence for a particular audience, and arrange claims so that each step prepares the next.", kyNang: ["rs", "ce", "ro"] },
  { so: 3, ten: "Commentary and synthesis", tomLuoc: "Evidence does not speak for itself. Commentary explains how it supports the claim, and synthesis puts several sources in conversation.", kyNang: ["ce", "ro"] },
  { so: 4, ten: "Openings, theses and conclusions", tomLuoc: "How an introduction creates a need to read, how a defensible thesis previews a line of reasoning, and what a conclusion must do beyond repeating it.", kyNang: ["rs", "ce", "ro"] },
  { so: 5, ten: "Coherence: transitions and comparisons", tomLuoc: "Transitions show how ideas relate; comparison and analogy carry an audience from what it accepts to what the writer wants it to accept.", kyNang: ["ro", "st"] },
  { so: 6, ten: "Tone, bias and perspective", tomLuoc: "Diction and detail reveal a writer's attitude. Shifts in tone mark turns in the argument, and perspective shapes what a writer includes and leaves out.", kyNang: ["rs", "st"] },
  { so: 7, ten: "Complexity: qualifying and conceding", tomLuoc: "Strong arguments limit their claims, take on opposing views and answer them. Concession and rebuttal are moves of strength, not weakness.", kyNang: ["ce", "ro"] },
  { so: 8, ten: "Style: syntax and figurative language", tomLuoc: "Parallelism, anaphora, antithesis and chiasmus make ideas memorable; metaphor and analogy make them vivid. Every stylistic choice should serve the argument.", kyNang: ["st"] },
  { so: 9, ten: "Sophistication", tomLuoc: "Situating an argument in a broader context, exploring tensions rather than hiding them, and writing in a style that strengthens the argument's force.", kyNang: ["ce", "ro", "st"] },
];

export const donVi = (so: number) => DON_VI.find((d) => d.so === so);
