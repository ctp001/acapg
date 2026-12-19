"use client";

import { useRef, type ReactNode } from "react";
import { t } from "@/lib/i18n";
import { dongCua, vanBan } from "@/lib/aplang/van-ban";
import { KY_NANG, type CauTracNghiem, type VanBan } from "@/lib/aplang/types";

const CHU = ["A", "B", "C", "D"];
export type Doan = [number, number];
export type ToVan = Record<string, Doan[]>;

/** Một đoạn chữ có bút tô: bôi đen để tô vàng, bấm vào chỗ đã tô để bỏ. Không có doiTo thì chỉ hiển thị. */
function ChuTo({ van, to, doiTo }: { van: string; to?: Doan[]; doiTo?: (d: Doan[]) => void }) {
  const ref = useRef<HTMLSpanElement>(null);
  const onUp = () => {
    if (!doiTo || !ref.current) return;
    const sel = getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) return;
    const r = sel.getRangeAt(0);
    if (!ref.current.contains(r.startContainer) || !ref.current.contains(r.endContainer)) return;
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
    <span ref={ref} onMouseUp={onUp} onTouchEnd={onUp} className={doiTo ? "cursor-text" : undefined}>
      {phan.map((p, k) => p.k === undefined ? <span key={k}>{p.s}</span> : (
        <mark key={k} role="button" tabIndex={0} title={t("Remove highlight")}
          onClick={() => doiTo?.((to ?? []).filter((_, j) => j !== p.k))}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); doiTo?.((to ?? []).filter((_, j) => j !== p.k)); } }}>{p.s}</mark>
      ))}
    </span>
  );
}

/** Đoạn trích đánh số dòng, hoặc bản nháp đánh số câu. */
export function KhungVanBan({ v, to, doiTo }: { v: VanBan; to?: ToVan; doiTo?: (t: ToVan) => void }) {
  const doi = (k: string) => (doiTo ? (d: Doan[]) => doiTo({ ...(to ?? {}), [k]: d }) : undefined);
  if (v.loai === "reading") {
    return (
      <div lang="en">
        <p className="al-gioi-thieu">{v.gioiThieu}</p>
        <div className="al-van">
          <ol aria-label={t("Passage, numbered by line")}>
            {dongCua(v).map((d) => (
              <li key={d.so} data-dau={d.dau}>
                <span aria-hidden>{d.so % 5 === 0 ? d.so : ""}</span>
                <span><ChuTo van={d.van} to={to?.[`l${d.so}`]} doiTo={doi(`l${d.so}`)} /></span>
              </li>
            ))}
          </ol>
        </div>
        <p className="al-nguon">{t("Text")}: <a href={v.nguon.url} target="_blank" rel="noreferrer">{v.nguon.ten}</a></p>
      </div>
    );
  }
  let so = 0;
  return (
    <div lang="en">
      <p className="al-gioi-thieu">{v.gioiThieu}</p>
      <div className="al-nhap">
        {v.doan.map((d, i) => (
          <p key={i}>
            {d.map((c) => {
              so++;
              return <span key={so}><sup>({so})</sup><ChuTo van={c} to={to?.[`s${so}`]} doiTo={doi(`s${so}`)} />{" "}</span>;
            })}
          </p>
        ))}
      </div>
    </div>
  );
}

function CauHoi({ hoi }: { hoi: string }) {
  const p = hoi.split("\n\n");
  return (
    <div className="ap-hoi" lang="en">
      {p.map((s, i) => i > 0 && (i < p.length - 1 || s.startsWith("("))
        ? <blockquote key={i} className="my-3 border-l-2 border-[var(--ap-cham)] pl-4 font-[family-name:var(--al-chu-trich)] text-[17px] font-normal">{s}</blockquote>
        : <p key={i} className={i > 0 ? "mt-2" : undefined}>{s}</p>)}
    </div>
  );
}

/** Phiếu câu hỏi kiểu College Board: văn bản bên trái, câu hỏi bên phải, dấu biên tập khi chấm. */
export function PhieuLang({ cau, so, chon, onChon, hienGiai, to, doiTo, dauTrang, chan }: {
  cau: CauTracNghiem;
  so?: number;
  chon: number | null;
  onChon: (i: number) => void;
  hienGiai: boolean;
  to?: ToVan;
  doiTo?: (t: ToVan) => void;
  dauTrang?: ReactNode;
  chan?: ReactNode;
}) {
  const v = vanBan(cau.vanBan);
  const dung = chon === cau.dung;
  return (
    <div className={`ap-phieu ${hienGiai ? "ap-lat" : ""}`} key={hienGiai ? "da" : "chua"}>
      <section aria-label={t("Passage")} className="lg:max-h-[calc(100dvh-180px)] lg:overflow-y-auto">
        <p className="mb-2 text-[13px] font-semibold text-[var(--ap-dong)]" lang="en">{v.tieuDe}</p>
        <KhungVanBan v={v} to={to} doiTo={doiTo} />
        {doiTo && <p className="mt-3 text-[13px] text-[var(--ap-muc-3)]">{t("Select words in the passage to highlight them; click a highlight to remove it.")}</p>}
      </section>
      <section aria-label={t("Question")}>
        <div className="mb-3 flex flex-wrap items-center gap-2 text-[13px] text-[var(--ap-muc-3)]">
          {so !== undefined && <span className="font-bold text-[var(--ap-muc)]">{t("Question {n}", { n: so })}</span>}
          <span>{cau.loai === "reading" ? "Reading" : "Writing"}, Unit {cau.donVi}</span>
          <span>{t(KY_NANG[cau.kyNang].en)}</span>
          {dauTrang}
        </div>
        <CauHoi hoi={cau.hoi} />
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
        {hienGiai && chon !== null && (
          <div className="mt-5 flex justify-end pr-4">
            <span className="ap-dau-dong" data-kq={dung ? "dung" : "sai"} aria-hidden>{dung ? "EDITORIAL APPROVED" : "REVISE"}</span>
          </div>
        )}
        {hienGiai && (
          <details className="mt-4 text-[14.5px] text-[var(--ap-muc-2)]">
            <summary className="cursor-pointer font-semibold text-[var(--ap-muc)]">{t("Why the other choices are weaker")}</summary>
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
