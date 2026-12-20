// Kiểu dữ liệu của phân hệ AP Calculus AB. Bài giảng, câu hỏi và đề FRQ do ACAPG tự soạn theo khung
// 8 Unit của Course and Exam Description (College Board); danh mục bài của Flipped Math chỉ dùng làm dàn ý.
// Mọi đáp án số đã được kiểm lại bằng sympy (scripts/apcalc/so-lieu.py).
//
// Văn bản toán dùng $...$ cho công thức trong dòng và $$...$$ cho công thức đứng riêng (KaTeX).

export type KyNangCalc = "algebraic" | "graphical" | "verbal";
export const KY_NANG_CALC: Record<KyNangCalc, string> = {
  algebraic: "Algebraic manipulation",
  graphical: "Graphical and tabular analysis",
  verbal: "Verbal justification",
};

/** nc: phần không máy tính; calc: phần được dùng máy tính đồ thị. */
export type CheDo = "nc" | "calc";

export type DonViCalc = { so: number; ten: string; tyTrong: string; tomLuoc: string; chuDe: string[]; truoc: number[] };

/** Hình minh hoạ ý nghĩa hình học, vẽ bằng SVG trong components/apcalc/HinhCalc.tsx. */
export type MaHinh =
  | "gioi-han" | "ivt" | "cat-tuyen" | "khong-kha-vi" | "chuoi" | "tuyen-tinh" | "mvt" | "dau-dao-ham" | "lom"
  | "riemann" | "tich-luy" | "trung-binh" | "truong-huong" | "tang-truong" | "dien-tich-giua" | "dia" | "mat-cat";

export type MucGiangCalc = {
  id: string;
  tieuDe: string;
  /** Chủ đề trong CED mà mục này phủ, ví dụ "1.5–1.7". */
  chuDe: string;
  doan: string[];
  congThuc: { ten: string; tex: string }[];
  hinh: MaHinh;
  hinhHoc: string;
  loiSai: { sai: string; dung: string }[];
};

export type CauCalc = {
  id: string;
  donVi: number;
  cheDo: CheDo;
  kyNang: KyNangCalc;
  hoi: string;
  bang?: { cot: string[]; hang: string[][] };
  luaChon: [string, string, string, string];
  dung: 0 | 1 | 2 | 3;
  goiY: string;
  loiGiai: string[];
};

export type PhanFrq = { ma: string; hoi: string; toiDa: number; huongDan: string[]; giai: string[] };

export type FrqCalc = {
  id: string;
  /** Part A cho dùng máy tính, Part B không. */
  phan2: "A" | "B";
  donVi: number[];
  tieuDe: string;
  boiCanh: string;
  bang?: { cot: string[]; hang: string[][] };
  phan: PhanFrq[];
};
