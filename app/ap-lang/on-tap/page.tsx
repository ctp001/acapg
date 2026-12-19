"use client";

import { useEffect, useMemo, useState } from "react";
import { t } from "@/lib/i18n";
import { useAuth } from "@/lib/data/auth";
import { CAU } from "@/lib/aplang/cau-hoi";
import { docKhoLang, ghiKhoLang } from "@/lib/aplang/kho";
import { PhieuLang, type ToVan } from "@/components/aplang/PhieuLang";

type Loai = "all" | "reading" | "writing";

export default function OnTapLang() {
  const { profile } = useAuth();
  const uid = profile!.id;
  const [loai, setLoai] = useState<Loai>("all");
  const [unit, setUnit] = useState<string>("all");
  const ds = useMemo(() => CAU.filter((c) => (loai === "all" || c.loai === loai) && (unit === "all" || String(c.donVi) === unit)), [loai, unit]);
  const [i, setI] = useState(0);
  const [chon, setChon] = useState<number | null>(null);
  const [nop, setNop] = useState(false);
  const [to, setTo] = useState<ToVan>({});
  const [daLam, setDaLam] = useState<Record<string, { chon: number; dung: boolean }>>({});

  useEffect(() => { setDaLam(docKhoLang(uid).onTap); }, [uid]);
  useEffect(() => { const u = new URLSearchParams(location.search).get("u"); if (u && CAU.some((c) => String(c.donVi) === u)) setUnit(u); }, []);
  useEffect(() => { setI(0); setChon(null); setNop(false); }, [loai, unit]);

  const cau = ds[Math.min(i, ds.length - 1)];
  useEffect(() => { setTo({}); }, [cau?.vanBan]);
  const soDung = Object.values(daLam).filter((x) => x.dung).length;
  const units = [...new Set(CAU.map((c) => c.donVi))].sort((a, b) => a - b);

  const nopBai = () => {
    if (chon === null) return;
    setNop(true);
    const k = ghiKhoLang(uid, (kho) => { kho.onTap[cau.id] = { chon, dung: chon === cau.dung, luc: Date.now() }; });
    setDaLam(k.onTap);
  };
  const tiep = () => { setI((x) => (x + 1) % ds.length); setChon(null); setNop(false); };
  const chip = (on: boolean) => `h-9 rounded-full border px-3 text-[14px] ${on ? "border-[var(--ap-cham)] bg-[var(--ap-cham)] text-[var(--ap-giay)]" : "border-[var(--ap-vach)] bg-[var(--ap-giay-3)]"}`;

  return (
    <main className="ap-trang">
      <p className="ap-mo">{t("Module 2")}, Reading {t("and")} Writing</p>
      <h1 className="ap-tieu">{t("Passage drills")}</h1>
      <p className="ap-dan">{t("Reading questions ask how a nonfiction passage works on its audience. Writing questions put you in the writer's seat, revising a student draft. Each answer comes back with an editor's verdict.")}</p>

      <div className="mt-6 flex flex-wrap items-center gap-2" role="group" aria-label={t("Question type")}>
        {(["all", "reading", "writing"] as Loai[]).map((l) => (
          <button key={l} type="button" onClick={() => setLoai(l)} aria-pressed={loai === l} className={chip(loai === l)}>
            {l === "all" ? t("All questions") : l === "reading" ? "Reading" : "Writing"}
          </button>
        ))}
        <span className="mx-2 h-6 w-px bg-[var(--ap-vach)]" aria-hidden />
        <button type="button" onClick={() => setUnit("all")} aria-pressed={unit === "all"} className={chip(unit === "all")}>{t("All units")}</button>
        {units.map((u) => (
          <button key={u} type="button" onClick={() => setUnit(String(u))} aria-pressed={unit === String(u)} className={`may ${chip(unit === String(u))}`}>Unit {u}</button>
        ))}
        <span className="ml-auto text-[14px] text-[var(--ap-muc-2)]">{t("{a} of {b} answered correctly so far", { a: soDung, b: CAU.length })}</span>
      </div>

      {!cau ? (
        <p className="ap-bao mt-8">{t("No questions match these filters yet.")}</p>
      ) : (
        <PhieuLang
          cau={cau}
          so={i + 1}
          chon={chon}
          onChon={setChon}
          hienGiai={nop}
          to={to}
          doiTo={setTo}
          dauTrang={<span className="ml-auto may">{i + 1}/{ds.length}</span>}
          chan={
            <div className="mt-6 flex flex-wrap gap-3">
              {!nop ? (
                <button type="button" className="ap-nut" disabled={chon === null} onClick={nopBai}>{t("Check answer")}</button>
              ) : (
                <button type="button" className="ap-nut" onClick={tiep}>{i + 1 < ds.length ? t("Next question") : t("Start the set again")}</button>
              )}
              {daLam[cau.id] && !nop && <span className="self-center text-[13px] text-[var(--ap-muc-3)]">{daLam[cau.id].dung ? t("You got this one right before.") : t("You missed this one before.")}</span>}
            </div>
          }
        />
      )}
    </main>
  );
}
