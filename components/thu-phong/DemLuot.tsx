"use client";

import { useEffect } from "react";
import { t, useLang } from "@/lib/i18n";
import { useLuot } from "@/lib/data/luot";

/** Ghi lượt ghé (một lần mỗi ngày mỗi trình duyệt). Đặt một lần ở layout gốc. */
export function GhiLuot() {
  const ghi = useLuot((s) => s.ghi);
  useEffect(() => { void ghi(); }, [ghi]);
  return null;
}

/** "1.234 lượt ghé thư phòng, hôm nay 56": chưa có số thì không hiện gì. */
export function DemLuot({ className }: { className?: string }) {
  const luot = useLuot((s) => s.luot);
  const lang = useLang((s) => s.lang);
  if (!luot || luot.tong < 1) return null;
  const so = (n: number) => n.toLocaleString(lang === "vi" ? "vi-VN" : "en-US");
  return (
    <p className={className}>
      {t("{n} visits to the study", { n: so(luot.tong) })}
      {luot.homNay > 0 && <>, {t("{n} today", { n: so(luot.homNay) })}</>}
    </p>
  );
}
