"use client";

import { useEffect, useRef, useState } from "react";
import { t } from "@/lib/i18n";
import { useAuth } from "@/lib/data/auth";
import { LUAN } from "@/lib/apush/kho-de";
import { nguon } from "@/lib/apush/nguon";
import { rubricCua } from "@/lib/apush/rubric";
import { demTu, guiCham, type LoiCham } from "@/lib/apush/cham";
import { docKho, ghiKho, type BaiLuan } from "@/lib/apush/kho";
import type { DeLuan, KetQuaCham } from "@/lib/apush/types";
import { TuLieu } from "@/components/apush/TuLieu";
import { KetQuaLuan } from "@/components/apush/KetQuaLuan";
import { TuCham } from "@/components/apush/TuCham";

const dongHo = (s: number) => `${s < 0 ? "+" : ""}${Math.floor(Math.abs(s) / 60)}:${String(Math.abs(s) % 60).padStart(2, "0")}`;

const BAO_LOI: Record<LoiCham, string> = {
  "demo": "AI scoring needs a signed-in account on the live site. You can score this essay yourself with the rubric below.",
  "chua-trien-khai": "The AI reader is not switched on yet. You can score this essay yourself with the rubric below.",
  "het-luot": "You have used today's AI scoring allowance. Try again tomorrow, or score it yourself below.",
  "qua-dai": "This essay is longer than the reader accepts. Trim it and try again.",
  "loi": "The AI reader could not finish this time. Try again in a moment, or score it yourself below.",
};

export default function VietLuan() {
  const { profile } = useAuth();
  const uid = profile!.id;
  const [de, setDe] = useState<DeLuan | null>(null);
  const [bai, setBai] = useState<Record<string, BaiLuan>>({});
  useEffect(() => { setBai(docKho(uid).luan); }, [uid]);

  if (!de) {
    return (
      <main className="ap-trang">
        <p className="ap-mo">{t("Module 4")}, Period 1–9</p>
        <h1 className="ap-tieu">{t("DBQ & LEQ")}</h1>
        <p className="ap-dan">{t("Write in English as on the exam. The timer, word count and documents stay beside your page; when you submit, the essay is scored on the College Board rubric with notes on each sentence.")}</p>
        <div className="mt-8 flex flex-col gap-4">
          {LUAN.map((d) => {
            const b = bai[d.id];
            return (
              <button key={d.id} type="button" onClick={() => setDe(d)} className="ap-the-nho flex flex-col items-start gap-2 text-left transition-transform hover:-translate-y-0.5">
                <span className="text-[13.5px] font-semibold text-[var(--ap-dong)]">Period {d.thoiKy}, {d.loai}, {d.phut} {t("minutes")}, {d.khoang}{d.loai === "DBQ" ? `, 7 ${t("documents")}` : ""}</span>
                <span className="font-[family-name:var(--ap-chu-tieu-de)] text-[21px] leading-snug" lang="en">{d.de}</span>
                {b && <span className="text-[13.5px] text-[var(--ap-muc-3)]">{b.ketQua ? t("Last score {a}/{b}", { a: b.ketQua.tong, b: b.ketQua.toiDa }) : t("Draft saved, {n} words", { n: demTu(b.ban) })}</span>}
              </button>
            );
          })}
        </div>
      </main>
    );
  }

  return <BanViet de={de} uid={uid} cu={bai[de.id]} onVe={() => { setBai(docKho(uid).luan); setDe(null); }} />;
}

function BanViet({ de, uid, cu, onVe }: { de: DeLuan; uid: string; cu?: BaiLuan; onVe: () => void }) {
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

  // tự lưu bản nháp sau khi ngừng gõ
  useEffect(() => {
    clearTimeout(luu.current);
    luu.current = window.setTimeout(() => {
      ghiKho(uid, (k) => { k.luan[de.id] = { ...(k.luan[de.id] ?? { deId: de.id }), deId: de.id, ban, giay, capNhat: Date.now(), ketQua: kq }; });
    }, 800);
    return () => clearTimeout(luu.current);
  }, [ban, giay, kq, uid, de.id]);

  const cham = async () => {
    setDangCham(true); setLoi(null); setChay(false);
    const r = await guiCham(de.id, ban);
    setDangCham(false);
    if (r.ok) { setKq(r.kq); setTuCham(false); setTimeout(() => document.getElementById("ap-ket-qua")?.scrollIntoView({ behavior: "smooth" }), 50); }
    else setLoi(r.loi);
  };

  const con = de.phut * 60 - giay;

  return (
    <main className="ap-trang">
      <button type="button" className="ap-nut ap-nut--phu" onClick={onVe}>{t("All prompts")}</button>
      <p className="ap-mo mt-6">{de.loai}, Period {de.thoiKy}, {de.khoang}</p>
      <h1 className="mt-1 max-w-[60ch] text-[clamp(22px,2.6vw,30px)]" lang="en">{de.de}</h1>

      <div className="ap-thi-dau mt-4">
        <span className="ap-dong-ho" data-gap={con <= 300} role="timer" aria-label={t("Time remaining")}>{dongHo(con)}</span>
        <button type="button" className="ap-nut ap-nut--phu !min-h-10" onClick={() => setChay((c) => !c)}>{chay ? t("Pause") : giay ? t("Resume") : t("Start the clock")}</button>
        <span className="ap-dem"><span className="may">{tu}</span> {t("words")}</span>
        <button type="button" className="ap-nut ml-auto" disabled={tu < 80 || dangCham} onClick={cham}>
          {dangCham ? t("Reading your essay…") : t("Submit for scoring")}
        </button>
      </div>
      {con < 0 && <p className="mt-2 text-[14px] text-[var(--ap-son)]">{t("Time is up on the exam clock. Finish your sentence and submit.")}</p>}

      <div className="ap-ban-viet">
        <aside className="ap-khay" aria-label={de.loai === "DBQ" ? t("Document tray") : t("Rubric and hints")}>
          {de.taiLieu?.map((id, k) => (
            <details key={id} open={k === 0}>
              <summary><span className="text-[var(--ap-dong)]">{t("Document {n}", { n: k + 1 })}</span><span lang="en">{nguon(id).tacGia}, {nguon(id).nam}</span></summary>
              <TuLieu n={nguon(id)} anHoanCanh />
            </details>
          ))}
          <details open={de.loai === "LEQ"}>
            <summary>{t("Rubric")}</summary>
            <ul className="flex flex-col gap-2 px-4 pb-4 text-[14px]" lang="en">
              {rubricCua(de.loai).map((r) => <li key={r.ma}><b>{r.ten} (0–{r.toiDa}).</b> {r.muc.map((m) => m.yeuCau).join(" ")}</li>)}
            </ul>
          </details>
          <details>
            <summary>{t("Planning hints")}</summary>
            <ul className="list-disc px-4 pb-4 pl-8 text-[14px]" lang="en">
              {de.goiY.map((g, i) => <li key={i} className="mt-1">{g}</li>)}
            </ul>
          </details>
        </aside>
        <div>
          <label htmlFor="ap-bai" className="sr-only">{t("Your essay")}</label>
          <textarea
            id="ap-bai"
            className="ap-giay-viet"
            lang="en"
            spellCheck
            value={ban}
            onChange={(e) => { setBan(e.target.value); if (!chay && !giay) setChay(true); }}
            placeholder={t("Start with your thesis…")}
          />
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

      <div id="ap-ket-qua">{kq && <KetQuaLuan kq={kq} ban={ban} loai={de.loai} />}</div>
    </main>
  );
}
