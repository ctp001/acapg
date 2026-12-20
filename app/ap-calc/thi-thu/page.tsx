"use client";

import { Flag } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { t } from "@/lib/i18n";
import { useAuth } from "@/lib/data/auth";
import { CAU_CALC } from "@/lib/apcalc/cau-hoi";
import { donViCalc } from "@/lib/apcalc/don-vi";
import { docKhoCalc, ghiKhoCalc, type LuotThiCalc } from "@/lib/apcalc/kho";
import { KY_NANG_CALC, type CauCalc, type KyNangCalc } from "@/lib/apcalc/types";
import { NhanCheDo, PhieuCalc } from "@/components/apcalc/PhieuCalc";

const tron = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const dongHo = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/** Đề thật: Part A 30 câu không máy tính trong 60 phút; Part B 15 câu có máy tính trong 45 phút. */
const CAU_HINH = [
  { ma: "full", ten: "Full Section I", a: 30, b: 15, phutA: 60, phutB: 45 },
  { ma: "short", ten: "Short section", a: 10, b: 5, phutA: 20, phutB: 15 },
];

type BaiDang = { cau: CauCalc[]; soA: number; tra: (number | null)[]; co: boolean[]; nhap: string[]; phan: "A" | "B"; giayA: number; giayB: number; batDauPhan: number; batDau: number };

