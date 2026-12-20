"use client";

import { useEffect, useMemo, useState } from "react";
import { t } from "@/lib/i18n";
import { useAuth } from "@/lib/data/auth";
import { CAU } from "@/lib/apworld/cau-hoi";
import { docKhoWorld, ghiKhoWorld } from "@/lib/apworld/kho";
import { PhieuWorld } from "@/components/apworld/PhieuWorld";

export default function OnTapWorld() {
  const { profile } = useAuth();
  const uid = profile!.id;
  const [unit, setUnit] = useState("all");
  const ds = useMemo(() => CAU.filter((c) => unit === "all" || String(c.donVi) === unit), [unit]);
  const [i, setI] = useState(0);
  const [chon, setChon] = useState<number | null>(null);
  const [nop, setNop] = useState(false);
  const [to, setTo] = useState<[number, number][]>([]);
  const [daLam, setDaLam] = useState<Record<string, { chon: number; dung: boolean }>>({});

  useEffect(() => { setDaLam(docKhoWorld(uid).onTap); }, [uid]);
  useEffect(() => { const u = new URLSearchParams(location.search).get("u"); if (u && CAU.some((c) => String(c.donVi) === u)) setUnit(u); }, []);
  useEffect(() => { setI(0); setChon(null); setNop(false); }, [unit]);
  const cau = ds[Math.min(i, ds.length - 1)];
  useEffect(() => { setTo([]); }, [cau?.id]);
  const soDung = Object.values(daLam).filter((x) => x.dung).length;
  const units = [...new Set(CAU.map((c) => c.donVi))].sort((a, b) => a - b);
  const chip = (on: boolean) => `h-9 rounded-full border px-3 text-[14px] ${on ? "border-[var(--ap-cham)] bg-[var(--ap-cham)] text-[var(--ap-giay)]" : "border-[var(--ap-vach)] bg-[var(--ap-giay-3)]"}`;

  const nopBai = () => {
    if (chon === null) return;
    setNop(true);
    setDaLam(ghiKhoWorld(uid, (k) => { k.onTap[cau.id] = { chon, dung: chon === cau.dung, luc: Date.now() }; }).onTap);
  };

  return (
    <main className="ap-trang">
      <p className="ap-mo">{t("Module 2")}, Unit 1–3</p>
      <h1 className="ap-tieu">{t("Source drills")}</h1>
      <p className="ap-dan">{t("Read each source as a historian: who wrote it, when, for whom and why. Then choose the answer that fits the global context.")}</p>
      <div className="mt-6 flex flex-wrap items-center gap-2" role="group" aria-label={t("Filter by unit")}>
        <button type="button" onClick={() => setUnit("all")} aria-pressed={unit === "all"} className={chip(unit === "all")}>{t("All units")}</button>
        {units.map((u) => <button key={u} type="button" onClick={() => setUnit(String(u))} aria-pressed={unit === String(u)} className={`may ${chip(unit === String(u))}`}>Unit {u}</button>)}
        <span className="ml-auto text-[14px] text-[var(--ap-muc-2)]">{t("{a} of {b} answered correctly so far", { a: soDung, b: CAU.length })}</span>
      </div>
      {cau && (
        <PhieuWorld cau={cau} so={i + 1} chon={chon} onChon={setChon} hienGiai={nop} to={to} doiTo={setTo}
          dauTrang={<span className="ml-auto may">{i + 1}/{ds.length}</span>}
          chan={
            <div className="mt-6 flex flex-wrap gap-3">
              {!nop ? <button type="button" className="ap-nut" disabled={chon === null} onClick={nopBai}>{t("Check answer")}</button>
                : <button type="button" className="ap-nut" onClick={() => { setI((x) => (x + 1) % ds.length); setChon(null); setNop(false); }}>{i + 1 < ds.length ? t("Next question") : t("Start the set again")}</button>}
              {daLam[cau.id] && !nop && <span className="self-center text-[13px] text-[var(--ap-muc-3)]">{daLam[cau.id].dung ? t("You got this one right before.") : t("You missed this one before.")}</span>}
            </div>
          } />
      )}
    </main>
  );
}
