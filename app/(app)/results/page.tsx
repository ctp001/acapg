"use client";

import { Figure, Passage } from "@/components/test/QuestionView";

import { Bookmark, BookmarkCheck, CheckCircle2, ChevronDown, Info, XCircle } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { useUserData } from "@/lib/data/store";
import { DOMAIN_LABEL, QUESTION_MAP, isCorrect } from "@/lib/content";
import { fmtMinutes, moduleTitle } from "@/lib/stats";
import { Card, LinkButton, Pill, ProgressBar, Segmented, cn } from "@/components/ui/ui";
import { t } from "@/lib/i18n";

const LETTERS = ["A", "B", "C", "D"];

function ResultsInner() {
  const id = useSearchParams().get("id");
  const { attempts, loaded, saved, toggleSaved } = useUserData();
  const [filter, setFilter] = useState<"all" | "wrong" | "right">("all");
  const [open, setOpen] = useState<string | null>(null);
  const a = attempts.find((x) => x.id === id);

  if (!loaded) return <div className="h-40 animate-pulse rounded-2xl bg-soft" />;
  if (!a) return <div className="text-muted">{t("Result not found.")} <Link href="/sat/practice-tests/analytics/" className="text-navy underline">{t("See all results")}</Link></div>;

  const rows = (a.questionIds?.length ? a.questionIds : Object.keys(a.answers))
    .map((qid) => QUESTION_MAP.get(qid))
    .filter((q): q is NonNullable<typeof q> => !!q)
    .map((q) => ({ q, ok: isCorrect(q, a.answers[q.id]) }))
    .filter((r) => filter === "all" || (filter === "wrong" ? !r.ok : r.ok));

  return (
    <div className="space-y-6">
      <div>
        <div className="text-[14px] font-semibold text-muted">{new Date(a.completedAt).toLocaleString()}</div>
        <h1 className="text-[28px] font-bold tracking-tight">{a.title}</h1>
      </div>

      {a.totalScore !== null ? (
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl bg-navy p-6 text-white">
            <div className="text-[15px] font-semibold">{t("Estimated total score")}</div>
            <div className="mt-4 text-[44px] leading-none font-bold">{a.totalScore}<span className="text-[16px] font-semibold text-white/80"> / 1600</span></div>
          </div>
          <div className="rounded-2xl border border-[#f8d5da] bg-rw-bg p-6">
            <div className="text-[15px] font-semibold text-rw">{t("Reading & Writing")}</div>
            <div className="mt-4 text-[36px] leading-none font-bold">{a.rwScore}<span className="text-[15px] text-ink-2"> / 800</span></div>
          </div>
          <div className="rounded-2xl border border-[#fbdccd] bg-math-bg p-6">
            <div className="text-[15px] font-semibold text-math">{t("Math")}</div>
            <div className="mt-4 text-[36px] leading-none font-bold">{a.mathScore}<span className="text-[15px] text-ink-2"> / 800</span></div>
          </div>
          <div className="flex items-start gap-2 text-[13px] text-muted md:col-span-3">
            <Info size={15} className="mt-0.5 shrink-0" /> {t("Scores are estimates: share of correct answers in each section, with the easier Module 2 route capped as on the real test. Official SAT scores use a form-specific scale.")}
          </div>
        </div>
      ) : (
        <Card className="p-6">
          <div className="text-[15px] font-semibold text-muted">{t("Accuracy")}</div>
          <div className="mt-2 text-[40px] font-bold">{Math.round((a.correct / a.total) * 100)}%</div>
          <div className="text-[14px] text-muted">{t("{c} of {t} correct", { c: a.correct, t: a.total })}</div>
        </Card>
      )}

      <Card className="p-6">
        <h2 className="mb-4 text-[19px] font-bold">{t("Modules")}</h2>
        <div className="space-y-5">
          {a.modules.map((m) => (
            <div key={m.moduleId} className="grid gap-3 sm:grid-cols-[1fr_160px_160px] sm:items-center">
              <div>
                <div className="flex items-center gap-2 font-semibold">{moduleTitle(m.moduleId).replace(/ \((Easier|Harder)\)$/, "").replace("Reading and Writing", t("Reading & Writing")).replace("Math", t("Math"))}{m.stage === "m2-harder" && <Pill tone="good">{t("Harder route")}</Pill>}{m.stage === "m2-easier" && <Pill tone="warn">{t("Easier route")}</Pill>}</div>
                <div className="mt-2"><ProgressBar value={m.correct / m.total} tone={m.moduleId.includes("-rw") ? "rw" : "math"} /></div>
              </div>
              <div className="text-[14px]"><span className="font-bold">{m.correct}/{m.total}</span> <span className="text-muted">{t("correct")}</span></div>
              <div className="text-[14px]"><span className="font-bold">{fmtMinutes(m.secondsUsed)}</span> <span className="text-muted">{m.secondsLimit ? t("of {m}:00", { m: m.secondsLimit / 60 }) : t("untimed")}</span></div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <h2 className="text-[19px] font-bold">{t("Review questions")}</h2>
          <Segmented className="ml-auto" value={filter} onChange={setFilter} options={[{ value: "all", label: "All" }, { value: "wrong", label: "Incorrect" }, { value: "right", label: "Correct" }]} />
        </div>
        <div className="divide-y divide-line rounded-xl border border-line">
          {rows.map(({ q, ok }, i) => {
            const given = a.answers[q.id];
            const isOpen = open === q.id;
            return (
              <div key={q.id}>
                <button onClick={() => setOpen(isOpen ? null : q.id)} className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-soft">
                  {ok ? <CheckCircle2 size={19} className="shrink-0 text-good" /> : <XCircle size={19} className="shrink-0 text-bad" />}
                  <span className="w-8 shrink-0 text-[14px] font-bold text-muted">{i + 1}</span>
                  <span className="min-w-0 flex-1 truncate text-[15px]">{q.prompt.split("\n").at(-1)}</span>
                  <Pill tone={q.section === "rw" ? "rw" : "math"}>{DOMAIN_LABEL[q.domain]}</Pill>
                  <span className="hidden w-14 text-right text-[13px] text-muted sm:block">{a.times[q.id] ? `${a.times[q.id]}s` : ""}</span>
                  <ChevronDown size={17} className={cn("text-muted transition-transform", isOpen && "rotate-180")} />
                </button>
                {isOpen && (
                  <div className="space-y-3 bg-[#fffafa] px-6 py-5 text-[15px] leading-relaxed">
                    {q.image && <Figure src={q.image} />}
                    {q.passage && <div className="rounded-xl bg-white p-4 ring-1 ring-line"><Passage text={q.passage} /></div>}
                    <div className="font-semibold whitespace-pre-line">{q.prompt}</div>
                    {q.type === "mcq" && (
                      <ul className="space-y-1">
                        {q.choices.map((c, ci) => (
                          <li key={ci} className={cn("rounded-lg px-3 py-1.5", ci === q.answer && "bg-good/10 font-semibold text-good", String(ci) === given && ci !== q.answer && "bg-bad/8 text-bad")}>
                            {LETTERS[ci]}. {c}
                          </li>
                        ))}
                      </ul>
                    )}
                    <div className="text-[14px]">
                      {t("Your answer:")} <b>{given === undefined || given === "" ? t("Omitted") : q.type === "mcq" ? LETTERS[Number(given)] : given}</b> · {t("Correct answer:")} <b className="text-good">{q.type === "mcq" ? LETTERS[q.answer] : q.answers[0]}</b>
                    </div>
                    <div className="rounded-xl bg-soft p-4">{q.explanation}</div>
                    <button onClick={() => void toggleSaved(q.id)} className="flex items-center gap-1.5 text-[14px] font-semibold text-navy">
                      {saved.has(q.id) ? <><BookmarkCheck size={16} /> {t("Saved")}</> : <><Bookmark size={16} /> {t("Save question")}</>}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
          {!rows.length && <div className="p-6 text-center text-muted">{t("No questions in this view.")}</div>}
        </div>
      </Card>

      <div className="flex flex-wrap gap-2">
        <LinkButton href="/sat/">{t("Back to overview")}</LinkButton>
        <LinkButton href="/test/?missed=1" variant="secondary">{t("Retry missed questions")}</LinkButton>
      </div>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <Suspense>
      <ResultsInner />
    </Suspense>
  );
}
