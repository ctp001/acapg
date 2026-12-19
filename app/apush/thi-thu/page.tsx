"use client";

import { Flag } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { t } from "@/lib/i18n";
import { useAuth } from "@/lib/data/auth";
import { CAU } from "@/lib/apush/kho-de";
import { THOI_KY } from "@/lib/apush/thoi-ky";
import { docKho, ghiKho, type LuotThi } from "@/lib/apush/kho";
import { TEN_KY_NANG, type CauTracNghiem, type KyNang } from "@/lib/apush/types";
import { PhieuCau } from "@/components/apush/PhieuCau";

const tron = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
/** Bốc câu theo tỷ trọng từng Period trong đề thật (Period 3–8 nhiều hơn 1, 2 và 9). */
const tronTheoTyTrong = (n: number) => {
  const trongSo: Record<number, number> = { 1: 5, 2: 7, 3: 13, 4: 13, 5: 13, 6: 13, 7: 13, 8: 13, 9: 5 };
  const tong = Object.values(trongSo).reduce((a, b) => a + b, 0);
  const chon = THOI_KY.flatMap((p) => tron(CAU.filter((c) => c.thoiKy === p.so)).slice(0, Math.max(1, Math.round((trongSo[p.so] / tong) * n))));
  return tron(chon).slice(0, n);
};
const dongHo = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

type BaiDang = { cau: CauTracNghiem[]; tra: (number | null)[]; co: boolean[]; to: [number, number][][]; giay: number; batDau: number };

