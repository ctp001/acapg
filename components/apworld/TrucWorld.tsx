"use client";

import { Compass } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { t } from "@/lib/i18n";
import { DON_VI, MOC } from "@/lib/apworld/don-vi";
import { GIANG } from "@/lib/apworld/giang";
import { CAU } from "@/lib/apworld/cau-hoi";
import { DE_VIET, SAQ } from "@/lib/apworld/luan";

/** Trục thời gian toàn cầu: bốn mốc lớn, chín Unit; bấm một Unit để mở hồ sơ của nó. */
export function TrucWorld() {
  const [chon, setChon] = useState(1);
  const u = DON_VI.find((d) => d.so === chon)!;
  const soCau = CAU.filter((c) => c.donVi === chon).length;
  const soViet = DE_VIET.filter((d) => d.donVi === chon).length + SAQ.filter((s) => s.donVi.includes(chon)).length;
  return (
    <section aria-labelledby="aw-truc">
      <h2 id="aw-truc" className="sr-only">{t("Nine units in four periods")}</h2>
      <div className="aw-truc">
        {MOC.map((m) => (
          <div key={m.ma} className="aw-moc">
            <header><b>{m.ma}</b><span lang="en">{m.ten}</span><span className="may">{m.nam}</span></header>
            {m.donVi.map((so) => {
              const d = DON_VI.find((x) => x.so === so)!;
              return (
                <button key={so} type="button" className="aw-unit" aria-pressed={so === chon} data-san={d.sanSang} onClick={() => setChon(so)}>
                  <span className="so">{so}</span>
                  <span className="ten" lang="en"><span className="ap-gon">{d.ten}</span></span>
                  <Compass size={18} aria-hidden />
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <article className="ap-ho-so" aria-live="polite">
        <div>
          <p className="ap-mo">Unit {u.so}, {u.nam}</p>
          <h2 lang="en">{u.ten}</h2>
          <p lang="en" className="text-[17px] text-[var(--ap-muc-2)]">{u.tomLuoc}</p>
          <p className="mt-4 flex flex-wrap items-center gap-3">
            <span className="ap-ty">{t("Exam weight {w}", { w: u.tyTrong })}</span>
            {!u.sanSang && <span className="text-[14px] text-[var(--ap-muc-3)]">{t("This file is still being written.")}</span>}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={`/ap-world/unit/${u.so}/`} className={u.sanSang ? "ap-nut" : "ap-nut ap-nut--phu"}>{u.sanSang ? t("Open the lecture") : t("See the outline")}</Link>
            {u.sanSang && <Link href={`/ap-world/on-tap/?u=${u.so}`} className="ap-nut ap-nut--phu">{t("Practice this unit")}</Link>}
          </div>
        </div>
        <div className="ap-viet">
          <b>{t("In this file")}</b>
          <div className="ap-kho-so">
            <div><b>{GIANG[u.so]?.length ?? 0}</b><span>{t("lectures")}</span></div>
            <div><b>{soCau}</b><span>{t("source questions")}</span></div>
            <div><b>{soViet}</b><span>SAQ, DBQ, LEQ</span></div>
            <div><b>6</b><span>{t("SPICE-T themes")}</span></div>
          </div>
        </div>
      </article>
    </section>
  );
}
