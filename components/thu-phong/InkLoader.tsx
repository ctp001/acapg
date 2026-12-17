"use client";

import { useEffect, useLayoutEffect } from "react";
import { anh } from "./anh";
import { t } from "@/lib/i18n";
import "./thu-phong.css";

/** Màn chờ: thỏi mực xoay trên nghiên, mực loang thành vòng tròn (viên tướng). */
export function InkLoader({ label }: { label?: string }) {
  return (
    <div className="tpa-cho" role="status" aria-live="polite">
      <svg className="tpa-cho-ve" viewBox="0 0 200 200" aria-hidden>
        <defs>
          <filter id="tpa-nhoe" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="4" />
            <feDisplacementMap in="SourceGraphic" scale="5" />
          </filter>
        </defs>
        <circle className="tpa-cho-loang" cx="100" cy="100" r="78" />
        <path className="tpa-cho-vien" d="M 160 52 A 78 78 0 1 0 172 86" filter="url(#tpa-nhoe)" pathLength="100" />
        <g className="tpa-cho-nghien">
          <rect x="62" y="62" width="76" height="86" rx="12" className="tpa-da" />
          <rect x="68" y="68" width="64" height="74" rx="9" className="tpa-da-mat" />
          <ellipse cx="100" cy="82" rx="22" ry="8.5" className="tpa-gieng" />
          <ellipse cx="100" cy="82" rx="14" ry="5" className="tpa-gon" />
          <ellipse cx="100" cy="82" rx="14" ry="5" className="tpa-gon tpa-gon--2" />
        </g>
        <g className="tpa-cho-thoi">
          <g className="tpa-cho-thoi-quay">
            <rect x="90" y="102" width="20" height="34" rx="3" className="tpa-thoi" />
            <rect x="90" y="112" width="20" height="9" className="tpa-thoi-dai" />
            <rect x="93" y="104" width="4" height="30" rx="2" className="tpa-thoi-bong" />
          </g>
        </g>
      </svg>
      <p className="tpa-cho-chu">{label ?? t("Grinding ink…")}</p>
    </div>
  );
}

/** Trang đã sẵn: rút lớp mực mà nghi thức đăng nhập để lại. */
export function useRutMuc(ready: boolean) {
  // vừa từ Google trở về: phủ sẵn lớp mực (như lúc vừa đóng dấu) để rút ra khi trang sẵn
  useLayoutEffect(() => {
    let ve = false;
    try { ve = sessionStorage.getItem("tpa.muc-ve") === "1"; sessionStorage.removeItem("tpa.muc-ve"); } catch {}
    if (!ve || document.querySelector(".tpa-muc") || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const d = 2.4 * Math.hypot(innerWidth / 2, innerHeight / 2);
    const lop = document.createElement("div");
    lop.className = "tpa-muc tpa-muc--phu";
    lop.setAttribute("aria-hidden", "true");
    const giot = document.createElement("img");
    giot.src = anh("muc-loang.webp");
    giot.alt = "";
    giot.style.cssText = `left:${innerWidth / 2 - d / 2}px;top:${innerHeight / 2 - d / 2}px;width:${d}px;height:${d}px`;
    lop.appendChild(giot);
    document.body.appendChild(lop);
    window.setTimeout(() => lop.remove(), 7000);
  }, []);
  useEffect(() => {
    if (!ready) return;
    const lop = document.querySelector<HTMLElement>(".tpa-muc");
    if (!lop || lop.classList.contains("tpa-muc--rut")) return;
    lop.classList.add("tpa-muc--rut");
    window.setTimeout(() => lop.remove(), 950);
  }, [ready]);
}
