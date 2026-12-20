"use client";

import type { KetQuaCham } from "@/lib/apush/types";

// Tiến độ AP World lưu trong trình duyệt theo từng tài khoản.
export type LuotThiWorld = { luc: number; giay: number; tra: { id: string; chon: number | null; dung: boolean; co: boolean }[] };
export type BaiVietWorld = { id: string; ban: string; capNhat: number; giay: number; ketQua?: KetQuaCham };
type Kho = { onTap: Record<string, { chon: number; dung: boolean; luc: number }>; thiThu: LuotThiWorld[]; viet: Record<string, BaiVietWorld> };

const rong = (): Kho => ({ onTap: {}, thiThu: [], viet: {} });
const khoa = (uid: string) => `sp.apworld.${uid}`;

export function docKhoWorld(uid: string): Kho {
  try { const raw = localStorage.getItem(khoa(uid)); return raw ? { ...rong(), ...JSON.parse(raw) } : rong(); } catch { return rong(); }
}

export function ghiKhoWorld(uid: string, sua: (k: Kho) => void) {
  const k = docKhoWorld(uid);
  sua(k);
  try { localStorage.setItem(khoa(uid), JSON.stringify(k)); } catch { /* chỉ giữ trong phiên */ }
  return k;
}
