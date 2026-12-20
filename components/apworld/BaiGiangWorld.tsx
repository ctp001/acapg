"use client";

import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { t } from "@/lib/i18n";
import { DON_VI, donVi } from "@/lib/apworld/don-vi";
import { GIANG } from "@/lib/apworld/giang";
import { SPICE, type ChuDeSpice } from "@/lib/apworld/types";

const MA: ChuDeSpice[] = ["S", "P", "I", "C", "E", "T"];

/** {{X:...}} thành đoạn tô theo chủ đề SPICE-T; [[...]] thành khái niệm then chốt. */
function Van({ van }: { van: string }) {
  const out: ReactNode[] = [];
  van.split(/(\{\{[SPICET]:[^}]+\}\}|\[\[[^\]]+\]\])/).forEach((s, i) => {
    if (s.startsWith("{{")) {
      const c = s[2] as ChuDeSpice;
      out.push(<span key={i} className="aw-spice" data-c={c} title={SPICE[c].en}>{s.slice(4, -2)}</span>);
    } else if (s.startsWith("[[")) out.push(<strong key={i} className="ap-kn">{s.slice(2, -2)}</strong>);
    else out.push(<Fragment key={i}>{s}</Fragment>);
  });
  return <>{out}</>;
}

export function BaiGiangWorld({ so }: { so: number }) {
  const u = donVi(so);
  if (!u) return <main className="ap-trang"><p>{t("No such unit.")}</p></main>;
  const muc = GIANG[so];
  return (
    <main className="ap-trang">
      <nav aria-label={t("Units")} className="flex flex-wrap gap-2">
        {DON_VI.map((d) => (
          <Link key={d.so} href={`/ap-world/unit/${d.so}/`} aria-current={d.so === so ? "page" : undefined} title={d.ten}
            className={`grid h-9 min-w-9 place-items-center rounded-full border px-2 font-[family-name:var(--aw-chu-la-ma)] text-[14px] ${d.so === so ? "border-[var(--ap-cham)] bg-[var(--ap-cham)] text-[var(--ap-giay)]" : "border-[var(--ap-vach)] bg-[var(--ap-giay-3)] text-[var(--ap-muc-2)] hover:border-[var(--ap-muc)]"}`}>
            {d.so}
          </Link>
        ))}
      </nav>
      <p className="ap-mo mt-8">Unit {u.so}, {u.nam}, {t("exam weight {w}", { w: u.tyTrong })}</p>
      <h1 className="ap-tieu" lang="en">{u.ten}</h1>
      <p className="ap-dan" lang="en">{u.tomLuoc}</p>

      {!muc ? (
        <div className="ap-the-nho mt-10 max-w-[640px]">
          <h2 className="text-[24px]">{t("This file is still being written")}</h2>
          <p className="mt-2 text-[var(--ap-muc-2)]">{t("Units 1 to 3 are complete; the others are added one by one.")}</p>
          <Link href="/ap-world/unit/1/" className="ap-nut mt-6">{t("Open Unit 1")}</Link>
        </div>
      ) : (
        <>
          <div className="aw-chu-giai" aria-label={t("SPICE-T themes")}>
            {MA.map((c) => <span key={c}><i className="aw-chip" data-c={c} aria-hidden>{c}</i><span lang="en">{SPICE[c].en}</span></span>)}
          </div>
          <div className="ap-giang">
            <nav className="ap-muc-luc" aria-label={t("Contents")}>
              {muc.map((m) => <a key={m.id} href={`#w${m.id}`}><span>{m.id.replace("-", ".")}</span><span lang="en">{m.tieuDe}</span></a>)}
              <Link href={`/ap-world/on-tap/?u=${so}`} className="ap-nut mt-4 text-[14px]">{t("Practice this unit")}</Link>
            </nav>
            <div>
              {muc.map((m) => (
                <section key={m.id} id={`w${m.id}`} className="ap-chuong" aria-labelledby={`w${m.id}-ten`}>
                  <div className="ap-chuong-dau">
                    <span className="may">{m.id.replace("-", ".")}</span>
                    <h2 id={`w${m.id}-ten`} lang="en"><span className="ap-gon">{m.tieuDe}</span></h2>
                  </div>
                  <div className="ap-chuong-than">
                    <div className="ap-van" lang="en">
                      {m.doan.map((d, i) => (
                        <div key={i} className="aw-doan">
                          <div className="aw-doan-chu-de" aria-label={d.chuDe.map((c) => SPICE[c].en).join(", ")}>
                            {d.chuDe.map((c) => <i key={c} className="aw-chip" data-c={c} aria-hidden>{c}</i>)}
                          </div>
                          <p><Van van={d.van} /></p>
                        </div>
                      ))}
                      <dl className="ap-tu-dien">
                        {m.khaiNiem.map((k) => <div key={k.ten}><dt>{k.ten}</dt><dd>{k.giai}</dd></div>)}
                      </dl>
                    </div>
                    <aside className="ap-le" aria-label={t("Global comparison notes")}>
                      {m.soSanh.map((s, i) => (
                        <div key={i} className="aw-so-sanh" lang={s.lang}>
                          <b>{s.lang === "vi" ? t("Vietnam at the same time") : t("Global comparison")}: {s.khuVuc}</b>
                          {s.noiDung}
                        </div>
                      ))}
                    </aside>
                  </div>
                </section>
              ))}
            </div>
          </div>
        </>
      )}
    </main>
  );
}
