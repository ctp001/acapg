import type { ComponentType } from "react";
import { BanDoTuong, BinhTieuBan, HoSoApush, HopButLang } from "./VatPham";

/**
 * Sổ đăng ký vật phẩm của Thư phòng chính. Mỗi vật là một lối vào một phòng học.
 * Thêm môn mới: vẽ vật trong VatPham.tsx, rồi thêm một dòng ở đây; cảnh thư phòng tự đặt vật,
 * gắn nhãn, phát sáng khi rê chuột và zoom vào vật khi bấm.
 *
 * Mỗi vật nằm trên một lớp của cảnh (`cho`): "ban" là án thư (table.webp), "giay" là tờ văn thư
 * bay bên trái (paperB.webp), "tuong" là khung bản đồ treo tường. Toạ độ tính theo phần trăm lớp đó:
 * left/top là góc trên trái của khung vật, width/height là kích thước khung.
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
  /** Lớp cảnh chứa vật. */
  cho: "ban" | "giay" | "tuong";
  /** Nhãn hiện phía trên hay phía dưới vật. */
  nhan: "tren" | "duoi";
  /** Hình vẽ của vật; bỏ trống khi chính lớp ảnh là vật (tờ văn thư). */
  Hinh?: ComponentType;
};

export const STUDY_ROOM: VatPhamPhong[] = [
  { id: "sat", ten: "SAT Prep", phu: "Luyện thi Digital SAT", moTa: "Tờ văn thư bay giữa thư phòng", href: "/home/", cho: "giay", viTri: { left: 10, top: 12, width: 80, height: 72 }, nhan: "duoi" },
  { id: "ap-world", ten: "AP World History", phu: "Lịch sử thế giới hiện đại", moTa: "Bản đồ cổ Á Âu và Ấn Độ Dương treo tường", href: "/ap-world/", cho: "tuong", viTri: { left: 0, top: 0, width: 100, height: 100 }, nhan: "duoi", Hinh: BanDoTuong },
  { id: "apush", ten: "APUSH", phu: "Lịch sử Hoa Kỳ", moTa: "Tập hồ sơ và cuộn bản đồ cổ", href: "/apush/", cho: "ban", viTri: { left: 23, top: 37, width: 21, height: 19 }, nhan: "tren", Hinh: HoSoApush },
  { id: "ap-bio", ten: "AP Biology", phu: "Sinh học", moTa: "Bình sứ cắm cành lá tiêu bản và kính lúp", href: "/ap-bio/", cho: "ban", viTri: { left: 57.5, top: 4, width: 11.5, height: 42 }, nhan: "duoi", Hinh: BinhTieuBan },
  { id: "ap-lang", ten: "AP Lang", phu: "Tu từ và Luận văn", moTa: "Hộp bút máy ngòi vàng trên giấy dó", href: "/ap-lang/", cho: "ban", viTri: { left: 68, top: 39, width: 19, height: 16 }, nhan: "tren", Hinh: HopButLang },
];
