/**
 * Chữ Nôm trên trang mở đầu — CẦN KIỂM TRA trước khi dùng chính thức.
 *
 * Chỉ dùng chữ trong danh sách này, không tự thêm chữ đoán.
 * 書房 (thư phòng) là chữ Hán Việt, viết như sách Nôm vẫn viết từ Hán Việt.
 * Chữ trên con dấu là 𡨸 "chữ": chữ Nôm thuần (bộ 字 + 宁 chỉ âm), như trong 𡨸喃 "chữ Nôm".
 * Nét chữ 𡨸 lấy từ font Nom Na Tong (Quỹ Bảo tồn chữ Nôm, giấy phép MIT), dựng bằng scripts/thu-phong/nom-chu.py.
 * Đổi chữ: sửa `han`, rồi chạy `python3 scripts/build-nom-font.py <thư mục files của @fontsource/noto-serif-tc>`
 * để font rút gọn (components/opening/fonts) có nét cho chữ mới.
 */
export type Nom = { han: string; quoc: string; verified: boolean };

export const NOM = {
  thuPhong: { han: "書房", quoc: "thư phòng", verified: false },
} satisfies Record<string, Nom>;

/** Chữ trên con dấu (ấn). */
export const SEAL = { chu: "\u{21A38}" }; // 𡨸

/**
 * Font "Nom Na Tong". Nếu đặt file vào public/fonts/NomNaTong-Regular.ttf thì đổi dòng dưới
 * thành "/fonts/NomNaTong-Regular.ttf". Để null: dùng Nom Na Tong nếu máy người xem đã cài,
 * nếu không thì dùng bản Noto Serif TC rút gọn đi kèm.
 */
export const NOM_NA_TONG_FILE: string | null = null;
