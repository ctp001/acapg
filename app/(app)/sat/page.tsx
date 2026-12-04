"use client";

import { ArrowDown, CheckCircle2, Circle, CircleCheck, Clock3, Target, TrendingUp } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useUserData } from "@/lib/data/store";
import { useAuth } from "@/lib/data/auth";
import { best, fmtMinutes, fullTests, moduleAttempts, moduleTitle, weeklyPlan, withinDays } from "@/lib/stats";
import { PRACTICE_TESTS } from "@/lib/content";
import { routePlaceholder } from "@/lib/session";
import { ScoreHistoryChart } from "@/components/charts/ScoreHistory";
import { Card, LinkButton, ProgressBar, Segmented, cn } from "@/components/ui/ui";
import { t } from "@/lib/i18n";

function ScoreCard({ tone, title, value, max, bestValue, note }: { tone: "navy" | "rw" | "math"; title: string; value: number | null; max: number; bestValue: number | null; note: string }) {
  const styles = {
    navy: { box: "bg-navy text-white border-navy", title: "text-white", dash: "bg-white", sub: "text-white/90", note: "text-white/85" },
    rw: { box: "bg-rw-bg border-[#f8d5da]", title: "text-rw", dash: "bg-ink", sub: "text-ink-2", note: "text-muted" },
    math: { box: "bg-math-bg border-[#fbdccd]", title: "text-math", dash: "bg-ink", sub: "text-ink-2", note: "text-muted" },
  }[tone];
  return (
    <div className={cn("rounded-2xl border p-5", styles.box)}>
      <div className={cn("text-[16px] font-semibold", styles.title)}>{title}</div>
      <div className="mt-7 flex items-end gap-2">
        {value === null ? <span className={cn("mb-3 h-[3px] w-9 rounded-full", styles.dash)} /> : <span className="tabular text-[38px] leading-none font-bold">{value}</span>}
        <span className={cn("text-[15px]", styles.sub)}>/ {max}</span>
      </div>
      <div className={cn("mt-6 text-[15px]", styles.sub)}>{t("Personal best")} {bestValue ?? "—"}</div>
      <div className={cn("mt-2 text-[13px]", styles.note)}>{t(note)}</div>
    </div>
  );
}

