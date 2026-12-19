"use client";

import type { KetQuaCham } from "@/lib/apush/types";

// Tiến độ AP Lang lưu trong trình duyệt theo từng tài khoản.
export type LuotThiLang = { luc: number; giay: number; tra: { id: string; chon: number | null; dung: boolean; co: boolean }[] };
export type BaiLuanLang = { id: string; ban: string; capNhat: number; giay: number; ketQua?: KetQuaCham };
type Kho = { onTap: Record<string, { chon: number; dung: boolean; luc: number }>; thiThu: LuotThiLang[]; luan: Record<string, BaiLuanLang>; nhap: string };

const rong = (): Kho => ({ onTap: {}, thiThu: [], luan: {}, nhap: "" });
const khoa = (uid: string) => `sp.aplang.${uid}`;

export function docKhoLang(uid: string): Kho {
  try {
    const raw = localStorage.getItem(khoa(uid));
    return raw ? { ...rong(), ...JSON.parse(raw) } : rong();
  } catch {
    return rong();
  }
}

export function ghiKhoLang(uid: string, sua: (k: Kho) => void) {
  const k = docKhoLang(uid);
  sua(k);
  try { localStorage.setItem(khoa(uid), JSON.stringify(k)); } catch { /* chỉ giữ trong phiên */ }
  return k;
}
