"use client";

import { useRef } from "react";
import { t } from "@/lib/i18n";
import type { NguonGoc } from "@/lib/apush/types";

type Doan = [number, number];

/** Gộp các đoạn tô chồng nhau. */
function gop(ds: Doan[]): Doan[] {
  const s = [...ds].sort((a, b) => a[0] - b[0]);
  const out: Doan[] = [];
  for (const d of s) {
    const cuoi = out[out.length - 1];
    if (cuoi && d[0] <= cuoi[1]) cuoi[1] = Math.max(cuoi[1], d[1]);
    else out.push([...d] as Doan);
  }
  return out;
}

/**
 * Tờ tư liệu gốc. Khi có `to` và `doiTo`, học sinh bôi đen một đoạn để tô vàng,
 * bấm vào chỗ đã tô để xóa, như bút dạ quang của phòng thi.
 */
export function TuLieu({ n, so, to, doiTo, anHoanCanh }: {
  n: NguonGoc;
  so?: number;
  to?: Doan[];
  doiTo?: (d: Doan[]) => void;
  anHoanCanh?: boolean;
}) {
  const ref = useRef<HTMLQuoteElement>(null);
  const van = n.trich;

  const onUp = () => {
    if (!doiTo || !ref.current) return;
    const sel = getSelection();
    if (!sel || sel.isCollapsed || sel.rangeCount === 0) return;
    const r = sel.getRangeAt(0);
    if (!ref.current.contains(r.commonAncestorContainer)) return;
    const truoc = document.createRange();
    truoc.selectNodeContents(ref.current);
    truoc.setEnd(r.startContainer, r.startOffset);
    const a = truoc.toString().length;
    const b = a + r.toString().length;
    if (b > a) doiTo(gop([...(to ?? []), [a, b]]));
    sel.removeAllRanges();
  };

  const phan: { s: string; to?: number }[] = [];
  let i = 0;
  (to ?? []).forEach(([a, b], k) => {
    if (a > i) phan.push({ s: van.slice(i, a) });
    phan.push({ s: van.slice(a, b), to: k });
    i = b;
  });
  if (i < van.length) phan.push({ s: van.slice(i) });

  return (
    <figure className="ap-tu-lieu">
      {so !== undefined && <p className="mb-2 ml-[10px] text-[13.5px] font-semibold text-[var(--ap-dong)]">{t("Document {n}", { n: so })}</p>}
      <blockquote ref={ref} lang="en" onMouseUp={onUp} onTouchEnd={onUp} className={doiTo ? "ap-to-dam cursor-text" : undefined}>
        {phan.map((p, k) =>
          p.to === undefined ? (
            <span key={k}>{p.s}</span>
          ) : (
            <mark
              key={k}
              role="button"
              tabIndex={0}
              title={t("Remove highlight")}
              onClick={() => doiTo?.((to ?? []).filter((_, j) => j !== p.to))}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") doiTo?.((to ?? []).filter((_, j) => j !== p.to)); }}
            >
              {p.s}
            </mark>
          ),
        )}
      </blockquote>
      <figcaption>
        <b>{n.tacGia}</b>, <i>{n.tieuDe}</i>, {n.nam}.{" "}
        <a href={n.luuTru.url} target="_blank" rel="noreferrer">{n.luuTru.ten}</a>
        {!anHoanCanh && <span className="ap-hc" lang="en">{n.hoanCanh}</span>}
      </figcaption>
    </figure>
  );
}
