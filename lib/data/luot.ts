"use client";

import { supabase } from "./supabase";

/**
 * Sổ khách: mỗi trình duyệt ghi một lượt ghé mỗi ngày (giờ Việt Nam).
 * Ai cũng ghi được, chỉ quản trị đọc được (kiểm tra ở phía Supabase, không ở trình duyệt).
 * Chế độ demo thì đếm trong trình duyệt để xem thử giao diện.
 */
export type NgayKhach = { ngay: string; soLuot: number };
export type SoKhach = { tong: number; homNay: number; cacNgay: NgayKhach[] };

const KHOA_NGAY = "tpa.luot-ngay";
const KHOA_DEMO = "tpa.luot-demo";
export const ngayVN = (d = new Date()) => d.toLocaleDateString("en-CA", { timeZone: "Asia/Ho_Chi_Minh" });

let daGhi = false;
export async function ghiLuot() {
  if (daGhi) return;
  daGhi = true;
  try {
    if (localStorage.getItem(KHOA_NGAY) === ngayVN()) return;
    localStorage.setItem(KHOA_NGAY, ngayVN());
  } catch { return; /* không lưu được thì không ghi, tránh đếm trùng */ }
  try {
    if (supabase) await supabase.rpc("ghi_luot_truy_cap");
    else {
      const m = JSON.parse(localStorage.getItem(KHOA_DEMO) ?? "{}") as Record<string, number>;
      m[ngayVN()] = (m[ngayVN()] ?? 0) + 1;
      localStorage.setItem(KHOA_DEMO, JSON.stringify(m));
    }
  } catch { /* bộ đếm hỏng thì trang vẫn chạy bình thường */ }
}

export async function laQuanTri(): Promise<boolean> {
  if (!supabase) return true; // demo: ai cũng xem được để thử giao diện
  const { data, error } = await supabase.rpc("la_quan_tri");
  return !error && data === true;
}

export async function xemSoKhach(soNgay = 30): Promise<SoKhach | null> {
  if (supabase) {
    const { data, error } = await supabase.rpc("xem_so_khach", { so_ngay: soNgay });
    if (error || !data) return null;
    const d = data as { tong: number; hom_nay: number; cac_ngay: { ngay: string; so_luot: number }[] | null };
    return { tong: Number(d.tong), homNay: Number(d.hom_nay), cacNgay: (d.cac_ngay ?? []).map((x) => ({ ngay: x.ngay, soLuot: Number(x.so_luot) })) };
  }
  const m = JSON.parse(localStorage.getItem(KHOA_DEMO) ?? "{}") as Record<string, number>;
  const cacNgay: NgayKhach[] = [];
  for (let i = soNgay - 1; i >= 0; i--) {
    const ngay = ngayVN(new Date(Date.now() - i * 86400000));
    cacNgay.push({ ngay, soLuot: m[ngay] ?? 0 });
  }
  return { tong: Object.values(m).reduce((a, b) => a + b, 0), homNay: m[ngayVN()] ?? 0, cacNgay };
}
