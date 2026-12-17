"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/lib/data/auth";
import { t } from "@/lib/i18n";
import { SEAL } from "@/lib/nom";
import "@/components/thu-phong/thu-phong.css";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Nghi thức vào thư phòng sau khi đăng nhập/đăng ký trong thẻ:
 * đóng ấn son → hai quan vái chào → cuộn giấy lại → mực loang phủ cảnh → chuyển trang.
 * Lớp mực gắn vào <body> để còn nguyên qua lúc chuyển trang; AppShell rút mực khi trang đã sẵn.
 */
function nghiThuc(form: HTMLElement | null, go: () => void) {
  const khung = form?.closest<HTMLElement>(".au-khung");
  khung?.classList.add("au-mung");
  const timers: number[] = [];
  timers.push(window.setTimeout(() => {
    const c = form?.closest<HTMLElement>(".au-cuon");
    if (c) { c.style.setProperty("--au-h", `${c.offsetHeight}px`); c.classList.add("au-cuon--lai"); }
  }, 1350));
  timers.push(window.setTimeout(() => {
    const r = (khung ?? document.body).getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const d = 2.4 * Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const lop = document.createElement("div");
    lop.className = "tpa-muc";
    lop.setAttribute("aria-hidden", "true");
    const giot = document.createElement("img");
    giot.src = `${BASE}/thu-phong/muc-loang.webp`;
    giot.alt = "";
    giot.style.cssText = `left:${x - d / 2}px;top:${y - d / 2}px;width:${d}px;height:${d}px`;
    lop.appendChild(giot);
    document.body.appendChild(lop);
    // lưới an toàn: không bao giờ để mực che màn hình mãi
    window.setTimeout(() => lop.remove(), 7000);
  }, 1850));
  timers.push(window.setTimeout(go, 2650));
  return () => timers.forEach(clearTimeout);
}

/** Dùng trong form đăng nhập/đăng ký: đặt `justIn.current = true` trước khi gửi. */
export function useVaoThuPhong(next: string) {
  const { profile, loading } = useAuth();
  const router = useRouter();
  const justIn = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const [stamped, setStamped] = useState(false);
  const started = useRef(false);
  const stop = useRef<() => void>(() => {});

  useEffect(() => {
    if (loading || !profile || started.current) return;
    started.current = true;
    if (justIn.current && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStamped(true);
      stop.current = nghiThuc(formRef.current, () => router.replace(next));
      return;
    }
    router.replace(next);
  }, [loading, profile, next, router]);
  useEffect(() => () => stop.current(), []);

  return { justIn, formRef, stamped };
}

/** Ấn son 𡨸 đóng lên tờ giấy. */
export function DauSon() {
  return (
    <div className="au-dong-an" aria-live="polite">
      <span className="au-dong-an-muc" aria-hidden />
      <span className="au-dong-an-dau" lang="vi-Hani">{SEAL.chu}</span>
      <span className="sr-only">{t("Logged in")}</span>
    </div>
  );
}
