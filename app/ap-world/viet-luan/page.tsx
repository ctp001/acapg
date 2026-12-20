"use client";

import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { t } from "@/lib/i18n";
import { useAuth } from "@/lib/data/auth";
import { DE_VIET, SAQ } from "@/lib/apworld/luan";
import { kichThich } from "@/lib/apworld/kich-thich";
import { docKhoWorld, ghiKhoWorld, type BaiVietWorld } from "@/lib/apworld/kho";
import { demTu, guiCham, type LoiCham } from "@/lib/apush/cham";
import type { DeViet, Saq } from "@/lib/apworld/types";
import type { CauDanhDau, KetQuaCham } from "@/lib/apush/types";
import { KichThichWorld } from "@/components/apworld/KichThichWorld";
import { KetQuaLuan } from "@/components/apush/KetQuaLuan";
import { TuCham } from "@/components/apush/TuCham";
import { BAO_LOI } from "@/components/aplang/BanLuan";

type Dang = "SAQ" | "DBQ" | "LEQ";
const dongHo = (s: number) => `${s < 0 ? "+" : ""}${Math.floor(Math.abs(s) / 60)}:${String(Math.abs(s) % 60).padStart(2, "0")}`;
const TACH = "\n\n\u2063";

export default function VietWorld() {
  const { profile } = useAuth();
  const uid = profile!.id;
  const [dang, setDang] = useState<Dang>("SAQ");
  const [chon, setChon] = useState<string | null>(null);
  const [kho, setKho] = useState<Record<string, BaiVietWorld>>({});
  useEffect(() => { setKho(docKhoWorld(uid).viet); }, [uid, chon]);
  const ds: (Saq | DeViet)[] = dang === "SAQ" ? SAQ : DE_VIET.filter((d) => d.loai === dang);

  if (chon) {
    const saq = SAQ.find((s) => s.id === chon);
    const de = DE_VIET.find((d) => d.id === chon);
    return saq ? <BanSaq q={saq} uid={uid} cu={kho[saq.id]} onVe={() => setChon(null)} /> : <BanLuanWorld de={de!} uid={uid} cu={kho[de!.id]} onVe={() => setChon(null)} />;
  }
  return (
    <main className="ap-trang">
      <p className="ap-mo">{t("Module 4")}, Unit 1–3</p>
      <h1 className="ap-tieu">{t("SAQ, DBQ, LEQ")}</h1>
      <p className="ap-dan">{t("Write in English as on the exam. The AI reader scores on the College Board rubric and marks which sentences make a historical argument and which only retell events.")}</p>
      <div className="aw-chon-dang mt-6" role="group" aria-label={t("Writing type")}>
        {(["SAQ", "DBQ", "LEQ"] as Dang[]).map((d) => <button key={d} type="button" aria-pressed={dang === d} onClick={() => setDang(d)}>{d}</button>)}
      </div>
      <div className="mt-6 flex flex-col gap-4">
        {ds.map((d) => {
          const b = kho[d.id];
          const laSaq = "phan" in d;
          return (
            <button key={d.id} type="button" onClick={() => setChon(d.id)} className="ap-the-nho flex flex-col items-start gap-2 text-left transition-transform hover:-translate-y-0.5">
              <span className="text-[13.5px] font-semibold text-[var(--ap-dong)]">
                {laSaq ? `SAQ, 3 ${t("points")}, Unit ${d.donVi.join(", ")}${d.kichThich ? "" : `, ${t("no source")}`}` : `${d.loai}, ${d.loai === "DBQ" ? 7 : 6} ${t("points")}, ${d.phut} ${t("minutes")}, ${d.khoang}${d.loai === "DBQ" ? `, 7 ${t("documents")}` : ""}`}
              </span>
              <span className="font-[family-name:var(--ap-chu-tieu-de)] text-[21px] leading-snug" lang="en">{laSaq ? d.tieuDe : d.de}</span>
              {b && <span className="text-[13.5px] text-[var(--ap-muc-3)]">{b.ketQua ? t("Last score {a}/{b}", { a: b.ketQua.tong, b: b.ketQua.toiDa }) : t("Draft saved, {n} words", { n: demTu(b.ban) })}</span>}
            </button>
          );
        })}
      </div>
    </main>
  );
}

