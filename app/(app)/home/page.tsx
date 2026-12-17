"use client";

import { ArrowRight, CalendarDays, Check, ChevronDown, ClipboardCheck, Infinity as InfinityIcon, ListChecks, Pencil, Sunrise, Sunset, Moon, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useAuth } from "@/lib/data/auth";
import { useUserData } from "@/lib/data/store";
import { fullTests, weeklyPlan } from "@/lib/stats";
import { DOMAINS, PRACTICE_TESTS } from "@/lib/content";
import { COURSE } from "@/lib/content/learn";
import { Card, ProgressBar, cn } from "@/components/ui/ui";
import { bienAnh, gioTrongNgay } from "@/components/thu-phong/anh";
import { BangVang, DauTuan } from "@/components/thu-phong/BangVang";
import "@/components/thu-phong/thu-phong.css";
import { t, useLang } from "@/lib/i18n";

/* Score bands used on the plan bar (approximate, based on recent SAT score distributions). */
const BANDS = [
  { label: "Average", min: 1000, max: 1190 },
  { label: "Top 25%", min: 1200, max: 1290 },
  { label: "Top 10%", min: 1300, max: 1390 },
  { label: "Top 5%", min: 1400, max: 1490 },
  { label: "Top 1%", min: 1500, max: 1600 },
];

/* Official SAT dates (College Board, Dec 2026); the fall 2027 ones are announced as anticipated. */
const TEST_DATES: { date: string; anticipated?: boolean }[] = [
  { date: "2027-03-06" }, { date: "2027-05-01" }, { date: "2027-06-05" },
  { date: "2027-08-28", anticipated: true }, { date: "2027-09-18", anticipated: true },
  { date: "2027-11-06", anticipated: true }, { date: "2027-12-04", anticipated: true },
];

function bandOf(score: number) {
  return BANDS.findIndex((b) => score >= b.min && score <= b.max + 9);
}
/** Position 0–1 on the bar: five equal segments from 1000 to 1600. */
function barPos(score: number) {
  if (score < 1000) return 0;
  const i = Math.max(0, bandOf(score));
  const b = BANDS[i];
  const span = (i === BANDS.length - 1 ? 1600 : BANDS[i + 1].min) - b.min;
  return Math.min(1, (i + (score - b.min) / span) / BANDS.length);
}
const roundTo10 = (n: number) => Math.round(n / 10) * 10;
const daysUntil = (iso: string) => Math.ceil((new Date(iso + "T00:00:00").getTime() - Date.now()) / 86400000);

function Greeting({ name }: { name: string }) {
  const lang = useLang((s) => s.lang);
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const id = setInterval(() => setNow(new Date()), 60000); return () => clearInterval(id); }, []);
  const h = now.getHours();
  const [key, Icon] = h < 12 ? ["Good morning, {name}.", Sunrise] as const : h < 18 ? ["Good afternoon, {name}.", Sunset] as const : ["Good evening, {name}.", Moon] as const;
  const locale = lang === "vi" ? "vi-VN" : "en-US";
  const date = now.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long" });
  const time = now.toLocaleTimeString(locale, { hour: "numeric", minute: "2-digit" });
  const gio = gioTrongNgay(now);
  return (
    <Card className="tpa-chao flex items-center gap-4 p-5 sm:p-6">
      <div data-gio={gio} className="tpa-chao-canh" style={bienAnh({ "--tpa-anh-canh": "canh-chao.webp" })} aria-hidden><span className="tpa-chao-den" /></div>
      <div className="tpa-chao-chu flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-soft text-navy"><Icon size={22} /></div>
      <div className="tpa-chao-chu min-w-0">
        <h1 className="truncate text-[24px] leading-tight sm:text-[28px]">{t(key, { name })}</h1>
        <div className="mt-0.5 text-[15px] text-muted first-letter:uppercase">{date}, {time}</div>
      </div>
    </Card>
  );
}

