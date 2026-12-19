"use client";

import type { ReactNode } from "react";
import { t } from "@/lib/i18n";
import { nguon } from "@/lib/apush/nguon";
import { TEN_KY_NANG, type CauTracNghiem } from "@/lib/apush/types";
import { TuLieu } from "./TuLieu";

const CHU = ["A", "B", "C", "D"];

/** Phiếu câu hỏi kiểu College Board: tư liệu bên trái, câu hỏi bên phải. */
export function PhieuCau({ cau, so, chon, onChon, hienGiai, to, doiTo, dauTrang, chan }: {
  cau: CauTracNghiem;
  so?: number;
  chon: number | null;
  onChon: (i: number) => void;
  /** Đã nộp: khóa lựa chọn, đóng dấu và hiện lời giải từng phương án. */
  hienGiai: boolean;
  to?: [number, number][];
  doiTo?: (d: [number, number][]) => void;
  dauTrang?: ReactNode;
  chan?: ReactNode;
}) {
  const dung = chon === cau.dung;
  return (
    <div className={`ap-phieu ${hienGiai ? "ap-lat" : ""}`} key={hienGiai ? "da" : "chua"}>
      <section aria-label={t("Source")}>
        <TuLieu n={nguon(cau.nguon)} to={to} doiTo={doiTo} anHoanCanh />
        {doiTo && <p className="mt-3 text-[13px] text-[var(--ap-muc-3)]">{t("Select text in the source to highlight it; click a highlight to remove it.")}</p>}
        {hienGiai && chon !== null && (
          <div className="mt-6 flex justify-end pr-6">
            <span className="ap-dau-dong" data-kq={dung ? "dung" : "sai"} aria-hidden>{dung ? "APPROVED" : "REVIEW"}</span>
          </div>
        )}
      </section>
      <section aria-label={t("Question")}>
        <div className="mb-3 flex flex-wrap items-center gap-2 text-[13px] text-[var(--ap-muc-3)]">
          {so !== undefined && <span className="font-bold text-[var(--ap-muc)]">{t("Question {n}", { n: so })}</span>}
          <span>{t("Topic")} {cau.chuDe}</span>
          <span>{t(TEN_KY_NANG[cau.kyNang].en)}</span>
          {dauTrang}
        </div>
        <p className="ap-hoi" lang="en">{cau.hoi}</p>
        <div className="ap-chon" role="radiogroup" aria-label={t("Answer choices")}>
          {cau.luaChon.map((l, i) => {
            const kq = hienGiai ? (i === cau.dung ? "dung" : i === chon ? "sai" : undefined) : undefined;
            return (
              <button
                key={i}
                type="button"
                role="radio"
                aria-checked={chon === i}
                data-kq={kq}
                disabled={hienGiai}
                onClick={() => onChon(i)}
                lang="en"
              >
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
              {cau.giai.map((g, i) => (i === cau.dung || i === chon ? null : <li key={i}><b className="may">{CHU[i]}.</b> {g}</li>))}
            </ul>
          </details>
        )}
        {hienGiai && chon !== null && <p className="sr-only" role="status">{dung ? t("Correct.") : t("Not quite.")}</p>}
        {chan}
      </section>
    </div>
  );
}
