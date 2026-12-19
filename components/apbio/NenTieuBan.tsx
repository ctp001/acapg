"use client";

import { useEffect, useRef } from "react";

/**
 * Nền sống của phòng tiêu bản AP Biology, một canvas:
 * – hai chuỗi xoắn kép DNA mờ trôi ngang, xoay pha chậm;
 * – lưới tế bào thực vật (vách, nhân, lục lạp) ở góc dưới trái;
 * – gân lá phân nhánh từ mép phải, vẽ một lần ra canvas phụ;
 * – hạt phấn hoa và bào quan phát sáng lơ lửng.
 * Mọi lớp lệch theo chuột với độ sâu khác nhau. Giảm chuyển động: một khung tĩnh. Tab ẩn: dừng.
 */
export function NenTieuBan() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const tinh = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const REU = "27, 94, 58";
    const TE_BAO = "15, 118, 110";
    const PHAN = "180, 83, 9";
    const MUC = "26, 36, 30";

    let w = 0, h = 0;
    let la: HTMLCanvasElement | null = null;
    let teBao: HTMLCanvasElement | null = null;
    const chuot = { x: 0, y: 0, tx: 0, ty: 0 };

    // Gân lá: một gân chính cong, các gân bên phân nhánh đệ quy
    const veLa = (s: number) => {
      const c = document.createElement("canvas");
      c.width = c.height = Math.ceil(s);
      const g = c.getContext("2d")!;
      g.strokeStyle = `rgba(${REU}, 1)`;
      g.lineCap = "round";
      const nhanh = (x: number, y: number, goc: number, dai: number, day: number, tang: number) => {
        if (tang > 5 || dai < 6) return;
        const x2 = x + Math.cos(goc) * dai, y2 = y + Math.sin(goc) * dai;
        g.lineWidth = day;
        g.beginPath(); g.moveTo(x, y);
        g.quadraticCurveTo((x + x2) / 2 + Math.sin(goc) * dai * 0.08, (y + y2) / 2 - Math.cos(goc) * dai * 0.08, x2, y2);
        g.stroke();
        const so = tang === 0 ? 9 : 2;
        for (let i = 1; i <= so; i++) {
          const t = i / (so + 1);
          const bx = x + (x2 - x) * t, by = y + (y2 - y) * t;
          const lech = (tang === 0 ? 0.75 : 0.55) * (i % 2 ? 1 : -1);
          nhanh(bx, by, goc + lech, dai * (tang === 0 ? 0.42 * (1 - t * 0.5) : 0.45), day * 0.55, tang + 1);
        }
      };
      nhanh(s * 0.98, s * 0.98, -Math.PI * 0.75, s * 1.05, 3.2, 0);
      return c;
    };

    // Lưới tế bào thực vật: ô có vách dày, nhân và vài lục lạp
    const veTeBao = (s: number) => {
      const c = document.createElement("canvas");
      c.width = c.height = Math.ceil(s);
      const g = c.getContext("2d")!;
      const o = s / 4.2;
      for (let r = 0; r < 5; r++) for (let k = 0; k < 5; k++) {
        const x = k * o + (r % 2 ? o * 0.5 : 0), y = r * o * 0.82;
        g.strokeStyle = `rgba(${TE_BAO}, 1)`;
        g.lineWidth = 1.6;
        g.beginPath(); g.roundRect(x + 3, y + 3, o - 6, o * 0.82 - 6, o * 0.16); g.stroke();
        g.lineWidth = 0.8;
        g.beginPath(); g.roundRect(x + 8, y + 8, o - 16, o * 0.82 - 16, o * 0.12); g.stroke();
        g.fillStyle = `rgba(${TE_BAO}, 0.55)`;
        g.beginPath(); g.arc(x + o * 0.62, y + o * 0.36, o * 0.1, 0, Math.PI * 2); g.fill();
        g.fillStyle = `rgba(${REU}, 0.6)`;
        for (let j = 0; j < 4; j++) {
          g.beginPath();
          g.ellipse(x + o * (0.22 + 0.13 * j), y + o * (0.58 - (j % 2) * 0.12), o * 0.06, o * 0.03, j, 0, Math.PI * 2);
          g.fill();
        }
      }
      return c;
    };

    const HAT = Array.from({ length: 40 }, (_, i) => ({
      x: Math.random(), y: Math.random(), z: 0.3 + Math.random() * 0.9, p: Math.random() * 6.28,
      vx: (Math.random() - 0.5) * 0.004, vy: -0.002 - Math.random() * 0.005, phan: i % 3 === 0,
    }));

    const doKich = () => {
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      w = innerWidth; h = innerHeight;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      la = veLa(Math.min(w, h) * 0.75);
      teBao = veTeBao(Math.min(w, h) * 0.42);
    };
    doKich();
    const onMove = (e: PointerEvent) => { chuot.tx = e.clientX / w - 0.5; chuot.ty = e.clientY / h - 0.5; };

    const xoan = (oy: number, bienDo: number, pha: number, dx: number, mo: number) => {
      const buoc = 6, chuKy = 180;
      const y = (x: number, lech: number) => oy + Math.sin((x + dx) / chuKy * Math.PI * 2 + pha + lech) * bienDo;
      for (const [lech, mau] of [[0, REU], [Math.PI, TE_BAO]] as const) {
        ctx.strokeStyle = `rgba(${mau}, ${mo})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let x = -20; x <= w + 20; x += buoc) x === -20 ? ctx.moveTo(x, y(x, lech)) : ctx.lineTo(x, y(x, lech));
        ctx.stroke();
      }
      ctx.strokeStyle = `rgba(${MUC}, ${mo * 0.6})`;
      ctx.lineWidth = 1;
      const bac = chuKy / 10;
      const dau = -((dx % bac) + bac) % bac;
      for (let x = dau; x <= w; x += bac) {
        ctx.beginPath(); ctx.moveTo(x, y(x, 0)); ctx.lineTo(x, y(x, Math.PI)); ctx.stroke();
      }
    };

    const ve = (t: number) => {
      chuot.x += (chuot.tx - chuot.x) * 0.05;
      chuot.y += (chuot.ty - chuot.y) * 0.05;
      ctx.clearRect(0, 0, w, h);

      if (la) {
        ctx.globalAlpha = 0.1;
        ctx.drawImage(la, w - la.width + 30 - chuot.x * 30, h - la.height + 30 - chuot.y * 30);
      }
      if (teBao) {
        ctx.globalAlpha = 0.09;
        ctx.drawImage(teBao, -30 - chuot.x * 18, h - teBao.height * 0.85 - chuot.y * 18);
      }
      ctx.globalAlpha = 1;

      xoan(h * 0.2 - chuot.y * 24, 26, t * 0.0006, t * 0.012 + chuot.x * 60, 0.16);
      xoan(h * 0.72 - chuot.y * 12, 18, t * 0.0004 + 1.4, -t * 0.008 + chuot.x * 30, 0.1);

      for (const b of HAT) {
        if (!tinh) {
          b.x += b.vx * 0.016 * b.z; b.y += b.vy * 0.016 * b.z;
          if (b.y < -0.05) { b.y = 1.05; b.x = Math.random(); }
          if (b.x < -0.05) b.x = 1.05; else if (b.x > 1.05) b.x = -0.05;
        }
        const x = b.x * w - chuot.x * 34 * b.z, y = b.y * h - chuot.y * 34 * b.z;
        const r = 1.2 + b.z * 2.2;
        const sang = 0.22 + 0.25 * Math.abs(Math.sin(t * 0.0009 + b.p));
        const mau = b.phan ? PHAN : TE_BAO;
        const g = ctx.createRadialGradient(x, y, 0, x, y, r * 4);
        g.addColorStop(0, `rgba(${mau}, ${sang * 0.6})`);
        g.addColorStop(1, `rgba(${mau}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(x, y, r * 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = `rgba(${mau}, ${sang + 0.2})`;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
        if (b.phan) {
          // gai hạt phấn
          ctx.strokeStyle = `rgba(${mau}, ${sang})`;
          ctx.lineWidth = 0.8;
          for (let k = 0; k < 8; k++) {
            const a = (k / 8) * Math.PI * 2 + t * 0.0003;
            ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); ctx.lineTo(x + Math.cos(a) * r * 1.7, y + Math.sin(a) * r * 1.7); ctx.stroke();
          }
        }
      }
    };

    const onResize = () => { doKich(); if (tinh) ve(0); };
    addEventListener("pointermove", onMove, { passive: true });
    addEventListener("resize", onResize);
    let raf = 0;
    const khung = (t: number) => {
      raf = requestAnimationFrame(khung);
      if (document.hidden) return;
      ve(t);
    };
    if (tinh) ve(0);
    else raf = requestAnimationFrame(khung);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", onMove);
      removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="ap-nen" aria-hidden>
      <canvas ref={ref} />
    </div>
  );
}
