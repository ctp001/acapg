"use client";

import { CalendarDays, Calculator, Pause, Play, RotateCcw, Timer, Wrench } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/data/auth";
import { FORMULAS } from "@/components/test/ReferenceSheet";
import { Button, Card, PageTitle } from "@/components/ui/ui";
import { BRAND } from "@/lib/brand";
import { t } from "@/lib/i18n";

function FocusTimer() {
  const [minutes, setMinutes] = useState(25);
  const [left, setLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setLeft((l) => (l <= 1 ? (setRunning(false), 0) : l - 1)), 1000);
    return () => clearInterval(t);
  }, [running]);
  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 text-[17px] font-bold"><Timer size={18} /> {t("Focus timer")}</div>
      <div className="tabular mt-4 text-center text-[52px] font-bold">{String(Math.floor(left / 60)).padStart(2, "0")}:{String(left % 60).padStart(2, "0")}</div>
      <div className="mt-3 flex justify-center gap-2">
        {[25, 32, 35, 50].map((m) => (
          <button key={m} onClick={() => { setMinutes(m); setLeft(m * 60); setRunning(false); }} className={`rounded-lg px-3 py-1 text-[13px] font-semibold ${minutes === m ? "bg-navy text-white" : "bg-soft text-ink-2"}`}>{t("{n} min", { n: m })}</button>
        ))}
      </div>
      <div className="mt-4 flex justify-center gap-2">
        <Button onClick={() => setRunning((r) => !r)}>{running ? <><Pause size={15} /> {t("Pause")}</> : <><Play size={15} /> {t("Start")}</>}</Button>
        <Button variant="secondary" onClick={() => { setRunning(false); setLeft(minutes * 60); }}><RotateCcw size={15} /> {t("Reset")}</Button>
      </div>
      <p className="mt-3 text-center text-[12px] text-muted">{t("32 min matches a Reading & Writing module; 35 min matches a Math module.")}</p>
    </Card>
  );
}

function TargetCalculator() {
  const [target, setTarget] = useState(1300);
  const section = target / 2;
  const share = Math.max(0, Math.min(1, (section - 200) / 600));
  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 text-[17px] font-bold"><Calculator size={18} /> {t("Target accuracy")}</div>
      <label className="mt-4 block text-[14px] text-ink-2">{t("Target total score:")} <b className="text-ink">{target}</b></label>
      <input type="range" min={400} max={1600} step={10} value={target} onChange={(e) => setTarget(Number(e.target.value))} className="mt-2 w-full accent-[#b91c2c]" />
      <div className="mt-4 grid grid-cols-2 gap-3 text-center">
        <div className="rounded-xl bg-rw-bg p-3"><div className="text-[12px] text-rw">{t("R&W (of 54)")}</div><div className="text-[24px] font-bold">≈ {Math.ceil(share * 54)}</div></div>
        <div className="rounded-xl bg-math-bg p-3"><div className="text-[12px] text-math">{t("Math (of 44)")}</div><div className="text-[24px] font-bold">≈ {Math.ceil(share * 44)}</div></div>
      </div>
      <p className="mt-3 text-[12px] text-muted">{t("Correct answers needed on {name} practice tests, assuming an even split between sections and the app’s estimated scale. The official scale differs by test form.", { name: BRAND.name })}</p>
    </Card>
  );
}

function Countdown() {
  const { profile } = useAuth();
  const date = profile?.testDate;
  const days = date ? Math.ceil((new Date(`${date}T08:00:00`).getTime() - Date.now()) / 86_400_000) : null;
  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 text-[17px] font-bold"><CalendarDays size={18} /> {t("Test-day countdown")}</div>
      {days === null ? (
        <p className="mt-4 text-[14px] text-muted">{t("Set your test date in")} <Link href="/account/" className="font-semibold text-navy underline">{t("Account")}</Link> {t("to see a countdown.")}</p>
      ) : (
        <div className="mt-4"><div className="text-[48px] font-bold">{Math.max(0, days)}</div><div className="text-[14px] text-muted">{t("days until {d}", { d: new Date(`${date}T08:00:00`).toLocaleDateString() })}</div></div>
      )}
    </Card>
  );
}

export default function StudyToolsPage() {
  return (
    <div>
      <PageTitle title={t("Study tools")} subtitle={t("Timers, targets and the math reference sheet.")} icon={<Wrench size={22} />} />
      <div className="grid gap-4 lg:grid-cols-3">
        <FocusTimer />
        <TargetCalculator />
        <Countdown />
      </div>
      <Card className="mt-4 p-6">
        <div className="text-[17px] font-bold">{t("Math reference sheet")}</div>
        <div className="mt-3 grid gap-x-8 sm:grid-cols-2">
          {FORMULAS.map(([k, v], i) => (
            <div key={i} className="flex justify-between gap-4 border-b border-line py-2 text-[14px]"><span className="text-muted">{k}</span><span className="text-right font-semibold">{v}</span></div>
          ))}
        </div>
      </Card>
    </div>
  );
}
