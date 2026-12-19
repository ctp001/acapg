// Ghi đề luận, tài liệu và rubric vào thẳng hàm chấm trên Supabase (một tệp, dán được vào trình sửa của Supabase),
// để máy chủ tự giữ đề bài (người dùng chỉ gửi mã đề và bài viết).
// Chạy: node --experimental-strip-types scripts/apush/xuat-de.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { LUAN_P3 } from "../../lib/apush/p3-luan.ts";
import { NGUON } from "../../lib/apush/nguon.ts";
import { RUBRIC_DBQ, RUBRIC_LEQ } from "../../lib/apush/rubric.ts";

const nguon = Object.fromEntries(NGUON.map((n) => [n.id, n]));
const de = Object.fromEntries(
  LUAN_P3.map((d) => [d.id, {
    loai: d.loai, de: d.de, khoang: d.khoang,
    taiLieu: (d.taiLieu ?? []).map((id, i) => ({ so: i + 1, tacGia: nguon[id].tacGia, tieuDe: nguon[id].tieuDe, nam: nguon[id].nam, hoanCanh: nguon[id].hoanCanh, trich: nguon[id].trich })),
  }]),
);
const dich = new URL("../../supabase/functions/cham-luan/index.ts", import.meta.url);
const goc = readFileSync(dich, "utf8");
const khoi = `/*DU_LIEU*/\nconst DU_LIEU: { de: Record<string, De>; rubric: Record<"DBQ" | "LEQ", Dong[]> } = ${JSON.stringify({ de, rubric: { DBQ: RUBRIC_DBQ, LEQ: RUBRIC_LEQ } })};\n/*HET_DU_LIEU*/`;
writeFileSync(dich, goc.replace(/\/\*DU_LIEU\*\/[\s\S]*?\/\*HET_DU_LIEU\*\//, () => khoi));
console.log("đã ghi", Object.keys(de).length, "đề vào hàm cham-luan");
