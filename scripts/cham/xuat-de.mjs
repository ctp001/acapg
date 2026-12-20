// Xuất đề, tài liệu và hướng dẫn chấm của APUSH, AP Biology, AP Lang, AP World History và AP Calculus ra public/cham/de.json.
// Hàm cham-luan trên Supabase đọc tệp này từ trang đã đăng (ctp001.github.io/acapg/cham/de.json),
// nên thêm đề mới chỉ cần chạy lại script rồi đẩy web lên, không phải triển khai lại hàm.
// Chạy: node --experimental-strip-types scripts/cham/xuat-de.mjs
import { writeFileSync } from "node:fs";
import { LUAN_P1P2 } from "../../lib/apush/p1-p2.ts";
import { LUAN_P3 } from "../../lib/apush/p3-luan.ts";
import { LUAN_P4 } from "../../lib/apush/p4.ts";
import { LUAN_P5 } from "../../lib/apush/p5.ts";
import { LUAN_P6 } from "../../lib/apush/p6.ts";
import { LUAN_P7 } from "../../lib/apush/p7.ts";
import { LUAN_P8P9 } from "../../lib/apush/p8-p9.ts";
import { NGUON } from "../../lib/apush/nguon.ts";
import { RUBRIC_DBQ, RUBRIC_LEQ } from "../../lib/apush/rubric.ts";
import { FRQ, KICH_THICH_FRQ } from "../../lib/apbio/frq.ts";
import { LUAN as LUAN_LANG } from "../../lib/aplang/luan.ts";
import { rubricLang } from "../../lib/aplang/rubric.ts";
import { SAQ as SAQ_W, DE_VIET as VIET_W } from "../../lib/apworld/luan.ts";
import { KICH_THICH as KT_W } from "../../lib/apworld/kich-thich.ts";
import { FRQ_CALC } from "../../lib/apcalc/frq.ts";

const nguon = Object.fromEntries(NGUON.map((n) => [n.id, n]));
const de = {};

const APUSH_HE_THONG = (loai) => [
  `You are an experienced AP U.S. History reader scoring a ${loai} with the College Board rubric. Score strictly and consistently, as at the AP Reading: award a point only when the essay clearly meets the requirement, and do not reward length, effort or good intentions.`,
  "Historical accuracy matters: evidence that is factually wrong does not earn evidence points.",
  loai === "DBQ"
    ? "For document evidence, count only documents whose content the essay accurately describes or uses; quoting without explaining does not count as using. Evidence beyond the documents must be a specific fact not found in the seven documents."
    : "Evidence must be specific (named events, laws, people, dates), not general statements.",
  "In the rubric, a \"+1\" line is an additional point; a higher numbered line replaces the lower one in the same row.",
  "Mark the thesis sentence(s), contextualization, the strongest evidence and analysis, and every sentence that cost the student a point (type \"weak\"). Give vietLai for weak sentences.",
].join("\n");

for (const d of [...LUAN_P1P2, ...LUAN_P3, ...LUAN_P4, ...LUAN_P5, ...LUAN_P6, ...LUAN_P7, ...LUAN_P8P9]) {
  const tl = (d.taiLieu ?? []).map((id, i) => `Document ${i + 1}: ${nguon[id].tacGia}, ${nguon[id].tieuDe}, ${nguon[id].nam}.\n"${nguon[id].trich}"`).join("\n\n");
  de[d.id] = {
    mon: "apush", loai: d.loai, tuToiThieu: 80,
    heThong: APUSH_HE_THONG(d.loai),
    noiDung: `Prompt (${d.khoang}): ${d.de}${tl ? `\n\nDocuments:\n${tl}` : ""}`,
    rubric: d.loai === "DBQ" ? RUBRIC_DBQ : RUBRIC_LEQ,
    loaiCau: ["thesis", "context", "evidence", "sourcing", "reasoning", "complexity", "weak"],
  };
}

