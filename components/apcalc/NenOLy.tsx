"use client";

import { useEffect, useRef } from "react";

/**
 * Nền sống của phòng AP Calculus, một canvas: giấy kẻ ô ly (ô nhỏ, ô lớn), trục toạ độ Descartes, một
 * đường cong với tiếp tuyến trượt chậm dọc theo nó, một vùng tích phân tô nhạt và đồ thị đạo hàm nét đứt.
 * Mọi lớp lệch rất khẽ theo chuột. Giảm chuyển động: một khung tĩnh. Tab ẩn: dừng.
 */
export function NenOLy() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const tinh = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const css = getComputedStyle(document.documentElement);
    const rgb = (bien: string, du: string) => {
      const hex = (css.getPropertyValue(bien).trim() || du).replace("#", "");
      return `${parseInt(hex.slice(0, 2), 16)}, ${parseInt(hex.slice(2, 4), 16)}, ${parseInt(hex.slice(4, 6), 16)}`;
    };
    const MAU = { ke: rgb("--ac-ke", "#1f6f78"), co: rgb("--ac-co-vit", "#1f6f78"), son: rgb("--ac-son", "#b23a48"), muc: rgb("--ac-muc", "#1e242b"), dong: rgb("--ac-dong", "#b45309") };

    let w = 0, h = 0;
    const chuot = { x: 0, y: 0, tx: 0, ty: 0 };
    const doKich = () => {
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      w = innerWidth; h = innerHeight;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    doKich();
    const onMove = (e: PointerEvent) => { chuot.tx = e.clientX / w - 0.5; chuot.ty = e.clientY / h - 0.5; };

    // hệ toạ độ toán: gốc ở 58% ngang, 62% dọc; một đơn vị = 64 px
    const DV = 64;
    const f = (x: number) => 0.9 * Math.sin(0.9 * x) + 0.12 * x * x - 0.6;
    const df = (x: number) => 0.81 * Math.cos(0.9 * x) + 0.24 * x;

    const ve = (thoiGian: number) => {
      chuot.x += (chuot.tx - chuot.x) * 0.05;
      chuot.y += (chuot.ty - chuot.y) * 0.05;
      ctx.clearRect(0, 0, w, h);

      // lớp 1: ô ly, lệch ít nhất
      const lx = -chuot.x * 6, ly = -chuot.y * 5;
      ctx.lineWidth = 1;
      for (const [buoc, a] of [[16, 0.07], [80, 0.13]] as const) {
        ctx.strokeStyle = `rgba(${MAU.ke}, ${a})`;
        ctx.beginPath();
        for (let x = ((lx % buoc) + buoc) % buoc; x < w; x += buoc) { ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, h); }
        for (let y = ((ly % buoc) + buoc) % buoc; y < h; y += buoc) { ctx.moveTo(0, y + 0.5); ctx.lineTo(w, y + 0.5); }
        ctx.stroke();
      }

      // lớp 2: trục, đồ thị, tiếp tuyến, vùng tích phân
      const ox = w * 0.58 - chuot.x * 14, oy = h * 0.62 - chuot.y * 10;
      const P = (x: number, y: number): [number, number] => [ox + x * DV, oy - y * DV];
      const x0 = -ox / DV - 0.5, x1 = (w - ox) / DV + 0.5;

      ctx.strokeStyle = `rgba(${MAU.muc}, 0.16)`; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(0, oy); ctx.lineTo(w, oy); ctx.moveTo(ox, 0); ctx.lineTo(ox, h); ctx.stroke();

      // vùng tích phân thở nhẹ: cận phải dao động chậm
      const b = 1.6 + (tinh ? 0 : 0.5 * Math.sin(thoiGian / 4200));
      ctx.fillStyle = `rgba(${MAU.co}, 0.045)`;
      ctx.beginPath(); ctx.moveTo(...P(-1.2, 0));
      for (let x = -1.2; x <= b; x += 0.05) ctx.lineTo(...P(x, f(x)));
      ctx.lineTo(...P(b, 0)); ctx.closePath(); ctx.fill();

      // đồ thị f
      ctx.strokeStyle = `rgba(${MAU.co}, 0.2)`; ctx.lineWidth = 2;
      ctx.beginPath();
      for (let x = x0; x <= x1; x += 0.04) { const [px, py] = P(x, f(x)); if (x === x0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
      ctx.stroke();

      // đồ thị f' nét đứt
      ctx.setLineDash([6, 6]); ctx.strokeStyle = `rgba(${MAU.dong}, 0.16)`; ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let x = x0; x <= x1; x += 0.05) { const [px, py] = P(x, df(x)); if (x === x0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
      ctx.stroke(); ctx.setLineDash([]);

      // tiếp tuyến trượt dọc đường cong
      const a = tinh ? 0.8 : -2.5 + 5 * (0.5 + 0.5 * Math.sin(thoiGian / 6500));
      const m = df(a), d = 1.6;
      ctx.strokeStyle = `rgba(${MAU.son}, 0.22)`; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(...P(a - d, f(a) - m * d)); ctx.lineTo(...P(a + d, f(a) + m * d)); ctx.stroke();
      ctx.fillStyle = `rgba(${MAU.son}, 0.32)`;
      ctx.beginPath(); ctx.arc(...P(a, f(a)), 3.5, 0, Math.PI * 2); ctx.fill();
    };

    let raf = 0;
    const chay = (t: number) => { ve(t); raf = requestAnimationFrame(chay); };
    const anHien = () => { cancelAnimationFrame(raf); if (!document.hidden && !tinh) raf = requestAnimationFrame(chay); };
    const onResize = () => { doKich(); if (tinh) ve(0); };

    addEventListener("resize", onResize);
    if (tinh) ve(0);
    else { addEventListener("pointermove", onMove, { passive: true }); document.addEventListener("visibilitychange", anHien); raf = requestAnimationFrame(chay); }
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", onResize);
      removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", anHien);
    };
  }, []);

  return (
    <div className="ap-nen" aria-hidden>
      <canvas ref={ref} />
    </div>
  );
}
