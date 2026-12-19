import type { CauTracNghiem, DeLuan, MucGiang } from "./types";
import { GIANG_P1, GIANG_P2, CAU_P1P2, LUAN_P1P2 } from "./p1-p2";
import { GIANG_P3 } from "./p3-giang";
import { CAU_P3 } from "./p3-cau-hoi";
import { LUAN_P3 } from "./p3-luan";
import { GIANG_P4, CAU_P4, LUAN_P4 } from "./p4";
import { GIANG_P5, CAU_P5, LUAN_P5 } from "./p5";
import { GIANG_P6, CAU_P6, LUAN_P6 } from "./p6";
import { GIANG_P7, CAU_P7, LUAN_P7 } from "./p7";
import { GIANG_P8, GIANG_P9, CAU_P8P9, LUAN_P8P9 } from "./p8-p9";

// Kho đề APUSH gộp từ 9 Period.

/** Đảo thứ tự phương án theo mã câu (cố định giữa các lần tải) để đáp án đúng không dồn về một chữ cái. */
function daoPhuongAn(c: CauTracNghiem): CauTracNghiem {
  let h = 0;
  for (const ch of c.id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  // đưa đáp án đúng về vị trí h % 4 bằng một phép đổi chỗ
  const dich = h % 4;
  const thuTu = [0, 1, 2, 3];
  [thuTu[c.dung], thuTu[dich]] = [thuTu[dich], thuTu[c.dung]];
  return {
    ...c,
    luaChon: thuTu.map((k) => c.luaChon[k]) as CauTracNghiem["luaChon"],
    giai: thuTu.map((k) => c.giai[k]) as CauTracNghiem["giai"],
    dung: thuTu.indexOf(c.dung) as CauTracNghiem["dung"],
  };
}
export const GIANG: Record<number, MucGiang[]> = {
  1: GIANG_P1, 2: GIANG_P2, 3: GIANG_P3, 4: GIANG_P4, 5: GIANG_P5, 6: GIANG_P6, 7: GIANG_P7, 8: GIANG_P8, 9: GIANG_P9,
};
export const CAU: CauTracNghiem[] = [...CAU_P3, ...[...CAU_P1P2, ...CAU_P4, ...CAU_P5, ...CAU_P6, ...CAU_P7, ...CAU_P8P9].map(daoPhuongAn)].sort((a, b) => a.thoiKy - b.thoiKy);
export const LUAN: DeLuan[] = [...LUAN_P1P2, ...LUAN_P3, ...LUAN_P4, ...LUAN_P5, ...LUAN_P6, ...LUAN_P7, ...LUAN_P8P9].sort((a, b) => a.thoiKy - b.thoiKy || (a.loai === "DBQ" ? -1 : 1));
