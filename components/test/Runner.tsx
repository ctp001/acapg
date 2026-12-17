"use client";

import { ArrowRightFromLine, Bookmark, Calculator, ChevronDown, ChevronUp, ChevronsLeftRight, Clock, Highlighter, LogOut, MapPin, Sigma, StickyNote } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Attempt, ModuleResult } from "@/lib/types";
import type { SessionSpec } from "@/lib/session";
import { PRACTICE_TESTS, isCorrect, questionsFor } from "@/lib/content";
import { chooseRoute, scoreFullTest } from "@/lib/scoring/score";
import { useAuth } from "@/lib/data/auth";
import { useUserData } from "@/lib/data/store";
import { Button, cn, Logo } from "@/components/ui/ui";
import { BRAND } from "@/lib/brand";
import { CB_BLUE, DashedRule, Figure, Passage, QuestionView } from "./QuestionView";
import { DesmosCalculator } from "./DesmosCalculator";
import { HighlightPassage, type Highlight } from "./HighlightPassage";
import { ReferenceSheet } from "./ReferenceSheet";
import { anh, bienAnh } from "@/components/thu-phong/anh";
import { Quan } from "@/components/shell/AuthCard";
import { InkLoader } from "@/components/thu-phong/InkLoader";
import "@/components/thu-phong/thu-phong.css";
import { t, tModule, tTitle } from "@/lib/i18n";

type Phase = "intro" | "question" | "review" | "break" | "saving";

/** Quan võ đứng canh giờ cạnh đồng hồ; còn ít thời gian thì giơ đao lên. */
function QuanCanhGio({ gap }: { gap: boolean }) {
  return (
    <span className={cn("tpa-canh-gio", gap && "tpa-canh-gio--gap")} aria-hidden>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={anh("quan-vo-canh.webp")} alt="" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={anh("quan-vo-canh-dung.webp")} alt="" className="tpa-canh-gio-dung" />
    </span>
  );
}

