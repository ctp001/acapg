"use client";

import type { KetQuaCham } from "./types";

// Tiến độ APUSH lưu trong trình duyệt theo từng tài khoản.
export type LuotThi = { luc: number; giay: number; tra: { id: string; chon: number | null; dung: boolean; co: boolean }[] };
export type BaiLuan = { deId: string; ban: string; capNhat: number; giay: number; ketQua?: KetQuaCham };
type Kho = { onTap: Record<string, { chon: number; dung: boolean; luc: number }>; thiThu: LuotThi[]; luan: Record<string, BaiLuan> };

const rong = (): Kho => ({ onTap: {}, thiThu: [], luan: {} });
const khoa = (uid: string) => `sp.apush.${uid}`;

export function docKho(uid: string): Kho {
  try {
    const raw = localStorage.getItem(khoa(uid));
    return raw ? { ...rong(), ...JSON.parse(raw) } : rong();
  } catch {
    return rong();
  }
}

export function ghiKho(uid: string, sua: (k: Kho) => void) {
  const k = docKho(uid);
  sua(k);
  try {
    localStorage.setItem(khoa(uid), JSON.stringify(k));
  } catch {
    /* trình duyệt chặn lưu trữ: tiến độ chỉ còn trong phiên này */
  }
  return k;
}
