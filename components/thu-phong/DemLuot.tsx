"use client";

import { useEffect } from "react";
import { ghiLuot } from "@/lib/data/luot";

/** Ghi lượt ghé (một lần mỗi ngày mỗi trình duyệt). Đặt một lần ở layout gốc; không hiện gì. */
export function GhiLuot() {
  useEffect(() => { void ghiLuot(); }, []);
  return null;
}