export function Runner({ spec }: { spec: SessionSpec }) {
  const router = useRouter();
  const { profile } = useAuth();
  const { saved, toggleSaved, addAttempt } = useUserData();

  const [moduleIdx, setModuleIdx] = useState(0);
  const [qIdx, setQIdx] = useState(0);
  const [phase, setPhase] = useState<Phase>("intro");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [times, setTimes] = useState<Record<string, number>>({});
  const [marked, setMarked] = useState<Set<string>>(new Set());
  const [eliminated, setEliminated] = useState<Record<string, Set<number>>>({});
  const [eliminatorOn, setEliminatorOn] = useState(false);
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const [navOpen, setNavOpen] = useState(false);
  const [timerHidden, setTimerHidden] = useState(false);
  const [refOpen, setRefOpen] = useState(false);
  const [directionsOpen, setDirectionsOpen] = useState(false);
  const [calcOpen, setCalcOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [split, setSplit] = useState(50);
  const [highlights, setHighlights] = useState<Record<string, Highlight[]>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});
  const bodyRef = useRef<HTMLDivElement>(null);
  const [moduleResults, setModuleResults] = useState<ModuleResult[]>([]);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const startedAt = useRef(new Date().toISOString());
  const qStart = useRef(Date.now());
  const moduleStart = useRef(Date.now());

  const [plan, setPlan] = useState(spec.modules);
  const mod = plan[moduleIdx];
  const displayTitle = tModule(spec.kind === "full" ? mod.title.replace(/ \((Easier|Harder)\)$/, "") : mod.title);
  const questions = useMemo(() => questionsFor(mod.questionIds), [mod]);
  const q = questions[qIdx];
  const limit = mod.minutes * 60;

  /* time on current question */
  const flushTime = useCallback(() => {
    if (!q) return;
    const secs = (Date.now() - qStart.current) / 1000;
    qStart.current = Date.now();
    setTimes((t) => ({ ...t, [q.id]: (t[q.id] ?? 0) + secs }));
  }, [q]);

  const go = (i: number) => {
    flushTime();
    setQIdx(i);
    setPhase("question");
    setNavOpen(false);
  };

  const finishModule = useCallback(async () => {
    flushTime();
    const used = Math.min(limit || Infinity, (Date.now() - moduleStart.current) / 1000);
    const correct = questions.filter((x) => isCorrect(x, answers[x.id])).length;
    const results = [...moduleResults, { moduleId: mod.id, stage: mod.stage, correct, total: questions.length, secondsUsed: Math.round(used), secondsLimit: limit }];
    setModuleResults(results);
    const next = moduleIdx + 1;
    if (next < plan.length) {
      // Adaptive routing: replace the Module 2 placeholder based on Module 1 performance.
      const route = spec.routes?.[plan[next].id];
      if (route) {
        const chosen = chooseRoute(correct, questions.length, route.threshold) === "harder" ? route.harder : route.easier;
        setPlan(plan.map((m, i) => (i === next ? chosen : m)));
      }
      const sectionChange = plan[next].section !== mod.section;
      setModuleIdx(next);
      setQIdx(0);
      setMarked(new Set());
      setPhase(sectionChange ? "break" : "intro");
      return;
    }
    // Finish the session
    setPhase("saving");
    const all = plan.flatMap((m) => questionsFor(m.questionIds));
    const totalCorrect = all.filter((x) => isCorrect(x, answers[x.id])).length;
    const test = PRACTICE_TESTS.find((t) => t.id === spec.testId);
    const scores = spec.kind === "full" && test ? scoreFullTest(test, plan, answers) : null;
    const attempt: Attempt = {
      id: crypto.randomUUID(),
      userId: profile!.id,
      kind: spec.kind,
      refId: spec.refId,
      title: spec.title,
      startedAt: startedAt.current,
      completedAt: new Date().toISOString(),
      questionIds: all.map((x) => x.id),
      answers,
      times: Object.fromEntries(Object.entries(times).map(([k, v]) => [k, Math.round(v)])),
      modules: results,
      correct: totalCorrect,
      total: all.length,
      rwScore: scores?.rwScore ?? null,
      mathScore: scores?.mathScore ?? null,
      totalScore: scores?.totalScore ?? null,
    };
    try {
      await addAttempt(attempt);
    } catch {
      /* addAttempt already updated local state; the results page shows a save warning if needed */
    }
    router.replace(`/results/?id=${attempt.id}`);
  }, [flushTime, limit, questions, answers, moduleResults, mod, moduleIdx, spec, plan, profile, times, addAttempt, router]);

  /* Timer */
  useEffect(() => {
    if (phase === "intro" || phase === "break" || phase === "saving") return;
    const t = setInterval(() => {
      const e = (Date.now() - moduleStart.current) / 1000;
      setElapsed(e);
      if (spec.timed) {
        const left = Math.max(0, limit - e);
        setSecondsLeft(left);
        if (left <= 0) void finishModule();
      }
    }, 250);
    return () => clearInterval(t);
  }, [phase, spec.timed, limit, finishModule]);

  const startModule = () => {
    moduleStart.current = Date.now();
    qStart.current = Date.now();
    setSecondsLeft(limit);
    setElapsed(0);
    setPhase("question");
  };

  // Warn before leaving mid-test
  useEffect(() => {
    const h = (e: BeforeUnloadEvent) => {
      if (phase === "question" || phase === "review") e.preventDefault();
    };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [phase]);

  const clock = spec.timed ? secondsLeft : elapsed;
  const mm = Math.floor(clock / 60);
  const ss = Math.floor(clock % 60);
  const lowTime = spec.timed && secondsLeft < 300;

  if (phase === "saving") {
    return <InkLoader label={t("Scoring and saving your results…")} />;
  }

  if (phase === "intro" || phase === "break") {
    return (
      <div className="tpa-phong-thi flex min-h-dvh items-center justify-center p-6" style={bienAnh({ "--tpa-anh-phong": "bg.webp" })}>
        {/* tờ giấy treo như khung đăng nhập; quan võ đứng bên báo giờ thi */}
        <div className="au-khung">
        <Quan ai="vo" />
        <div className="au-cuon tpa-cuon-thi">
        <div className="au-the">
          {phase === "break" && <div className="mb-3 inline-flex rounded-full bg-good/10 px-3 py-1 text-[13px] font-bold text-good">{t("Section complete — take a short break if you need one")}</div>}
          <div className="text-[15px] text-muted">{tTitle(spec.title)}</div>
          <h1 className="mt-2 text-[30px] leading-tight">{displayTitle}</h1>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-soft p-4"><div className="text-[13px] text-muted">{t("Questions")}</div><div className="text-[22px] font-bold">{questions.length}</div></div>
            <div className="rounded-xl bg-soft p-4"><div className="text-[13px] text-muted">{t("Time")}</div><div className="text-[22px] font-bold">{spec.timed ? t("{n} min", { n: mod.minutes }) : t("Untimed")}</div></div>
          </div>
          <p className="mt-5 text-[15px] leading-relaxed text-ink-2">
            {t(spec.timed
              ? "The timer starts when you begin. The module submits automatically when time runs out. Answers and explanations appear after you finish."
              : "Practice mode: check each answer as you go to see the explanation. Your time is tracked but not limited.")}
          </p>
          <div className="mt-7 flex gap-2">
            <Button className="h-12 flex-1 text-[15px]" onClick={startModule}>{t(moduleIdx === 0 ? "Begin" : "Continue to next module")}</Button>
            {moduleIdx === 0 && <Button variant="secondary" className="h-12" onClick={() => router.back()}>{t("Cancel")}</Button>}
          </div>
        </div>
        </div>
        </div>
      </div>
    );
  }

  const answeredCount = questions.filter((x) => answers[x.id]).length;
  const sectionNo = mod.section === "rw" ? 1 : 2;
  const headerTitle =
    spec.kind === "full" || spec.kind === "module"
      ? t("Section {s}, Module {m}: {name}", { s: sectionNo, m: mod.number, name: t(mod.section === "rw" ? "Reading and Writing" : "Math") })
      : displayTitle;
  const showPassagePane = mod.section === "rw" ? !!(q?.passage || q?.image) : calcOpen;
  const toolBtn = "tpa-run-nut flex flex-col items-center gap-1 px-3 text-[14px] text-[#2b1a0c] hover:opacity-70";

  return (
    <div className="flex h-dvh flex-col bg-white text-[#2b1a0c]">
      {/* Header */}
      <header className="relative shrink-0 bg-[#efe5cf]">
        <div className="tpa-run-dau flex h-[76px] items-center px-6">
          <div className="tpa-run-ten flex min-w-0 items-center gap-5">
            <div className="hidden items-center gap-2.5 border-r border-[#c9c9d6] pr-5 md:flex">
              <Logo size={36} />
              <span className="text-[19px] font-bold">{BRAND.name}</span>
            </div>
            <div className="min-w-0">
              <div className="truncate text-[17px] font-bold">{headerTitle}</div>
              <button onClick={() => setDirectionsOpen((o) => !o)} className="mt-0.5 flex items-center gap-1 text-[15px]">
                {t("Directions")} {directionsOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
            </div>
          </div>
          <div className="tpa-run-gio absolute left-1/2 flex -translate-x-1/2 flex-col items-center gap-1">
            <QuanCanhGio gap={lowTime && !timerHidden} />
            {!timerHidden ? (
              <span className={cn("tabular text-[22px] font-bold", lowTime && "text-[#a82a22]")}>{String(mm).padStart(2, "0")}:{String(ss).padStart(2, "0")}</span>
            ) : (
              <Clock size={22} />
            )}
            <button onClick={() => setTimerHidden((h) => !h)} className="rounded-full border-[1.5px] border-[#2b1a0c] px-4 text-[14px] leading-6">
              {t(timerHidden ? "Show" : "Hide")}
            </button>
          </div>
          <div className="tpa-run-cu ml-auto flex items-end">
            {mod.section === "rw" ? (
              <button onClick={() => setNotesOpen((o) => !o)} className={toolBtn} aria-label={t("Highlights & Notes")}>
                <span className="flex gap-1"><Highlighter size={19} /><StickyNote size={19} /></span>
                <span className="underline underline-offset-2">{t("Highlights & Notes")}</span>
              </button>
            ) : (
              <>
                <button onClick={() => setCalcOpen((o) => !o)} className={cn(toolBtn, calcOpen && "font-semibold")} aria-label={t("Calculator")}>
                  <Calculator size={20} />
                  <span>{t("Calculator")}</span>
                </button>
                <button onClick={() => setRefOpen(true)} className={toolBtn} aria-label={t("Reference")}>
                  <Sigma size={20} />
                  <span>{t("Reference")}</span>
                </button>
              </>
            )}
            <button
              onClick={() => {
                if (confirm(t("Leave this session? Your progress in this session will not be saved."))) router.push("/sat/");
              }}
              className={toolBtn}
              aria-label={t("Exit")}
            >
              <LogOut size={19} />
              <span>{t("Exit")}</span>
            </button>
            {phase !== "review" && (
              <button onClick={() => { flushTime(); setPhase("review"); }} className={cn(toolBtn, "text-[#a82a22]")} aria-label={t("Next Module")}>
                <ArrowRightFromLine size={19} />
                <span>{t("Next Module")}</span>
              </button>
            )}
          </div>
        </div>
        <DashedRule />
        {directionsOpen && (
          <div className="absolute top-[82px] left-6 z-30 max-w-xl rounded-xl border border-[#dccaa6] bg-white p-5 text-[15px] leading-relaxed shadow-2xl">
            {mod.section === "rw"
              ? t("The questions in this section address a number of important reading and writing skills. Each question includes one or more passages, which may include a table or graph. Read each passage and question carefully, and then choose the best answer to the question based on the passage(s).")
              : t("The questions in this section address a number of important math skills. Unless otherwise indicated, all variables and expressions represent real numbers, figures are drawn to scale, and all figures lie in a plane. For student-produced responses, enter only one answer; fractions and decimals are both accepted.")}
          </div>
        )}
      </header>

      {/* Body */}
      <div ref={bodyRef} className="min-h-0 flex-1 overflow-hidden">
        {phase === "review" ? (
          <div className="scroll-thin h-full overflow-y-auto">
            <div className="mx-auto max-w-3xl px-6 py-10 text-center">
              <h2 className="text-[30px] font-bold">{t("Check Your Work")}</h2>
              <p className="mx-auto mt-3 max-w-2xl text-[16px] leading-relaxed">{t("On test day, you won’t be able to move on to the next module until time expires. For these practice questions, you can click Next when you’re ready to move on.")}</p>
              <div className="mt-8 rounded-2xl p-7 text-left shadow-[0_2px_16px_rgba(0,0,0,0.12)]">
                <div className="mb-5 flex flex-wrap items-center gap-6 border-b border-[#ddd] pb-4 text-[15px]">
                  <span className="font-bold">{headerTitle}</span>
                  <span className="ml-auto flex items-center gap-1.5"><MapPin size={15} /> {t("Current")}</span>
                  <span className="flex items-center gap-1.5"><span className="h-4 w-4 border border-dashed border-[#2b1a0c]" /> {t("Unanswered")}</span>
                  <span className="flex items-center gap-1.5"><Bookmark size={15} className="text-[#a82a22]" fill="currentColor" /> {t("For Review")}</span>
                </div>
                <NavGrid questions={questions} answers={answers} marked={marked} current={-1} onPick={go} />
              </div>
            </div>
          </div>
        ) : (
          <div className="tpa-run-than flex h-full">
            {(showPassagePane || mod.section === "math") && (
              <>
                <div
                  className={cn("tpa-run-bai scroll-thin h-full shrink-0", mod.section === "rw" ? "overflow-y-auto" : "overflow-hidden", !showPassagePane && "tpa-run-bai--an")}
                  style={{ width: showPassagePane ? `${split}%` : 0, visibility: showPassagePane ? "visible" : "hidden" }}
                >
                  {mod.section === "rw" ? (
                    <div className="tpa-run-dem px-10 py-10 lg:px-14">
                      {q.image && <Figure src={q.image} />}
                      <HighlightPassage
                        key={q.id}
                        text={q.passage ?? ""}
                        enabled
                        highlights={highlights[q.id] ?? []}
                        onChange={(h) => setHighlights((all) => ({ ...all, [q.id]: h }))}
                      />
                      {notesOpen && (
                        <div className="mt-8 rounded-xl border border-[#dccaa6] bg-[#fffbea] p-4">
                          <div className="mb-2 flex items-center gap-2 text-[14px] font-semibold"><StickyNote size={15} /> {t("Notes for question {n}", { n: qIdx + 1 })}</div>
                          <textarea
                            value={notes[q.id] ?? ""}
                            onChange={(e) => setNotes((n) => ({ ...n, [q.id]: e.target.value }))}
                            rows={4}
                            placeholder={t("Type your notes here. Select passage text to highlight it.")}
                            className="w-full resize-y rounded-lg border border-[#e5dca6] bg-white p-3 text-[15px] outline-none"
                          />
                        </div>
                      )}
                    </div>
                  ) : (
                    // Desmos stays mounted for the whole math module so graphs survive question changes.
                    <DesmosCalculator visible={calcOpen} />
                  )}
                </div>
                {showPassagePane && (
                  <div
                    className="tpa-run-chia relative w-[5px] shrink-0 cursor-col-resize bg-[#bfa98a]"
                    onPointerDown={(e) => {
                      e.preventDefault();
                      const rect = bodyRef.current!.getBoundingClientRect();
                      const move = (ev: PointerEvent) => setSplit(Math.min(75, Math.max(25, ((ev.clientX - rect.left) / rect.width) * 100)));
                      const up = () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
                      window.addEventListener("pointermove", move);
                      window.addEventListener("pointerup", up);
                    }}
                    role="separator"
                    aria-orientation="vertical"
                  >
                    <span className="absolute top-1/2 left-1/2 flex h-10 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-md bg-[#2b1a0c] text-white">
                      <ChevronsLeftRight size={14} />
                    </span>
                  </div>
                )}
              </>
            )}
            <div className="tpa-run-hoi scroll-thin h-full min-w-0 flex-1 overflow-y-auto">
              <div className={cn("tpa-run-dem px-8 py-10 lg:px-14", !showPassagePane && "mx-auto max-w-[820px]")}>
                {mod.section === "math" && q.image && <Figure src={q.image} />}
                {mod.section === "math" && q.passage && <div className="mb-6"><Passage text={q.passage} /></div>}
                <QuestionView
                  q={q}
                  index={qIdx}
                  answer={answers[q.id]}
                  onAnswer={(v) => setAnswers((a) => ({ ...a, [q.id]: v }))}
                  marked={marked.has(q.id)}
                  onToggleMark={() => setMarked((m) => { const n = new Set(m); if (n.has(q.id)) n.delete(q.id); else n.add(q.id); return n; })}
                  saved={saved.has(q.id)}
                  onToggleSave={() => void toggleSaved(q.id)}
                  eliminated={eliminated[q.id] ?? new Set()}
                  onToggleEliminate={(i) => setEliminated((e) => { const s = new Set(e[q.id] ?? []); if (s.has(i)) s.delete(i); else s.add(i); return { ...e, [q.id]: s }; })}
                  eliminatorOn={eliminatorOn}
                  onToggleEliminator={() => setEliminatorOn((o) => !o)}
                  reveal={!spec.timed && checked.has(q.id)}
                />
                {!spec.timed && !checked.has(q.id) && (
                  <button
                    disabled={!answers[q.id]}
                    onClick={() => setChecked((c) => new Set(c).add(q.id))}
                    className="mt-7 h-11 rounded-full px-6 text-[16px] font-semibold text-white disabled:opacity-40"
                    style={{ background: CB_BLUE }}
                  >
                    {t("Check answer")}
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="relative shrink-0 bg-[#efe5cf]">
        <DashedRule />
        <div className="flex h-[76px] items-center px-6">
          <span className="hidden text-[16px] font-semibold sm:block">{profile?.fullName}</span>
          <button onClick={() => setNavOpen((o) => !o)} className="absolute left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-md bg-[#2b1a0c] px-5 py-2.5 text-[17px] text-white">
            {phase === "review" ? t("Review") : t("Question {i} of {n}", { i: qIdx + 1, n: questions.length })}
            <ChevronDown size={18} className={cn("transition-transform", navOpen && "rotate-180")} />
          </button>
          <div className="ml-auto flex gap-3">
            {(phase === "review" || qIdx > 0) && (
              <button
                onClick={() => (phase === "review" ? go(questions.length - 1) : go(qIdx - 1))}
                className="h-12 rounded-full border-2 px-7 text-[17px] font-semibold"
                style={{ borderColor: CB_BLUE, color: CB_BLUE }}
              >
                {t("Back")}
              </button>
            )}
            <button
              onClick={() => (phase === "review" ? void finishModule() : qIdx + 1 < questions.length ? go(qIdx + 1) : (flushTime(), setPhase("review")))}
              className="h-12 rounded-full px-8 text-[17px] font-semibold text-white"
              style={{ background: CB_BLUE }}
            >
              {phase === "review" ? t(moduleIdx + 1 < plan.length ? "Submit module" : "Finish") : t("Next")}
            </button>
          </div>
        </div>
        {navOpen && (
          <div className="absolute bottom-[86px] left-1/2 z-40 w-[min(600px,94vw)] -translate-x-1/2 rounded-2xl bg-white p-6 shadow-[0_6px_30px_rgba(0,0,0,0.25)]">
            <div className="mb-4 flex items-center justify-between border-b border-[#ddd] pb-3">
              <span className="font-bold">{headerTitle}</span>
              <span className="text-[13px] text-[#555]">{t("{a}/{n} answered", { a: answeredCount, n: questions.length })}</span>
            </div>
            <NavGrid questions={questions} answers={answers} marked={marked} current={phase === "review" ? -1 : qIdx} onPick={go} />
            <div className="mt-5 text-center">
              <button
                onClick={() => { flushTime(); setPhase("review"); setNavOpen(false); }}
                className="rounded-full border-2 px-6 py-1.5 text-[15px] font-semibold"
                style={{ borderColor: CB_BLUE, color: CB_BLUE }}
              >
                {t("Go to Review Page")}
              </button>
            </div>
          </div>
        )}
      </footer>
      {refOpen && <ReferenceSheet onClose={() => setRefOpen(false)} />}
    </div>
  );
}

function NavGrid({ questions, answers, marked, current, onPick }: { questions: { id: string }[]; answers: Record<string, string>; marked: Set<string>; current: number; onPick: (i: number) => void }) {
  return (
    <div className="grid grid-cols-8 gap-2 sm:grid-cols-10">
      {questions.map((x, i) => (
        <button
          key={x.id}
          onClick={() => onPick(i)}
          className={cn(
            "relative flex h-10 items-center justify-center rounded-md border text-[14px] font-bold",
            answers[x.id] ? "border-[#6b3a12] bg-[#6b3a12] text-white" : "border-dashed border-[#2b1a0c] text-[#6b3a12]",
          )}
        >
          {i + 1}
          {marked.has(x.id) && <Bookmark size={13} className="absolute -top-1.5 -right-1.5 text-[#a82a22]" fill="currentColor" />}
          {i === current && <MapPin size={13} className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-ink" />}
        </button>
      ))}
    </div>
  );
}