const bangChu = (k) => {
  if (k.loai === "bang") return `${k.tieuDe}\n${k.cot.join(" | ")}\n${k.hang.map((h) => h.join(" | ")).join("\n")}${k.chuThich ? `\n${k.chuThich}` : ""}`;
  return k.tieuDe;
};
for (const f of FRQ) {
  const kt = (f.kichThich ?? []).map((id) => bangChu(KICH_THICH_FRQ.find((k) => k.id === id))).join("\n\n");
  de[f.id] = {
    mon: "apbio", loai: `${f.loai} FRQ`, tuToiThieu: 15,
    heThong: [
      `You are an experienced AP Biology reader scoring a ${f.loai.toLowerCase()} free-response question with a point-by-point scoring guide, as at the AP Reading. Award each point only when the response clearly states that idea in correct biology; accept equivalent wording and other correct answers that meet the same standard. Do not award points for restating the question, for correct facts that do not answer the part, or for answers that contradict themselves.`,
      "Hold the student to the task verb: Identify = a brief answer; Describe = the relevant characteristics; Explain = how or why, including the mechanism; Predict = the expected outcome; Justify = evidence or reasoning that supports the claim; Calculate = the correct numerical answer with work shown.",
      "The response is labeled by part, (a), (b) and so on; score each part only from what is written in that part. Every line of the scoring guide is worth one point.",
      "Mark the sentences that earn a point (type \"dat\"), that name the right idea but leave out the mechanism or reasoning the verb requires (\"thieu\"), that are wrong biology (\"sai\"), and that are too vague to score (\"mo-ho\"). Give vietLai for every sentence that is not \"dat\".",
    ].join("\n"),
    noiDung: `${f.tieuDe}\n\n${f.boiCanh}${kt ? `\n\nData:\n${kt}` : ""}\n\nParts:\n${f.phan.map((p) => p.hoi).join("\n")}`,
    rubric: f.phan.map((p) => ({ ma: p.ma, ten: `(${p.ma}) ${p.dongTu}`, toiDa: p.toiDa, muc: p.huongDan.map((h) => ({ diem: "1", yeuCau: h.replace(/^1 point: /, "") })) })),
    loaiCau: ["dat", "thieu", "sai", "mo-ho"],
  };
}

const LANG_TEN = { Q1: "Question 1 (Synthesis)", Q2: "Question 2 (Rhetorical Analysis)", Q3: "Question 3 (Argument)" };
for (const d of LUAN_LANG) {
  const nguonTxt = (d.nguon ?? []).map((n) => `Source ${n.nhan} (${n.tacGia}): ${n.tieuDe}, ${n.nam}. ${n.gioiThieu}\n"${n.trich}"`).join("\n\n");
  const vb = d.vanBan ? `Passage:\n${d.vanBan.doan.join("\n\n")}` : "";
  de[d.id] = {
    mon: "aplang", loai: LANG_TEN[d.loai], tuToiThieu: 80,
    heThong: [
      `You are an experienced AP English Language and Composition reader scoring ${LANG_TEN[d.loai]} with the College Board six-point analytic rubric (Row A Thesis 0-1, Row B Evidence and Commentary 0-4, Row C Sophistication 0-1). Score strictly and consistently, as at the AP Reading: award a level only when the essay clearly meets it, and do not reward length, effort or vocabulary for its own sake.`,
      "Row B is holistic: choose the single level (0-4) whose description best fits the whole essay. Row C is earned only when sophistication is part of the argument throughout, not a phrase or a closing gesture; a response that earns fewer than 3 points in Row B rarely earns Row C.",
      d.loai === "Q1" ? "Count a source as used only when the essay draws on its content to support its own argument; merely naming a source or summarizing it one by one is summary, not synthesis." : d.loai === "Q2" ? "Credit analysis of rhetorical choices (what the writer does and why, for this audience and purpose), not identification of devices. Naming a device without explaining its function is summary." : "Credit specific, accurate evidence and reasoning that explains how it supports the claim. General statements and lists of examples without explanation are summary.",
      "Classify sentences: \"thesis\" for the thesis; \"summary\" for sentences that restate or paraphrase evidence without explaining it; \"commentary\" for sentences that explain how evidence supports the argument; \"evidence\" for well-chosen, specific evidence; \"sophistication\" for sentences that show nuance, tension or broader context; \"weak\" for sentences that cost the student a point (unclear, unsupported, inaccurate). Give vietLai for every \"summary\" and \"weak\" sentence and for at least one other sentence, rewriting it in the student's voice so it explains significance and moves toward the Sophistication point.",
    ].join("\n"),
    noiDung: `${d.de.join("\n\n")}${vb ? `\n\n${vb}` : ""}${nguonTxt ? `\n\nSources:\n${nguonTxt}` : ""}`,
    rubric: rubricLang(d.loai),
    loaiCau: ["thesis", "summary", "commentary", "evidence", "sophistication", "weak"],
  };
}

