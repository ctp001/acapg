"use client";

import { useEffect, useRef } from "react";

/**
 * Nền sống của phòng biên tập AP Lang, một canvas:
 * – giấy bản thảo kẻ dòng mờ với đường lề son, vẽ một lần ra canvas phụ;
 * – vài nét bút lông thanh đậm dài, cũng vẽ sẵn;
 * – dấu ngoặc kép, ¶, §, dấu chấm phẩy… trôi chậm ở nhiều độ sâu;
 * – bụi giấy và giọt mực ánh đồng lơ lửng.
 * Mọi lớp lệch theo chuột (parallax). Giảm chuyển động: một khung tĩnh. Tab ẩn: dừng.
 */
export function NenBienTap() {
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
    const MUC = rgb("--al-muc", "#1c1917");
    const SON = rgb("--al-son", "#991b1b");
    const XANH = rgb("--al-xanh-muc", "#1e3a8a");
    const DONG = rgb("--al-dong", "#b45309");
    const RUOU = rgb("--al-vang-ruou", "#881337");

    let w = 0, h = 0;
    let giay: HTMLCanvasElement | null = null;
    let but: HTMLCanvasElement | null = null;
    const chuot = { x: 0, y: 0, tx: 0, ty: 0 };

    // Giấy bản thảo: dòng kẻ ngang, đường lề son bên trái, lỗ đục ở mép
    const veGiay = () => {
      const c = document.createElement("canvas");
      c.width = Math.ceil(w + 80); c.height = Math.ceil(h + 80);
      const g = c.getContext("2d")!;
      g.strokeStyle = `rgba(${XANH}, 0.09)`;
      g.lineWidth = 1;
      for (let y = 64; y < c.height; y += 32) { g.beginPath(); g.moveTo(0, y + 0.5); g.lineTo(c.width, y + 0.5); g.stroke(); }
      const le = Math.min(140, c.width * 0.1);
      g.strokeStyle = `rgba(${SON}, 0.16)`;
      g.beginPath(); g.moveTo(le, 0); g.lineTo(le, c.height); g.stroke();
      g.beginPath(); g.moveTo(le + 4, 0); g.lineTo(le + 4, c.height); g.stroke();
      g.fillStyle = `rgba(${MUC}, 0.05)`;
      for (let y = 120; y < c.height; y += 220) { g.beginPath(); g.arc(le * 0.4, y, 9, 0, Math.PI * 2); g.fill(); }
      return c;
    };

    // Nét bút lông: đường cong bezier, bề dày thay đổi theo áp lực, đầu nét vuốt nhọn
    const veBut = () => {
      const c = document.createElement("canvas");
      c.width = Math.ceil(w + 120); c.height = Math.ceil(h + 120);
      const g = c.getContext("2d")!;
      const net = (pts: [number, number][], day: number, mau: string) => {
        const buoc = 90;
        const diem = (t: number) => {
          const [p0, p1, p2, p3] = pts;
          const u = 1 - t;
          return [u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0], u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]];
        };
        g.fillStyle = mau;
        for (let i = 0; i <= buoc; i++) {
          const t = i / buoc;
          const [x, y] = diem(t);
          const ap = Math.sin(Math.PI * Math.pow(t, 0.8)) * (0.7 + 0.3 * Math.sin(t * 9));
          g.beginPath(); g.ellipse(x, y, Math.max(0.6, day * ap), Math.max(0.4, day * ap * 0.45), -0.6, 0, Math.PI * 2); g.fill();
        }
      };
      const W = c.width, H = c.height;
      net([[W * 0.62, H * 0.12], [W * 0.78, H * 0.02], [W * 0.95, H * 0.22], [W * 1.02, H * 0.1]], 7, `rgba(${MUC}, 0.07)`);
      net([[W * 0.68, H * 0.9], [W * 0.8, H * 0.72], [W * 0.9, H * 0.98], [W * 1.02, H * 0.78]], 9, `rgba(${RUOU}, 0.06)`);
      net([[-W * 0.02, H * 0.62], [W * 0.08, H * 0.5], [W * 0.14, H * 0.74], [W * 0.26, H * 0.58]], 5, `rgba(${XANH}, 0.06)`);
      return c;
    };

    const KY = ["“", "”", "¶", "§", ";", "—", "&", "‘", "’", ":"];
    const CHU = Array.from({ length: 22 }, (_, i) => ({
      k: KY[i % KY.length], x: Math.random(), y: Math.random(), z: 0.3 + Math.random() * 0.9,
      vx: (Math.random() - 0.5) * 0.0025, vy: -0.0015 - Math.random() * 0.002, r: (Math.random() - 0.5) * 0.6,
      mau: i % 5 === 0 ? SON : i % 3 === 0 ? XANH : MUC,
    }));
    const BUI = Array.from({ length: 46 }, () => ({
      x: Math.random(), y: Math.random(), z: 0.3 + Math.random() * 0.9, p: Math.random() * 6.28,
      vx: (Math.random() - 0.5) * 0.003, vy: -0.001 - Math.random() * 0.003,
    }));

    const doKich = () => {
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      w = innerWidth; h = innerHeight;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      giay = veGiay();
      but = veBut();
    };
    doKich();
    const onMove = (e: PointerEvent) => { chuot.tx = e.clientX / w - 0.5; chuot.ty = e.clientY / h - 0.5; };

    const ve = (t: number) => {
      chuot.x += (chuot.tx - chuot.x) * 0.05;
      chuot.y += (chuot.ty - chuot.y) * 0.05;
      ctx.clearRect(0, 0, w, h);
      if (giay) ctx.drawImage(giay, -40 - chuot.x * 10, -40 - chuot.y * 10);
      if (but) ctx.drawImage(but, -60 - chuot.x * 36, -60 - chuot.y * 36);

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (const c of CHU) {
        if (!tinh) {
          c.x += c.vx * 0.016 * c.z; c.y += c.vy * 0.016 * c.z;
          if (c.y < -0.08) { c.y = 1.08; c.x = Math.random(); }
          if (c.x < -0.08) c.x = 1.08; else if (c.x > 1.08) c.x = -0.08;
        }
        const x = c.x * w - chuot.x * 50 * c.z, y = c.y * h - chuot.y * 50 * c.z;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(c.r + Math.sin(t * 0.0003 + c.z * 4) * 0.08);
        ctx.font = `${Math.round(26 + c.z * 46)}px "Libre Baskerville", Georgia, serif`;
        ctx.fillStyle = `rgba(${c.mau}, ${0.05 + c.z * 0.06})`;
        ctx.fillText(c.k, 0, 0);
        ctx.restore();
      }

      for (const b of BUI) {
        if (!tinh) {
          b.x += b.vx * 0.016 * b.z; b.y += b.vy * 0.016 * b.z;
          if (b.y < -0.05) { b.y = 1.05; b.x = Math.random(); }
          if (b.x < -0.05) b.x = 1.05; else if (b.x > 1.05) b.x = -0.05;
        }
        const x = b.x * w - chuot.x * 30 * b.z, y = b.y * h - chuot.y * 30 * b.z;
        const r = 0.8 + b.z * 1.8;
        const sang = 0.18 + 0.26 * Math.abs(Math.sin(t * 0.0008 + b.p));
        const gr = ctx.createRadialGradient(x, y, 0, x, y, r * 4);
        gr.addColorStop(0, `rgba(${DONG}, ${sang * 0.6})`);
        gr.addColorStop(1, `rgba(${DONG}, 0)`);
        ctx.fillStyle = gr;
        ctx.beginPath(); ctx.arc(x, y, r * 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = `rgba(${DONG}, ${sang + 0.15})`;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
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
    // vẽ lại khi phông Libre Baskerville đã tải để ký hiệu không rơi về Georgia
    document.fonts?.ready.then(() => { if (tinh) ve(0); });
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
