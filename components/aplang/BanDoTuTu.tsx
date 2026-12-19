"use client";

import Link from "next/link";
import { useState } from "react";
import { t } from "@/lib/i18n";
import { DON_VI } from "@/lib/aplang/don-vi";
import { GIANG } from "@/lib/aplang/giang";
import { CAU } from "@/lib/aplang/cau-hoi";
import { KY_NANG, type KyNang } from "@/lib/aplang/types";

const TRU: KyNang[] = ["rs", "ce", "ro", "st"];

/** Bản đồ tu từ: 9 Unit theo hàng, bốn trụ cột kỹ năng theo cột; bấm một Unit để mở cuốn sổ của nó. */
export function BanDoTuTu() {
  const [chon, setChon] = useState(1);
  const u = DON_VI.find((d) => d.so === chon)!;
  const cau = CAU.filter((c) => c.donVi === chon);
  return (
    <section className="al-ma-tran" aria-labelledby="al-ban-do">
      <h2 id="al-ban-do" className="sr-only">{t("Nine units, four skill categories")}</h2>
      <div className="al-bang">
        <table>
          <thead>
            <tr>
              <th scope="col">{t("Unit")}</th>
              {TRU.map((k) => <th key={k} scope="col" lang="en">{KY_NANG[k].en}</th>)}
            </tr>
          </thead>
          <tbody>
            {DON_VI.map((d) => (
              <tr key={d.so} aria-selected={d.so === chon}>
                <th scope="row">
                  <button type="button" onClick={() => setChon(d.so)} aria-pressed={d.so === chon}>
                    <span className="so">{d.so}</span>
                    <span className="ten" lang="en"><span className="ap-gon">{d.ten}</span></span>
                  </button>
                </th>
                {TRU.map((k) => (
                  <td key={k}>
                    <span className="al-cham" data-co={d.kyNang.includes(k)} aria-label={d.kyNang.includes(k) ? KY_NANG[k].en : undefined} role={d.kyNang.includes(k) ? "img" : undefined} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <article className="al-so-tay" aria-live="polite">
        <p className="ap-mo">Unit {u.so}</p>
        <h2 lang="en">{u.ten}</h2>
        <p lang="en" className="text-[16.5px] text-[var(--ap-muc-2)]">{u.tomLuoc}</p>
        <div className="al-tru">{u.kyNang.map((k) => <span key={k}>{t(KY_NANG[k].en)}</span>)}</div>
        <div className="ap-kho-so">
          <div><b>{GIANG[u.so]?.length ?? 0}</b><span>{t("lectures")}</span></div>
          <div><b>{cau.length}</b><span>{t("passage questions")}</span></div>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href={`/ap-lang/unit/${u.so}/`} className="ap-nut">{t("Open the lecture")}</Link>
          <Link href={`/ap-lang/on-tap/?u=${u.so}`} className="ap-nut ap-nut--phu">{t("Practice this unit")}</Link>
        </div>
      </article>
    </section>
  );
}
