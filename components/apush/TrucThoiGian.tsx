"use client";

import Link from "next/link";
import { useState } from "react";
import { t } from "@/lib/i18n";
import { THOI_KY } from "@/lib/apush/thoi-ky";
import { CAU, GIANG, LUAN } from "@/lib/apush/kho-de";

const kho = (so: number) => ({
  giang: GIANG[so]?.length ?? 0,
  cau: CAU.filter((c) => c.thoiKy === so).length,
  dbq: LUAN.filter((d) => d.thoiKy === so && d.loai === "DBQ").length,
  leq: LUAN.filter((d) => d.thoiKy === so && d.loai === "LEQ").length,
});
const KHO: Record<number, ReturnType<typeof kho>> = Object.fromEntries(Array.from({ length: 9 }, (_, i) => [i + 1, kho(i + 1)]));

/** Trục 9 Period: bấm một mốc để mở hồ sơ của thời kỳ đó. */
export function TrucThoiGian({ chon: chonDau = 3 }: { chon?: number }) {
  const [chon, setChon] = useState(chonDau);
  const p = THOI_KY.find((x) => x.so === chon)!;
  return (
    <section aria-labelledby="ap-truc-ten">
      <h2 id="ap-truc-ten" className="sr-only">{t("Nine periods")}</h2>
      <div className="ap-truc">
        <span className="ap-truc-ke" aria-hidden />
        <ol>
          {THOI_KY.map((k) => (
            <li key={k.so}>
              <button type="button" className="ap-moc" aria-pressed={k.so === chon} data-san={k.sanSang} onClick={() => setChon(k.so)}>
                <span className="ap-moc-dau" aria-hidden>{k.so}</span>
                <span className="ap-moc-nam">{k.nam}</span>
                <span className="ap-moc-ten" lang="en">{k.ten}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <article className="ap-ho-so" aria-live="polite">
        <div>
          <p className="ap-mo">Period {p.so}, {p.nam}</p>
          <h2 lang="en">{p.ten}</h2>
          <p lang="en" className="text-[17px] text-[var(--ap-muc-2)]">{p.tomLuoc}</p>
          <p className="mt-4 flex flex-wrap items-center gap-3">
            <span className="ap-ty">{t("Exam weight {w}", { w: p.tyTrong })}</span>
            {!p.sanSang && <span className="text-[14px] text-[var(--ap-muc-3)]">{t("This file is still being written.")}</span>}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {p.sanSang ? (
              <>
                <Link href={`/apush/thoi-ky/${p.so}/`} className="ap-nut">{t("Open the lecture")}</Link>
                <Link href={`/apush/on-tap/?p=${p.so}`} className="ap-nut ap-nut--phu">{t("Practice with sources")}</Link>
              </>
            ) : (
              <Link href={`/apush/thoi-ky/${p.so}/`} className="ap-nut ap-nut--phu">{t("See the outline")}</Link>
            )}
          </div>
        </div>
        <div className="ap-viet" lang="vi">
          <b>{t("Meanwhile in Vietnam")}, {p.vietNam.nam}</b>
          {p.vietNam.viec}
          {KHO[p.so] && (
            <>
              <p className="sr-only">{t("In this file")}</p>
              <div className="ap-kho-so">
                <div><b>{KHO[p.so].giang}</b><span>{t("lectures")}</span></div>
                <div><b>{KHO[p.so].cau}</b><span>{t("source questions")}</span></div>
                <div><b>{KHO[p.so].dbq}</b><span>DBQ</span></div>
                <div><b>{KHO[p.so].leq}</b><span>LEQ</span></div>
              </div>
            </>
          )}
        </div>
      </article>
    </section>
  );
}