export default function ThiThuCalc() {
  const { profile } = useAuth();
  const uid = profile!.id;
  const [bai, setBai] = useState<BaiDang | null>(null);
  const [i, setI] = useState(0);
  const [xong, setXong] = useState<LuotThiCalc | null>(null);
  const [xemLai, setXemLai] = useState<number | null>(null);
  const [con, setCon] = useState(0);
  const [cu, setCu] = useState<LuotThiCalc[]>([]);
  const nopRef = useRef<() => void>(() => {});
  const sangBRef = useRef<() => void>(() => {});

  useEffect(() => { setCu(docKhoCalc(uid).thiThu); }, [uid]);

  const batDau = (h: (typeof CAU_HINH)[number]) => {
    const a = tron(CAU_CALC.filter((c) => c.cheDo === "nc")).slice(0, h.a);
    const b = tron(CAU_CALC.filter((c) => c.cheDo === "calc")).slice(0, h.b);
    const cau = [...a, ...b];
    setBai({ cau, soA: a.length, tra: cau.map(() => null), co: cau.map(() => false), nhap: cau.map(() => ""), phan: "A", giayA: h.phutA * 60, giayB: h.phutB * 60, batDauPhan: Date.now(), batDau: Date.now() });
    setCon(h.phutA * 60); setI(0); setXong(null); setXemLai(null);
    scrollTo({ top: 0 });
  };

  const nop = useCallback(() => {
    if (!bai) return;
    const luot: LuotThiCalc = {
      luc: Date.now(),
      giay: Math.round((Date.now() - bai.batDau) / 1000),
      tra: bai.cau.map((c, k) => ({ id: c.id, chon: bai.tra[k], dung: bai.tra[k] === c.dung, co: bai.co[k], phan: k < bai.soA ? "A" : "B" })),
    };
    setCu(ghiKhoCalc(uid, (k) => { k.thiThu.unshift(luot); k.thiThu = k.thiThu.slice(0, 20); }).thiThu);
    setXong(luot);
    scrollTo({ top: 0 });
  }, [bai, uid]);
  nopRef.current = nop;

  const sangB = useCallback(() => {
    if (!bai) return;
    setBai({ ...bai, phan: "B", batDauPhan: Date.now() });
    setCon(bai.giayB); setI(bai.soA);
    scrollTo({ top: 0 });
  }, [bai]);
  sangBRef.current = sangB;

  useEffect(() => {
    if (!bai || xong) return;
    const tong = bai.phan === "A" ? bai.giayA : bai.giayB;
    const id = setInterval(() => {
      const c = tong - Math.floor((Date.now() - bai.batDauPhan) / 1000);
      setCon(Math.max(0, c));
      if (c <= 0) { clearInterval(id); if (bai.phan === "A") sangBRef.current(); else nopRef.current(); }
    }, 500);
    return () => clearInterval(id);
  }, [bai, xong]);

  const sua = (f: (b: BaiDang) => void) => setBai((b) => { if (!b) return b; const n = { ...b, tra: [...b.tra], co: [...b.co], nhap: [...b.nhap] }; f(n); return n; });

  // Màn chọn đề
  if (!bai) {
    return (
      <main className="ap-trang">
        <p className="ap-mo">{t("Module 3")}, Unit 1–8</p>
        <h1 className="ap-tieu">{t("Mock exam")}</h1>
        <p className="ap-dan">{t("Part A first, without a calculator; Part B opens when Part A ends, and you cannot go back. Flag questions, work on the scratchpad, and watch each part's clock.")}</p>
        <div className="ap-ngan">
          {CAU_HINH.map((h) => (
            <button key={h.ma} type="button" onClick={() => batDau(h)} className="ap-the-nho flex min-h-[180px] flex-col items-start gap-2 text-left transition-transform hover:-translate-y-1">
              <span className="text-[13.5px] font-semibold text-[var(--ap-dong)]">Part A: {h.a} {t("questions")}, {h.phutA} {t("minutes")}</span>
              <span className="text-[13.5px] font-semibold text-[var(--ap-dong)]">Part B: {h.b} {t("questions")}, {h.phutB} {t("minutes")}</span>
              <h3 className="text-[23px]">{t(h.ten)}</h3>
              <span className="ap-nut mt-auto">{t("Begin")}</span>
            </button>
          ))}
        </div>
        {cu.length > 0 && <LichSu cu={cu} />}
      </main>
    );
  }

  // Kết quả
  if (xong) {
    const tong = xong.tra.filter((x) => x.dung).length;
    const theo = (lay: (c: CauCalc, k: number) => string) => {
      const m = new Map<string, { dung: number; tong: number }>();
      bai.cau.forEach((c, k) => { const key = lay(c, k); const v = m.get(key) ?? { dung: 0, tong: 0 }; v.tong++; if (xong.tra[k].dung) v.dung++; m.set(key, v); });
      return [...m.entries()];
    };
    const phan = theo((_, k) => (k < bai.soA ? "A" : "B")).sort((a, b) => a[0].localeCompare(b[0]));
    const unit = theo((c) => String(c.donVi)).sort((a, b) => Number(a[0]) - Number(b[0]));
    const kyNang = theo((c) => c.kyNang).sort((a, b) => a[1].dung / a[1].tong - b[1].dung / b[1].tong);
    if (xemLai !== null) {
      return (
        <main className="ap-trang">
          <button type="button" className="ap-nut ap-nut--phu" onClick={() => setXemLai(null)}>{t("Back to results")}</button>
          <PhieuCalc cau={bai.cau[xemLai]} so={xemLai + 1} chon={bai.tra[xemLai]} onChon={() => {}} hienGiai />
          {bai.nhap[xemLai].trim() && <div className="ac-mau"><b>{t("Your scratchpad")}</b><p className="may whitespace-pre-wrap">{bai.nhap[xemLai]}</p></div>}
          <div className="mt-4 flex gap-3">
            <button type="button" className="ap-nut ap-nut--phu" disabled={xemLai === 0} onClick={() => setXemLai(xemLai - 1)}>{t("Previous")}</button>
            <button type="button" className="ap-nut" disabled={xemLai === bai.cau.length - 1} onClick={() => setXemLai(xemLai + 1)}>{t("Next")}</button>
          </div>
        </main>
      );
    }
    return (
      <main className="ap-trang">
        <p className="ap-mo">{t("Results")}, {dongHo(xong.giay)} {t("used")}</p>
        <div className="ap-diem-tong mt-2"><b>{tong}</b><span>/ {bai.cau.length}</span></div>
        <p className="ap-dan mt-2">{t("Scored by part, by unit and by skill. Start with the weakest row.")}</p>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <BangKq tieuDe={t("By part")} hang={phan.map(([k, v]) => ({ ten: k === "A" ? t("Part A, no calculator") : t("Part B, calculator active"), ...v }))} />
          <BangKq tieuDe={t("By unit")} hang={unit.map(([k, v]) => ({ ten: `Unit ${k}, ${donViCalc(Number(k))?.ten.replace("Differentiation: ", "") ?? ""}`, ...v }))} />
          <BangKq tieuDe={t("By skill")} hang={kyNang.map(([k, v]) => ({ ten: t(KY_NANG_CALC[k as KyNangCalc]), ...v }))} />
        </div>
        <h2 className="mt-10 text-[26px]">{t("Review each question")}</h2>
        <div className="ap-o-so mt-3">
          {bai.cau.map((c, k) => (
            <button key={c.id} type="button" onClick={() => setXemLai(k)} data-tl="true" style={{ background: xong.tra[k].dung ? "var(--ap-xanh-nhat)" : "var(--ap-son-nhat)", borderColor: xong.tra[k].dung ? "var(--ap-xanh)" : "var(--ap-son)" }} data-co={xong.tra[k].co} aria-label={`${t("Question {n}", { n: k + 1 })}, ${xong.tra[k].dung ? t("correct") : t("incorrect")}`}>
              {k + 1}
            </button>
          ))}
        </div>
        <div className="mt-8 flex gap-3">
          <button type="button" className="ap-nut" onClick={() => setBai(null)}>{t("New mock exam")}</button>
        </div>
      </main>
    );
  }

  // Đang thi
  const c = bai.cau[i];
  const tu = bai.phan === "A" ? 0 : bai.soA, den = bai.phan === "A" ? bai.soA : bai.cau.length;
  const conLai = bai.tra.slice(tu, den).filter((x) => x === null).length;
  const ketThuc = () => {
    const hoi = bai.phan === "A" ? t("{n} questions in Part A are unanswered. Move on to Part B? You cannot come back.", { n: conLai }) : t("{n} questions are unanswered. Submit anyway?", { n: conLai });
    if (conLai === 0 || confirm(hoi)) { if (bai.phan === "A") sangB(); else nop(); }
  };
  return (
    <main className="ap-trang !pt-0">
      <div className="ap-thi-dau">
        <NhanCheDo cheDo={bai.phan === "A" ? "nc" : "calc"} />
        <span className="ap-dong-ho" data-gap={con <= 120} role="timer" aria-label={t("Time remaining in this part")}>{dongHo(con)}</span>
        <div className="ap-o-so" aria-label={t("Question navigator")}>
          {bai.cau.slice(tu, den).map((q, j) => {
            const k = tu + j;
            return <button key={q.id} type="button" onClick={() => setI(k)} aria-current={k === i} data-tl={bai.tra[k] !== null} data-co={bai.co[k]} aria-label={t("Question {n}", { n: k + 1 })}>{k + 1}</button>;
          })}
        </div>
        <button type="button" className="ap-nut ap-nut--son ml-auto" onClick={ketThuc}>{bai.phan === "A" ? t("Finish Part A") : t("Submit")}</button>
      </div>
      <div className="ac-thi">
        <PhieuCalc
          cau={c}
          so={i + 1}
          chon={bai.tra[i]}
          onChon={(v) => sua((b) => { b.tra[i] = v; })}
          hienGiai={false}
          chan={
            <div className="mt-6 flex gap-3">
              <button type="button" className="ap-nut ap-nut--phu" disabled={i === tu} onClick={() => setI(i - 1)}>{t("Previous")}</button>
              <button type="button" className="ap-nut" disabled={i === den - 1} onClick={() => setI(i + 1)}>{t("Next")}</button>
            </div>
          }
        />
        <aside className="ac-nhap mt-6" aria-label={t("Scratchpad")}>
          <div className="flex items-center gap-3">
            <label htmlFor="ac-nhap" className="font-semibold">{t("Scratchpad for question {n}", { n: i + 1 })}</label>
            <button type="button" className="ap-co ml-auto inline-flex h-8 items-center gap-1.5 rounded-full border border-[var(--ap-vach)] px-3" aria-pressed={bai.co[i]} onClick={() => sua((b) => { b.co[i] = !b.co[i]; })}>
              <Flag size={14} aria-hidden /> {bai.co[i] ? t("Flagged") : t("Flag")}
            </button>
          </div>
          <textarea id="ac-nhap" spellCheck={false} value={bai.nhap[i]} placeholder={t("Work it out here: f'(x) = …")} onChange={(e) => { const v = e.target.value; sua((b) => { b.nhap[i] = v; }); }} />
          <p className="text-[13px] text-[var(--ap-muc-3)]">{bai.phan === "A" ? t("Part A: no calculator. Show the algebra.") : t("Part B: a graphing calculator is allowed. Round to three decimal places.")}</p>
        </aside>
      </div>
    </main>
  );
}