function TestDatePicker({ value, onChange }: { value: string | null; onChange: (v: string | null) => void }) {
  const lang = useLang((s) => s.lang);
  const [open, setOpen] = useState(false);
  const fmt = (iso: string) => new Date(iso + "T00:00:00").toLocaleDateString(lang === "vi" ? "vi-VN" : "en-US", { day: "numeric", month: "short", year: "numeric" });
  const left = value ? daysUntil(value) : null;
  const upcoming = TEST_DATES.filter((d) => daysUntil(d.date) > 0);
  return (
    <div className="relative">
      <button onClick={() => setOpen((o) => !o)} className="flex h-11 items-center gap-2 rounded-xl border border-line bg-white px-4 text-[15px] hover:bg-soft">
        <CalendarDays size={17} className="text-navy" />
        {value ? (<><b className="font-bold">{fmt(value)}</b><span className="text-muted">{left! > 0 ? t("in {n} days", { n: left! }) : t("test day passed")}</span></>) : <span className="font-semibold">{t("Pick your test date")}</span>}
        <ChevronDown size={16} className="text-muted" />
      </button>
      {open && (
        <div className="absolute right-0 z-30 mt-2 w-[300px] rounded-2xl border border-line bg-white p-2 shadow-xl">
          <div className="px-3 pt-2 pb-1 text-[12px] font-bold tracking-wide text-muted uppercase">{t("SAT test dates")}</div>
          {upcoming.map((d) => (
            <button key={d.date} onClick={() => { onChange(d.date); setOpen(false); }} className={cn("flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[15px] hover:bg-soft", value === d.date && "bg-soft font-bold")}>
              <span>{fmt(d.date)}{d.anticipated && <span className="ml-2 text-[12px] text-muted">{t("anticipated")}</span>}</span>
              <span className="text-[13px] text-muted">{t("in {n} days", { n: daysUntil(d.date) })}</span>
            </button>
          ))}
          <label className="mt-1 flex items-center justify-between gap-3 border-t border-line px-3 pt-3 pb-2 text-[14px] text-muted">
            {t("Other date")}
            <input type="date" value={value ?? ""} onChange={(e) => { onChange(e.target.value || null); setOpen(false); }} className="rounded-lg border border-line px-2 py-1 text-ink" />
          </label>
          {value && <button onClick={() => { onChange(null); setOpen(false); }} className="w-full rounded-lg px-3 py-2 text-left text-[14px] text-bad hover:bg-soft">{t("Clear date")}</button>}
        </div>
      )}
    </div>
  );
}

