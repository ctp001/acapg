"use client";

import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { t } from "@/lib/i18n";
import { CHI_BINH_PHUONG, CONG_THUC } from "@/lib/apbio/cong-thuc";

/** Ngăn kéo Bảng công thức AP Biology; Esc hoặc bấm nền để đóng. */
export function BangCongThuc({ mo, dong }: { mo: boolean; dong: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!mo) return;
    ref.current?.focus();
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") dong(); };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [mo, dong]);
  if (!mo) return null;
  return (
    <>
      <div className="ab-ct-nen" onClick={dong} aria-hidden />
      <aside className="ab-ct" role="dialog" aria-modal="true" aria-labelledby="ab-ct-ten" lang="en">
        <div className="flex items-start justify-between gap-4">
          <h2 id="ab-ct-ten">{t("Equations and formulas")}</h2>
          <button ref={ref} type="button" onClick={dong} className="ap-nut ap-nut--phu !min-h-10 !px-3" aria-label={t("Close")}><X size={18} /></button>
        </div>
        {CONG_THUC.map((n) => (
          <section key={n.nhom}>
            <h3>{n.nhom}</h3>
            <dl>
              {n.muc.map((m) => (
                <div key={m.ten}>
                  <dt>{m.ten}</dt>
                  <dd>{m.ct}{m.ghi && <small>{m.ghi}</small>}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
        <h3>Chi-square critical values</h3>
        <div className="overflow-x-auto"><table className="ap-bang-kq">
          <thead><tr><th scope="col">p</th>{CHI_BINH_PHUONG.df.map((d) => <th key={d} scope="col">df {d}</th>)}</tr></thead>
          <tbody>
            <tr><th scope="row">0.05</th>{CHI_BINH_PHUONG.p05.map((v) => <td key={v} className="may">{v}</td>)}</tr>
            <tr><th scope="row">0.01</th>{CHI_BINH_PHUONG.p01.map((v) => <td key={v} className="may">{v}</td>)}</tr>
          </tbody>
        </table></div>
      </aside>
    </>
  );
}
