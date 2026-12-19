// Rubric 6 điểm của AP English Language and Composition (Row A Thesis 0–1, Row B Evidence and
// Commentary 0–4, Row C Sophistication 0–1), diễn giải từ Scoring Guidelines của College Board cho
// ba dạng câu hỏi. Dùng chung cho máy chấm (xuất ra public/cham/de.json) và bảng tự chấm.

export type DongRubricLang = { ma: "A" | "B" | "C"; ten: string; toiDa: number; muc: { diem: string; yeuCau: string }[] };
export type LoaiLuan = "Q1" | "Q2" | "Q3";

const nhiemVu: Record<LoaiLuan, { a: string; b: string; c: string[] }> = {
  Q1: {
    a: "a defensible thesis that responds to the prompt by taking a position on the question",
    b: "evidence from at least three of the provided sources",
    c: [
      "Crafting a nuanced argument by consistently identifying and exploring complexities or tensions across the sources.",
      "Articulating the implications or limitations of an argument (either the student's own or the sources') by situating it within a broader context.",
      "Making effective rhetorical choices that consistently strengthen the force and impact of the argument.",
      "Employing a style that is consistently vivid and persuasive.",
    ],
  },
  Q2: {
    a: "a defensible thesis that analyzes the writer's rhetorical choices",
    b: "specific evidence from the passage about the writer's rhetorical choices",
    c: [
      "Explaining the significance or relevance of the writer's rhetorical choices, given the rhetorical situation.",
      "Explaining a purpose or function of the passage's complexities or tensions.",
      "Employing a style that is consistently vivid and persuasive.",
    ],
  },
  Q3: {
    a: "a defensible thesis that responds to the prompt by taking a position",
    b: "specific evidence (examples from history, literature, current events or experience)",
    c: [
      "Crafting a nuanced argument by consistently identifying and exploring complexities or tensions.",
      "Articulating the implications or limitations of an argument by situating it within a broader context.",
      "Making effective rhetorical choices that consistently strengthen the force and impact of the argument.",
      "Employing a style that is consistently vivid and persuasive.",
    ],
  },
};

export function rubricLang(loai: LoaiLuan): DongRubricLang[] {
  const n = nhiemVu[loai];
  const nguon = loai === "Q1";
  const ra = loai === "Q2";
  return [
    {
      ma: "A", ten: "Row A: Thesis", toiDa: 1,
      muc: [
        { diem: "0", yeuCau: "No defensible thesis; only restates the prompt; summarizes without making a claim; or the thesis does not respond to the prompt." },
        { diem: "1", yeuCau: `Responds to the prompt with ${n.a}. The thesis may be more than one sentence and may appear anywhere, as long as it is clear.` },
      ],
    },
    {
      ma: "B", ten: "Row B: Evidence and Commentary", toiDa: 4,
      muc: [
        { diem: "0", yeuCau: nguon ? "Restates the thesis, provides irrelevant examples, or refers to fewer than two sources." : "Simply restates the thesis, repeats provided information, or offers information irrelevant to the prompt." },
        { diem: "1", yeuCau: nguon ? "Provides evidence from or references at least two sources, but summarizes the evidence without explaining how it supports the argument." : ra ? "Provides evidence that is mostly general and summarizes it without explaining how it supports the argument." : "Provides evidence that is mostly general and summarizes it without explaining how it supports the argument." },
        { diem: "2", yeuCau: nguon ? "Provides evidence from or references at least three sources, and explains how some of the evidence relates to the argument, but no line of reasoning is established or it is faulty." : ra ? "Includes some specific references to the passage and explains how some of the evidence relates to the argument, but commentary may restate, summarize or merely name rhetorical choices instead of explaining their function." : "Mixes specific evidence with general evidence and explains how some of it relates to the argument, but no line of reasoning is established or it is faulty." },
        { diem: "3", yeuCau: `Provides ${n.b} to support all claims in a line of reasoning, and explains how some of the evidence supports that line of reasoning.${ra ? " Explains how at least one rhetorical choice contributes to the writer's argument, purpose or message." : ""}` },
        { diem: "4", yeuCau: `Provides ${n.b} to support all claims in a line of reasoning, and consistently explains how the evidence supports that line of reasoning.${ra ? " Explains how multiple rhetorical choices contribute to the writer's argument, purpose or message." : ""}` },
      ],
    },
    {
      ma: "C", ten: "Row C: Sophistication", toiDa: 1,
      muc: [
        { diem: "0", yeuCau: "Does not meet the criteria for one point. A single phrase or a passing reference to a broader idea is not enough; the sophistication must be part of the argument." },
        { diem: "1", yeuCau: `Demonstrates sophistication of thought and/or a complex understanding of the rhetorical situation, for example by: ${n.c.join(" ")}` },
      ],
    },
  ];
}
