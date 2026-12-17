"use client";

import { create } from "zustand";
import { supabase } from "./supabase";

/**
 * Bộ đếm lượt ghé thư phòng: mỗi trình duyệt tính một lượt mỗi ngày (giờ Việt Nam).
 * Có Supabase thì gọi hàm ghi_luot_truy_cap / xem_luot_truy_cap; chế độ demo thì đếm trong trình duyệt.
 */
export type Luot = { tong: number; homNay: number };

const KHOA_NGAY = "tpa.luot-ngay";
const homNayVN = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Ho_Chi_Minh" });

export const useLuot = create<{ luot: Luot | null; daGhi: boolean; ghi: () => Promise<void> }>()((set, get) => ({
  luot: null,
  daGhi: false,
  ghi: async () => {
    if (get().daGhi) return;
    set({ daGhi: true });
    let moi = false;
    try {
      moi = localStorage.getItem(KHOA_NGAY) !== homNayVN();
      if (moi) localStorage.setItem(KHOA_NGAY, homNayVN());
    } catch { /* trình duyệt chặn lưu trữ: chỉ xem, không ghi */ }
    try {
      if (supabase) {
        const { data, error } = await supabase.rpc(moi ? "ghi_luot_truy_cap" : "xem_luot_truy_cap");
        if (error || !data) return;
        const d = data as { tong: number; hom_nay: number };
        set({ luot: { tong: Number(d.tong), homNay: Number(d.hom_nay) } });
      } else {
        const cu = JSON.parse(localStorage.getItem("tpa.luot-demo") ?? '{"tong":0,"homNay":0,"ngay":""}');
        if (cu.ngay !== homNayVN()) { cu.homNay = 0; cu.ngay = homNayVN(); }
        if (moi) { cu.tong += 1; cu.homNay += 1; }
        localStorage.setItem("tpa.luot-demo", JSON.stringify(cu));
        set({ luot: { tong: cu.tong, homNay: cu.homNay } });
      }
    } catch { /* bộ đếm hỏng thì trang vẫn chạy bình thường */ }
  },
}));
