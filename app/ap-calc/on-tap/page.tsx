"use client";

import { Calculator, PencilOff } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { t } from "@/lib/i18n";
import { useAuth } from "@/lib/data/auth";
import { CAU_CALC } from "@/lib/apcalc/cau-hoi";
import { docKhoCalc, ghiKhoCalc } from "@/lib/apcalc/kho";
import type { CheDo } from "@/lib/apcalc/types";
import { PhieuCalc } from "@/components/apcalc/PhieuCalc";

export default function OnTapCalc() {
  const { profile } = useAuth();
  const uid = profile!.id;
  const [cheDo, setCheDo] = useState<CheDo>("nc");
  const [unit, setUnit] = useState("all");
  const ds = useMemo(() => CAU_CALC.filter((c) => c.cheDo === cheDo && (unit === "all" || String(c.donVi) === unit)), [cheDo, unit]);
  const [i, setI] = useState(0);
  const [chon, setChon] = useState<number | null>(null);
  const [nop, setNop] = useState(false);
  const [goiY, setGoiY] = useState(false);
  const [daLam, setDaLam] = useState<Record<string, { chon: number; dung: boolean }>>({});

  useEffect(() => { setDaLam(docKhoCalc(uid).onTap); }, [uid]);
  useEffect(() => { const u = new URLSearchParams(location.search).get("u"); if (u && CAU_CALC.some((c) => String(c.donVi) === u)) setUnit(u); }, []);
  useEffect(() => { setI(0); setChon(null); setNop(false); setGoiY(false); }, [unit, cheDo]);
  const cau = ds[Math.min(i, ds.length - 1)];
  const soDung = Object.values(daLam).filter((x) => x.dung).length;
  const chip = (on: boolean) => `h-9 rounded-full border px-3 text-[14px] ${on ? "border-[var(--ap-cham)] bg-[var(--ap-cham)] text-[var(--ap-giay)]" : "border-[var(--ap-vach)] bg-[var(--ap-giay-3)]"}`;

  const nopBai = () => {
    if (chon === null) return;
    setNop(true);
    setDaLam(ghiKhoCalc(uid, (k) => { k.onTap[cau.id] = { chon, dung: chon === cau.dung, luc: Date.now(), goiY }; }).onTap);
  };
  const tiep = () => { setI((x) => (x + 1) % ds.length); setChon(null); setNop(false); setGoiY(false); };

  return (
    <main className="ap-trang">
      <p className="ap-mo">{t("Module 2")}, Unit 1–8</p>
      <h1 className="ap-tieu">{t("Practice")}</h1>
      <p className="ap-dan">{t("Work it on paper first. Ask for a hint only when you are stuck; the full solution opens after you answer.")}</p>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <div className="ac-che-do" role="group" aria-label={t("Section")}>
          <button type="button" aria-pressed={cheDo === "nc"} onClick={() => setCheDo("nc")}><PencilOff size={16} aria-hidden />{t("No calculator")}</button>
          <button type="button" aria-pressed={cheDo === "calc"} onClick={() => setCheDo("calc")}><Calculator size={16} aria-hidden />{t("Calculator active")}</button>
        </div>
        <span className="text-[14px] text-[var(--ap-muc-2)]">{t("{a} of {b} answered correctly so far", { a: soDung, b: CAU_CALC.length })}</span>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2" role="group" aria-label={t("Filter by unit")}>
        <button type="button" onClick={() => setUnit("all")} aria-pressed={unit === "all"} className={chip(unit === "all")}>{t("All units")}</button>
        {[1, 2, 3, 4, 5, 6, 7, 8].map((u) => <button key={u} type="button" onClick={() => setUnit(String(u))} aria-pressed={unit === String(u)} className={`may ${chip(unit === String(u))}`}>Unit {u}</button>)}
      </div>
      {cau ? (
        <PhieuCalc cau={cau} so={i + 1} chon={chon} onChon={setChon} hienGiai={nop} goiY={goiY} onGoiY={() => setGoiY(true)}
          dauTrang={<span className="ml-auto may">{i + 1}/{ds.length}</span>}
          chan={
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {!nop ? <button type="button" className="ap-nut" disabled={chon === null} onClick={nopBai}>{t("Check answer")}</button>
                : <button type="button" className="ap-nut" onClick={tiep}>{i + 1 < ds.length ? t("Next question") : t("Start the set again")}</button>}
              {daLam[cau.id] && !nop && <span className="text-[13px] text-[var(--ap-muc-3)]">{daLam[cau.id].dung ? t("You got this one right before.") : t("You missed this one before.")}</span>}
            </div>
          } />
      ) : <p className="ap-bao mt-6">{t("No questions in this section for this unit yet.")}</p>}
    </main>
  );
}
