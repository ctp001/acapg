"use client";

import { Flag, NotebookPen, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { t } from "@/lib/i18n";
import { useAuth } from "@/lib/data/auth";
import { CAU } from "@/lib/aplang/cau-hoi";
import { LUAN } from "@/lib/aplang/luan";
import { docKhoLang, ghiKhoLang, type LuotThiLang } from "@/lib/aplang/kho";
import { demTu, guiCham, type LoiCham } from "@/lib/apush/cham";
import { KY_NANG, type CauTracNghiem, type DeLuan, type KyNang } from "@/lib/aplang/types";
import type { KetQuaCham } from "@/lib/apush/types";
import { PhieuLang, type ToVan } from "@/components/aplang/PhieuLang";
import { BAO_LOI, KhayDe, TEN_DANG } from "@/components/aplang/BanLuan";
import { KetQuaLang, TuChamLang } from "@/components/aplang/KetQuaLang";

const dongHo = (s: number) => `${Math.floor(s / 3600) ? `${Math.floor(s / 3600)}:` : ""}${String(Math.floor((s % 3600) / 60)).padStart(Math.floor(s / 3600) ? 2 : 1, "0")}:${String(s % 60).padStart(2, "0")}`;
/** Thứ tự bộ đề như đề thật: đọc hiểu và chỉnh sửa xen kẽ, mỗi bộ đi liền với văn bản của nó. */
const THU_TU = ["johnson", "vuon", "thoreau", "quoc-ngu", "douglass", "ghi-chep"];
const deDu = () => THU_TU.flatMap((v) => CAU.filter((c) => c.vanBan === v));
const deNgan = () => ["johnson", "vuon"].flatMap((v) => CAU.filter((c) => c.vanBan === v));

type BaiDang = { cau: CauTracNghiem[]; tra: (number | null)[]; co: boolean[]; to: Record<string, ToVan>; giay: number; batDau: number };

export default function ThiThuLang() {
  const { profile } = useAuth();
  const uid = profile!.id;
  const [phan, setPhan] = useState<"chon" | "I" | "II">("chon");
  const [bai, setBai] = useState<BaiDang | null>(null);
  const [cu, setCu] = useState<LuotThiLang[]>([]);
  useEffect(() => { setCu(docKhoLang(uid).thiThu); }, [uid]);

  const batDau = (cau: CauTracNghiem[], giay: number) => {
    setBai({ cau, tra: cau.map(() => null), co: cau.map(() => false), to: {}, giay, batDau: Date.now() });
    setPhan("I");
    scrollTo({ top: 0 });
  };

  if (phan === "I" && bai) return <PhanI bai={bai} setBai={setBai} uid={uid} onCu={setCu} onPhanII={() => { setPhan("II"); scrollTo({ top: 0 }); }} onVe={() => { setBai(null); setPhan("chon"); }} />;
  if (phan === "II") return <PhanII uid={uid} onVe={() => setPhan("chon")} />;

  return (
    <main className="ap-trang">
      <p className="ap-mo">{t("Module 3")}, Section I {t("and")} Section II</p>
      <h1 className="ap-tieu">{t("Mock exam")}</h1>
      <p className="ap-dan">{t("Section I: 45 questions in 60 minutes, Reading and Writing sets in turn. Section II: three essays in 2 hours 15 minutes, including the 15-minute reading period. Flag questions, highlight the passage and keep notes on the scratchpad.")}</p>
      <div className="ap-ngan">
        {[
          { ten: "Section I, full", mo: "45 questions, 60 minutes", lam: () => batDau(deDu(), 3600) },
          { ten: "Section I, short", mo: `${deNgan().length} ${t("questions")}, 21 ${t("minutes")}`, lam: () => batDau(deNgan(), 21 * 60) },
          { ten: "Section II", mo: "3 essays, 2 hours 15 minutes", lam: () => { setPhan("II"); scrollTo({ top: 0 }); } },
        ].map((d) => (
          <button key={d.ten} type="button" onClick={d.lam} className="ap-the-nho flex min-h-[170px] flex-col items-start gap-2 text-left transition-transform hover:-translate-y-1">
            <span className="text-[13.5px] font-semibold text-[var(--ap-dong)]">{d.mo}</span>
            <h3 className="text-[22px]"><span className="ap-gon">{t(d.ten)}</span></h3>
            <span className="ap-nut mt-auto">{t("Begin")}</span>
          </button>
        ))}
      </div>
      {cu.length > 0 && <LichSu cu={cu} />}
    </main>
  );
}

function NhapTay({ uid, dong }: { uid: string; dong: () => void }) {
  const [v, setV] = useState("");
  useEffect(() => { setV(docKhoLang(uid).nhap); }, [uid]);
  return (
    <div className="al-nhap-tay" role="dialog" aria-label={t("Scratchpad")}>
      <header><span>{t("Scratchpad")}</span><button type="button" onClick={dong} aria-label={t("Close")} className="grid h-8 w-8 place-items-center rounded-full hover:bg-[var(--ap-giay-2)]"><X size={16} /></button></header>
      <textarea value={v} onChange={(e) => { setV(e.target.value); ghiKhoLang(uid, (k) => { k.nhap = e.target.value; }); }} placeholder={t("Notes stay on this device. They are not scored.")} />
    </div>
  );
}

function PhanI({ bai, setBai, uid, onCu, onPhanII, onVe }: { bai: BaiDang; setBai: (f: (b: BaiDang | null) => BaiDang | null) => void; uid: string; onCu: (c: LuotThiLang[]) => void; onPhanII: () => void; onVe: () => void }) {
  const [i, setI] = useState(0);
  const [con, setCon] = useState(bai.giay);
  const [xong, setXong] = useState<LuotThiLang | null>(null);
  const [xemLai, setXemLai] = useState<number | null>(null);
  const [nhap, setNhap] = useState(false);
  const nopRef = useRef<() => void>(() => {});

  const nop = useCallback(() => {
    const luot: LuotThiLang = {
      luc: Date.now(),
      giay: Math.min(bai.giay, Math.round((Date.now() - bai.batDau) / 1000)),
      tra: bai.cau.map((c, k) => ({ id: c.id, chon: bai.tra[k], dung: bai.tra[k] === c.dung, co: bai.co[k] })),
    };
    const kho = ghiKhoLang(uid, (k) => { k.thiThu.unshift(luot); k.thiThu = k.thiThu.slice(0, 20); });
    onCu(kho.thiThu);
    setXong(luot);
    setNhap(false);
    scrollTo({ top: 0 });
  }, [bai, uid, onCu]);
  nopRef.current = nop;

  useEffect(() => {
    if (xong) return;
    const id = setInterval(() => {
      const c = bai.giay - Math.floor((Date.now() - bai.batDau) / 1000);
      setCon(Math.max(0, c));
      if (c <= 0) { clearInterval(id); nopRef.current(); }
    }, 500);
    return () => clearInterval(id);
  }, [bai, xong]);

  const sua = (f: (b: BaiDang) => void) => setBai((b) => { if (!b) return b; const n = { ...b, tra: [...b.tra], co: [...b.co], to: { ...b.to } }; f(n); return n; });

  if (xong) {
    const tong = xong.tra.filter((x) => x.dung).length;
    if (xemLai !== null) {
      const c = bai.cau[xemLai];
      return (
        <main className="ap-trang">
          <button type="button" className="ap-nut ap-nut--phu" onClick={() => setXemLai(null)}>{t("Back to results")}</button>
          <PhieuLang cau={c} so={xemLai + 1} chon={bai.tra[xemLai]} onChon={() => {}} hienGiai to={bai.to[c.vanBan]} />
          <div className="mt-4 flex gap-3">
            <button type="button" className="ap-nut ap-nut--phu" disabled={xemLai === 0} onClick={() => setXemLai(xemLai - 1)}>{t("Previous")}</button>
            <button type="button" className="ap-nut" disabled={xemLai === bai.cau.length - 1} onClick={() => setXemLai(xemLai + 1)}>{t("Next")}</button>
          </div>
        </main>
      );
    }
    const theo = (loai: "reading" | "writing") => (["rs", "ce", "ro", "st"] as KyNang[]).map((k) => {
      const ds = bai.cau.map((c, j) => ({ c, d: xong.tra[j].dung })).filter((x) => x.c.loai === loai && x.c.kyNang === k);
      return { ten: t(KY_NANG[k].en), dung: ds.filter((x) => x.d).length, tong: ds.length };
    }).filter((h) => h.tong > 0);
    const phanLoai = (loai: "reading" | "writing") => { const ds = bai.cau.map((c, j) => ({ c, d: xong.tra[j].dung })).filter((x) => x.c.loai === loai); return { dung: ds.filter((x) => x.d).length, tong: ds.length }; };
    const r = phanLoai("reading"), w = phanLoai("writing");
    return (
      <main className="ap-trang">
        <p className="ap-mo">{t("Results")}, {dongHo(xong.giay)} {t("used")}</p>
        <div className="ap-diem-tong mt-2"><b>{tong}</b><span>/ {bai.cau.length}</span></div>
        <p className="ap-dan mt-2">{t("Reading {a}/{b}, Writing {c}/{d}. Each table breaks the score down by the four skill categories.", { a: r.dung, b: r.tong, c: w.dung, d: w.tong })}</p>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <BangKq tieuDe={`Reading, ${r.dung}/${r.tong}`} hang={theo("reading")} />
          <BangKq tieuDe={`Writing, ${w.dung}/${w.tong}`} hang={theo("writing")} />
        </div>
        <h2 className="mt-10 text-[26px]">{t("Review each question")}</h2>
        <div className="ap-o-so mt-3">
          {bai.cau.map((c, k) => (
            <button key={c.id} type="button" onClick={() => setXemLai(k)} data-tl="true" style={{ background: xong.tra[k].dung ? "var(--ap-xanh-nhat)" : "var(--ap-son-nhat)", borderColor: xong.tra[k].dung ? "var(--ap-xanh)" : "var(--ap-son)" }} data-co={xong.tra[k].co} aria-label={`${t("Question {n}", { n: k + 1 })}, ${xong.tra[k].dung ? t("correct") : t("incorrect")}`}>{k + 1}</button>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" className="ap-nut" onClick={onPhanII}>{t("Go on to Section II")}</button>
          <button type="button" className="ap-nut ap-nut--phu" onClick={onVe}>{t("New mock exam")}</button>
        </div>
      </main>
    );
  }

  const c = bai.cau[i];
  const conLai = bai.tra.filter((x) => x === null).length;
  return (
    <main className="ap-trang !pt-0">
      <div className="ap-thi-dau">
        <span className="ap-dong-ho" data-gap={con <= 300} role="timer" aria-label={t("Time remaining")}>{dongHo(con)}</span>
        <div className="ap-o-so" aria-label={t("Question navigator")}>
          {bai.cau.map((q, k) => (
            <button key={q.id} type="button" onClick={() => setI(k)} aria-current={k === i} data-tl={bai.tra[k] !== null} data-co={bai.co[k]} aria-label={t("Question {n}", { n: k + 1 })}>{k + 1}</button>
          ))}
        </div>
        <button type="button" className="ap-nut ap-nut--phu ml-auto !min-h-10" aria-pressed={nhap} onClick={() => setNhap((n) => !n)}><NotebookPen size={16} aria-hidden /> {t("Scratchpad")}</button>
        <button type="button" className="ap-nut ap-nut--son" onClick={() => { if (conLai === 0 || confirm(t("{n} questions are unanswered. Submit anyway?", { n: conLai }))) nop(); }}>{t("Submit")}</button>
      </div>
      {nhap && <NhapTay uid={uid} dong={() => setNhap(false)} />}
      <PhieuLang
        cau={c}
        so={i + 1}
        chon={bai.tra[i]}
        onChon={(v) => sua((b) => { b.tra[i] = v; })}
        hienGiai={false}
        to={bai.to[c.vanBan]}
        doiTo={(d) => sua((b) => { b.to[c.vanBan] = d; })}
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

/** Section II: ba bài luận dùng chung một đồng hồ 2 giờ 15 phút. */
function PhanII({ uid, onVe }: { uid: string; onVe: () => void }) {
  const de = useMemo<DeLuan[]>(() => {
    const q3 = LUAN.filter((d) => d.loai === "Q3");
    return [LUAN.find((d) => d.loai === "Q1")!, LUAN.find((d) => d.loai === "Q2")!, q3[Math.floor(Math.random() * q3.length)]];
  }, []);
  const [chon, setChon] = useState(0);
  const [ban, setBan] = useState<string[]>(["", "", ""]);
  const [batDau] = useState(Date.now());
  const TONG = 135 * 60;
  const [con, setCon] = useState(TONG);
  const [xong, setXong] = useState(false);
  const [kq, setKq] = useState<(KetQuaCham | undefined)[]>([undefined, undefined, undefined]);
  const [dangCham, setDangCham] = useState<number | null>(null);
  const [loi, setLoi] = useState<(LoiCham | null)[]>([null, null, null]);
  const [tuCham, setTuCham] = useState<number | null>(null);
  const [nhap, setNhap] = useState(false);

  useEffect(() => {
    if (xong) return;
    const id = setInterval(() => {
      const c = TONG - Math.floor((Date.now() - batDau) / 1000);
      setCon(Math.max(0, c));
      if (c <= 0) { clearInterval(id); setXong(true); }
    }, 500);
    return () => clearInterval(id);
  }, [xong, batDau, TONG]);
  useEffect(() => {
    const id = setTimeout(() => ghiKhoLang(uid, (k) => { de.forEach((d, j) => { if (ban[j]) k.luan[`thi:${d.id}`] = { id: d.id, ban: ban[j], giay: TONG - con, capNhat: Date.now() }; }); }), 800);
    return () => clearTimeout(id);
  }, [ban, uid, de, con, TONG]);

  const cham = async (j: number) => {
    setDangCham(j);
    const r = await guiCham(de[j].id, ban[j]);
    setDangCham(null);
    if (r.ok) setKq((k) => k.map((x, n) => (n === j ? r.kq : x)));
    else setLoi((l) => l.map((x, n) => (n === j ? r.loi : x)));
  };
  const d = de[chon];

  if (xong) {
    return (
      <main className="ap-trang">
        <p className="ap-mo">Section II, {t("Results")}</p>
        <h1 className="ap-tieu">{t("Three essays")}</h1>
        <p className="ap-dan">{t("Send each essay to the AI reader, or score it yourself with the rubric. Each AI scoring counts toward your daily allowance.")}</p>
        {de.map((x, j) => (
          <section key={x.id} className="mt-10 border-t border-[var(--ap-vach)] pt-8">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-[26px]">{TEN_DANG[x.loai]}, <span lang="en">{x.tieuDe}</span></h2>
              <span className="ap-dem"><span className="may">{demTu(ban[j])}</span> {t("words")}</span>
              {!kq[j] && (
                <div className="ml-auto flex gap-3">
                  <button type="button" className="ap-nut" disabled={demTu(ban[j]) < 80 || dangCham !== null} onClick={() => cham(j)}>{dangCham === j ? t("Reading your essay…") : t("Submit for scoring")}</button>
                  <button type="button" className="ap-nut ap-nut--phu" onClick={() => setTuCham(j)}>{t("Score it yourself")}</button>
                </div>
              )}
            </div>
            {loi[j] && <p className="ap-bao mt-4" role="alert">{t(BAO_LOI[loi[j]!])}</p>}
            {tuCham === j && !kq[j] && <TuChamLang loai={x.loai} onXong={(k) => { setKq((a) => a.map((y, n) => (n === j ? k : y))); setTuCham(null); }} />}
            {kq[j] ? <KetQuaLang kq={kq[j]!} ban={ban[j]} loai={x.loai} /> : <p className="ap-bai-to mt-4 whitespace-pre-wrap" lang="en">{ban[j] || t("No response written.")}</p>}
          </section>
        ))}
        <div className="mt-10"><button type="button" className="ap-nut ap-nut--phu" onClick={onVe}>{t("New mock exam")}</button></div>
      </main>
    );
  }

  return (
    <main className="ap-trang !pt-0">
      <div className="ap-thi-dau">
        <span className="ap-dong-ho" data-gap={con <= 600} role="timer" aria-label={t("Time remaining")}>{dongHo(con)}</span>
        <div className="al-chon-dang" role="tablist" aria-label={t("Essay")}>
          {de.map((x, j) => <button key={x.id} type="button" role="tab" aria-selected={chon === j} aria-pressed={chon === j} onClick={() => setChon(j)}>{TEN_DANG[x.loai]}</button>)}
        </div>
        <span className="ap-dem"><span className="may">{demTu(ban[chon])}</span> {t("words")}</span>
        <button type="button" className="ap-nut ap-nut--phu ml-auto !min-h-10" aria-pressed={nhap} onClick={() => setNhap((n) => !n)}><NotebookPen size={16} aria-hidden /> {t("Scratchpad")}</button>
        <button type="button" className="ap-nut ap-nut--son" onClick={() => { if (confirm(t("Finish Section II now?"))) setXong(true); }}>{t("Submit")}</button>
      </div>
      {nhap && <NhapTay uid={uid} dong={() => setNhap(false)} />}
      <p className="mt-4 text-[14px] text-[var(--ap-muc-2)]">{t("Suggested pacing: 15 minutes reading the sources and passage, then about 40 minutes for each essay.")}</p>
      <div className="ap-ban-viet">
        <KhayDe key={d.id} de={d} />
        <div>
          <label htmlFor={`al-thi-${chon}`} className="sr-only">{t("Your essay")}</label>
          <textarea id={`al-thi-${chon}`} className="ap-giay-viet" lang="en" spellCheck value={ban[chon]} placeholder={t("Begin with your thesis…")}
            onChange={(e) => { const v = e.target.value; setBan((b) => b.map((x, n) => (n === chon ? v : x))); }} />
        </div>
      </div>
    </main>
  );
}

function BangKq({ tieuDe, hang }: { tieuDe: string; hang: { ten: string; dung: number; tong: number }[] }) {
  return (
    <section className="ap-the-nho">
      <h3 className="text-[20px]">{tieuDe}</h3>
      <table className="ap-bang-kq mt-3">
        <thead><tr><th scope="col">{t("Skill category")}</th><th scope="col">{t("Correct")}</th><th scope="col" className="w-[40%]"><span className="sr-only">{t("Share correct")}</span></th></tr></thead>
        <tbody>
          {hang.map((h) => (
            <tr key={h.ten}>
              <td>{h.ten}</td>
              <td className="may whitespace-nowrap">{h.dung}/{h.tong}</td>
              <td><div className="ap-thanh" role="img" aria-label={`${Math.round((h.dung / h.tong) * 100)}%`}><i style={{ width: `${(h.dung / h.tong) * 100}%` }} /></div></td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function LichSu({ cu }: { cu: LuotThiLang[] }) {
  return (
    <section className="mt-12">
      <h2 className="text-[24px]">{t("Earlier attempts")}</h2>
      <table className="ap-bang-kq mt-3 max-w-[560px]">
        <thead><tr><th scope="col">{t("Date")}</th><th scope="col">{t("Score")}</th><th scope="col">{t("Time")}</th></tr></thead>
        <tbody>
          {cu.slice(0, 6).map((l) => (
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