export default function OverviewPage() {
  const { profile } = useAuth();
  const { attempts, vocab, loaded } = useUserData();
  const [mode, setMode] = useState<"full" | "modules">("full");
  const [series, setSeries] = useState<"total" | "rw" | "math">("total");
  const [range, setRange] = useState<"90" | "30">("90");
  const [planOpen, setPlanOpen] = useState(false);

  const tests = fullTests(attempts);
  const latest = tests[tests.length - 1] ?? null;
  const plan = weeklyPlan(attempts, vocab);
  const done = plan.filter((s) => s.done).length;

  const history = useMemo(() => {
    const days = Number(range);
    if (mode === "full") {
      return tests.filter((t) => withinDays(t, days)).map((t) => ({
        date: new Date(t.completedAt).toLocaleDateString(undefined, { month: "short", day: "numeric" }),
        label: t.title,
        value: (series === "total" ? t.totalScore : series === "rw" ? t.rwScore : t.mathScore) ?? 0,
      }));
    }
    return moduleAttempts(attempts)
      .filter((a) => withinDays(a, days))
      .filter((a) => series === "total" || a.modules[0]?.moduleId.includes(series === "rw" ? "-rw" : "-m"))
      .map((a) => ({ date: new Date(a.completedAt).toLocaleDateString(undefined, { month: "short", day: "numeric" }), label: moduleTitle(a.refId), value: Math.round((a.correct / a.total) * 100) }));
  }, [attempts, tests, mode, series, range]);

  const pacingSource = mode === "full" ? latest : moduleAttempts(attempts).at(-1) ?? null;
  const pacingModules = pacingSource?.modules ?? [];
  const totalUsed = pacingModules.reduce((s, m) => s + m.secondsUsed, 0);
  const t0 = PRACTICE_TESTS[0].sections;
  const defaultModules = [t0.rw.m1, routePlaceholder("rw"), t0.math.m1, routePlaceholder("math")];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[15px] font-semibold text-muted">{profile?.fullName ? t("Welcome back, {name}", { name: profile.fullName.split(" ")[0] }) : t("Welcome back")}</h1>
      </div>
      <Card className="p-6 sm:p-8">
        <div className="flex flex-wrap items-start gap-4">
          <div className="flex h-[52px] w-[52px] items-center justify-center rounded-xl bg-navy text-white"><Target size={28} strokeWidth={1.8} /></div>
          <h2 className="mt-1 text-[26px] font-bold tracking-tight">{t("Personalized study plan")}</h2>
          <button onClick={() => setPlanOpen((o) => !o)} className="ml-auto flex h-12 items-center gap-2 rounded-xl border border-line bg-[#fdf6f6] px-4 text-[15px] text-ink-2 hover:bg-soft">
            <CircleCheck size={18} /> {t("{done}/5 steps this week", { done })} <ArrowDown size={16} className={cn("transition-transform", planOpen && "rotate-180")} />
          </button>
        </div>
        {planOpen && (
          <div className="mt-5 divide-y divide-line rounded-2xl border border-line">
            {plan.map((s) => (
              <Link key={s.id} href={s.href} className="flex items-center gap-3 px-4 py-3 hover:bg-soft">
                {s.done ? <CheckCircle2 className="text-good" size={20} /> : <Circle className="text-faint" size={20} />}
                <div className="min-w-0 flex-1">
                  <div className={cn("text-[15px] font-semibold", s.done && "text-muted line-through")}>{t(s.title)}</div>
                  <div className="text-[13px] text-muted">{t(s.detail)}</div>
                </div>
                <span className="tabular text-[13px] font-semibold text-ink-2">{s.progress}</span>
              </Link>
            ))}
          </div>
        )}

        <h3 className="mt-9 mb-5 text-[21px] font-bold">{t("Score and activity progress")}</h3>
        <div className="grid gap-4 md:grid-cols-3">
          <ScoreCard tone="navy" title={t("Latest total score")} value={latest?.totalScore ?? null} max={1600} bestValue={best(tests, "totalScore")} note={latest ? t("Estimated · {title}", { title: latest.title }) : "Complete a full test to get started"} />
          <ScoreCard tone="rw" title={t("Reading & Writing")} value={latest?.rwScore ?? null} max={800} bestValue={best(tests, "rwScore")} note={latest ? "Estimated section score" : "Complete a full test to get started"} />
          <ScoreCard tone="math" title={t("Math")} value={latest?.mathScore ?? null} max={800} bestValue={best(tests, "mathScore")} note={latest ? "Estimated section score" : "Complete a full test to get started"} />
        </div>

        <div className="mt-10 flex flex-wrap items-start gap-4">
          <div>
            <h3 className="text-[21px] font-bold">{t("Score history & pacing")}</h3>
            <p className="mt-1.5 text-[16px] text-ink-2">{t("Review your test scores, module accuracy, and time used.")}</p>
          </div>
          <Segmented className="ml-auto" value={mode} onChange={setMode} options={[{ value: "full", label: "Full tests" }, { value: "modules", label: "Modules" }]} />
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-5">
              <Segmented value={series} onChange={setSeries} options={[{ value: "total", label: "Total" }, { value: "rw", label: "Reading & Writing" }, { value: "math", label: "Math" }]} />
              <div className="ml-auto">
                <div className="mb-1 text-[14px]"><span className="font-semibold">{t("Date range")}</span> <span className="text-muted">{t("History & activity")}</span></div>
                <div className="flex gap-1">
                  {(["90", "30"] as const).map((r) => (
                    <button key={r} onClick={() => setRange(r)} className={cn("h-10 rounded-lg px-3 text-[15px]", range === r ? "bg-soft font-semibold" : "text-ink-2 hover:bg-soft")}>{t("{n} days", { n: r })}</button>
                  ))}
                </div>
              </div>
            </div>
            <h4 className="mt-7 text-[19px] font-bold">{t(mode === "full" ? "Score history" : "Module accuracy")}</h4>
            <p className="mt-1 text-[14px] text-muted">{t(mode === "full" ? "{n} scored attempts" : "{n} module attempts", { n: history.length })}</p>
            <div className="mt-4 rounded-2xl border border-line p-5">
              {!loaded ? (
                <div className="h-[260px] animate-pulse rounded-xl bg-soft" />
              ) : history.length ? (
                <ScoreHistoryChart
                  data={history}
                  max={mode === "modules" ? 100 : series === "total" ? 1600 : 800}
                  unit={mode === "modules" ? "%" : ""}
                  color={series === "rw" ? "#e0475b" : series === "math" ? "#e06a3a" : "#b91c2c"}
                />
              ) : (
                <div className="py-6">
                  <TrendingUp className="text-navy" size={30} />
                  <div className="mt-4 text-[22px] font-bold">{t(mode === "full" ? "No scored tests in the last {n} days" : "No modules in the last {n} days", { n: range })}</div>
                  <p className="mt-2 text-[15px] text-muted">{t(mode === "full" ? "Take a full-length practice test to see your score trend." : "Complete a timed practice module to track accuracy.")}</p>
                  <LinkButton className="mt-5" href={mode === "full" ? "/sat/practice-tests/" : "/sat/practice-modules/"}>{t(mode === "full" ? "Start a practice test" : "Start a module")}</LinkButton>
                </div>
              )}
            </div>
          </div>

          <div className="h-fit rounded-2xl border border-line p-5">
            <div className="flex items-center justify-between">
              <div className="text-[19px] font-bold">{t("Latest test pacing")}</div>
              <Clock3 size={20} className="text-ink-2" />
            </div>
            <div className="mt-1 text-[14px] text-muted">{pacingSource ? pacingSource.title : t(mode === "full" ? "From your next full practice test" : "From your next practice module")}</div>
            <div className="mt-7">
              {pacingSource ? <span className="tabular text-[28px] font-bold">{fmtMinutes(totalUsed)}</span> : <span className="block h-[3px] w-8 rounded-full bg-ink" />}
            </div>
            <div className="mt-3 text-[14px] text-muted">{t(pacingSource ? "Total time used (min:sec)" : "Total time unavailable")}</div>
            <div className="mt-5 space-y-5">
              {(pacingModules.length ? pacingModules.map((m) => ({ id: m.moduleId, title: moduleTitle(m.moduleId), used: m.secondsUsed as number | null, limit: m.secondsLimit })) : defaultModules.map((m) => ({ id: m.id, title: m.title, used: null as number | null, limit: m.minutes * 60 }))).map((m) => {
                const short = m.title.replace("Reading and Writing", "R&W").replace("Module 2 (Easier)", t("Module 2 (Easier)")).replace("Module 2 (Harder)", t("Module 2 (Harder)"));
                return (
                  <div key={m.id}>
                    <div className="flex justify-between text-[14px]">
                      <span className="text-ink-2">{short}</span>
                      <span className="tabular font-bold">{m.used === null ? "—" : fmtMinutes(m.used)} / {t("{n} min", { n: m.limit / 60 })}</span>
                    </div>
                    <div className="mt-2"><ProgressBar value={m.used === null ? 0 : m.used / m.limit} tone={m.id.includes("rw") ? "rw" : "math"} /></div>
                    <div className="mt-2 flex justify-between text-[13px] text-muted">
                      <span>{t(m.used === null ? "Timing not recorded" : m.used > m.limit * 0.95 ? "Used almost all time" : "Finished early")}</span>
                      <span>{t("{n} min limit", { n: m.limit / 60 })}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
