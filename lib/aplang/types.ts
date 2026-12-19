// Kiểu dữ liệu của phân hệ AP English Language and Composition. Bài giảng, câu hỏi, bản nháp
// cho câu hỏi Writing và đề luận do ACAPG tự soạn theo khung 9 Unit của College Board; đoạn trích
// đọc hiểu là văn bản thuộc phạm vi công cộng, đã đối chiếu nguyên văn với bản lưu trữ ghi kèm.

/** Bốn nhóm kỹ năng (Big Ideas) của AP Lang. */
export type KyNang = "rs" | "ce" | "ro" | "st";

export const KY_NANG: Record<KyNang, { en: string; vi: string }> = {
  rs: { en: "Rhetorical Situation", vi: "Tình huống tu từ" },
  ce: { en: "Claims and Evidence", vi: "Luận điểm và dẫn chứng" },
  ro: { en: "Reasoning and Organization", vi: "Lập luận và bố cục" },
  st: { en: "Style", vi: "Phong cách" },
};

export type DonVi = {
  so: number;
  ten: string;
  tomLuoc: string;
  /** Trụ cột kỹ năng Unit này đào sâu. */
  kyNang: KyNang[];
};

/** Một câu trích mẫu có đánh dấu biện pháp: mỗi `cum` phải xuất hiện nguyên văn trong `van`. */
export type TrichMau = { van: string; nguon: string; nhan: { cum: string; thuat: string }[] };

export type MucGiang = {
  id: string;
  tieuDe: string;
  /** [[...]] tô nổi khái niệm then chốt; thuật ngữ tu từ trong THUAT_NGU được tự động gạch son. */
  doan: string[];
  trich?: TrichMau;
  khaiNiem: { ten: string; giai: string }[];
  /** Thẻ lề: phân tích cách thuyết phục, hoặc liên hệ nghị luận Việt Nam (lang "vi"). */
  le: { tieuDe: string; noiDung: string; lang: "en" | "vi" }[];
};

/**
 * Văn bản cho câu trắc nghiệm.
 * reading: đoạn trích đánh số dòng (dòng do máy chia, mỗi dòng khoảng 64 ký tự);
 * writing: bản nháp của học sinh, đánh số theo câu, mỗi đoạn là một mảng câu.
 */
export type VanBan =
  | { id: string; loai: "reading"; tieuDe: string; gioiThieu: string; doan: string[]; nguon: { ten: string; url: string } }
  | { id: string; loai: "writing"; tieuDe: string; gioiThieu: string; doan: string[][] };

export type CauTracNghiem = {
  id: string;
  vanBan: string;
  loai: "reading" | "writing";
  donVi: number;
  kyNang: KyNang;
  hoi: string;
  luaChon: [string, string, string, string];
  dung: 0 | 1 | 2 | 3;
  giai: [string, string, string, string];
};

export type NguonTongHop = { nhan: string; tacGia: string; tieuDe: string; nam: string; gioiThieu: string; trich: string; luuTru: { ten: string; url: string } };

export type DeLuan = {
  id: string;
  loai: "Q1" | "Q2" | "Q3";
  tieuDe: string;
  /** Lời dẫn và yêu cầu, giống tờ đề. */
  de: string[];
  /** Q2: đoạn văn gốc; các đoạn chỉ gồm ". . ." là chỗ lược. */
  vanBan?: { gioiThieu: string; doan: string[]; luuTru: { ten: string; url: string } };
  /** Q1: các nguồn A–F. */
  nguon?: NguonTongHop[];
  phut: number;
};
