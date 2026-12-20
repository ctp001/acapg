"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { t } from "@/lib/i18n";
import { DON_VI_CALC } from "@/lib/apcalc/don-vi";
import { GIANG_CALC } from "@/lib/apcalc/giang";
import { CAU_CALC } from "@/lib/apcalc/cau-hoi";
import { FRQ_CALC } from "@/lib/apcalc/frq";

/** Vị trí các nút, theo phần trăm khung: hàng trên là vi phân (Unit 1–5), hàng dưới là tích phân (Unit 6–8). */
const VI_TRI: Record<number, [number, number]> = { 1: [11, 27], 2: [30, 27], 3: [49, 27], 4: [68, 27], 5: [87, 27], 6: [30, 73], 7: [58, 73], 8: [86, 73] };

type Hop = { x: number; y: number; w: number; h: number };
/** Điểm trên mép hộp theo hướng tới một điểm khác. */
const mep = (a: Hop, tx: number, ty: number, du = 6) => {
  const dx = tx - a.x, dy = ty - a.y;
  const k = Math.min(Math.abs(dx) > 0 ? (a.w / 2 + du) / Math.abs(dx) : Infinity, Math.abs(dy) > 0 ? (a.h / 2 + du) / Math.abs(dy) : Infinity);
  return [a.x + dx * k, a.y + dy * k] as const;
};

/** Bản đồ khái niệm: tám Unit nối bằng mũi tên tiên quyết; bấm một Unit để mở hồ sơ của nó. */
export function BanDoKhaiNiem() {
  const [chon, setChon] = useState(1);
  const u = DON_VI_CALC.find((d) => d.so === chon)!;
  const soCau = CAU_CALC.filter((c) => c.donVi === chon);
  const soFrq = FRQ_CALC.filter((f) => f.donVi.includes(chon)).length;
  const khung = useRef<HTMLDivElement>(null);
  const [hop, setHop] = useState<Record<number, Hop>>({});
  const [co, setCo] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const el = khung.current;
    if (!el) return;
    const doHop = () => {
      const r = el.getBoundingClientRect();
      const ds: Record<number, Hop> = {};
      el.querySelectorAll<HTMLElement>("[data-unit]").forEach((n) => {
        const b = n.getBoundingClientRect();
        ds[Number(n.dataset.unit)] = { x: b.left - r.left + b.width / 2, y: b.top - r.top + b.height / 2, w: b.width, h: b.height };
      });
      setHop(ds); setCo({ w: r.width, h: r.height });
    };
    doHop();
    const ro = new ResizeObserver(doHop);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <section aria-labelledby="ac-ban-do">
      <h2 id="ac-ban-do" className="sr-only">{t("Eight units and how they build on each other")}</h2>
      <div className="ac-ban-do" ref={khung}>
        <svg viewBox={`0 0 ${co.w || 1} ${co.h || 1}`} aria-hidden>
          <defs>
            <marker id="ac-dau-mui" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
              <path className="ac-mui-dau" d="M0 0L10 5L0 10Z" />
            </marker>
          </defs>
          {DON_VI_CALC.flatMap((d) => d.truoc.map((p) => {
            const a = hop[p], b = hop[d.so];
            if (!a || !b) return null;
            const [x1, y1] = mep(a, b.x, b.y), [x2, y2] = mep(b, a.x, a.y);
            return <path key={`${p}-${d.so}`} className="ac-mui" markerEnd="url(#ac-dau-mui)" d={`M${x1} ${y1}L${x2} ${y2}`} />;
          }))}
          {hop[6] && hop[8] && (() => {
            const a = hop[6], b = hop[8], y = a.y + a.h / 2 + 6;
            return <path className="ac-mui" markerEnd="url(#ac-dau-mui)" d={`M${a.x} ${y}C${a.x} ${y + 34} ${b.x} ${y + 34} ${b.x} ${b.y + b.h / 2 + 6}`} />;
          })()}
        </svg>
        {DON_VI_CALC.map((d) => (
          <button key={d.so} type="button" data-unit={d.so} className="ac-nut-unit" aria-pressed={d.so === chon} onClick={() => setChon(d.so)} style={{ left: `${VI_TRI[d.so][0]}%`, top: `${VI_TRI[d.so][1]}%` }}>
            <span className="so">{d.so}</span>
            <span className="ten" lang="en">{d.ten.replace("Differentiation: ", "")}</span>
          </button>
        ))}
      </div>
      <article className="ap-ho-so" aria-live="polite">
        <div>
          <p className="ap-mo">Unit {u.so}, {t("exam weight {w}", { w: u.tyTrong })}</p>
          <h2 lang="en">{u.ten}</h2>
          <p lang="en" className="text-[17px] text-[var(--ap-muc-2)]">{u.tomLuoc}</p>
          <ul className="mt-4 flex flex-wrap gap-2" lang="en">
            {u.chuDe.map((c) => <li key={c} className="rounded-full border border-[var(--ap-vach)] bg-[var(--ap-giay)] px-3 py-1 text-[13.5px] text-[var(--ap-muc-2)]">{c}</li>)}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={`/ap-calc/unit/${u.so}/`} className="ap-nut">{t("Open the lecture")}</Link>
            <Link href={`/ap-calc/on-tap/?u=${u.so}`} className="ap-nut ap-nut--phu">{t("Practice this unit")}</Link>
          </div>
        </div>
        <div className="ap-viet">
          <b>{t("In this file")}</b>
          <div className="ap-kho-so">
            <div><b>{GIANG_CALC[u.so]?.length ?? 0}</b><span>{t("lectures")}</span></div>
            <div><b>{soCau.filter((c) => c.cheDo === "nc").length}</b><span>{t("no-calculator questions")}</span></div>
            <div><b>{soCau.filter((c) => c.cheDo === "calc").length}</b><span>{t("calculator questions")}</span></div>
            <div><b>{soFrq}</b><span>FRQ</span></div>
          </div>
        </div>
      </article>
    </section>
  );
}
