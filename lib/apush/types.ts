// Kiểu dữ liệu của phân hệ APUSH. Nội dung bài giảng và câu hỏi do ACAPG tự viết
// theo khung 9 Period của College Board; trích dẫn chỉ lấy từ văn bản gốc thuộc
// phạm vi công cộng và đều ghi nguồn lưu trữ đã đối chiếu.

export type KyNang = "causation" | "comparison" | "ccot" | "sourcing" | "context" | "claims";

export const TEN_KY_NANG: Record<KyNang, { en: string; vi: string }> = {
  causation: { en: "Causation", vi: "Nhân quả" },
  comparison: { en: "Comparison", vi: "So sánh" },
  ccot: { en: "Continuity & Change", vi: "Kế thừa và biến đổi" },
  sourcing: { en: "Sourcing", vi: "Phân tích nguồn" },
  context: { en: "Contextualization", vi: "Bối cảnh" },
  claims: { en: "Claims & Evidence", vi: "Luận điểm và bằng chứng" },
};

/** Một đoạn trích văn bản gốc, đã đối chiếu với bản lưu trữ ở `luuTru`. */
export type NguonGoc = {
  id: string;
  tacGia: string;
  tieuDe: string;
  nam: string;
  /** Ghi chú ngắn về hoàn cảnh ra đời, viết bằng lời của ACAPG. */
  hoanCanh: string;
  /** Đoạn trích nguyên văn. Dấu "…" đánh dấu chỗ lược. */
  trich: string;
  luuTru: { ten: string; url: string };
};

export type ThoiKy = {
  so: number;
  nam: string;
  ten: string;
  /** Câu tóm lược tiếng Anh, viết lại theo khung CED. */
  tomLuoc: string;
  /** Tỷ trọng trong đề thi theo CED. */
  tyTrong: string;
  /** Mốc lịch sử Việt Nam cùng thời, để đặt hai dòng sử cạnh nhau. */
  vietNam: { nam: string; viec: string };
  sanSang: boolean;
};

/** Đoạn văn bài giảng. `[[...]]` đánh dấu khái niệm then chốt để tô nổi. */
export type DoanGiang = { van: string };

export type GhiChuLe = { neo: string; vi: string };

export type MucGiang = {
  id: string;
  chuDe: string; // "3.2"
  tieuDe: string;
  doan: DoanGiang[];
  khaiNiem: { ten: string; giai: string }[];
  le?: GhiChuLe[];
  nguon?: string[];
};

export type CauTracNghiem = {
  id: string;
  nguon: string; // id NguonGoc
  hoi: string;
  luaChon: [string, string, string, string];
  dung: 0 | 1 | 2 | 3;
  /** Lý do đúng hoặc sai cho từng phương án, cùng thứ tự với `luaChon`. */
  giai: [string, string, string, string];
  kyNang: KyNang;
  chuDe: string;
  thoiKy: number;
};

export type DeLuan = {
  id: string;
  loai: "DBQ" | "LEQ";
  thoiKy: number;
  de: string;
  /** Khoảng năm giới hạn bài viết. */
  khoang: string;
  /** Với DBQ: 7 tài liệu (id NguonGoc), theo thứ tự đánh số. */
  taiLieu?: string[];
  phut: number;
  goiY: string[];
};

export type DiemTieuChi = {
  ma: "thesis" | "context" | "evidence" | "analysis";
  diem: number;
  toiDa: number;
  nhanXet: string;
};

export type CauDanhDau = {
  cau: string;
  loai: "thesis" | "context" | "evidence" | "sourcing" | "reasoning" | "complexity" | "narration" | "weak";
  ghiChu: string;
  vietLai?: string;
};

export type KetQuaCham = {
  tong: number;
  toiDa: number;
  tieuChi: DiemTieuChi[];
  cau: CauDanhDau[];
  loiKhuyen: string[];
  /** "ai" khi máy chấm trả về; "tu-cham" khi học sinh tự đối chiếu rubric. */
  cach: "ai" | "tu-cham";
  /** Ngôn ngữ của nhận xét máy chấm trả về. */
  ngonNgu?: "vi" | "en";
};