function useDongHo(giayDau: number) {
  const [giay, setGiay] = useState(giayDau);
  const [chay, setChay] = useState(false);
  useEffect(() => { if (!chay) return; const id = setInterval(() => setGiay((g) => g + 1), 1000); return () => clearInterval(id); }, [chay]);
  return { giay, chay, setChay };
}

function BanLuanWorld({ de, uid, cu, onVe }: { de: DeViet; uid: string; cu?: BaiVietWorld; onVe: () => void }) {
  const [ban, setBan] = useState(cu?.ban ?? "");
  const { giay, chay, setChay } = useDongHo(cu?.giay ?? 0);
  const [kq, setKq] = useState<KetQuaCham | undefined>(cu?.ketQua);
  const [dangCham, setDangCham] = useState(false);
  const [loi, setLoi] = useState<LoiCham | null>(null);
  const [tuCham, setTuCham] = useState(false);
  const luu = useRef<number | undefined>(undefined);
  useEffect(() => {
    clearTimeout(luu.current);
    luu.current = window.setTimeout(() => ghiKhoWorld(uid, (k) => { k.viet[de.id] = { id: de.id, ban, giay, capNhat: Date.now(), ketQua: kq }; }), 800);
    return () => clearTimeout(luu.current);
  }, [ban, giay, kq, uid, de.id]);
  const cham = async () => {
    setDangCham(true); setLoi(null); setChay(false);
    const r = await guiCham(de.id, ban);
    setDangCham(false);
    if (r.ok) { setKq(r.kq); setTuCham(false); } else setLoi(r.loi);
  };
  const con = de.phut * 60 - giay;
  return (
    <main className="ap-trang">
      <button type="button" className="ap-nut ap-nut--phu" onClick={onVe}>{t("All prompts")}</button>
      <p className="ap-mo mt-6">{de.loai}, Unit {de.donVi}, {de.khoang}</p>
      <h1 className="mt-1 text-[clamp(24px,3vw,34px)]" lang="en">{de.de}</h1>
      <div className="ap-thi-dau mt-4">
        <span className="ap-dong-ho" data-gap={con <= 300} role="timer" aria-label={t("Time remaining")}>{dongHo(con)}</span>
        <button type="button" className="ap-nut ap-nut--phu !min-h-10" onClick={() => setChay((c) => !c)}>{chay ? t("Pause") : giay ? t("Resume") : t("Start the clock")}</button>
        <span className="ap-dem"><span className="may">{demTu(ban)}</span> {t("words")}</span>
        <button type="button" className="ap-nut ml-auto" disabled={demTu(ban) < 80 || dangCham} onClick={cham}>{dangCham ? t("Reading your essay…") : t("Submit for scoring")}</button>
      </div>
      <div className="ap-ban-viet">
        <aside className="ap-khay aw-tai-lieu" aria-label={t("Documents")}>
          {de.taiLieu ? de.taiLieu.map((id, i) => (
            <details key={id} open={i === 0}>
              <summary><span>Doc {i + 1}</span><span lang="en">{(() => { const k = kichThich(id); return k.loai === "van" ? `${k.tacGia.split(",")[0]}, ${k.nam}` : k.tieuDe; })()}</span></summary>
              <div className="px-3 pb-3"><KichThichWorld k={kichThich(id)} /></div>
            </details>
          )) : <p className="ap-bao">{t("The LEQ has no documents. Use specific evidence you know from the period.")}</p>}
        </aside>
        <div>
          <label htmlFor="aw-ban" className="sr-only">{t("Your essay")}</label>
          <textarea id="aw-ban" className="ap-giay-viet" lang="en" spellCheck value={ban} placeholder={t("Begin with your thesis…")}
            onChange={(e) => { setBan(e.target.value); if (!chay && !giay) setChay(true); }} />
          <p className="mt-2 text-[13px] text-[var(--ap-muc-3)]">{t("Your draft is saved in this browser as you type.")}</p>
        </div>
      </div>
      {loi && (
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <p className="ap-bao flex-1" role="alert">{t(BAO_LOI[loi])}</p>
          {loi !== "qua-dai" && !tuCham && <button type="button" className="ap-nut ap-nut--phu" onClick={() => setTuCham(true)}>{t("Score it yourself")}</button>}
        </div>
      )}
      {tuCham && <TuCham loai={de.loai} onXong={(k) => { setKq(k); setTuCham(false); }} />}
      {kq && <KetQuaLuan kq={kq} ban={ban} loai={de.loai} />}
    </main>
  );
}

