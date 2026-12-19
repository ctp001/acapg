"use client";

import Link from "next/link";
import { Fragment } from "react";
import { t } from "@/lib/i18n";
import { THOI_KY, thoiKy } from "@/lib/apush/thoi-ky";
import { GIANG_P3 } from "@/lib/apush/p3-giang";
import { nguon } from "@/lib/apush/nguon";
import type { MucGiang } from "@/lib/apush/types";
import { TuLieu } from "./TuLieu";

const GIANG: Record<number, MucGiang[]> = { 3: GIANG_P3 };

/** Tô nổi các khái niệm then chốt viết trong [[...]]. */
function VanGiang({ van }: { van: string }) {
  return (
    <>
      {van.split(/(\[\[[^\]]+\]\])/).map((s, i) =>
        s.startsWith("[[") ? <strong key={i} className="ap-kn">{s.slice(2, -2)}</strong> : <Fragment key={i}>{s}</Fragment>,
      )}
    </>
  );
}

export function BaiGiang({ so }: { so: number }) {
  const p = thoiKy(so);
  if (!p) return <main className="ap-trang"><p>{t("No such period.")}</p></main>;
  const muc = GIANG[so];

  return (
    <main className="ap-trang">
      <nav aria-label={t("Periods")} className="flex flex-wrap gap-2">
        {THOI_KY.map((k) => (
          <Link
            key={k.so}
            href={`/apush/thoi-ky/${k.so}/`}
            aria-current={k.so === so ? "page" : undefined}
            className={`may grid h-9 min-w-9 place-items-center rounded-full border px-2 text-[14px] ${k.so === so ? "border-[var(--ap-cham)] bg-[var(--ap-cham)] text-[var(--ap-giay)]" : "border-[var(--ap-vach)] bg-[var(--ap-giay-3)] text-[var(--ap-muc-2)] hover:border-[var(--ap-muc)]"}`}
            title={`Period ${k.so}, ${k.nam}`}
          >
            {k.so}
          </Link>
        ))}
      </nav>

      <p className="ap-mo mt-8">Period {p.so}, {p.nam}, {t("exam weight {w}", { w: p.tyTrong })}</p>
      <h1 className="ap-tieu" lang="en">{p.ten}</h1>
      <p className="ap-dan" lang="en">{p.tomLuoc}</p>

      {!muc ? (
        <div className="ap-the-nho mt-10 max-w-[640px]">
          <h2 className="text-[24px]">{t("This file is still being written")}</h2>
          <p className="mt-2 text-[var(--ap-muc-2)]">{t("The lecture, drills and essay prompts for this period are not in the archive yet. Period 3 is complete; the others are added one by one.")}</p>
          <p className="ap-viet mt-5" lang="vi"><b>{t("Meanwhile in Vietnam")}, {p.vietNam.nam}</b>{p.vietNam.viec}</p>
          <Link href="/apush/thoi-ky/3/" className="ap-nut mt-6">{t("Open Period 3")}</Link>
        </div>
      ) : (
        <div className="ap-giang">
          <nav className="ap-muc-luc" aria-label={t("Contents")}>
            {muc.map((m) => (
              <a key={m.id} href={`#${m.id}`}>
                <span>{m.chuDe}</span>
                <span lang="en">{m.tieuDe}</span>
              </a>
            ))}
            <Link href="/apush/on-tap/" className="ap-nut mt-4 text-[14px]">{t("Drill this period")}</Link>
          </nav>

          <div>
            {muc.map((m) => (
              <section key={m.id} id={m.id} className="ap-chuong" aria-labelledby={`${m.id}-ten`}>
                <div className="ap-chuong-dau">
                  <span className="may">{m.chuDe}</span>
                  <h2 id={`${m.id}-ten`} lang="en"><span className="ap-gon">{m.tieuDe}</span></h2>
                </div>
                <div className="ap-chuong-than">
                  <div className="ap-van" lang="en">
                    {m.doan.map((d, i) => <p key={i}><VanGiang van={d.van} /></p>)}
                    <dl className="ap-tu-dien">
                      {m.khaiNiem.map((k) => (
                        <div key={k.ten}>
                          <dt>{k.ten}</dt>
                          <dd>{k.giai}</dd>
                        </div>
                      ))}
                    </dl>
                    {m.nguon && (
                      <div className="mt-6 flex flex-col gap-4">
                        {m.nguon.map((id) => <TuLieu key={id} n={nguon(id)} />)}
                      </div>
                    )}
                  </div>
                  {m.le && (
                    <aside className="ap-le" aria-label={t("Margin notes")}>
                      {m.le.map((l, i) => (
                        <p key={i} className="ap-le-the" lang="vi">
                          <b>{t("Vietnam, same years")}</b>
                          {l.vi}
                        </p>
                      ))}
                    </aside>
                  )}
                </div>
              </section>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
