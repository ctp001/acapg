"use client";

import { useEffect, useRef, useState } from "react";
import { t } from "@/lib/i18n";
import { useAuth } from "@/lib/data/auth";
import { LUAN } from "@/lib/aplang/luan";
import { docKhoLang, ghiKhoLang, type BaiLuanLang } from "@/lib/aplang/kho";
import { demTu, guiCham, type LoiCham } from "@/lib/apush/cham";
import type { DeLuan } from "@/lib/aplang/types";
import type { KetQuaCham } from "@/lib/apush/types";
import { BAO_LOI, KhayDe, TEN_DANG } from "@/components/aplang/BanLuan";
import { KetQuaLang, TuChamLang } from "@/components/aplang/KetQuaLang";

const dongHo = (s: number) => `${s < 0 ? "+" : ""}${Math.floor(Math.abs(s) / 60)}:${String(Math.abs(s) % 60).padStart(2, "0")}`;
export default function VietLuanLang() {
  const { profile } = useAuth();
  const uid = profile!.id;
  const [dang, setDang] = useState<DeLuan["loai"]>("Q1");
  const [de, setDe] = useState<DeLuan>(LUAN[0]);
  const [kho, setKho] = useState<Record<string, BaiLuanLang>>({});
  useEffect(() => { setKho(docKhoLang(uid).luan); }, [uid]);
  const cungDang = LUAN.filter((d) => d.loai === dang);

  return (
    <main className="ap-trang">
      <p className="ap-mo">{t("Module 4")}, Free response</p>
      <h1 className="ap-tieu">{t("The essay desk")}</h1>
      <p className="ap-dan">{t("Write in English as you would in the exam room. The reader scores on the College Board six-point rubric and marks each sentence as summary or commentary.")}</p>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <div className="al-chon-dang" role="group" aria-label={t("Essay type")}>
          {(["Q1", "Q2", "Q3"] as const).map((q) => (
            <button key={q} type="button" aria-pressed={dang === q} onClick={() => { setDang(q); setDe(LUAN.find((d) => d.loai === q)!); setKho(docKhoLang(uid).luan); }}>{TEN_DANG[q]}</button>
          ))}
        </div>
        {cungDang.length > 1 && (
          <div className="flex flex-wrap gap-2" role="group" aria-label={t("Prompt")}>
            {cungDang.map((d) => (
              <button key={d.id} type="button" aria-pressed={de.id === d.id} onClick={() => { setDe(d); setKho(docKhoLang(uid).luan); }}
                className={`h-9 rounded-full border px-3 text-[14px] ${de.id === d.id ? "border-[var(--ap-cham)] text-[var(--ap-cham)]" : "border-[var(--ap-vach)] bg-[var(--ap-giay-3)]"}`} lang="en">
                {d.tieuDe}{kho[d.id]?.ketQua ? `, ${kho[d.id].ketQua!.tong}/6` : ""}
              </button>
            ))}
          </div>
        )}
      </div>
      <BanViet key={de.id} de={de} uid={uid} cu={kho[de.id]} />
    </main>
  );
}

function BanViet({ de, uid, cu }: { de: DeLuan; uid: string; cu?: BaiLuanLang }) {
  const [ban, setBan] = useState(cu?.ban ?? "");
  const [giay, setGiay] = useState(cu?.giay ?? 0);
  const [chay, setChay] = useState(false);
  const [kq, setKq] = useState<KetQuaCham | undefined>(cu?.ketQua);
  const [dangCham, setDangCham] = useState(false);
  const [loi, setLoi] = useState<LoiCham | null>(null);
  const [tuCham, setTuCham] = useState(false);
  const luu = useRef<number | undefined>(undefined);
  const tu = demTu(ban);

  useEffect(() => {
    if (!chay) return;
    const id = setInterval(() => setGiay((g) => g + 1), 1000);
    return () => clearInterval(id);
  }, [chay]);
  useEffect(() => {
    clearTimeout(luu.current);
    luu.current = window.setTimeout(() => ghiKhoLang(uid, (k) => { k.luan[de.id] = { id: de.id, ban, giay, capNhat: Date.now(), ketQua: kq }; }), 800);
    return () => clearTimeout(luu.current);
  }, [ban, giay, kq, uid, de.id]);

  const cham = async () => {
    setDangCham(true); setLoi(null); setChay(false);
    const r = await guiCham(de.id, ban);
    setDangCham(false);
    if (r.ok) { setKq(r.kq); setTuCham(false); setTimeout(() => document.getElementById("al-ket-qua")?.scrollIntoView({ behavior: "smooth" }), 50); }
    else setLoi(r.loi);
  };
  const con = de.phut * 60 - giay;

  return (
    <>
      <div className="ap-thi-dau mt-6">
        <span className="ap-dong-ho" data-gap={con <= 300} role="timer" aria-label={t("Time remaining")}>{dongHo(con)}</span>
        <button type="button" className="ap-nut ap-nut--phu !min-h-10" onClick={() => setChay((c) => !c)}>{chay ? t("Pause") : giay ? t("Resume") : t("Start the clock")}</button>
        <span className="ap-dem"><span className="may">{tu}</span> {t("words")}</span>
        <button type="button" className="ap-nut ml-auto" disabled={tu < 80 || dangCham} onClick={cham}>{dangCham ? t("Reading your essay…") : t("Submit for scoring")}</button>
      </div>
      <div className="ap-ban-viet">
        <KhayDe de={de} />
        <div>
          <label htmlFor="al-ban" className="sr-only">{t("Your essay")}</label>
          <textarea id="al-ban" className="ap-giay-viet" lang="en" spellCheck value={ban} placeholder={t("Begin with your thesis…")}
            onChange={(e) => { setBan(e.target.value); if (!chay && !giay) setChay(true); }} />
          <p className="mt-2 text-[13px] text-[var(--ap-muc-3)]">{t("Your draft is saved in this browser as you type. At least 80 words before scoring.")}</p>
        </div>
      </div>
      {loi && (
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <p className="ap-bao flex-1" role="alert">{t(BAO_LOI[loi])}</p>
          {loi !== "qua-dai" && !tuCham && <button type="button" className="ap-nut ap-nut--phu" onClick={() => setTuCham(true)}>{t("Score it yourself")}</button>}
        </div>
      )}
      {tuCham && <TuChamLang loai={de.loai} onXong={(k) => { setKq(k); setTuCham(false); }} />}
      <div id="al-ket-qua">{kq && <KetQuaLang kq={kq} ban={ban} loai={de.loai} />}</div>
    </>
  );
}