export default function ThiThu() {
  const { profile } = useAuth();
  const uid = profile!.id;
  const [bai, setBai] = useState<BaiDang | null>(null);
  const [i, setI] = useState(0);
  const [xong, setXong] = useState<LuotThi | null>(null);
  const [xemLai, setXemLai] = useState<number | null>(null);
  const [con, setCon] = useState(0);
  const [cu, setCu] = useState<LuotThi[]>([]);
  const nopRef = useRef<() => void>(() => {});

  useEffect(() => { setCu(docKho(uid).thiThu); }, [uid]);

  const batDau = (n: number) => {
    const cau = n >= 55 ? tronTheoTyTrong(n) : tron(CAU).slice(0, n);
    setBai({ cau, tra: cau.map(() => null), co: cau.map(() => false), to: cau.map(() => []), giay: n * 60, batDau: Date.now() });
    setCon(n * 60); setI(0); setXong(null); setXemLai(null);
    scrollTo({ top: 0 });
  };

  const nop = useCallback(() => {
    if (!bai) return;
    const luot: LuotThi = {
      luc: Date.now(),
      giay: Math.min(bai.giay, Math.round((Date.now() - bai.batDau) / 1000)),
      tra: bai.cau.map((c, k) => ({ id: c.id, chon: bai.tra[k], dung: bai.tra[k] === c.dung, co: bai.co[k] })),
    };
    const kho = ghiKho(uid, (k) => { k.thiThu.unshift(luot); k.thiThu = k.thiThu.slice(0, 20); });
    setCu(kho.thiThu);
    setXong(luot);
    scrollTo({ top: 0 });
  }, [bai, uid]);
  nopRef.current = nop;

  useEffect(() => {
    if (!bai || xong) return;
    const id = setInterval(() => {
      const c = bai.giay - Math.floor((Date.now() - bai.batDau) / 1000);
      setCon(Math.max(0, c));
      if (c <= 0) { clearInterval(id); nopRef.current(); }
    }, 500);
    return () => clearInterval(id);
  }, [bai, xong]);

  const sua = (f: (b: BaiDang) => void) => setBai((b) => { if (!b) return b; const n = { ...b, tra: [...b.tra], co: [...b.co], to: [...b.to] }; f(n); return n; });

  // Màn chọn đề
  if (!bai) {
    return (
      <main className="ap-trang">
        <p className="ap-mo">{t("Module 3")}, Period 1–9</p>
        <h1 className="ap-tieu">{t("Mock exam")}</h1>
        <p className="ap-dan">{t("Like Section I, Part A of the AP exam: one minute per question, a source for every question. Flag questions to return to, highlight the sources, and submit before time runs out.")}</p>
        <div className="ap-ngan">
          {[{ n: 20, ten: "Short section" }, { n: 55, ten: "Full Section I, Part A" }].map((d) => (
            <button key={d.n} type="button" onClick={() => batDau(d.n)} className="ap-the-nho flex min-h-[170px] flex-col items-start gap-2 text-left transition-transform hover:-translate-y-1">
              <span className="text-[13.5px] font-semibold text-[var(--ap-dong)]">{d.n} {t("questions")}, {d.n} {t("minutes")}</span>
              <h3 className="text-[23px]">{t(d.ten)}</h3>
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
    const theo = <K extends string>(lay: (c: CauTracNghiem) => K) => {
      const m = new Map<K, { dung: number; tong: number }>();
      bai.cau.forEach((c, k) => { const key = lay(c); const v = m.get(key) ?? { dung: 0, tong: 0 }; v.tong++; if (xong.tra[k].dung) v.dung++; m.set(key, v); });
      return [...m.entries()];
    };
    const kyNang = theo((c) => c.kyNang).sort((a, b) => a[1].dung / a[1].tong - b[1].dung / b[1].tong);
    const chuDe = theo((c) => String(c.thoiKy)).sort((a, b) => Number(a[0]) - Number(b[0]));
    if (xemLai !== null) {
      const c = bai.cau[xemLai];
      return (
        <main className="ap-trang">
          <button type="button" className="ap-nut ap-nut--phu" onClick={() => setXemLai(null)}>{t("Back to results")}</button>
          <PhieuCau cau={c} so={xemLai + 1} chon={bai.tra[xemLai]} onChon={() => {}} hienGiai to={bai.to[xemLai]} />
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
        <p className="ap-dan mt-2">{t("Scored by historical thinking skill and by topic. Start with the weakest row.")}</p>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <BangKq tieuDe={t("By skill")} hang={kyNang.map(([k, v]) => ({ ten: t(TEN_KY_NANG[k as KyNang].en), ...v }))} />
          <BangKq tieuDe={t("By period")} hang={chuDe.map(([k, v]) => ({ ten: `Period ${k}, ${THOI_KY.find((p) => String(p.so) === k)?.ten ?? ""}`, ...v }))} />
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
  const conLai = bai.tra.filter((x) => x === null).length;
  return (
    <main className="ap-trang !pt-0">
      <div className="ap-thi-dau">
        <span className="ap-dong-ho" data-gap={con <= 60} role="timer" aria-label={t("Time remaining")}>{dongHo(con)}</span>
        <div className="ap-o-so" aria-label={t("Question navigator")}>
          {bai.cau.map((q, k) => (
            <button key={q.id} type="button" onClick={() => setI(k)} aria-current={k === i} data-tl={bai.tra[k] !== null} data-co={bai.co[k]} aria-label={t("Question {n}", { n: k + 1 })}>{k + 1}</button>
          ))}
        </div>
        <button type="button" className="ap-nut ap-nut--son ml-auto" onClick={() => { if (conLai === 0 || confirm(t("{n} questions are unanswered. Submit anyway?", { n: conLai }))) nop(); }}>{t("Submit")}</button>
      </div>
      <PhieuCau
        cau={c}
        so={i + 1}
        chon={bai.tra[i]}
        onChon={(v) => sua((b) => { b.tra[i] = v; })}
        hienGiai={false}
        to={bai.to[i]}
        doiTo={(d) => sua((b) => { b.to[i] = d; })}
        dauTrang={
          <button type="button" className="ap-co ml-auto inline-flex h-8 items-center gap-1.5 rounded-full border border-[var(--ap-vach)] px-3" aria-pressed={bai.co[i]} onClick={() => sua((b) => { b.co[i] = !b.co[i]; })}>
            <Flag size={14} aria-hidden /> {bai.co[i] ? t("Flagged") : t("Flag")}
          </button>
        }
        chan={
          <div className="mt-6 flex gap-3">
            <button type="button" className="ap-nut ap-nut--phu" disabled={i === 0} onClick={() => setI(i - 1)}>{t("Previous")}</button>
            <button type="button" className="ap-nut" disabled={i === bai.cau.length - 1} onClick={() => setI(i + 1)}>{t("Next")}</button>
          </div>
        }
      />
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

function LichSu({ cu }: { cu: LuotThi[] }) {
  const hang = useMemo(() => cu.slice(0, 6), [cu]);
  return (
    <section className="mt-12">
      <h2 className="text-[24px]">{t("Earlier attempts")}</h2>
      <table className="ap-bang-kq mt-3 max-w-[560px]">
        <thead><tr><th scope="col">{t("Date")}</th><th scope="col">{t("Score")}</th><th scope="col">{t("Time")}</th></tr></thead>
        <tbody>
          {hang.map((l) => (
            <tr key={l.luc}>
              <td>{new Date(l.luc).toLocaleDateString("vi-VN")}</td>
              <td className="may">{l.tra.filter((x) => x.dung).length}/{l.tra.length}</td>
              <td className="may">{dongHo(l.giay)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
