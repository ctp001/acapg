"use client";

import { useRef, type ReactNode } from "react";
import { t } from "@/lib/i18n";
import { KICH_THICH } from "@/lib/apbio/cau-hoi";
import { THUC_HANH, type CauTracNghiem } from "@/lib/apbio/types";
import { KichThich } from "./KichThich";

const CHU = ["A", "B", "C", "D"];
type Doan = [number, number];

/** Đoạn chữ có bút tô: bôi đen để tô vàng, bấm vào chỗ đã tô để bỏ. */
export function VanTo({ van, to, doiTo, className }: { van: string; to?: Doan[]; doiTo?: (d: Doan[]) => void; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const onUp = () => {
    if (!doiTo || !ref.current) return;
    const sel = getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) return;
    const r = sel.getRangeAt(0);
    if (!ref.current.contains(r.commonAncestorContainer)) return;
    const truoc = document.createRange();
    truoc.selectNodeContents(ref.current);
    truoc.setEnd(r.startContainer, r.startOffset);
    const a = truoc.toString().length, b = a + r.toString().length;
    if (b <= a) return;
    const ds = [...(to ?? []), [a, b] as Doan].sort((x, y) => x[0] - y[0]);
    const gop: Doan[] = [];
    for (const d of ds) { const c = gop[gop.length - 1]; if (c && d[0] <= c[1]) c[1] = Math.max(c[1], d[1]); else gop.push([...d] as Doan); }
    doiTo(gop);
    sel.removeAllRanges();
  };
  const phan: { s: string; k?: number }[] = [];
  let i = 0;
  (to ?? []).forEach(([a, b], k) => { if (a > i) phan.push({ s: van.slice(i, a) }); phan.push({ s: van.slice(a, b), k }); i = b; });
  if (i < van.length) phan.push({ s: van.slice(i) });
  return (
    <p ref={ref} className={`${className ?? ""} ${doiTo ? "ap-to-dam cursor-text" : ""}`} onMouseUp={onUp} onTouchEnd={onUp} lang="en">
      {phan.map((p, k) => p.k === undefined ? <span key={k}>{p.s}</span> : (
        <mark key={k} role="button" tabIndex={0} title={t("Remove highlight")}
          onClick={() => doiTo?.((to ?? []).filter((_, j) => j !== p.k))}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") doiTo?.((to ?? []).filter((_, j) => j !== p.k)); }}>{p.s}</mark>
      ))}
    </p>
  );
}

/** Phiếu câu hỏi kiểu College Board: số liệu bên trái, câu hỏi phân tích bên phải. */
export function PhieuBio({ cau, so, chon, onChon, hienGiai, to, doiTo, dauTrang, chan }: {
  cau: CauTracNghiem;
  so?: number;
  chon: number | null;
  onChon: (i: number) => void;
  hienGiai: boolean;
  to?: Doan[];
  doiTo?: (d: Doan[]) => void;
  dauTrang?: ReactNode;
  chan?: ReactNode;
}) {
  const kt = KICH_THICH.find((k) => k.id === cau.kichThich)!;
  const dung = chon === cau.dung;
  return (
    <div className={`ap-phieu ${hienGiai ? "ap-lat" : ""}`} key={hienGiai ? "da" : "chua"}>
      <section aria-label={t("Data")}>
        <KichThich k={kt} />
        {hienGiai && chon !== null && (
          <div className="mt-6 flex justify-end pr-6">
            <span className="ap-dau-dong" data-kq={dung ? "dung" : "sai"} aria-hidden>{dung ? "VERIFIED" : "REVIEW CONCEPT"}</span>
          </div>
        )}
      </section>
      <section aria-label={t("Question")}>
        <div className="mb-3 flex flex-wrap items-center gap-2 text-[13px] text-[var(--ap-muc-3)]">
          {so !== undefined && <span className="font-bold text-[var(--ap-muc)]">{t("Question {n}", { n: so })}</span>}
          <span>Unit {cau.donVi}, {t("Topic")} {cau.chuDe}</span>
          <span>{t(THUC_HANH[cau.thucHanh].en)}</span>
          {dauTrang}
        </div>
        <VanTo van={cau.hoi} to={to} doiTo={doiTo} className="ap-hoi" />
        {doiTo && <p className="-mt-2 mb-3 text-[13px] text-[var(--ap-muc-3)]">{t("Select text in the question to highlight it; click a highlight to remove it.")}</p>}
        <div className="ap-chon" role="radiogroup" aria-label={t("Answer choices")}>
          {cau.luaChon.map((l, i) => {
            const kq = hienGiai ? (i === cau.dung ? "dung" : i === chon ? "sai" : undefined) : undefined;
            return (
              <button key={i} type="button" role="radio" aria-checked={chon === i} data-kq={kq} disabled={hienGiai} onClick={() => onChon(i)} lang="en">
                <span aria-hidden>{CHU[i]}</span>
                <span>{l}</span>
                {hienGiai && (i === cau.dung || i === chon) && <span className="ap-giai">{cau.giai[i]}</span>}
              </button>
            );
          })}
        </div>
        {hienGiai && (
          <details className="mt-4 text-[14.5px] text-[var(--ap-muc-2)]">
            <summary className="cursor-pointer font-semibold text-[var(--ap-muc)]">{t("Why the other choices are wrong")}</summary>
            <ul className="mt-2 flex flex-col gap-2" lang="en">
              {cau.giai.map((g, i) => (i === cau.dung || i === chon ? null : <li key={i}><b>{CHU[i]}.</b> {g}</li>))}
            </ul>
          </details>
        )}
        {hienGiai && chon !== null && <p className="sr-only" role="status">{dung ? t("Correct.") : t("Not quite.")}</p>}
        {chan}
      </section>
    </div>
  );
}
