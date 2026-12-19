"use client";

import type { KetQuaCham } from "@/lib/apush/types";

// Tiến độ AP Biology lưu trong trình duyệt theo từng tài khoản.
export type LuotThiBio = { luc: number; giay: number; tra: { id: string; chon: number | null; dung: boolean; co: boolean }[] };
export type BaiFrq = { id: string; ban: string; capNhat: number; giay: number; ketQua?: KetQuaCham };
type Kho = { onTap: Record<string, { chon: number; dung: boolean; luc: number }>; thiThu: LuotThiBio[]; frq: Record<string, BaiFrq> };

const rong = (): Kho => ({ onTap: {}, thiThu: [], frq: {} });
const khoa = (uid: string) => `sp.apbio.${uid}`;

export function docKhoBio(uid: string): Kho {
  try {
    const raw = localStorage.getItem(khoa(uid));
    return raw ? { ...rong(), ...JSON.parse(raw) } : rong();
  } catch {
    return rong();
  }
}

export function ghiKhoBio(uid: string, sua: (k: Kho) => void) {
  const k = docKhoBio(uid);
  sua(k);
  try { localStorage.setItem(khoa(uid), JSON.stringify(k)); } catch { /* chỉ giữ trong phiên */ }
  return k;
}
