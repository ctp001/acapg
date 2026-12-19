"use client";

import { useEffect, useMemo, useState } from "react";
import { t } from "@/lib/i18n";
import { useAuth } from "@/lib/data/auth";
import { CAU_P3 } from "@/lib/apush/p3-cau-hoi";
import { GIANG_P3 } from "@/lib/apush/p3-giang";
import { docKho, ghiKho } from "@/lib/apush/kho";
import { PhieuCau } from "@/components/apush/PhieuCau";

export default function OnTap() {
  const { profile } = useAuth();
  const uid = profile!.id;
  const [chuDe, setChuDe] = useState<string>("all");
  const ds = useMemo(() => CAU_P3.filter((c) => chuDe === "all" || c.chuDe === chuDe), [chuDe]);
  const [i, setI] = useState(0);
  const [chon, setChon] = useState<number | null>(null);
  const [nop, setNop] = useState(false);
  const [daLam, setDaLam] = useState<Record<string, { chon: number; dung: boolean }>>({});

  useEffect(() => { setDaLam(docKho(uid).onTap); }, [uid]);
  useEffect(() => { setI(0); setChon(null); setNop(false); }, [chuDe]);

  const cau = ds[Math.min(i, ds.length - 1)];
  const soDung = Object.values(daLam).filter((x) => x.dung).length;
  const chuDeCo = [...new Set(CAU_P3.map((c) => c.chuDe))].sort((a, b) => Number(a.split(".")[1]) - Number(b.split(".")[1]));

  const nopBai = () => {
    if (chon === null) return;
    setNop(true);
    const k = ghiKho(uid, (kho) => { kho.onTap[cau.id] = { chon, dung: chon === cau.dung, luc: Date.now() }; });
    setDaLam(k.onTap);
  };
  const tiep = () => { setI((x) => (x + 1) % ds.length); setChon(null); setNop(false); };

  return (
    <main className="ap-trang">
      <p className="ap-mo">{t("Module 2")}, Period 3</p>
      <h1 className="ap-tieu">{t("Source drills")}</h1>
      <p className="ap-dan">{t("Read the source as a historian would: who wrote it, when, for whom, and why. Then choose the best answer.")}</p>

      <div className="mt-6 flex flex-wrap items-center gap-2" role="group" aria-label={t("Filter by topic")}>
        <button type="button" onClick={() => setChuDe("all")} aria-pressed={chuDe === "all"} className={`h-9 rounded-full border px-3 text-[14px] ${chuDe === "all" ? "border-[var(--ap-cham)] bg-[var(--ap-cham)] text-[var(--ap-giay)]" : "border-[var(--ap-vach)] bg-[var(--ap-giay-3)]"}`}>
          {t("All topics")}
        </button>
        {chuDeCo.map((c) => (
          <button key={c} type="button" onClick={() => setChuDe(c)} aria-pressed={chuDe === c} title={GIANG_P3.find((g) => g.chuDe === c)?.tieuDe} className={`may h-9 rounded-full border px-3 text-[14px] ${chuDe === c ? "border-[var(--ap-cham)] bg-[var(--ap-cham)] text-[var(--ap-giay)]" : "border-[var(--ap-vach)] bg-[var(--ap-giay-3)]"}`}>
            {c}
          </button>
        ))}
        <span className="ml-auto text-[14px] text-[var(--ap-muc-2)]">
          {t("{a} of {b} answered correctly so far", { a: soDung, b: CAU_P3.length })}
        </span>
      </div>

      {cau && (
        <PhieuCau
          cau={cau}
          so={i + 1}
          chon={chon}
          onChon={setChon}
          hienGiai={nop}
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
