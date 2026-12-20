"use client";

import "./opening.css";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { useAuth } from "@/lib/data/auth";
import { BRAND } from "@/lib/brand";
import { NOM, NOM_NA_TONG_FILE, SEAL } from "@/lib/nom";
import { AuthCard } from "@/components/shell/AuthCard";
import { LOGIN_SUBTITLE, LOGIN_TITLE, LoginFooter, LoginForm, authErrorFromUrl } from "@/components/shell/LoginForm";
import { t, useLang } from "@/lib/i18n";
import { STUDY_ROOM, type VatPhamPhong } from "./studyRoomRegistry";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const IMG = (n: string) => `${BASE}/thu-phong/${n}.webp`;

/* Cảnh vẽ trên khung 3200 × 1440. d = độ sâu (càng lớn càng gần, trôi càng nhanh khi nhìn qua lại). */
const SW = 3200, SH = 1440;
const FG_DRIFT = 0.3; // cành tiền cảnh trôi theo máy quay (phần so với lớp bàn)
type Layer = { n: string; x: number; y: number; w: number; h: number; d: number; sway?: { o: string; a: number; f: number; p: number }; flutter?: number };
const SCENE: Layer[] = [
  { n: "bg", x: 0, y: 0, w: 3200, h: 1440, d: 0.6 },
  { n: "midL", x: 430, y: 30, w: 460, h: 834, d: 0.72, sway: { o: "0% 28%", a: 1.1, f: 0.9, p: 0 } },
  { n: "midR", x: 1883, y: 20, w: 917, h: 587, d: 0.72, sway: { o: "100% 12%", a: 1.0, f: 0.8, p: 1.7 } },
  // câu đối treo trên tường (cùng độ sâu với tường) nhưng vẽ đè lên cành mai để chữ không bị che
  { n: "doi", x: 0, y: 0, w: 3200, h: 1440, d: 0.6 },
  // khung bản đồ treo tường bên phải đôi câu đối: lối vào AP World
  { n: "map", x: 2392, y: 590, w: 290, h: 237, d: 0.6 },
  // án thư phóng to 1,3 lần quanh mép dưới để vật trên bàn đủ lớn và đủ sáng
  { n: "table", x: 620, y: 760, w: 1760, h: 677, d: 0.86 },
  // tờ văn thư bay bên trái: lối vào SAT Prep, vật chủ đạo của thư phòng
  { n: "paperB", x: 720, y: 450, w: 660, h: 494, d: 0.95, flutter: 0.6 },
  { n: "paperA", x: 2480, y: 900, w: 540, h: 472, d: 1.05, flutter: 1.0 },
];
/* Cành mai tiền cảnh, neo theo mép màn hình (mờ vì gần mắt). */
const FG = [
  { n: "fgL", side: "trai", w: 1100, h: 1440, hFrac: 1, sway: { o: "12% 100%", a: 1.6, f: 0.7, p: 0.6 } },
  { n: "fgR", side: "phai", w: 1300, h: 1000, hFrac: 1000 / 1440, sway: { o: "100% 6%", a: 1.4, f: 0.75, p: 2.4 } },
] as const;

/* Câu đối (Nguyễn Công Trứ). Vế trên bên trái để đọc xuôi từ trái sang phải. */
const CAU_DOI = [
  { side: "trai", x: 885, text: "Đã mang tiếng ở trong trời đất" },
  { side: "phai", x: 2315, text: "Phải có danh gì với núi sông" },
];

/* Buổi trong ngày theo giờ máy người xem: sáng, trưa, chiều, tối. Thử bằng ?gio=toi */
type Gio = "sang" | "trua" | "chieu" | "toi";
function useGio(): Gio {
  const [g, setG] = useState<Gio>("trua");
  useEffect(() => {
    const q = new URLSearchParams(location.search).get("gio");
    if (q === "sang" || q === "trua" || q === "chieu" || q === "toi") { setG(q); return; }
    const pick = () => {
      const h = new Date().getHours();
      setG(h >= 5 && h < 10 ? "sang" : h < 15 && h >= 10 ? "trua" : h >= 15 && h < 18 ? "chieu" : "toi");
    };
    pick();
    const id = setInterval(pick, 5 * 60000);
    return () => clearInterval(id);
  }, []);
  return g;
}

