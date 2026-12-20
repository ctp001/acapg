// Kiểu dữ liệu của phân hệ AP World History: Modern. Bài giảng, câu hỏi, đề SAQ/DBQ/LEQ do ACAPG
// tự soạn theo khung 9 Unit của College Board; sử liệu là bản dịch thuộc phạm vi công cộng, đã đối chiếu
// nguyên văn với bản lưu trữ ghi kèm. Tài liệu AMSCO của giáo viên chỉ dùng làm dàn ý.

export type ChuDeSpice = "S" | "P" | "I" | "C" | "E" | "T";

export const SPICE: Record<ChuDeSpice, { en: string; vi: string }> = {
  S: { en: "Social", vi: "Xã hội" },
  P: { en: "Political", vi: "Chính trị" },
  I: { en: "Interaction with environment", vi: "Tương tác với môi trường" },
  C: { en: "Cultural", vi: "Văn hóa" },
  E: { en: "Economic", vi: "Kinh tế" },
  T: { en: "Technology", vi: "Công nghệ" },
};

export type KhuVuc = "east-asia" | "dar-al-islam" | "south-se-asia" | "central-asia" | "africa" | "europe" | "americas";
export const KHU_VUC: Record<KhuVuc, string> = {
  "east-asia": "East Asia",
  "dar-al-islam": "Dar al-Islam",
  "south-se-asia": "South and Southeast Asia",
  "central-asia": "Central Asia",
  africa: "Africa",
  europe: "Europe",
  americas: "Americas",
};

export type KyNangSu = "comparison" | "causation" | "ccot" | "context" | "sourcing" | "claims";
export const KY_NANG_SU: Record<KyNangSu, string> = {
  comparison: "Comparison",
  causation: "Causation",
  ccot: "Continuity and change over time",
  context: "Contextualization",
  sourcing: "Sourcing and situation",
  claims: "Claims and evidence in sources",
};

export type MocThoiGian = { ma: string; ten: string; nam: string; donVi: number[] };

export type DonVi = { so: number; ten: string; nam: string; tomLuoc: string; tyTrong: string; sanSang: boolean };

export type MucGiang = {
  id: string;
  tieuDe: string;
  /** {{E:...}} tô theo chủ đề SPICE-T; [[...]] là khái niệm then chốt. */
  doan: { van: string; chuDe: ChuDeSpice[] }[];
  khaiNiem: { ten: string; giai: string }[];
  /** Thẻ so sánh toàn cầu: cùng giai đoạn, khu vực khác. */
  soSanh: { khuVuc: string; noiDung: string; lang: "en" | "vi" }[];
};

/** Kích thích của câu trắc nghiệm: sử liệu sơ cấp, bảng tư liệu, hoặc sơ đồ tuyến thương mại. */
export type KichThich =
  | { id: string; loai: "van"; tacGia: string; tieuDe: string; nam: string; hoanCanh: string; trich: string; luuTru: { ten: string; url: string } }
  | { id: string; loai: "bang"; tieuDe: string; cot: string[]; hang: string[][]; chuThich: string }
  | { id: string; loai: "ban-do"; tieuDe: string; chuThich: string };

export type CauTracNghiem = {
  id: string;
  donVi: number;
  kichThich: string;
  khuVuc: KhuVuc;
  kyNang: KyNangSu;
  hoi: string;
  luaChon: [string, string, string, string];
  dung: 0 | 1 | 2 | 3;
  giai: [string, string, string, string];
};

export type Saq = {
  id: string;
  donVi: number[];
  tieuDe: string;
  kichThich?: string;
  phan: { ma: "a" | "b" | "c"; hoi: string; huongDan: string }[];
};

export type DeViet = {
  id: string;
  loai: "DBQ" | "LEQ";
  donVi: number;
  de: string;
  khoang: string;
  /** DBQ: 7 tài liệu (id KichThich loại "van"), theo thứ tự đánh số. */
  taiLieu?: string[];
  phut: number;
};