const LOAI_SAQ: Record<string, string> = { dat: "Earns the point", thieu: "Missing the explanation", sai: "Inaccurate or wrong period", "mo-ho": "Too vague" };

function BanSaq({ q, uid, cu, onVe }: { q: Saq; uid: string; cu?: BaiVietWorld; onVe: () => void }) {
  const [phan, setPhan] = useState<string[]>(() => { const p = (cu?.ban ?? "").split(TACH); return [0, 1, 2].map((i) => p[i] ?? ""); });
  const { giay, chay, setChay } = useDongHo(cu?.giay ?? 0);
  const [kq, setKq] = useState<KetQuaCham | undefined>(cu?.ketQua);
  const [dangCham, setDangCham] = useState(false);
  const [loi, setLoi] = useState<LoiCham | null>(null);
  const [tuCham, setTuCham] = useState<Record<string, boolean> | null>(null);
  const ban = phan.join(TACH);
  const tu = phan.reduce((a, p) => a + demTu(p), 0);
  useEffect(() => {
    const id = window.setTimeout(() => ghiKhoWorld(uid, (k) => { k.viet[q.id] = { id: q.id, ban, giay, capNhat: Date.now(), ketQua: kq }; }), 800);
    return () => clearTimeout(id);
  }, [ban, giay, kq, uid, q.id]);
  const cham = async () => {
    setDangCham(true); setLoi(null); setChay(false);
    const r = await guiCham(q.id, q.phan.map((p, i) => `(${p.ma}) ${phan[i].trim()}`).join("\n\n"));
    setDangCham(false);
    if (r.ok) setKq(r.kq); else setLoi(r.loi);
  };
  const con = 40 * 60 / 3 - giay;
  return (
    <main className="ap-trang">
      <button type="button" className="ap-nut ap-nut--phu" onClick={onVe}>{t("All prompts")}</button>
      <p className="ap-mo mt-6">SAQ, Unit {q.donVi.join(", ")}</p>
      <h1 className="mt-1 text-[clamp(24px,3vw,34px)]" lang="en">{q.tieuDe}</h1>
      <div className="ap-thi-dau mt-4">
        <span className="ap-dong-ho" data-gap={con <= 120} role="timer" aria-label={t("Time remaining")}>{dongHo(Math.round(con))}</span>
        <button type="button" className="ap-nut ap-nut--phu !min-h-10" onClick={() => setChay((c) => !c)}>{chay ? t("Pause") : giay ? t("Resume") : t("Start the clock")}</button>
        <span className="ap-dem"><span className="may">{tu}</span> {t("words")}</span>
        <button type="button" className="ap-nut ml-auto" disabled={tu < 15 || dangCham} onClick={cham}>{dangCham ? t("Reading your response…") : t("Submit for scoring")}</button>
      </div>
      <div className="ap-ban-viet">
        <aside className="ap-khay" aria-label={t("Source")}>
          {q.kichThich ? <KichThichWorld k={kichThich(q.kichThich)} /> : <p className="ap-bao">{t("This SAQ has no source. Answer from what you know of the period.")}</p>}
        </aside>
        <div className="flex flex-col gap-5">
          {q.phan.map((p, i) => (
            <div key={p.ma}>
              <label htmlFor={`aw-saq-${p.ma}`} className="mb-2 block text-[15.5px] font-semibold" lang="en">({p.ma}) {p.hoi}</label>
              <textarea id={`aw-saq-${p.ma}`} className="ap-giay-viet !min-h-[140px]" lang="en" spellCheck value={phan[i]}
                onChange={(e) => { const v = [...phan]; v[i] = e.target.value; setPhan(v); if (!chay && !giay) setChay(true); }} />
            </div>
          ))}
        </div>
      </div>
      {loi && (
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <p className="ap-bao flex-1" role="alert">{t(BAO_LOI[loi])}</p>
          {loi !== "qua-dai" && !tuCham && <button type="button" className="ap-nut ap-nut--phu" onClick={() => setTuCham({})}>{t("Score it yourself")}</button>}
        </div>
      )}
      {tuCham && (
        <div className="ap-the-nho mt-6">
          <h3 className="text-[22px]">{t("Score it yourself")}</h3>
          {q.phan.map((p) => (
            <label key={p.ma} className="mt-3 flex cursor-pointer items-start gap-3 text-[15px]" lang="en">
              <input type="checkbox" className="mt-1 h-4 w-4 accent-[var(--ap-cham)]" checked={!!tuCham[p.ma]} onChange={() => setTuCham((d) => ({ ...d!, [p.ma]: !d![p.ma] }))} />
              <span><b>({p.ma})</b> {p.huongDan}</span>
            </label>
          ))}
          <button type="button" className="ap-nut mt-5" onClick={() => {
            const tieuChi = q.phan.map((p) => ({ ma: p.ma as never, diem: tuCham[p.ma] ? 1 : 0, toiDa: 1, nhanXet: "" }));
            setKq({ tong: tieuChi.reduce((a, b) => a + b.diem, 0), toiDa: 3, tieuChi, cau: [], loiKhuyen: [], cach: "tu-cham" }); setTuCham(null);
          }}>{t("Total my score")}</button>
        </div>
      )}
      {kq && <KetQuaSaq kq={kq} q={q} phan={phan} />}
    </main>
  );
}

