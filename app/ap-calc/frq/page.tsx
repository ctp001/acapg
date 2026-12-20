"use client";

import { BookOpenCheck } from "lucide-react";
import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { t } from "@/lib/i18n";
import { useAuth } from "@/lib/data/auth";
import { FRQ_CALC } from "@/lib/apcalc/frq";
import { demTu, guiCham, type LoiCham } from "@/lib/apush/cham";
import { docKhoCalc, ghiKhoCalc, type BaiFrqCalc } from "@/lib/apcalc/kho";
import type { FrqCalc } from "@/lib/apcalc/types";
import type { CauDanhDau, KetQuaCham } from "@/lib/apush/types";
import { BAO_LOI } from "@/components/aplang/BanLuan";
import { BangCalc, NhanCheDo } from "@/components/apcalc/PhieuCalc";
import { MathText } from "@/components/apcalc/Tex";

const dongHo = (s: number) => `${s < 0 ? "+" : ""}${Math.floor(Math.abs(s) / 60)}:${String(Math.abs(s) % 60).padStart(2, "0")}`;
const TACH = "\n\n\u2063";
const tachPhan = (ban: string, n: number) => { const p = ban.split(TACH); return Array.from({ length: n }, (_, i) => p[i] ?? ""); };
const LOAI: Record<string, string> = { dat: "Earns the point", thieu: "Missing a required step", sai: "Mathematical error", "mo-ho": "Bald answer or unclear" };
const MAU: Record<string, string> = { dat: "var(--ac-co-vit)", thieu: "var(--ac-dong)", sai: "var(--ac-son)", "mo-ho": "var(--ac-muc-3)" };