function BangKq({ tieuDe, hang }: { tieuDe: string; hang: { ten: string; dung: number; tong: number }[] }) {
  return (
    <section className="ap-the-nho">
      <h3 className="text-[20px]">{tieuDe}</h3>
      <table className="ap-bang-kq mt-3">
        <thead><tr><th scope="col">{t("Area")}</th><th scope="col">{t("Correct")}</th><th scope="col" className="w-[40%]"><span className="sr-only">{t("Share correct")}</span></th></tr></thead>
        <tbody>
          {hang.map((h) => (
            <tr key={h.ten}>
              <td lang="en">{h.ten}</td>
              <td className="may whitespace-nowrap">{h.dung}/{h.tong}</td>
              <td><div className="ap-thanh" role="img" aria-label={`${Math.round((h.dung / h.tong) * 100)}%`}><i style={{ width: `${(h.dung / h.tong) * 100}%` }} /></div></td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function LichSu({ cu }: { cu: LuotThiCalc[] }) {
  const hang = useMemo(() => cu.slice(0, 6), [cu]);
  return (
    <section className="mt-12">
      <h2 className="text-[24px]">{t("Earlier attempts")}</h2>
      <table className="ap-bang-kq mt-3 max-w-[620px]">
        <thead><tr><th scope="col">{t("Date")}</th><th scope="col">Part A</th><th scope="col">Part B</th><th scope="col">{t("Time")}</th></tr></thead>
        <tbody>
          {hang.map((l) => {
            const a = l.tra.filter((x) => x.phan === "A"), b = l.tra.filter((x) => x.phan === "B");
            return (
              <tr key={l.luc}>
                <td>{new Date(l.luc).toLocaleDateString("vi-VN")}</td>
                <td className="may">{a.filter((x) => x.dung).length}/{a.length}</td>
                <td className="may">{b.filter((x) => x.dung).length}/{b.length}</td>
                <td className="may">{dongHo(l.giay)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}
