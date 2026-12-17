import type { CSSProperties } from "react";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const anh = (file: string) => `${BASE}/thu-phong/${file}`;
/** Biến CSS trỏ tới ảnh trong public/thu-phong (có basePath). */
export const bienAnh = (vars: Record<string, string>) =>
  Object.fromEntries(Object.entries(vars).map(([k, f]) => [k, `url("${anh(f)}")`])) as CSSProperties;

/** sáng / trưa / chiều / tối theo giờ máy. */
export function gioTrongNgay(d = new Date()): "sang" | "trua" | "chieu" | "toi" {
  const h = d.getHours();
  return h >= 5 && h < 10 ? "sang" : h >= 10 && h < 15 ? "trua" : h >= 15 && h < 18 ? "chieu" : "toi";
}