export default function FrqCalcPage() {
  const { profile } = useAuth();
  const uid = profile!.id;
  const [cau, setCau] = useState<FrqCalc | null>(null);
  const [kho, setKho] = useState<Record<string, BaiFrqCalc>>({});
  useEffect(() => { setKho(docKhoCalc(uid).frq); }, [uid]);

  if (cau) return <BanFrq cau={cau} uid={uid} cu={kho[cau.id]} onVe={() => { setKho(docKhoCalc(uid).frq); setCau(null); }} />;
  return (
    <main className="ap-trang">
      <p className="ap-mo">{t("Module 4")}, Unit 1–8</p>
      <h1 className="ap-tieu">{t("FRQ grader")}</h1>
      <p className="ap-dan">{t("Write each part as you would on the exam: set up, then answer, with units and a reason when the question asks to justify. The AI reader scores each line of the 9-point guide.")}</p>
      {(["A", "B"] as const).map((p) => (
        <section key={p} className="mt-8">
          <h2 className="flex items-center gap-3 text-[24px]">Part {p} <NhanCheDo cheDo={p === "A" ? "calc" : "nc"} /></h2>
          <div className="mt-4 flex flex-col gap-4">
            {FRQ_CALC.filter((f) => f.phan2 === p).map((f) => {
              const b = kho[f.id];
              return (
                <button key={f.id} type="button" onClick={() => setCau(f)} className="ap-the-nho flex flex-col items-start gap-2 text-left transition-transform hover:-translate-y-0.5">
                  <span className="text-[13.5px] font-semibold text-[var(--ap-dong)]">9 {t("points")}, 15 {t("minutes")}, Unit {f.donVi.join(", ")}</span>
                  <span className="font-[family-name:var(--ap-chu-tieu-de)] text-[22px] leading-snug" lang="en">{f.tieuDe}</span>
                  {b && <span className="text-[13.5px] text-[var(--ap-muc-3)]">{b.ketQua ? t("Last score {a}/{b}", { a: b.ketQua.tong, b: b.ketQua.toiDa }) : t("Draft saved, {n} words", { n: demTu(b.ban) })}</span>}
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </main>
  );
}

function BanFrq({ cau, uid, cu, onVe }: { cau: FrqCalc; uid: string; cu?: BaiFrqCalc; onVe: () => void }) {
  const [phan, setPhan] = useState<string[]>(() => tachPhan(cu?.ban ?? "", cau.phan.length));
  const [giay, setGiay] = useState(cu?.giay ?? 0);
  const [chay, setChay] = useState(false);
  const [kq, setKq] = useState<KetQuaCham | undefined>(cu?.ketQua);
  const [dangCham, setDangCham] = useState(false);
  const [loi, setLoi] = useState<LoiCham | null>(null);
  const [tuCham, setTuCham] = useState(false);
  const [mau, setMau] = useState(!!cu?.ketQua);
  const luu = useRef<number | undefined>(undefined);
  const ban = phan.join(TACH);
  const tu = phan.reduce((a, p) => a + demTu(p), 0);

  useEffect(() => {
    if (!chay) return;
    const id = setInterval(() => setGiay((g) => g + 1), 1000);
    return () => clearInterval(id);
  }, [chay]);
  useEffect(() => {
    clearTimeout(luu.current);
    luu.current = window.setTimeout(() => ghiKhoCalc(uid, (k) => { k.frq[cau.id] = { id: cau.id, ban, giay, capNhat: Date.now(), ketQua: kq }; }), 800);
    return () => clearTimeout(luu.current);
  }, [ban, giay, kq, uid, cau.id]);

  const cham = async () => {
    setDangCham(true); setLoi(null); setChay(false);
    const r = await guiCham(cau.id, cau.phan.map((p, i) => `(${p.ma}) ${phan[i].trim()}`).join("\n\n"));
    setDangCham(false);
    if (r.ok) { setKq(r.kq); setTuCham(false); setMau(true); setTimeout(() => document.getElementById("ac-ket-qua")?.scrollIntoView({ behavior: "smooth" }), 50); }
    else setLoi(r.loi);
  };
  const con = 15 * 60 - giay;

  return (
    <main className="ap-trang">
      <button type="button" className="ap-nut ap-nut--phu" onClick={onVe}>{t("All questions")}</button>
      <p className="ap-mo mt-6">Part {cau.phan2}, 9 {t("points")}, Unit {cau.donVi.join(", ")}</p>
      <h1 className="mt-1 text-[clamp(26px,3vw,36px)]" lang="en">{cau.tieuDe}</h1>

      <div className="ap-thi-dau mt-4">
        <NhanCheDo cheDo={cau.phan2 === "A" ? "calc" : "nc"} />
        <span className="ap-dong-ho" data-gap={con <= 120} role="timer" aria-label={t("Time remaining")}>{dongHo(con)}</span>
        <button type="button" className="ap-nut ap-nut--phu !min-h-10" onClick={() => setChay((c) => !c)}>{chay ? t("Pause") : giay ? t("Resume") : t("Start the clock")}</button>
        <button type="button" className="ap-nut ap-nut--phu !min-h-10" aria-pressed={mau} onClick={() => setMau((m) => !m)}><BookOpenCheck size={16} aria-hidden /> {mau ? t("Hide model solution") : t("Model solution")}</button>
        <button type="button" className="ap-nut ml-auto" disabled={tu < 6 || dangCham} onClick={cham}>{dangCham ? t("Reading your work…") : t("Submit for scoring")}</button>
      </div>

      <div className="ap-ban-viet">
        <aside className="ap-khay" aria-label={t("Question tray")}>
          <div className="ap-the-nho text-[16px] leading-relaxed" lang="en"><MathText van={cau.boiCanh} /></div>
          {cau.bang && <div className="mt-3"><BangCalc bang={cau.bang} /></div>}
          <p className="mt-3 text-[13.5px] text-[var(--ap-muc-3)]">{t("Type math plainly: x^2, sqrt(x), int from 0 to 8 of R(t) dt. Show the setup before the number.")}</p>
        </aside>
        <div className="flex flex-col gap-5">
          {cau.phan.map((p, i) => (
            <div key={p.ma}>
              <label htmlFor={`ac-p-${p.ma}`} className="mb-2 block text-[16px] font-semibold leading-relaxed" lang="en">
                ({p.ma}) <MathText van={p.hoi} /> <span className="may text-[13px] text-[var(--ap-muc-3)]">({p.toiDa})</span>
              </label>
              <textarea id={`ac-p-${p.ma}`} className="ap-giay-viet ac-giay-giai !min-h-[150px]" lang="en" spellCheck={false} value={phan[i]}
                onChange={(e) => { const v = [...phan]; v[i] = e.target.value; setPhan(v); if (!chay && !giay) setChay(true); }} />
              {mau && (
                <div className="ac-mau" lang="en">
                  <b>{t("Model solution")}</b>
                  {p.giai.map((g, j) => <p key={j}><MathText van={g} /></p>)}
                </div>
              )}
            </div>
          ))}
          <p className="text-[13px] text-[var(--ap-muc-3)]">{t("Your work is saved in this browser as you type.")}</p>
        </div>
      </div>

      {loi && (
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <p className="ap-bao flex-1" role="alert">{t(BAO_LOI[loi])}</p>
          {loi !== "qua-dai" && !tuCham && <button type="button" className="ap-nut ap-nut--phu" onClick={() => setTuCham(true)}>{t("Score it yourself")}</button>}
        </div>
      )}
      {tuCham && <TuChamFrq cau={cau} onXong={(k) => { setKq(k); setTuCham(false); setMau(true); }} />}
      <div id="ac-ket-qua">{kq && <KetQuaFrq kq={kq} cau={cau} phan={phan} />}</div>
    </main>
  );
}

function TuChamFrq({ cau, onXong }: { cau: FrqCalc; onXong: (k: KetQuaCham) => void }) {
  const [dau, setDau] = useState<Record<string, boolean>>({});
  const xong = () => {
    const tieuChi = cau.phan.map((p) => ({ ma: p.ma as never, diem: Math.min(p.toiDa, p.huongDan.filter((_, j) => dau[`${p.ma}-${j}`]).length), toiDa: p.toiDa, nhanXet: "" }));
    onXong({ tong: tieuChi.reduce((a, b) => a + b.diem, 0), toiDa: tieuChi.reduce((a, b) => a + b.toiDa, 0), tieuChi, cau: [], loiKhuyen: [], cach: "tu-cham" });
  };
  return (
    <div className="ap-the-nho mt-6">
      <h3 className="text-[22px]">{t("Score it yourself")}</h3>
      <p className="mt-1 text-[14.5px] text-[var(--ap-muc-2)]">{t("Tick a line only when your work shows it: the setup, the correct value and, where asked, units and a reason.")}</p>
      <div className="mt-4 flex flex-col gap-5">
        {cau.phan.map((p) => (
          <fieldset key={p.ma}>
            <legend className="font-bold" lang="en">({p.ma}) <span className="may text-[var(--ap-cham)]">(0–{p.toiDa})</span></legend>
            {p.huongDan.map((h, j) => (
              <label key={j} className="mt-2 flex cursor-pointer items-start gap-3 text-[15px]" lang="en">
                <input type="checkbox" className="mt-1 h-4 w-4 accent-[var(--ap-cham)]" checked={!!dau[`${p.ma}-${j}`]} onChange={() => setDau((d) => ({ ...d, [`${p.ma}-${j}`]: !d[`${p.ma}-${j}`] }))} />
                <span><MathText van={h} /></span>
              </label>
            ))}
          </fieldset>
        ))}
      </div>
      <button type="button" className="ap-nut mt-5" onClick={xong}>{t("Total my score")}</button>
    </div>
  );
}

function ToCau({ van, cau, chon, setChon }: { van: string; cau: CauDanhDau[]; chon: number | null; setChon: (k: number) => void }) {
  const doan = useMemo(() => {
    const vi: { a: number; b: number; k: number }[] = [];
    cau.forEach((c, k) => { const a = van.indexOf(c.cau.trim()); if (a >= 0 && !vi.some((v) => a < v.b && a + c.cau.trim().length > v.a)) vi.push({ a, b: a + c.cau.trim().length, k }); });
    vi.sort((x, y) => x.a - y.a);
    const out: { s: string; k?: number }[] = []; let i = 0;
    for (const v of vi) { if (v.a > i) out.push({ s: van.slice(i, v.a) }); out.push({ s: van.slice(v.a, v.b), k: v.k }); i = v.b; }
    if (i < van.length) out.push({ s: van.slice(i) });
    return out;
  }, [van, cau]);
  return (
    <p className="ap-bai-to mt-2 whitespace-pre-wrap !p-4 font-[family-name:var(--ac-chu-so)] text-[15px]" lang="en">
      {doan.map((d, i) => d.k === undefined ? <Fragment key={i}>{d.s}</Fragment> : (
        <mark key={i} data-loai={cau[d.k].loai} role="button" tabIndex={0} aria-pressed={chon === d.k} onClick={() => setChon(d.k!)}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setChon(d.k!); } }}>{d.s}</mark>
      ))}
    </p>
  );
}

function KetQuaFrq({ kq, cau, phan }: { kq: KetQuaCham; cau: FrqCalc; phan: string[] }) {
  const [chon, setChon] = useState<number | null>(null);
  const nn = kq.ngonNgu ?? "en";
  const c = chon !== null ? kq.cau[chon] : null;
  return (
    <section className="mt-8" aria-label={t("Score")}>
      <p className="ap-mo">{kq.cach === "ai" ? t("Scored by the graph paper room's AI reader") : t("Self-scored with the guide")}</p>
      <div className="ap-diem-tong"><b>{kq.tong}</b><span>/ {kq.toiDa}</span></div>
      {kq.cach === "ai" && <p className="mt-2 text-[13.5px] text-[var(--ap-muc-3)]">{t("A practice estimate on the scoring guidelines. Real AP readers may score differently.")}</p>}
      {kq.cau.length > 0 && (
        <div className="ap-chu-giai mt-4">
          {Object.entries(LOAI).filter(([l]) => kq.cau.some((x) => x.loai === l)).map(([l, ten]) => <span key={l}><i style={{ background: MAU[l] }} />{t(ten)}</span>)}
        </div>
      )}
      <div className="mt-4 grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="ac-phan-frq">
          {cau.phan.map((p, i) => {
            const tc = kq.tieuChi.find((x) => x.ma === p.ma);
            return (
              <div key={p.ma}>
                <h4><span lang="en">({p.ma})</span><span>{tc?.diem ?? 0}/{p.toiDa}</span></h4>
                {tc?.nhanXet && <p className="mt-2 text-[14.5px] text-[var(--ap-muc-2)]" lang={nn}>{tc.nhanXet}</p>}
                {phan[i]?.trim() && <ToCau van={phan[i]} cau={kq.cau} chon={chon} setChon={setChon} />}
              </div>
            );
          })}
        </div>
        <aside className="lg:sticky lg:top-24 lg:self-start" aria-live="polite">
          {c ? (
            <div className="ap-the-nho">
              <p className="text-[13.5px] font-bold text-[var(--ap-dong)]">{t(LOAI[c.loai] ?? c.loai)}</p>
              <p className="mt-1 text-[15px]" lang={nn}>{c.ghiChu}</p>
              {c.vietLai && <div className="ap-sua"><span className="font-bold text-[var(--ap-dong)]">{t("A complete version")}</span><p className="mt-1 font-[family-name:var(--ac-chu-so)] text-[14.5px]" lang="en">{c.vietLai}</p></div>}
            </div>
          ) : kq.cau.length > 0 ? (
            <p className="ap-bao">{t("Click a highlighted line to see why it earned or missed a point.")}</p>
          ) : null}
        </aside>
      </div>
      {kq.loiKhuyen.length > 0 && (
        <div className="ap-the-nho mt-8">
          <h3 className="text-[22px]">{t("Next time")}</h3>
          <ul className="mt-2 list-disc pl-5 text-[15.5px]" lang={nn}>{kq.loiKhuyen.map((l, i) => <li key={i} className="mt-1">{l}</li>)}</ul>
        </div>
      )}
    </section>
  );
}
