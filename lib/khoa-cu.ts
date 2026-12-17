import type { Attempt } from "./types";
import { fullTests } from "./stats";

/**
 * Đường khoa cử: danh hiệu theo điểm tổng cao nhất của các đề đầy đủ.
 * MỐC ĐIỂM LÀ MỐC TẠM, quản trị chốt lại thì chỉ sửa cột `tu` ở đây.
 * Mỗi danh hiệu mở một câu răn học (tục ngữ, thành ngữ, câu văn bia xưa).
 */
export type DanhHieu = { id: string; ten: string; tenEn: string; tu: number; cau: string; nguon: string };

export const DANH_HIEU: DanhHieu[] = [
  { id: "si-tu", ten: "Sĩ tử", tenEn: "Candidate", tu: 0, cau: "Có công mài sắt, có ngày nên kim.", nguon: "Tục ngữ" },
  { id: "tu-tai", ten: "Tú tài", tenEn: "Tú tài", tu: 1100, cau: "Văn ôn, võ luyện.", nguon: "Thành ngữ" },
  { id: "cu-nhan", ten: "Cử nhân", tenEn: "Cử nhân", tu: 1250, cau: "Muốn biết phải hỏi, muốn giỏi phải học.", nguon: "Tục ngữ" },
  { id: "tien-si", ten: "Tiến sĩ", tenEn: "Tiến sĩ", tu: 1350, cau: "Ngọc bất trác, bất thành khí; nhân bất học, bất tri lý.", nguon: "Lễ ký" },
  // tam khôi (đệ nhất giáp): Thám hoa, Bảng nhãn, Trạng nguyên
  { id: "tham-hoa", ten: "Thám hoa", tenEn: "Thám hoa", tu: 1450, cau: "Học thầy không tày học bạn.", nguon: "Tục ngữ" },
  { id: "bang-nhan", ten: "Bảng nhãn", tenEn: "Bảng nhãn", tu: 1500, cau: "Một chữ cũng là thầy, nửa chữ cũng là thầy.", nguon: "Tục ngữ" },
  { id: "trang-nguyen", ten: "Trạng nguyên", tenEn: "Trạng nguyên", tu: 1550, cau: "Hiền tài là nguyên khí của quốc gia.", nguon: "Văn bia Văn Miếu, Thân Nhân Trung (1442)" },
];

export const danhHieuCua = (diem: number | null): DanhHieu =>
  [...DANH_HIEU].reverse().find((d) => (diem ?? 0) >= d.tu) ?? DANH_HIEU[0];

export const danhHieuKe = (d: DanhHieu): DanhHieu | null => DANH_HIEU[DANH_HIEU.indexOf(d) + 1] ?? null;

/** Điểm tổng cao nhất trong các đề đầy đủ (null nếu chưa làm đề nào). */
export function diemCaoNhat(attempts: Attempt[]): number | null {
  const ds = fullTests(attempts).map((a) => a.totalScore ?? 0);
  return ds.length ? Math.max(...ds) : null;
}

/** Lần đầu đạt từng danh hiệu (theo thứ tự làm bài). */
export function soThi(attempts: Attempt[]): { d: DanhHieu; luc: string | null; diem: number | null; tenDe: string | null }[] {
  const tests = fullTests(attempts);
  return DANH_HIEU.map((d) => {
    if (d.tu === 0) return { d, luc: tests[0]?.completedAt ?? null, diem: tests[0]?.totalScore ?? null, tenDe: tests[0]?.title ?? null };
    const a = tests.find((x) => (x.totalScore ?? 0) >= d.tu);
    return { d, luc: a?.completedAt ?? null, diem: a?.totalScore ?? null, tenDe: a?.title ?? null };
  });
}
