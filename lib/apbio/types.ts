// Kiểu dữ liệu của phân hệ AP Biology. Bài giảng, số liệu thí nghiệm, câu hỏi và hướng dẫn chấm
// do ACAPG tự soạn theo khung 8 Unit của College Board; thí nghiệm là thí nghiệm giả định.

export type ThucHanh = "sp1" | "sp2" | "sp3" | "sp4" | "sp5" | "sp6";

/** Sáu Science Practices của AP Biology. */
export const THUC_HANH: Record<ThucHanh, { en: string; vi: string }> = {
  sp1: { en: "Concept Explanation", vi: "Giải thích khái niệm" },
  sp2: { en: "Visual Representations", vi: "Biểu diễn trực quan" },
  sp3: { en: "Questions and Methods", vi: "Câu hỏi và phương pháp" },
  sp4: { en: "Representing and Describing Data", vi: "Trình bày và mô tả số liệu" },
  sp5: { en: "Statistical Tests and Data Analysis", vi: "Kiểm định thống kê và phân tích số liệu" },
  sp6: { en: "Argumentation", vi: "Lập luận khoa học" },
};

export type DonVi = {
  so: number;
  ten: string;
  tyTrong: string;
  tomLuoc: string;
  sanSang: boolean;
};

/** Kích thích (stimulus) đi kèm câu hỏi: bảng số liệu, biểu đồ, trình tự, bản gel hoặc sơ đồ. */
export type KichThich =
  | { id: string; loai: "bang"; tieuDe: string; cot: string[]; hang: (string | number)[][]; chuThich?: string }
  | { id: string; loai: "duong" | "cot"; tieuDe: string; truc: { x: string; y: string }; nhan: string[]; chuoi: { ten: string; giaTri: number[]; saiSo?: number[] }[]; chuThich?: string }
  | { id: string; loai: "trinh-tu"; tieuDe: string; dong: { nhan: string; chuoi: string }[]; chuThich?: string }
  | { id: string; loai: "gel"; tieuDe: string; lan: { ten: string; vach: number[] }[]; thang: number[]; chuThich?: string }
  | { id: string; loai: "so-do"; tieuDe: string; buoc: string[]; chuThich?: string };

export type MucGiang = {
  id: string;
  chuDe: string;
  tieuDe: string;
  doan: string[]; // [[...]] tô nổi khái niệm then chốt
  khaiNiem: { ten: string; giai: string }[];
  /** Thẻ lề: cơ chế phân tử, phương trình, liên hệ thực tế. */
  le?: { tieuDe: string; noiDung: string; congThuc?: string }[];
};

export type CauTracNghiem = {
  id: string;
  donVi: number;
  chuDe: string;
  kichThich: string; // id KichThich
  hoi: string;
  luaChon: [string, string, string, string];
  dung: 0 | 1 | 2 | 3;
  giai: [string, string, string, string];
  thucHanh: ThucHanh;
};

export type DongTraLoi = {
  ma: string; // "a", "b"…
  dongTu: "Identify" | "Describe" | "Explain" | "Predict" | "Justify" | "Calculate" | "Construct" | "State" | "Support" | "Make a claim";
  hoi: string;
  toiDa: number;
  /** Hướng dẫn chấm: mỗi dòng là một ý được điểm. */
  huongDan: string[];
};

export type Frq = {
  id: string;
  loai: "Long" | "Short";
  donVi: number[];
  tieuDe: string;
  boiCanh: string;
  kichThich?: string[];
  phan: DongTraLoi[];
  phut: number;
};