const ktW = Object.fromEntries(KT_W.map((k) => [k.id, k]));
const vanW = (k) => `${k.tacGia}, ${k.tieuDe}, ${k.nam}. ${k.hoanCanh}\n"${k.trich}"`;
for (const d of VIET_W) {
  const tl = (d.taiLieu ?? []).map((id, i) => `Document ${i + 1}: ${vanW(ktW[id])}`).join("\n\n");
  de[d.id] = {
    mon: "apworld", loai: d.loai, tuToiThieu: 80,
    heThong: APUSH_HE_THONG(d.loai).replace("AP U.S. History reader", "AP World History: Modern reader") + "\nThis is a world history essay: reward arguments that connect developments across regions. Mark sentences that only narrate events without analysis as \"narration\" and give vietLai for them.",
    noiDung: `Prompt (${d.khoang}): ${d.de}${tl ? `\n\nDocuments:\n${tl}` : ""}`,
    rubric: d.loai === "DBQ" ? RUBRIC_DBQ : RUBRIC_LEQ,
    loaiCau: ["thesis", "context", "evidence", "sourcing", "reasoning", "complexity", "narration", "weak"],
  };
}
for (const q of SAQ_W) {
  const kt = q.kichThich ? ktW[q.kichThich] : null;
  de[q.id] = {
    mon: "apworld", loai: "SAQ", tuToiThieu: 15,
    heThong: [
      "You are an experienced AP World History: Modern reader scoring a short-answer question (three parts, one point each), as at the AP Reading. Award a point only when the part fully does what its task verb asks with accurate, specific historical evidence from the right period; a response that merely restates the prompt earns nothing.",
      "Identify = name a correct answer; Describe = give relevant characteristics; Explain = say how or why, with specific evidence. The response is labeled (a), (b), (c); score each part only from what is written in it.",
      "Mark sentences that earn a point (\"dat\"), that name the right idea but leave out the explanation the verb requires (\"thieu\"), that are historically wrong or from the wrong period (\"sai\"), and that are too vague to score (\"mo-ho\"). Give vietLai for every sentence that is not \"dat\".",
    ].join("\n"),
    noiDung: `${q.tieuDe}${kt ? `\n\nSource: ${vanW(kt)}` : ""}\n\nParts:\n${q.phan.map((p) => `(${p.ma}) ${p.hoi}`).join("\n")}`,
    rubric: q.phan.map((p) => ({ ma: p.ma, ten: `Part (${p.ma})`, toiDa: 1, muc: [{ diem: "1", yeuCau: p.huongDan.replace(/^1 point: /, "") }] })),
    loaiCau: ["dat", "thieu", "sai", "mo-ho"],
  };
}

const bangCalc = (b) => (b ? `\n\n${b.cot.join(" | ")}\n${b.hang.map((h) => h.join(" | ")).join("\n")}` : "");
for (const f of FRQ_CALC) {
  de[f.id] = {
    mon: "apcalc", loai: `AP Calculus AB FRQ, Part ${f.phan2}`, tuToiThieu: 6,
    heThong: [
      `You are an experienced AP Calculus AB reader scoring a 9-point free-response question with the scoring guidelines, as at the AP Reading. This question is from Part ${f.phan2} (${f.phan2 === "A" ? "graphing calculator allowed: accept numerical answers correct to three decimal places; a calculator result must come with the setup, such as the definite integral with its limits" : "no calculator: answers may be left in exact form"}). Score strictly and consistently.`,
      "Check every computation yourself before awarding a point. Award a point only when the student's work shows what that line of the guide requires. Accept equivalent forms and correct alternative methods.",
      "Apply the standard AP Calculus scoring conventions: a bald answer with no supporting work earns at most the answer point when the guide allows it, and earns nothing where the guide requires the setup; an integral must show the integrand and the limits; a missing + C or a missing dx in an antiderivative loses the corresponding point; an answer must use the units the question asks for; a justification must name the theorem or the sign condition it relies on (for example 'f' changes from positive to negative', or 'H is differentiable, so continuous, and the Mean Value Theorem applies') and must state the hypotheses; an error in an earlier part may be carried forward only when the later work is correct for the student's earlier value and the guide allows it; separation of variables earns no points after a student fails to separate.",
      "The response is labeled (a), (b) and so on; score each part only from what is written in that part. Every line of the scoring guide is worth one point.",
      "In `cau`, copy lines from the student's work exactly. Mark lines that earn a point (\"dat\"), lines that are on the right track but leave out a required step such as limits, units, + C or the justification (\"thieu\"), lines with a mathematical error (\"sai\"), and bald or unclear answers (\"mo-ho\"). Give vietLai for every line that is not \"dat\": the complete, correct line written in plain text math.",
      "The reference solution below is for you only. Do not quote it whole; use it to check the student's values.",
    ].join("\n"),
    noiDung: `${f.tieuDe}\n\n${f.boiCanh}${bangCalc(f.bang)}\n\nParts:\n${f.phan.map((p) => `(${p.ma}) ${p.hoi} [${p.toiDa} points]`).join("\n")}\n\nReference solution:\n${f.phan.map((p) => `(${p.ma}) ${p.giai.join(" ")}`).join("\n")}`,
    rubric: f.phan.map((p) => ({ ma: p.ma, ten: `Part (${p.ma})`, toiDa: p.toiDa, muc: p.huongDan.map((h) => ({ diem: "1", yeuCau: h.replace(/^1 point: /, "") })) })),
    loaiCau: ["dat", "thieu", "sai", "mo-ho"],
  };
}

writeFileSync(new URL("../../public/cham/de.json", import.meta.url), JSON.stringify({ de }) + "\n");
console.log("đã xuất", Object.keys(de).length, "đề");
