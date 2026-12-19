// Rubric chấm DBQ (7 điểm) và LEQ (6 điểm), diễn giải từ AP U.S. History Scoring
// Guidelines của College Board (bản 2026). Dùng chung cho máy chấm và cho bảng tự chấm.

export type DongRubric = {
  ma: "thesis" | "context" | "evidence" | "analysis";
  ten: string;
  toiDa: number;
  muc: { diem: string; yeuCau: string }[];
};

export const RUBRIC_DBQ: DongRubric[] = [
  {
    ma: "thesis", ten: "Thesis/Claim", toiDa: 1,
    muc: [{ diem: "1", yeuCau: "A historically defensible thesis that responds to the prompt and establishes a line of reasoning, located in one place in the introduction or the conclusion. Restating the prompt does not earn it." }],
  },
  {
    ma: "context", ten: "Contextualization", toiDa: 1,
    muc: [{ diem: "1", yeuCau: "Describes a broader historical context relevant to the prompt, before, during or continuing after the period. More than a phrase or a passing reference." }],
  },
  {
    ma: "evidence", ten: "Evidence", toiDa: 3,
    muc: [
      { diem: "1", yeuCau: "Accurately describes the content of at least three documents." },
      { diem: "2", yeuCau: "Uses the content of at least four documents to support an argument in response to the prompt (replaces the first point)." },
      { diem: "+1", yeuCau: "Evidence beyond the documents: at least one additional specific, relevant piece of historical evidence used in support of the argument." },
    ],
  },
  {
    ma: "analysis", ten: "Analysis and Reasoning", toiDa: 2,
    muc: [
      { diem: "1", yeuCau: "Sourcing: for at least two documents, explains how or why the author's point of view, purpose, historical situation or audience is relevant to the argument." },
      { diem: "+1", yeuCau: "Complex understanding: a sophisticated argument (multiple causes, both continuity and change, multiple perspectives, connections across periods) or effective use of evidence (all seven documents, or sourcing of four documents, used to support the argument)." },
    ],
  },
];

export const RUBRIC_LEQ: DongRubric[] = [
  RUBRIC_DBQ[0],
  RUBRIC_DBQ[1],
  {
    ma: "evidence", ten: "Evidence", toiDa: 2,
    muc: [
      { diem: "1", yeuCau: "Provides at least two specific, relevant examples of historical evidence." },
      { diem: "2", yeuCau: "Uses at least two specific examples to support an argument in response to the prompt (replaces the first point)." },
    ],
  },
  {
    ma: "analysis", ten: "Analysis and Reasoning", toiDa: 2,
    muc: [
      { diem: "1", yeuCau: "Uses historical reasoning (comparison, causation, or continuity and change) to frame or structure the argument, even if unevenly." },
      { diem: "+1", yeuCau: "Complex understanding: a sophisticated argument (multiple causes, both continuity and change, connections across periods) or effective use of evidence, such as at least four specific examples supporting a nuanced argument." },
    ],
  },
];

export const rubricCua = (loai: "DBQ" | "LEQ") => (loai === "DBQ" ? RUBRIC_DBQ : RUBRIC_LEQ);
export const toiDaCua = (loai: "DBQ" | "LEQ") => (loai === "DBQ" ? 7 : 6);
