"use client";

import Link from "next/link";
import { Fragment } from "react";
import { t } from "@/lib/i18n";
import { DON_VI, donVi } from "@/lib/apbio/don-vi";
import { GIANG } from "@/lib/apbio/giang";

function Van({ van }: { van: string }) {
  return <>{van.split(/(\[\[[^\]]+\]\])/).map((s, i) => s.startsWith("[[") ? <strong key={i} className="ap-kn">{s.slice(2, -2)}</strong> : <Fragment key={i}>{s}</Fragment>)}</>;
}

export function BaiGiangBio({ so }: { so: number }) {
  const u = donVi(so);
  if (!u) return <main className="ap-trang"><p>{t("No such unit.")}</p></main>;
  const muc = GIANG[so];
  return (
    <main className="ap-trang">
      <nav aria-label={t("Units")} className="flex flex-wrap gap-2">
        {DON_VI.map((d) => (
          <Link key={d.so} href={`/ap-bio/unit/${d.so}/`} aria-current={d.so === so ? "page" : undefined} title={d.ten}
            className={`may grid h-9 min-w-9 place-items-center rounded-full border px-2 text-[14px] ${d.so === so ? "border-[var(--ap-cham)] bg-[var(--ap-cham)] text-[var(--ap-giay)]" : "border-[var(--ap-vach)] bg-[var(--ap-giay-3)] text-[var(--ap-muc-2)] hover:border-[var(--ap-muc)]"}`}>
            {d.so}
          </Link>
        ))}
      </nav>
      <p className="ap-mo mt-8">Unit {u.so}, {t("exam weight {w}", { w: u.tyTrong })}</p>
      <h1 className="ap-tieu" lang="en">{u.ten}</h1>
      <p className="ap-dan" lang="en">{u.tomLuoc}</p>

      {!muc ? (
        <div className="ap-the-nho mt-10 max-w-[640px]">
          <h2 className="text-[24px]">{t("This file is still being written")}</h2>
          <p className="mt-2 text-[var(--ap-muc-2)]">{t("Units 1, 2 and 6 are complete; the others are added one by one.")}</p>
          <Link href="/ap-bio/unit/1/" className="ap-nut mt-6">{t("Open Unit 1")}</Link>
        </div>
      ) : (
        <div className="ap-giang">
          <nav className="ap-muc-luc" aria-label={t("Contents")}>
            {muc.map((m) => <a key={m.id} href={`#${m.id}`}><span>{m.chuDe}</span><span lang="en">{m.tieuDe}</span></a>)}
            <Link href="/ap-bio/on-tap/" className="ap-nut mt-4 text-[14px]">{t("Practice with data")}</Link>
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
                    {m.doan.map((d, i) => <p key={i}><Van van={d} /></p>)}
                    <dl className="ap-tu-dien">
                      {m.khaiNiem.map((k) => <div key={k.ten}><dt>{k.ten}</dt><dd>{k.giai}</dd></div>)}
                    </dl>
                  </div>
                  {m.le && (
                    <aside className="ap-le" aria-label={t("Lab and mechanism notes")} lang="en">
                      {m.le.map((l, i) => (
                        <div key={i} className="ap-le-the">
                          <b>{l.tieuDe}</b>
                          {l.congThuc && <code className="may mb-2 block rounded bg-[var(--ap-giay-2)] px-2 py-1 text-[14px] text-[var(--ap-muc)]">{l.congThuc}</code>}
                          {l.noiDung}
                        </div>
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
