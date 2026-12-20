"use client";

import type { KetQuaCham } from "@/lib/apush/types";

// Tiến độ AP Calculus lưu trong trình duyệt theo từng tài khoản.
export type LuotThiCalc = { luc: number; giay: number; tra: { id: string; chon: number | null; dung: boolean; co: boolean; phan: "A" | "B" }[] };
export type BaiFrqCalc = { id: string; ban: string; capNhat: number; giay: number; ketQua?: KetQuaCham };
type Kho = { onTap: Record<string, { chon: number; dung: boolean; luc: number; goiY: boolean }>; thiThu: LuotThiCalc[]; frq: Record<string, BaiFrqCalc> };

const rong = (): Kho => ({ onTap: {}, thiThu: [], frq: {} });
const khoa = (uid: string) => `sp.apcalc.${uid}`;

export function docKhoCalc(uid: string): Kho {
  try { const raw = localStorage.getItem(khoa(uid)); return raw ? { ...rong(), ...JSON.parse(raw) } : rong(); } catch { return rong(); }
}

export function ghiKhoCalc(uid: string, sua: (k: Kho) => void) {
  const k = docKhoCalc(uid);
  sua(k);
  try { localStorage.setItem(khoa(uid), JSON.stringify(k)); } catch { /* chỉ giữ trong phiên */ }
  return k;
}