/* Đèn dầu trên án thư, chỉ thắp khi chiều tối */
function DenDau() {
  return (
    <div className="tp-den" aria-hidden>
      <svg viewBox="0 0 60 130">
        <defs>
          <linearGradient id="tp-den-dong" x1="0" x2="1">
            <stop offset="0" stopColor="#5a3a14" /><stop offset="0.45" stopColor="#c99a4a" /><stop offset="1" stopColor="#4a2e0f" />
          </linearGradient>
          <radialGradient id="tp-den-lua" cx="0.5" cy="0.7" r="0.6">
            <stop offset="0" stopColor="#fffbe8" /><stop offset="0.5" stopColor="#ffd77a" /><stop offset="1" stopColor="#ff9a2e" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path d="M14 128h32l-4-10H18z" fill="url(#tp-den-dong)" />
        <path d="M22 118c-10-4-12-18-2-24h20c10 6 8 20-2 24z" fill="url(#tp-den-dong)" />
        <path d="M24 94c-6-8-6-22 0-34h12c6 12 6 26 0 34z" fill="rgba(255,244,220,0.28)" stroke="rgba(120,80,40,0.55)" strokeWidth="1.2" />
        <rect x="23" y="56" width="14" height="5" rx="1" fill="url(#tp-den-dong)" />
        <path className="tp-den-lua" d="M30 66c-5 8-6 14 0 20 6-6 5-12 0-20z" fill="url(#tp-den-lua)" />
      </svg>
    </div>
  );
}

/**
 * Các vật phẩm trên án thư, đọc từ studyRoomRegistry. Rê chuột: vật nhô lên, viền vàng, hiện nhãn.
 * Bấm: máy quay zoom vào vật rồi mở phòng học; chưa đăng nhập thì mở thẻ đăng nhập ngay trên cảnh.
 */
function VatPhamBan({ cho, moPhong }: { cho: VatPhamPhong["cho"]; moPhong: (e: MouseEvent<HTMLAnchorElement>, href: string) => void }) {
  return (
    <>
      {STUDY_ROOM.filter((v) => v.cho === cho).map(({ id, ten, phu, moTa, href, viTri, nhan, Hinh }) => (
        <Link key={id} href={href} prefetch={false} className="tp-vp" data-cho={cho} data-nhan={nhan} aria-label={`${ten}, ${phu}. ${moTa}`}
          style={{ left: `${viTri.left}%`, top: `${viTri.top}%`, width: `${viTri.width}%`, height: `${viTri.height}%` }}
          onClick={(e) => moPhong(e, href)}>
          {Hinh && <span className="tp-vp-hinh"><Hinh /></span>}
          <span className="tp-vp-nhan" aria-hidden><b>{ten}</b><small>{phu}</small></span>
        </Link>
      ))}
    </>
  );
}

/**
 * Cảnh thư phòng. `panel` (thẻ đăng nhập/đăng ký…) thay cho chữ tiêu đề; ở trang mở đầu,
 * bấm "Vào thư phòng" khi chưa đăng nhập thì mở thẻ đăng nhập ngay trên cảnh.
 */