function KetQuaSaq({ kq, q, phan }: { kq: KetQuaCham; q: Saq; phan: string[] }) {
  const [chon, setChon] = useState<number | null>(null);
  const cau = kq.cau as unknown as (Omit<CauDanhDau, "loai"> & { loai: string })[];
  const nn = kq.ngonNgu ?? "en";
  const c = chon !== null ? cau[chon] : null;
  return (
    <section className="mt-8" aria-label={t("Score")}>
      <p className="ap-mo">{kq.cach === "ai" ? t("Scored by the chart room's AI reader") : t("Self-scored with the guide")}</p>
      <div className="ap-diem-tong"><b>{kq.tong}</b><span>/ {kq.toiDa}</span></div>
      <div className="mt-4 grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="aw-phan">
          {q.phan.map((p, i) => {
            const tc = kq.tieuChi.find((x) => (x.ma as string) === p.ma);
            return (
              <div key={p.ma}>
                <h4><span>({p.ma})</span><span>{tc?.diem ?? 0}/1</span></h4>
                {tc?.nhanXet && <p className="mt-2 text-[14.5px] text-[var(--ap-muc-2)]" lang={nn}>{tc.nhanXet}</p>}
                {phan[i]?.trim() && <ToCau van={phan[i]} cau={cau} chon={chon} setChon={setChon} />}
              </div>
            );
          })}
        </div>
        <aside className="lg:sticky lg:top-24 lg:self-start" aria-live="polite">
          {c ? (
            <div className="ap-the-nho">
              <p className="text-[13.5px] font-bold text-[var(--ap-dong)]">{t(LOAI_SAQ[c.loai] ?? c.loai)}</p>
              <p className="mt-1 text-[15px]" lang={nn}>{c.ghiChu}</p>
              {c.vietLai && <div className="ap-sua"><span className="font-bold text-[var(--ap-dong)]">{t("Try rewriting it")}</span><p className="mt-1" lang="en">{c.vietLai}</p></div>}
            </div>
          ) : cau.length > 0 ? <p className="ap-bao">{t("Click a highlighted sentence to see why it earned or missed a point, and how to rewrite it.")}</p> : null}
        </aside>
      </div>
    </section>
  );
}

function ToCau({ van, cau, chon, setChon }: { van: string; cau: { cau: string; loai: string }[]; chon: number | null; setChon: (k: number) => void }) {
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
    <p className="ap-bai-to mt-2 whitespace-pre-wrap !p-4 text-[15.5px]" lang="en">
      {doan.map((d, i) => d.k === undefined ? <Fragment key={i}>{d.s}</Fragment> : (
        <mark key={i} data-loai={cau[d.k].loai} role="button" tabIndex={0} aria-pressed={chon === d.k} onClick={() => setChon(d.k!)}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setChon(d.k!); } }}>{d.s}</mark>
      ))}
    </p>
  );
}
