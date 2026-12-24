"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Fragment, useEffect, useLayoutEffect, useRef, type CSSProperties, type MouseEvent } from "react";
import { BRAND } from "@/lib/brand";
import { useAuth } from "@/lib/data/auth";
import { authErrorFromUrl } from "@/components/shell/LoginForm";
import { t, useLang } from "@/lib/i18n";
import { STUDY_ROOM } from "@/components/opening/studyRoomRegistry";
import { BongBut, ButMay } from "./ButMay";
import { khoiDong } from "./dongCo";
import { DinhNghia, LoMuc, VAT_BAN } from "./VatBan";
import "./but-muc.css";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const useSom = typeof window === "undefined" ? useEffect : useLayoutEffect;

const CAU_DOI = ["Đã mang tiếng ở trong trời đất", "Phải có danh gì với núi sông"];
const THE_MANH = ["Lectures by unit", "Hints and worked solutions", "Timed mock exams", "AI scoring for AP free response", "SAT vocabulary", "Vietnamese and English"];
/** Dòng phụ tiếng Anh theo mã môn (tiếng Việt lấy từ sổ đăng ký). */
const PHU_EN: Record<string, string> = { sat: "Digital SAT prep", apush: "U.S. history", "ap-calc": "Calculus AB", "ap-bio": "Biology", "ap-lang": "Rhetoric and essays", "ap-world": "World history: modern" };
/** Bốn bước, mỗi nét của biểu tượng là một đường trong khung 70 x 60, bút vẽ lần lượt. */
const BUOC = [
  { ten: "Choose", loi: "Tap an object on the desk to open that subject's room.", net: ["M20 56L20 9Q20 4 25 4L47 4Q52 4 52 9L52 56", "M26 12L46 12L46 20L26 20Z", "M44 28L44 34", "M8 56L64 56"] },
  { ten: "Learn", loi: "Read the unit's lecture before touching the questions.", net: ["M35 14C28 6 14 6 5 10L5 49C14 45 28 45 35 53C42 45 56 45 65 49L65 10C56 6 42 6 35 14Z", "M35 14L35 53", "M13 20C18 18 23 18 28 21", "M13 30C18 28 23 28 28 31", "M42 21C47 18 52 18 57 20"] },
  { ten: "Practise", loi: "Answer by topic. When you miss one, open the solution.", net: ["M10 50L14 36L46 4L58 16L26 48Z", "M40 10L52 22", "M34 57C44 50 54 60 66 52"] },
  { ten: "Get scored", loi: "Sit a timed mock, then see where you are weakest.", net: ["M14 4L46 4L56 14L56 56L14 56Z", "M46 4L46 14L56 14", "M23 34L32 43L47 24"] },
];

/** Chữ do bút viết: tách từng ký tự, giữ nguyên từ; trình đọc màn hình đọc bản liền. */
function Viet({ chu }: { chu: string }) {
  const tu = chu.split(" ");
  return (
    <>
      <span className="sr-only">{chu}</span>
      <span className="bm-chu-viet" aria-hidden key={chu}>
        {tu.map((w, i) => <Fragment key={i}><span className="bm-tu">{[...w.normalize("NFC")].map((c, j) => <span key={j} className="bm-kt">{c}</span>)}</span>{i < tu.length - 1 ? " " : ""}</Fragment>)}
      </span>
    </>
  );
}