export function Opening({ panel }: { panel?: ReactNode }) {
  const { profile, loading } = useAuth();
  const lang = useLang((s) => s.lang);
  const setLang = useLang((s) => s.setLang);
  const rootRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const [loginNext, setLoginNext] = useState("/");
  // quay về từ Google mà bị lỗi thì mở sẵn thẻ đăng nhập để hiện lỗi
  useEffect(() => { if (authErrorFromUrl()) setLoginOpen(true); }, []);
  const shown = panel ?? (loginOpen ? (
    <AuthCard title={t(LOGIN_TITLE)} subtitle={t(LOGIN_SUBTITLE)} footer={<LoginFooter />} onClose={() => setLoginOpen(false)}>
      <LoginForm next={loginNext} />
    </AuthCard>
  ) : null);
  const panelOn = useRef(false);
  const gio = useGio();
  panelOn.current = !!shown;

  useEffect(() => {
    const root = rootRef.current!, scene = sceneRef.current!, cv = canvasRef.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const layers = [...scene.querySelectorAll<HTMLElement>("[data-d]")];
    const fgs = [...root.querySelectorAll<HTMLElement>("[data-fg]")];
    const title = root.querySelector<HTMLElement>(".tp-chu")!;
    const den = root.querySelector<HTMLElement>(".tp-den-sang");

    let vw = 0, vh = 0, k = 1, camMax = 0, dpr = 1;
    const resize = () => {
      vw = innerWidth; vh = innerHeight;
      k = Math.max((vh * 1.06) / SH, vw / (SW * 0.7));
      scene.style.width = `${SW * k}px`;
      scene.style.setProperty("--k", String(k));
      scene.style.height = `${SH * k}px`;
      // nền (d = 0.6) không được lộ mép
      camMax = Math.max(0, (SW * k / 2 - vw / 2) / (0.6 * k)) * 0.92;
      dpr = Math.min(2, devicePixelRatio || 1);
      root.style.setProperty("--fg-du", `${Math.ceil(camMax * FG_DRIFT * k) + 8}px`);
      cv.width = vw * dpr; cv.height = vh * dpr;
    };
    resize();
    addEventListener("resize", resize);

    /* ---- nhìn qua lại: kéo, lăn chuột, phím, rê chuột ---- */
    let base = 0, baseT = 0, mx = 0, my = 0, cam = 0, camY = 0, lastInput = -1e9, gust = 0;
    const clamp = (v: number) => Math.max(-camMax, Math.min(camMax, v));
    let drag: { x: number; b: number; id: number } | null = null;
    const onDown = (e: PointerEvent) => {
      if ((e.target as Element).closest("a,button,input,label,textarea,select,.au-cuon")) return;
      drag = { x: e.clientX, b: baseT, id: e.pointerId };
      root.setPointerCapture(e.pointerId);
      root.classList.add("dang-keo");
    };
    let lastX = 0, lastT = 0;
    const onMove = (e: PointerEvent) => {
      mx = (e.clientX / vw - 0.5) * 2; my = (e.clientY / vh - 0.5) * 2;
      const now = performance.now();
      if (lastT) gust = Math.min(1.6, gust + Math.abs(e.clientX - lastX) / Math.max(8, now - lastT) * 0.05);
      lastX = e.clientX; lastT = now;
      if (drag && e.pointerId === drag.id) { baseT = clamp(drag.b - (e.clientX - drag.x) / k * 1.3); lastInput = now; }
    };
    const onUp = (e: PointerEvent) => { if (drag && e.pointerId === drag.id) { drag = null; root.classList.remove("dang-keo"); } };
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || (e.target as Element).closest(".au-cuon")) return;
      e.preventDefault();
      const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      baseT = clamp(baseT + d / k * 0.9); lastInput = performance.now();
      gust = Math.min(1.6, gust + Math.abs(d) * 0.002);
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as Element).closest?.("input,textarea,select")) return;
      if (e.key === "Escape") setLoginOpen(false);
      if (e.key === "ArrowLeft") { baseT = clamp(baseT - camMax * 0.35); lastInput = performance.now(); }
      if (e.key === "ArrowRight") { baseT = clamp(baseT + camMax * 0.35); lastInput = performance.now(); }
    };
    root.addEventListener("pointerdown", onDown);
    addEventListener("pointermove", onMove);
    addEventListener("pointerup", onUp);
    addEventListener("pointercancel", onUp);
    root.addEventListener("wheel", onWheel, { passive: false });
    addEventListener("keydown", onKey);

    /* ---- cánh mai bay và bụi nắng ---- */
    const ctx = cv.getContext("2d")!;
    const sprite = (blur: number) => {
      const c = document.createElement("canvas"); c.width = c.height = 64;
      const g = c.getContext("2d")!;
      g.filter = blur ? `blur(${blur}px)` : "none";
      g.translate(32, 32);
      const grd = g.createRadialGradient(-6, -2, 1, 0, 0, 22);
      grd.addColorStop(0, "#fffdf6"); grd.addColorStop(0.7, "#f4ead6"); grd.addColorStop(1, "#d9c6a4");
      g.fillStyle = grd;
      g.beginPath(); g.ellipse(0, 0, 20, 14, 0, 0, Math.PI * 2); g.fill();
      g.globalCompositeOperation = "destination-out";
      g.beginPath(); g.ellipse(22, 0, 6, 4, 0, 0, Math.PI * 2); g.fill();
      return c;
    };
    const sharp = sprite(0), soft = sprite(5);
    type Petal = { x: number; y: number; z: number; vx: number; vy: number; r: number; vr: number; f: number; vf: number };
    const many = vw < 700 ? 34 : 70;
    const spawn = (p: Partial<Petal> = {}): Petal => ({
      x: Math.random() * vw, y: Math.random() * vh, z: 0.35 + Math.random() * 1.35,
      vx: 0, vy: 0, r: Math.random() * 6.3, vr: (Math.random() - 0.5) * 2, f: Math.random() * 6.3, vf: 1.5 + Math.random() * 2.5, ...p,
    });
    const petals = Array.from({ length: many }, () => spawn());
    const motes = Array.from({ length: 36 }, () => ({ x: Math.random(), y: Math.random(), s: 0.6 + Math.random() * 1.6, p: Math.random() * 6.3 }));

    /* ---- vòng lặp ---- */
    let raf = 0, t0 = performance.now(), prev = t0;
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - prev) / 1000); prev = now;
      const t = (now - t0) / 1000;
      // khi không ai chạm, máy quay tự đưa qua lại thật chậm
      const idle = now - lastInput > 5000;
      if (idle && !reduced) baseT += (Math.sin(t * 0.07) * camMax * (panelOn.current ? 0.3 : 0.55) - baseT) * Math.min(1, dt * 0.25);
      base += (baseT - base) * (1 - Math.exp(-dt / 0.35));
      const target = clamp(base + (reduced ? 0 : mx * camMax * 0.22));
      cam += (target - cam) * (1 - Math.exp(-dt / 0.45));
      camY += ((reduced ? 0 : my * 14) - camY) * (1 - Math.exp(-dt / 0.5));
      gust *= Math.exp(-dt * 0.8);
      const wind = reduced ? 0 : 0.55 + 0.22 * Math.sin(t * 0.43) + 0.14 * Math.sin(t * 1.27 + 1) + 0.09 * Math.sin(t * 2.9) + gust;

      // khung dọc: mặt án thư (y ≈ 1000 trên cảnh) nằm ở 64% chiều cao màn, nền không lộ mép
      const sy = Math.min(0, Math.max(vh - SH * k, vh * 0.64 - 1000 * k));
      const sx0 = vw / 2 - (SW / 2) * k, sy0 = sy - camY * 0.4;
      scene.style.transform = `translate3d(${sx0}px,${sy0}px,0)`;
      for (const el of layers) {
        const d = Number(el.dataset.d);
        let tr = `translate3d(${-cam * d * k}px,${camY * (d - 0.6) * 1.4}px,0)`;
        const a = Number(el.dataset.a || 0);
        if (a) tr += ` rotate(${a * wind * (0.55 * Math.sin(t * Number(el.dataset.f) + Number(el.dataset.p)) + 0.45)}deg)`;
        const fl = Number(el.dataset.fl || 0);
        if (fl) {
          const w = fl * wind;
          tr += ` translateY(${Math.sin(t * 1.3 + fl * 4) * 10 * w}px) rotate(${Math.sin(t * 1.9 + fl * 7) * 2.4 * w}deg) skewX(${Math.sin(t * 2.7 + fl) * 3 * w}deg) scaleY(${1 + Math.sin(t * 3.3 + fl * 2) * 0.025 * w})`;
        }
        el.style.transform = tr;
      }
      for (const el of fgs) {
        const a = Number(el.dataset.a);
        el.style.transform = `translate3d(${-cam * FG_DRIFT * k}px,${camY * 0.9}px,0) rotate(${a * wind * (0.55 * Math.sin(t * Number(el.dataset.f) + Number(el.dataset.p)) + 0.45)}deg)`;
      }
      if (den) den.style.transform = `translate3d(${sx0 + (1572 - cam * 0.86) * k}px,${sy0 + 917 * k + camY * 0.36}px,0) translate(-50%,-50%) scale(${(k * 1.3) / 0.66})`;
      title.style.transform = panelOn.current ? "none" : `translate3d(${-cam * 0.55 * k}px,${camY * -0.2}px,0)`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, vw, vh);
      if (!reduced) {
        // bụi nắng quanh khung cửa
        ctx.globalCompositeOperation = "lighter";
        for (const m of motes) {
          m.y -= dt * 0.006 * m.s; m.x += dt * 0.004 * wind;
          if (m.y < 0) m.y = 1; if (m.x > 1) m.x = 0;
          const x = vw * (0.3 + m.x * 0.4) - cam * 0.6 * k * 0.4, y = vh * (0.1 + m.y * 0.7);
          ctx.globalAlpha = 0.18 + 0.18 * Math.sin(t * 1.3 + m.p);
          ctx.fillStyle = "#fff4d6";
          ctx.beginPath(); ctx.arc(x, y, m.s, 0, 6.3); ctx.fill();
        }
        ctx.globalCompositeOperation = "source-over";
        for (const p of petals) {
          const z = p.z;
          p.vx += ((wind * 90 + 18) * z - p.vx) * dt * 0.9;
          p.vy += ((22 + 14 * Math.sin(t * 0.8 + p.f)) * z - p.vy) * dt * 0.9;
          p.x += (p.vx + Math.sin(t * 1.7 + p.f) * 14 * z) * dt;
          p.y += p.vy * dt;
          p.r += p.vr * dt * (0.5 + wind); p.f += p.vf * dt;
          const px = p.x - cam * k * (z - 0.6) * 0.5;
          if (px > vw + 60 || p.y > vh + 60) Object.assign(p, spawn(Math.random() < 0.6 ? { x: -40 + cam * k * (p.z - 0.6) * 0.5, y: Math.random() * vh * 0.8 } : { y: -30 }));
          const size = 5 + z * 9;
          ctx.save();
          ctx.translate(px, p.y); ctx.rotate(p.r); ctx.scale(1, 0.25 + 0.75 * Math.abs(Math.cos(p.f)));
          ctx.globalAlpha = z > 1.3 ? 0.55 : 0.85;
          ctx.drawImage(z > 1.3 ? soft : sharp, -size, -size, size * 2, size * 2);
          ctx.restore();
        }
        ctx.globalAlpha = 1;
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    requestAnimationFrame(() => root.classList.add("da-mo"));

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
      root.removeEventListener("pointerdown", onDown);
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerup", onUp);
      removeEventListener("pointercancel", onUp);
      root.removeEventListener("wheel", onWheel);
      removeEventListener("keydown", onKey);
    };
  }, []);

  const signedIn = !loading && !!profile;
  const router = useRouter();
  // vừa đăng nhập ngay trên cảnh: đóng thẻ, ở lại thư phòng chính
  useEffect(() => { if (signedIn) setLoginOpen(false); }, [signedIn]);
  /** Zoom máy quay vào vật vừa bấm, mờ dần sang màu giấy, rồi mở phòng học tương ứng. */
  const moPhong = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (!signedIn) { setLoginNext(href); setLoginOpen(true); return; }
    const root = rootRef.current;
    const r = e.currentTarget.getBoundingClientRect();
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) { router.push(href); return; }
    root.style.setProperty("--zx", `${r.left + r.width / 2}px`);
    root.style.setProperty("--zy", `${r.top + r.height / 2}px`);
    root.dataset.zoom = "";
    router.prefetch(href);
    window.setTimeout(() => router.push(href), 720);
  };
  const fontFace = `@font-face{font-family:"Nom Na Tong";src:local("Nom Na Tong"),local("NomNaTong-Regular")${NOM_NA_TONG_FILE ? `,url("${BASE}${NOM_NA_TONG_FILE}") format("truetype")` : ""};font-display:swap}`;
  const pct = (v: number, of: number) => `${(v / of) * 100}%`;

  return (
    <div ref={rootRef} className="tp" data-the={shown ? "" : undefined} data-hub={signedIn ? "" : undefined} data-gio={gio} lang={lang}>
      <style>{fontFace}</style>

      <div className="tp-canh" ref={sceneRef}>
        {SCENE.map((l) => (
          <div
            key={l.n}
            data-d={l.d}
            data-a={l.sway?.a}
            data-f={l.sway?.f}
            data-p={l.sway?.p}
            data-fl={l.flutter}
            className={`tp-lop tp-lop--${l.n}`}
            style={{ left: pct(l.x, SW), top: pct(l.y, SH), width: pct(l.w, SW), height: pct(l.h, SH), transformOrigin: l.sway?.o ?? "50% 50%" }}
          >
            {l.n !== "doi" && l.n !== "map" && <img src={IMG(l.n)} alt="" draggable={false} />}
            {l.n === "table" && <><i className="tp-ban-sang" aria-hidden /><DenDau /><VatPhamBan cho="ban" moPhong={moPhong} /></>}
            {l.n === "paperB" && <VatPhamBan cho="giay" moPhong={moPhong} />}
            {l.n === "map" && <VatPhamBan cho="tuong" moPhong={moPhong} />}
            {l.n === "bg" && (
              <>
                <i className="tp-nang" />
                <i className="tp-tia" />
              </>
            )}
            {l.n === "doi" && (
              <>
                {CAU_DOI.map((c) => (
                  <figure key={c.side} lang="vi" className={`tp-doi tp-doi--${c.side}`} style={{ left: pct(c.x, SW) }}>
                    <span className="tp-doi-day" />
                    <blockquote>{c.text.split(" ").map((w, i) => <span key={i}>{w}</span>)}</blockquote>
                  </figure>
                ))}
              </>
            )}
          </div>
        ))}
      </div>

      <div className="tp-troi" aria-hidden />
      <i className="tp-den-sang" aria-hidden />
      <canvas ref={canvasRef} className="tp-hoa" aria-hidden />

      {FG.map((f) => (
        <div
          key={f.n}
          data-fg
          data-a={f.sway.a}
          data-f={f.sway.f}
          data-p={f.sway.p}
          className={`tp-gan tp-gan--${f.side}`}
          style={{ height: `${f.hFrac * 104}vh`, aspectRatio: `${f.w} / ${f.h}`, transformOrigin: f.sway.o } as CSSProperties}
          aria-hidden
        >
          <img src={IMG(f.n)} alt="" draggable={false} />
        </div>
      ))}

      <div className="tp-mo-anh" aria-hidden />

      <header className="tp-dau">
        <span className="tp-hieu">{BRAND.name}<small>by {BRAND.org}</small></span>
        <div className="tp-dau-phai">
          <button type="button" onClick={() => setLang(lang === "vi" ? "en" : "vi")} className="tp-lien" lang={lang === "vi" ? "en" : "vi"}>{lang === "vi" ? "English" : "Tiếng Việt"}</button>
          {!signedIn && !shown && <button type="button" onClick={() => setLoginOpen(true)} className="tp-lien">{t("Log in")}</button>}
        </div>
      </header>

      <main className={shown ? "tp-chu tp-chu--the" : "tp-chu"}>
        {shown ?? (<>
        <div className="tp-tua">
          <div className="tp-nom" lang="vi-Hani" title={NOM.thuPhong.quoc}>
            {[...NOM.thuPhong.han].map((c, i) => <span key={i} style={{ "--i": i } as CSSProperties}>{c}</span>)}
          </div>
          <h1 className="tp-ten">
            <span className="sr-only">Thư phòng ACAPG</span>
            <svg className="tp-ten-ve" viewBox="-30 0 650 310" aria-hidden>
              <defs>
                <linearGradient id="tp-but-quet" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0" stopColor="#fff" />
                  <stop offset="0.85" stopColor="#fff" />
                  <stop offset="1" stopColor="#fff" stopOpacity="0" />
                </linearGradient>
                <mask id="tp-but-mask" maskUnits="userSpaceOnUse" x="-80" y="0" width="780" height="310">
                  <rect className="tp-but-1" x="-990" y="0" width="910" height="160" fill="url(#tp-but-quet)" />
                  <rect className="tp-but-2" x="-990" y="160" width="910" height="150" fill="url(#tp-but-quet)" />
                </mask>
              </defs>
              <text className="tp-net tp-net-1" x="6" y="146">Thư</text>
              <text className="tp-net tp-net-2" x="112" y="276">Phòng</text>
              <g mask="url(#tp-but-mask)">
                <text className="tp-muc" x="6" y="146">Thư</text>
                <text className="tp-muc" x="112" y="276">Phòng</text>
              </g>
            </svg>
          </h1>
        </div>
        <p className="tp-kicker">{signedIn ? t("Pick an object on the desk") : t("Digital SAT prep")}</p>
        {signedIn ? null : (<>
          <p className="tp-dan">{t("A page a day, a test a week. Sit down, grind the ink, and begin.")}</p>
          <nav className="tp-nut" aria-label={t("Get started")}>
            <button type="button" onClick={() => { setLoginNext("/"); setLoginOpen(true); }} className="tp-vao">{t("Enter the study")}</button>
            <Link href="/signup/" className="tp-phu">{t("Create an account")}</Link>
            <span className="tp-an" lang="vi-Hani" aria-hidden>{SEAL.chu}</span>
          </nav>
        </>)}
        </>)}
      </main>

      <p className="tp-goi-y" aria-hidden><b className="tp-chuot">{t("Drag or scroll to look around the study")}</b><b className="tp-vuot">{t("Swipe to look around the study")}</b></p>
    </div>
  );
}