function TargetEditor({ value, onSave, onClose }: { value: number; onSave: (n: number) => void; onClose: () => void }) {
  const [v, setV] = useState(value);
  const band = BANDS[bandOf(v)];
  return (
    <div className="mt-4 rounded-2xl border border-line bg-soft/60 p-4">
      <div className="flex flex-wrap items-center gap-2">
        {[1200, 1300, 1400, 1500, 1550].map((n) => (
          <button key={n} onClick={() => setV(n)} className={cn("h-9 rounded-full border px-4 text-[14px] font-bold", v === n ? "border-navy bg-navy text-white" : "border-line bg-white hover:bg-soft")}>{n}</button>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-4">
        <input type="range" min={800} max={1600} step={10} value={v} onChange={(e) => setV(Number(e.target.value))} className="flex-1 accent-[#6b3a12]" aria-label={t("Target score")} />
        <div className="w-[120px] text-right"><span className="text-[28px] font-bold tabular">{v}</span>{band && <div className="text-[13px] font-semibold text-navy">{t(band.label)}</div>}</div>
      </div>
      <div className="mt-3 flex gap-2">
        <button onClick={() => onSave(v)} className="btn-3d inline-flex h-10 items-center gap-1.5 rounded-xl bg-navy px-4 text-[14px] font-bold text-white"><Check size={16} /> {t("Save target")}</button>
        <button onClick={onClose} className="inline-flex h-10 items-center gap-1.5 rounded-xl px-3 text-[14px] text-ink-2 hover:bg-soft"><X size={16} /> {t("Cancel")}</button>
      </div>
    </div>
  );
}

function PlanBar({ target, current }: { target: number; current: number | null }) {
  const tb = bandOf(target);
  return (
    <div className="mt-8">
      <div className="relative h-14">
        <div className="absolute inset-x-0 bottom-2 flex h-2.5 gap-1">
          {BANDS.map((b, i) => (
            <div key={b.label} className="flex-1 rounded-full" style={{ background: `rgba(107,58,18,${0.14 + i * 0.12})` }} />
          ))}
        </div>
        {current !== null && (
          <div className="absolute bottom-0.5 -translate-x-1/2" style={{ left: `${barPos(current) * 100}%` }}>
            <div className="h-5 w-5 rounded-full border-[3px] border-white bg-ink shadow" title={t("Latest score")} />
          </div>
        )}
        <div className="absolute bottom-0 -translate-x-1/2" style={{ left: `${barPos(target) * 100}%` }}>
          <div className="mb-1.5 -translate-x-0 rounded-lg bg-ink px-2 py-1 text-[12px] font-bold whitespace-nowrap text-white">{t("Target {n}", { n: target })}{tb >= 0 && `, ${t(BANDS[tb].label)}`}</div>
          <div className="mx-auto h-6 w-3 rounded-full border-2 border-white bg-navy shadow" />
        </div>
      </div>
      <div className="mt-3 grid grid-cols-5 gap-1">
        {BANDS.map((b, i) => (
          <div key={b.label} className={cn("border-l border-line pt-1 pl-2", i === tb && "border-b-2 border-b-navy pb-1")}>
            <div className={cn("text-[13px] font-bold", i === tb ? "text-ink" : "text-ink-2")}>{t(b.label)}</div>
            <div className="text-[12px] text-muted tabular">{b.min}–{b.max === 1600 ? 1600 : b.max}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  const { profile, updateProfile } = useAuth();
  const { attempts, vocab } = useUserData();
  const plan = weeklyPlan(attempts, vocab);
  const tests = fullTests(attempts);
  const latest = tests.at(-1) ?? null;
  const nextStep = plan.find((s) => !s.done);
  const [editing, setEditing] = useState(false);
  const [bySection, setBySection] = useState(false);
  const target = profile?.targetScore ?? null;
  const current = latest?.totalScore ?? null;
  const name = profile?.fullName.split(" ").at(-1) || "";

  const counts = useMemo(() => ({ tests: PRACTICE_TESTS.length, lessons: COURSE.reduce((n, u) => n + u.lessons.length, 0), sets: DOMAINS.length }), []);
  const left = profile?.testDate ? daysUntil(profile.testDate) : null;
  const gap = target !== null && current !== null ? target - current : null;
  const perWeek = gap !== null && gap > 0 && left && left > 0 ? Math.ceil(gap / Math.max(1, left / 7)) : null;

  return (
    <div className="space-y-6">
      <Greeting name={name} />
      {profile && <BangVang attempts={attempts} userId={profile.id} />}

      <Card className="p-5 sm:p-8">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="mr-auto text-[26px] sm:text-[30px]">{t("Your SAT plan")}</h2>
          <TestDatePicker value={profile?.testDate ?? null} onChange={(d) => void updateProfile({ testDate: d })} />
        </div>

        <div className="mt-6 flex flex-wrap items-end gap-x-5 gap-y-4">
          {/* điểm hiện tại → mục tiêu: luôn cùng một hàng, nút đổi mục tiêu xuống dòng khi chật */}
          <div className="flex min-w-0 flex-nowrap items-end gap-3 sm:gap-5">
            <div className="min-w-0">
              <div className={cn("text-[24px] leading-none font-bold sm:text-[34px]", current === null ? "text-faint" : "text-ink-2")}>{current ?? t("Not scored yet")}</div>
              {current !== null && <div className="mt-1 text-[13px] text-muted">{t("Latest score")}</div>}
            </div>
            <ArrowRight className="mb-1 shrink-0 text-faint sm:mb-2" size={24} />
            <div className="shrink-0">
              <div className="text-[40px] leading-none font-extrabold tracking-tight tabular sm:text-[60px]">{target ?? "—"}</div>
              {target !== null && bandOf(target) >= 0 && <div className="mt-1 text-[14px] font-bold text-navy">{t(BANDS[bandOf(target)].label)}</div>}
            </div>
          </div>
          {!editing && (
            <button onClick={() => setEditing(true)} className="mb-2 inline-flex h-10 items-center gap-2 rounded-xl border border-line bg-white px-4 text-[14px] font-semibold hover:bg-soft">
              <Pencil size={15} /> {target === null ? t("Set target") : t("Change target")}
            </button>
          )}
        </div>
        {editing && <TargetEditor value={target ?? 1400} onClose={() => setEditing(false)} onSave={(n) => { void updateProfile({ targetScore: n }); setEditing(false); }} />}

        {target !== null && <PlanBar target={target} current={current} />}

        <div className="mt-8 max-w-[760px]">
          {current === null ? (
            <>
              <h3 className="text-[19px] font-bold">{t("Practice Test 1 sets your starting point.")}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-ink-2">
                {target !== null
                  ? t("From there, your plan takes you to {target}: {tests} practice tests, {lessons} lessons and {sets} problem sets.", { target, ...counts })
                  : t("Set a target score and a test date, then take Practice Test 1 so the plan can measure the gap.")}
              </p>
              <Link href="/sat/practice-tests/" className="btn-3d mt-5 inline-flex h-12 items-center gap-2 rounded-2xl bg-navy px-6 text-[16px] font-bold text-white">{t("Take Practice Test 1")} <ArrowRight size={18} /></Link>
            </>
          ) : (
            <>
              <h3 className="text-[19px] font-bold">
                {gap !== null && gap > 0 ? t("{n} points to go.", { n: gap }) : target !== null ? t("You have reached your target.") : t("Set a target to see your gap.")}
              </h3>
              <p className="mt-2 text-[16px] leading-relaxed text-ink-2">
                {perWeek !== null
                  ? t("With {d} days left, that is about {w} points a week. Keep a full test every week or two and work the weakest domains in between.", { d: left!, w: perWeek })
                  : t("Pick a test date to see how much to improve each week.")}
              </p>
            </>
          )}
        </div>

        {target !== null && (
          <div className="mt-6">
            <button onClick={() => setBySection((o) => !o)} className="inline-flex items-center gap-1.5 text-[15px] font-bold text-navy">
              {t("By section")} <ChevronDown size={16} className={cn("transition-transform", bySection && "rotate-180")} />
            </button>
            {bySection && (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {([["Reading & Writing", latest?.rwScore ?? null], ["Math", latest?.mathScore ?? null]] as const).map(([label, now]) => {
                  const goal = Math.min(800, roundTo10(target / 2));
                  return (
                    <div key={label} className="rounded-2xl border border-line p-4">
                      <div className="text-[14px] font-bold text-muted">{t(label)}</div>
                      <div className="mt-1 flex items-baseline gap-2"><span className="text-[22px] font-bold text-ink-2">{now ?? "—"}</span><ArrowRight size={16} className="text-faint" /><span className="text-[26px] font-extrabold">{goal}</span><span className="text-[13px] text-muted">/ 800</span></div>
                      <div className="mt-2"><ProgressBar value={now ? now / goal : 0} /></div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="p-6 md:col-span-2">
          <div className="text-[14px] font-semibold text-muted">{t("This week")}</div>
          <div className="mt-1 text-[20px] font-bold">{t("{n} of 5 study-plan steps done", { n: plan.filter((s) => s.done).length })}</div>
          <DauTuan xong={plan.filter((s) => s.done).length} />
          {nextStep && (
            <Link href={nextStep.href} className="mt-5 flex items-center justify-between rounded-xl bg-soft px-4 py-3 hover:bg-line">
              <div><div className="text-[13px] text-muted">{t("Up next")}</div><div className="font-semibold">{t(nextStep.title)}</div></div>
              <ArrowRight size={18} />
            </Link>
          )}
        </Card>
        <div className="grid gap-4">
          {[
            { href: "/sat/practice-tests/", icon: ClipboardCheck, t: "Full practice test", d: "Timed, 98 questions" },
            { href: "/sat/problem-sets/", icon: ListChecks, t: "Problem sets", d: "Targeted by domain" },
            { href: "/sat/continuous-practice/", icon: InfinityIcon, t: "Continuous practice", d: "Mixed, one at a time" },
          ].map(({ href, icon: Icon, t: title, d }) => (
            <Link key={href} href={href} className="flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3 hover:bg-soft">
              <Icon className="shrink-0 text-navy" size={20} />
              <div className="min-w-0"><div className="font-bold">{t(title)}</div><div className="text-[13px] text-muted">{t(d)}</div></div>
              <ArrowRight size={16} className="ml-auto text-faint" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