/** Trang chủ ACAPG: trang sổ chấm, bút máy viết "thư phòng" rồi viết tiếp theo tay cuộn; sáu môn là sáu vật trên bàn. */
export function TrangButMuc() {
  const goc = useRef<HTMLDivElement>(null), may = useRef<ReturnType<typeof khoiDong> | null>(null);
  const router = useRouter();
  const { profile, loading } = useAuth();
  const lang = useLang((s) => s.lang), setLang = useLang((s) => s.setLang);
  const vaoRoi = !loading && !!profile;

  // đăng nhập Google bị lỗi thì quay về "/" kèm lỗi: chuyển sang trang đăng nhập để hiện lỗi đó
  useEffect(() => { if (authErrorFromUrl()) router.replace(`/login/${location.search}${location.hash}`); }, [router]);
  useSom(() => { const m = khoiDong(goc.current!); may.current = m; return () => { m.huy(); may.current = null; }; }, []);
  useEffect(() => { may.current?.dungLai(); }, [lang, vaoRoi]);

  const vaoPhong = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.preventDefault(); e.currentTarget.classList.add("dang-vao"); goc.current?.classList.add("bm-vao");
    window.setTimeout(() => router.push(href), 420);
  };

  return (
    <div ref={goc} className="bm" lang={lang}>
      <DinhNghia />
      <header className="bm-dau">
        <Link href="/" className="bm-hieu">{BRAND.name} <small>by {BRAND.org}</small></Link>
        <nav aria-label={t("On this page")}>
          <a href="#gioi-thieu">{t("About")}</a><a href="#cach-hoc">{t("How to study")}</a><a href="#sau-phong">{t("Six rooms")}</a>
        </nav>
        <div className="bm-dau-phai">
          <button type="button" className="bm-ngu" lang={lang === "vi" ? "en" : "vi"} onClick={() => setLang(lang === "vi" ? "en" : "vi")}>{lang === "vi" ? "English" : "Tiếng Việt"}</button>
          <Link href={vaoRoi ? "/home/" : "/login/"} className="bm-nut bm-nut--nho">{vaoRoi ? t("Open SAT Prep") : t("Log in")}</Link>
        </div>
      </header>

      <main>
        <section className="bm-dau-trang">
          <canvas className="bm-ve" aria-hidden />
          {CAU_DOI.map((c, i) => (
            <p key={c} className="bm-doi" data-ben={i ? "phai" : "trai"} lang="vi"><span className="sr-only">{c}</span><span aria-hidden>{c.split(" ").map((w) => <b key={w}>{w}</b>)}</span></p>
          ))}
          <div className="bm-giua">
            <p className="bm-chao" data-chao><Viet chu={t("come on in")} /></p>
            <h1><span className="sr-only">Thư phòng {BRAND.name}</span><canvas className="bm-chu-lon" role="img" aria-label={t("thư phòng, handwritten")} /></h1>
            <p className="bm-dan bm-tre" style={{ "--i": 1 } as CSSProperties}>{t("One desk for the SAT and five AP subjects.")}</p>
            <div className="bm-hang bm-tre" style={{ "--i": 2 } as CSSProperties}>
              {vaoRoi ? <Link href="/home/" className="bm-nut">{t("Open SAT Prep")}</Link> : <Link href="/login/" className="bm-nut">{t("Enter the study")}</Link>}
              {vaoRoi ? <a href="#sau-phong" className="bm-nut bm-nut--vien">{t("See the six rooms")}</a> : <Link href="/signup/" className="bm-nut bm-nut--vien">{t("Create an account")}</Link>}
            </div>
            <p className="bm-mach bm-tre" style={{ "--i": 3 } as CSSProperties} aria-hidden><span className="chuot">{t("draw anywhere on the paper, then scroll. the pen keeps going")}</span><span className="cham">{t("scroll down. the pen keeps writing")}</span></p>
          </div>
          <button type="button" className="bm-xoa">{t("clear the drawing")}</button>

          <div className="bm-ban">
            <ul>
              {STUDY_ROOM.map((v) => {
                const Hinh = VAT_BAN[v.id] ?? v.Hinh;
                return (
                  <li key={v.id} data-id={v.id}>
                    <Link href={v.href} prefetch={false} onClick={(e) => vaoPhong(e, v.href)}>
                      <span className="bm-vat">{Hinh && <Hinh />}</span>
                      <span className="bm-ten"><b lang="en">{v.ten}</b><small>{lang === "vi" ? v.phu : (PHU_EN[v.id] ?? v.phu)}</small></span>
                    </Link>
                  </li>
                );
              })}
              <li className="bm-o-lo">
                <button type="button" className="bm-lo" aria-label={t("Dip the pen to change the ink colour")}>
                  <span className="bm-vat"><LoMuc /></span><i className="bm-giot" aria-hidden />
                  <span className="bm-ten"><b>{t("Ink bottle")}</b><small>{t("dip the pen")}</small></span>
                </button>
              </li>
            </ul>
          </div>
        </section>

        <section id="gioi-thieu" className="bm-phan">
          <div className="bm-khoi">
            <h2><Viet chu={t("One study, six subjects.")} /></h2>
            <p className="bm-than" data-mo>{t("ACAPG puts the SAT and five AP subjects in one place. Each subject has its own room with practice questions and timed mocks. The AP rooms add lectures by unit and an AI reader for free-response work.")}</p>
            <ul className="bm-vien" data-mo>{THE_MANH.map((m) => <li key={m}>{t(m)}</li>)}</ul>
          </div>
        </section>

        <section id="cach-hoc" className="bm-phan">
          <h2><Viet chu={t("Choose, learn, practise, score.")} /></h2>
          <ol className="bm-cac-buoc">
            {BUOC.map((b, i) => (
              <li key={b.ten} className="bm-buoc" data-net={b.net.join("|")}>
                <span className="bm-so" aria-hidden>{i + 1}</span>
                <div><h3><Viet chu={t(b.ten)} /></h3><p className="bm-buoc-loi">{t(b.loi)}</p></div>
                <span className="bm-hinh-buoc" aria-hidden />
              </li>
            ))}
          </ol>
        </section>

        <section id="sau-phong" className="bm-phan">
          <h2><Viet chu={t("Six rooms, open now.")} /></h2>
          <ul className="bm-luoi">
            {STUDY_ROOM.map((v) => (
              <li key={v.id}>
                <Link href={v.href} prefetch={false} className="bm-the">
                  <img src={`${BASE}/but-muc/${v.id}.webp`} alt={t("The {n} room", { n: v.ten })} width={960} height={600} loading="lazy" />
                  <b lang="en">{v.ten}</b><small>{lang === "vi" ? v.phu : (PHU_EN[v.id] ?? v.phu)}</small>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section id="vao-hoc" className="bm-phan bm-phan--cuoi">
          <h2><Viet chu={t("Sit down and begin.")} /></h2>
          <div className="bm-ket" data-mo>
            <Link href={vaoRoi ? "/home/" : "/login/"} className="bm-nut bm-nut--to">{vaoRoi ? t("Open SAT Prep") : t("Enter the study")}</Link>
            <span className="bm-tim" aria-hidden />
            <svg className="bm-an" viewBox="0 0 100 100" aria-hidden focusable="false">
              <path className="sap" d="M50 5C64 3 72 10 82 17C93 24 95 36 95 49C96 63 91 74 82 82C73 92 62 95 50 95C37 96 26 91 17 83C7 74 5 62 5 50C4 37 8 26 17 18C27 9 37 6 50 5Z" /><circle className="long" cx="50" cy="50" r="34" /><circle className="go" cx="50" cy="50" r="34" />
              <text x="50" y="47" textAnchor="middle">Thư</text><text x="50" y="66" textAnchor="middle">Phòng</text>
            </svg>
          </div>
          <p className="bm-doi-ngang" lang="vi">{CAU_DOI[0]}<br />{CAU_DOI[1]}</p>
        </section>
      </main>
      <footer className="bm-chan"><span>© {BRAND.name} by {BRAND.org}</span><nav aria-label={t("Site links")}><Link href="/privacy/">{t("Privacy Policy")}</Link><Link href="/terms/">{t("Terms of Service")}</Link></nav><button type="button" className="bm-xem-lai">{t("Watch the opening again")}</button></footer>

      <svg className="bm-lop-muc" aria-hidden focusable="false" />
      <div className="bm-lop-but" aria-hidden><div className="bm-but"><div className="bm-but-xoay-bong"><BongBut /></div><div className="bm-but-xoay"><ButMay /></div></div></div>
      <div className="bm-hat" aria-hidden />
      {/* đoạn mở màn: bóng tối có một vũng đèn theo ngòi bút, lóe sáng, bụi; cả ba trong suốt khi trang chạy thường */}
      <div className="bm-den bm-den--toi" aria-hidden><i className="bm-quang" /></div>
      <div className="bm-den" aria-hidden><canvas className="bm-bui" /><i className="bm-loe" /></div>
      <button type="button" className="bm-bo-qua">{t("Skip")}</button>
    </div>
  );
}
