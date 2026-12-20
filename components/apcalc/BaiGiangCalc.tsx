"use client";

import Link from "next/link";
import { t } from "@/lib/i18n";
import { DON_VI_CALC, donViCalc } from "@/lib/apcalc/don-vi";
import { GIANG_CALC } from "@/lib/apcalc/giang";
import { HinhCalc } from "./HinhCalc";
import { MathText, Tex } from "./Tex";

/** Kho định lý của một Unit: thanh Unit dọc bên trái, mỗi mục có lời giảng, công thức, hình học và lỗi sai. */
export function BaiGiangCalc({ so }: { so: number }) {
  const u = donViCalc(so);
  if (!u) return <main className="ap-trang"><p>{t("No such unit.")}</p></main>;
  const muc = GIANG_CALC[so] ?? [];
  return (
    <main className="ap-trang">
      <p className="ap-mo">Unit {u.so}, {t("exam weight {w}", { w: u.tyTrong })}</p>
      <h1 className="ap-tieu" lang="en">{u.ten}</h1>
      <p className="ap-dan" lang="en">{u.tomLuoc}</p>
      <div className="ac-giang">
        <nav className="ac-thanh-unit" aria-label={t("Units")}>
          {DON_VI_CALC.map((d) => (
            <Link key={d.so} href={`/ap-calc/unit/${d.so}/`} aria-current={d.so === so ? "page" : undefined} title={d.ten}>
              <span>{d.so}</span><span lang="en">{d.ten.replace("Differentiation: ", "")}</span>
            </Link>
          ))}
          <Link href={`/ap-calc/on-tap/?u=${so}`} className="ap-nut mt-4 !grid-cols-1 text-[14px]">{t("Practice this unit")}</Link>
        </nav>
        <div>
          {muc.map((m) => (
            <section key={m.id} id={`c${m.id}`} className="ac-muc" aria-labelledby={`c${m.id}-ten`}>
              <div className="ac-muc-dau">
                <span className="chu-de">{t("Topics {c}", { c: m.chuDe })}</span>
                <h2 id={`c${m.id}-ten`} lang="en">{m.tieuDe}</h2>
              </div>
              <div className="ac-van" lang="en">
                {m.doan.map((d, i) => <p key={i}><MathText van={d} /></p>)}
              </div>
              <div className="ac-hai-cot">
                <div className="ac-kho" aria-label={t("Formula vault")}>
                  {m.congThuc.map((c) => (
                    <div key={c.ten} className="ac-cong-thuc">
                      <b lang="en">{c.ten}</b>
                      <Tex tex={c.tex} dung />
                    </div>
                  ))}
                </div>
                <figure className="ac-the-hinh">
                  <b>{t("Geometric interpretation")}</b>
                  <HinhCalc ma={m.hinh} />
                  <figcaption><p lang="en"><MathText van={m.hinhHoc} /></p></figcaption>
                </figure>
              </div>
              <table className="ac-loi" lang="en">
                <caption>{t("Common AP pitfalls")}</caption>
                <thead><tr><th scope="col">{t("Mistake")}</th><th scope="col">{t("Instead")}</th></tr></thead>
                <tbody>
                  {m.loiSai.map((l, i) => <tr key={i}><td><MathText van={l.sai} /></td><td><MathText van={l.dung} /></td></tr>)}
                </tbody>
              </table>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
