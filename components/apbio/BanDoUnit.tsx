"use client";

import Link from "next/link";
import { useState } from "react";
import { t } from "@/lib/i18n";
import { DON_VI } from "@/lib/apbio/don-vi";
import { GIANG } from "@/lib/apbio/giang";
import { CAU } from "@/lib/apbio/cau-hoi";
import { FRQ } from "@/lib/apbio/frq";

/** Bản đồ 8 Unit: bấm một Unit để xem hồ sơ của Unit đó. */
export function BanDoUnit() {
  const [chon, setChon] = useState(1);
  const u = DON_VI.find((d) => d.so === chon)!;
  const soCau = CAU.filter((c) => c.donVi === chon).length;
  const soFrq = FRQ.filter((f) => f.donVi.includes(chon)).length;
  return (
    <section aria-labelledby="ab-ban-do">
      <h2 id="ab-ban-do" className="sr-only">{t("Eight units")}</h2>
      <div className="ap-truc">
        <span className="ap-truc-ke" aria-hidden />
        <ol style={{ gridTemplateColumns: "repeat(8, minmax(110px, 1fr))" }}>
          {DON_VI.map((d) => (
            <li key={d.so}>
              <button type="button" className="ap-moc" aria-pressed={d.so === chon} data-san={d.sanSang} onClick={() => setChon(d.so)}>
                <span className="ap-moc-dau" aria-hidden>{d.so}</span>
                <span className="ap-moc-nam">{d.tyTrong}</span>
                <span className="ap-moc-ten" lang="en"><span className="ap-gon">{d.ten}</span></span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <article className="ap-ho-so" aria-live="polite">
        <div>
          <p className="ap-mo">Unit {u.so}</p>
          <h2 lang="en">{u.ten}</h2>
          <p lang="en" className="text-[17px] text-[var(--ap-muc-2)]">{u.tomLuoc}</p>
          <p className="mt-4 flex flex-wrap items-center gap-3">
            <span className="ap-ty">{t("Exam weight {w}", { w: u.tyTrong })}</span>
            {!u.sanSang && <span className="text-[14px] text-[var(--ap-muc-3)]">{t("This file is still being written.")}</span>}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={`/ap-bio/unit/${u.so}/`} className={u.sanSang ? "ap-nut" : "ap-nut ap-nut--phu"}>{u.sanSang ? t("Open the lecture") : t("See the outline")}</Link>
            {u.sanSang && <Link href="/ap-bio/on-tap/" className="ap-nut ap-nut--phu">{t("Practice with data")}</Link>}
          </div>
        </div>
        <div className="ap-viet">
          <b>{t("In this file")}</b>
          <div className="ap-kho-so">
            <div><b>{GIANG[u.so]?.length ?? 0}</b><span>{t("lectures")}</span></div>
            <div><b>{soCau}</b><span>{t("data questions")}</span></div>
            <div><b>{soFrq}</b><span>FRQ</span></div>
            <div><b>6</b><span>{t("science practices")}</span></div>
          </div>
        </div>
      </article>
    </section>
  );
}
