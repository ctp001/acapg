"use client";

import { ChevronDown, ChevronUp, Clock, Eye, EyeOff, Flag, Loader2, MapPin, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Attempt, ModuleResult } from "@/lib/types";
import type { SessionSpec } from "@/lib/session";
import { PRACTICE_TESTS, isCorrect, questionsFor } from "@/lib/content";
import { chooseRoute, scoreFullTest } from "@/lib/scoring/score";
import { useAuth } from "@/lib/data/auth";
import { useUserData } from "@/lib/data/store";
import { Button, cn } from "@/components/ui/ui";
import { Passage, QuestionView } from "./QuestionView";
import { ReferenceSheet } from "./ReferenceSheet";
import { t, tModule } from "@/lib/i18n";

type Phase = "intro" | "question" | "review" | "break" | "saving";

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
    return <div className="flex h-dvh items-center justify-center gap-2 text-muted"><Loader2 className="animate-spin" /> {t("Scoring and saving your results…")}</div>;
  }

  if (phase === "intro" || phase === "break") {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-[#fdf6f6] p-6">
        <div className="w-full max-w-xl rounded-3xl border border-line bg-white p-8 shadow-sm">
          {phase === "break" && <div className="mb-3 inline-flex rounded-full bg-good/10 px-3 py-1 text-[13px] font-bold text-good">{t("Section complete — take a short break if you need one")}</div>}
          <div className="text-[13px] font-bold tracking-wider text-muted uppercase">{spec.title}</div>
          <h1 className="mt-2 text-[28px] font-bold">{displayTitle}</h1>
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
    );
  }

  const answeredCount = questions.filter((x) => answers[x.id]).length;

  return (
    <div className="flex h-dvh flex-col bg-white">
      {/* Header */}
      <header className="relative flex h-[72px] shrink-0 items-center border-b-2 border-dashed border-line px-5">
        <div className="min-w-0">
          <div className="truncate text-[17px] font-bold">{displayTitle}</div>
          <button onClick={() => setDirectionsOpen((o) => !o)} className="flex items-center gap-1 text-[14px] text-ink-2">{t("Directions")} {directionsOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}</button>
        </div>
        <div className="absolute left-1/2 flex -translate-x-1/2 flex-col items-center">
          {!timerHidden ? (
            <span className={cn("tabular text-[20px] font-bold", lowTime && "text-bad")}>{String(mm).padStart(2, "0")}:{String(ss).padStart(2, "0")}</span>
          ) : (
            <Clock size={20} />
          )}
          <button onClick={() => setTimerHidden((h) => !h)} className="flex items-center gap-1 rounded-full border border-line px-2.5 text-[12px] text-ink-2">
            {timerHidden ? <><Eye size={12} /> {t("Show")}</> : <><EyeOff size={12} /> {t("Hide")}</>}
          </button>
        </div>
        <div className="ml-auto flex items-center gap-2">
          {mod.section === "math" && <Button variant="secondary" className="h-9" onClick={() => setRefOpen(true)}>{t("Reference")}</Button>}
          <Button
            variant="ghost"
            className="h-9"
            onClick={() => {
              if (confirm(t("Leave this session? Your progress in this session will not be saved."))) router.push("/sat/");
            }}
          >
            <X size={16} /> {t("Exit")}
          </Button>
        </div>
        {directionsOpen && (
          <div className="absolute top-[72px] left-5 z-30 max-w-lg rounded-xl border border-line bg-white p-4 text-[14px] leading-relaxed shadow-xl">
            {mod.section === "rw"
              ? "The questions in this section address a number of important reading and writing skills. Each question includes one or more passages, which may include a table or graph. Read each passage and question carefully, and then choose the best answer to the question based on the passage(s)."
              : "The questions in this section address a number of important math skills. Unless otherwise indicated, all variables and expressions represent real numbers, figures are drawn to scale, and all figures lie in a plane. For student-produced responses, enter only one answer; fractions and decimals are both accepted."}
          </div>
        )}
      </header>

      {/* Body */}
      <div className="min-h-0 flex-1 overflow-hidden">
        {phase === "review" ? (
          <div className="scroll-thin h-full overflow-y-auto">
            <div className="mx-auto max-w-3xl px-6 py-10 text-center">
              <h2 className="text-[28px] font-bold">{t("Check Your Work")}</h2>
              <p className="mt-2 text-[15px] text-ink-2">{t("On test day, you won’t be able to move on to the next module until time expires. For these practice questions, you can click Next when you’re ready to move on.")}</p>
              <div className="mt-8 rounded-2xl border border-line p-6 text-left">
                <div className="mb-4 flex flex-wrap items-center gap-5 text-[14px]">
                  <span className="font-bold">{displayTitle}</span>
                  <span className="flex items-center gap-1.5 text-ink-2"><MapPin size={14} /> {t("Current")}</span>
                  <span className="flex items-center gap-1.5 text-ink-2"><span className="h-3.5 w-3.5 rounded border border-dashed border-ink-2" /> {t("Unanswered")}</span>
                  <span className="flex items-center gap-1.5 text-ink-2"><Flag size={14} className="text-bad" fill="currentColor" /> {t("For Review")}</span>
                </div>
                <NavGrid questions={questions} answers={answers} marked={marked} current={-1} onPick={go} />
              </div>
            </div>
          </div>
        ) : (
          <div className={cn("grid h-full", mod.section === "rw" && q.passage ? "lg:grid-cols-2" : "grid-cols-1")}>
            {mod.section === "rw" && q.passage && (
              <div className="scroll-thin overflow-y-auto border-r-4 border-soft px-8 py-8 lg:px-12">
                <Passage text={q.passage} />
              </div>
            )}
            <div className="scroll-thin overflow-y-auto px-6 py-8 lg:px-12">
              <div className={cn(mod.section === "math" || !q.passage ? "mx-auto max-w-3xl" : "")}>
                {mod.section === "math" && q.passage && <div className="mb-5"><Passage text={q.passage} /></div>}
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
                  <Button className="mt-6" disabled={!answers[q.id]} onClick={() => setChecked((c) => new Set(c).add(q.id))}>{t("Check answer")}</Button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="relative flex h-[72px] shrink-0 items-center border-t-2 border-dashed border-line px-5">
        <span className="hidden text-[15px] font-semibold sm:block">{profile?.fullName}</span>
        <button
          onClick={() => setNavOpen((o) => !o)}
          className="absolute left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-lg bg-ink px-4 py-2 text-[14px] font-bold text-white"
        >
          {phase === "review" ? t("Review") : t("Question {i} of {n}", { i: qIdx + 1, n: questions.length })} <ChevronUp size={16} className={cn("transition-transform", !navOpen && "rotate-180")} />
        </button>
        <div className="ml-auto flex gap-2">
          {(phase === "review" || qIdx > 0) && (
            <Button variant="secondary" className="rounded-full px-6" onClick={() => (phase === "review" ? go(questions.length - 1) : go(qIdx - 1))}>{t("Back")}</Button>
          )}
          {phase === "review" ? (
            <Button className="rounded-full px-6" onClick={() => void finishModule()}>
              {t(moduleIdx + 1 < plan.length ? "Submit module" : "Finish")}
            </Button>
          ) : (
            <Button className="rounded-full px-6" onClick={() => (qIdx + 1 < questions.length ? go(qIdx + 1) : (flushTime(), setPhase("review")))}>{t("Next")}</Button>
          )}
        </div>
        {navOpen && (
          <div className="absolute bottom-[80px] left-1/2 z-40 w-[min(560px,92vw)] -translate-x-1/2 rounded-2xl border border-line bg-white p-5 shadow-2xl">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-bold">{displayTitle}</span>
              <span className="text-[13px] text-muted">{t("{a}/{n} answered", { a: answeredCount, n: questions.length })}</span>
            </div>
            <NavGrid questions={questions} answers={answers} marked={marked} current={phase === "review" ? -1 : qIdx} onPick={go} />
            <div className="mt-4 text-center">
              <button onClick={() => { flushTime(); setPhase("review"); setNavOpen(false); }} className="rounded-full border border-navy px-5 py-1.5 text-[14px] font-bold text-navy hover:bg-soft">{t("Go to Review Page")}</button>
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
            answers[x.id] ? "border-rw bg-rw text-white" : "border-dashed border-ink-2 text-rw",
          )}
        >
          {i + 1}
          {marked.has(x.id) && <Flag size={12} className="absolute -top-1.5 -right-1.5 text-bad" fill="currentColor" />}
          {i === current && <MapPin size={13} className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-ink" />}
        </button>
      ))}
    </div>
  );
}
