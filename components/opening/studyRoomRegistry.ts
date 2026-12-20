import type { ComponentType } from "react";
import { BinhTieuBan, DiaCau, HoSoApush, HopButLang, SachSat } from "./VatPham";

/**
 * Sổ đăng ký vật phẩm của Thư phòng chính. Mỗi vật là một lối vào một phòng học.
 * Thêm môn mới: vẽ vật trong VatPham.tsx, rồi thêm một dòng ở đây; cảnh thư phòng tự đặt vật,
 * gắn nhãn, phát sáng khi rê chuột và zoom vào vật khi bấm.
 *
 * Toạ độ tính theo phần trăm lớp án thư (table.webp, 1354 x 521): left/top là góc trên trái
 * của khung vật, width/height là kích thước khung; vật có thể nhô ra ngoài mép lớp.
 */
export type VatPhamPhong = {
  id: string;
  /** Tên môn trên nhãn. */
  ten: string;
  /** Dòng phụ tiếng Việt trên nhãn. */
  phu: string;
  /** Mô tả cho trình đọc màn hình. */
  moTa: string;
  href: string;
  viTri: { left: number; top: number; width: number; height: number };
  /** Nhãn hiện phía trên hay phía dưới vật. */
  nhan: "tren" | "duoi";
  Hinh: ComponentType;
};

export const STUDY_ROOM: VatPhamPhong[] = [
  { id: "sat", ten: "SAT Prep", phu: "Luyện thi Digital SAT", moTa: "Chồng sách bìa xanh navy", href: "/home/", viTri: { left: 72.8, top: -9.5, width: 10.5, height: 13 }, nhan: "duoi", Hinh: SachSat },
  { id: "apush", ten: "APUSH", phu: "Lịch sử Hoa Kỳ", moTa: "Tập hồ sơ và cuộn bản đồ cổ", href: "/apush/", viTri: { left: 43, top: 43, width: 17, height: 16 }, nhan: "duoi", Hinh: HoSoApush },
  { id: "ap-world", ten: "AP World History", phu: "Lịch sử thế giới hiện đại", moTa: "Quả địa cầu đồng thau", href: "/ap-world/", viTri: { left: 82.6, top: -2, width: 12.5, height: 52 }, nhan: "tren", Hinh: DiaCau },
  { id: "ap-bio", ten: "AP Biology", phu: "Sinh học", moTa: "Bình sứ cắm cành lá tiêu bản và kính lúp", href: "/ap-bio/", viTri: { left: 55.4, top: 3, width: 10.5, height: 37 }, nhan: "duoi", Hinh: BinhTieuBan },
  { id: "ap-lang", ten: "AP Lang", phu: "Tu từ và Luận văn", moTa: "Hộp bút máy ngòi vàng trên giấy dó", href: "/ap-lang/", viTri: { left: 64, top: 46, width: 16, height: 14 }, nhan: "duoi", Hinh: HopButLang },
];
