"use client";

import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { t } from "@/lib/i18n";
import { DON_VI, donVi } from "@/lib/aplang/don-vi";
import { GIANG, THUAT_NGU } from "@/lib/aplang/giang";
import { KY_NANG, type TrichMau } from "@/lib/aplang/types";

const ten = (s: string) => s.toLowerCase();
const goc = (s: string) => {
  const k = ten(s);
  if (THUAT_NGU[k]) return k;
  if (k.endsWith("s") && THUAT_NGU[k.slice(0, -1)]) return k.slice(0, -1);
  return null;
};
const MAU = new RegExp(`\\b(${Object.keys(THUAT_NGU).sort((a, b) => b.length - a.length).map((k) => k.replace(/ /g, "\\s")).join("|")})s?\\b`, "gi");

function Thuat({ k, children }: { k: string; children: ReactNode }) {
  return (
    <span className="al-thuat" tabIndex={0}>
      {children}
      <span className="al-thuat-dn" role="tooltip">{THUAT_NGU[k]}</span>
    </span>
  );
}

/** Một đoạn bài giảng: [[...]] là khái niệm then chốt; thuật ngữ tu từ được gạch son ở lần xuất hiện đầu trong mục. */
function Van({ van, daDung }: { van: string; daDung: Set<string> }) {
  const out: ReactNode[] = [];
  van.split(/(\[\[[^\]]+\]\])/).forEach((s, i) => {
    if (s.startsWith("[[")) {
      const x = s.slice(2, -2);
      const k = goc(x);
      if (k) daDung.add(k);
      out.push(<strong key={i} className="ap-kn">{k ? <Thuat k={k}>{x}</Thuat> : x}</strong>);
      return;
    }
    let cuoi = 0;
    for (const m of s.matchAll(MAU)) {
      const k = goc(m[0].replace(/\s+/g, " "));
      if (!k || daDung.has(k)) continue;
      daDung.add(k);
      out.push(<Fragment key={`${i}-${m.index}-a`}>{s.slice(cuoi, m.index)}</Fragment>);
      out.push(<Thuat key={`${i}-${m.index}`} k={k}>{m[0]}</Thuat>);
      cuoi = m.index! + m[0].length;
    }
    out.push(<Fragment key={`${i}-z`}>{s.slice(cuoi)}</Fragment>);
  });
  return <>{out}</>;
}

/** Câu trích mẫu với các cụm được đánh dấu bằng mực son và nhãn biện pháp phía trên. */
export function TrichDanhDau({ trich }: { trich: TrichMau }) {
  const vi: { a: number; b: number; thuat: string }[] = [];
  for (const n of trich.nhan) {
    const a = trich.van.indexOf(n.cum);
    if (a >= 0 && !vi.some((v) => a < v.b && a + n.cum.length > v.a)) vi.push({ a, b: a + n.cum.length, thuat: n.thuat });
  }
  vi.sort((x, y) => x.a - y.a);
  const phan: ReactNode[] = [];
  let i = 0;
  vi.forEach((v, k) => {
    if (v.a > i) phan.push(<Fragment key={`t${k}`}>{trich.van.slice(i, v.a)}</Fragment>);
    phan.push(<mark key={k} className="al-sua"><small aria-hidden>{v.thuat}</small>{trich.van.slice(v.a, v.b)}</mark>);
    i = v.b;
  });
  if (i < trich.van.length) phan.push(<Fragment key="cuoi">{trich.van.slice(i)}</Fragment>);
  return (
    <figure className="al-trich" lang="en">
      <blockquote>{phan}</blockquote>
      <figcaption>{trich.nguon}. {t("Marked")}: {vi.map((v) => v.thuat).join(", ")}</figcaption>
    </figure>
  );
}

export function BaiGiangLang({ so }: { so: number }) {
  const u = donVi(so);
  if (!u) return <main className="ap-trang"><p>{t("No such unit.")}</p></main>;
  const muc = GIANG[so] ?? [];
  return (
    <main className="ap-trang">
      <nav aria-label={t("Units")} className="flex flex-wrap gap-2">
        {DON_VI.map((d) => (
          <Link key={d.so} href={`/ap-lang/unit/${d.so}/`} aria-current={d.so === so ? "page" : undefined} title={d.ten}
            className={`may grid h-9 min-w-9 place-items-center rounded-full border px-2 text-[14px] ${d.so === so ? "border-[var(--ap-cham)] bg-[var(--ap-cham)] text-[var(--ap-giay)]" : "border-[var(--ap-vach)] bg-[var(--ap-giay-3)] text-[var(--ap-muc-2)] hover:border-[var(--ap-muc)]"}`}>
            {d.so}
          </Link>
        ))}
      </nav>
      <p className="ap-mo mt-8">Unit {u.so}, {u.kyNang.map((k) => t(KY_NANG[k].en)).join(", ")}</p>
      <h1 className="ap-tieu" lang="en">{u.ten}</h1>
      <p className="ap-dan" lang="en">{u.tomLuoc}</p>

      <div className="ap-giang">
        <nav className="ap-muc-luc" aria-label={t("Contents")}>
          {muc.map((m) => <a key={m.id} href={`#u${m.id}`}><span>{m.id.replace("-", ".")}</span><span lang="en">{m.tieuDe}</span></a>)}
          <Link href={`/ap-lang/on-tap/?u=${so}`} className="ap-nut mt-4 text-[14px]">{t("Practice this unit")}</Link>
        </nav>
        <div>
          {muc.map((m) => {
            const daDung = new Set<string>();
            return (
              <section key={m.id} id={`u${m.id}`} className="ap-chuong" aria-labelledby={`u${m.id}-ten`}>
                <div className="ap-chuong-dau">
                  <span className="may">{m.id.replace("-", ".")}</span>
                  <h2 id={`u${m.id}-ten`} lang="en"><span className="ap-gon">{m.tieuDe}</span></h2>
                </div>
                <div className="ap-chuong-than">
                  <div className="ap-van" lang="en">
                    {m.doan.map((d, i) => <p key={i}><Van van={d} daDung={daDung} /></p>)}
                    {m.trich && <TrichDanhDau trich={m.trich} />}
                    <dl className="ap-tu-dien">
                      {m.khaiNiem.map((k) => <div key={k.ten}><dt>{k.ten}</dt><dd>{k.giai}</dd></div>)}
                    </dl>
                  </div>
                  <aside className="ap-le" aria-label={t("Margin notes")}>
                    {m.le.map((l, i) => (
                      <div key={i} className="ap-le-the" lang={l.lang}>
                        <b>{l.tieuDe}</b>
                        {l.noiDung}
                      </div>
                    ))}
                  </aside>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </main>
  );
}
