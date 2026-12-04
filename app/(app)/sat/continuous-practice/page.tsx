"use client";

import { Flame, Infinity as InfinityIcon } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import type { Question, Section } from "@/lib/types";
import { QUESTIONS, isCorrect } from "@/lib/content";
import { useAuth } from "@/lib/data/auth";
import { useUserData } from "@/lib/data/store";
import { Figure, Passage, QuestionView } from "@/components/test/QuestionView";
import { Button, Card, PageTitle, Segmented } from "@/components/ui/ui";
import { t } from "@/lib/i18n";

function pick(pool: Question[], seen: Set<string>): Question {
  const fresh = pool.filter((q) => !seen.has(q.id));
  const from = fresh.length ? fresh : pool;
  return from[Math.floor(Math.random() * from.length)];
}

export default function ContinuousPage() {
  const { profile } = useAuth();
  const { saved, toggleSaved, addAttempt } = useUserData();
  const [filter, setFilter] = useState<"all" | Section>("all");
  const pool = useMemo(() => (filter === "all" ? QUESTIONS : QUESTIONS.filter((q) => q.section === filter)), [filter]);
  const [seen, setSeen] = useState<Set<string>>(new Set());
  const [q, setQ] = useState<Question>(() => pick(QUESTIONS, new Set()));
  const [answer, setAnswer] = useState<string>("");
  const [checked, setChecked] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [times, setTimes] = useState<Record<string, number>>({});
  const [streak, setStreak] = useState(0);
  const [elim, setElim] = useState<Set<number>>(new Set());
  const [elimOn, setElimOn] = useState(false);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const started = useRef(new Date().toISOString());
  const qStart = useRef(Date.now());

  const count = Object.keys(answers).length;
  const correct = Object.entries(answers).filter(([id, a]) => isCorrect(QUESTIONS.find((x) => x.id === id)!, a)).length;

  const check = () => {
    const ok = isCorrect(q, answer);
    setChecked(true);
    setAnswers((a) => ({ ...a, [q.id]: answer }));
    setTimes((t) => ({ ...t, [q.id]: Math.round((Date.now() - qStart.current) / 1000) }));
    setStreak((s) => (ok ? s + 1 : 0));
  };
  const next = (p = pool) => {
    const s = new Set(seen).add(q.id);
    setSeen(s);
    setQ(pick(p, s));
    setAnswer("");
    setChecked(false);
    setElim(new Set());
    qStart.current = Date.now();
  };
  const end = async () => {
    if (!count || !profile) return;
    const ids = Object.keys(answers);
    await addAttempt({
      id: crypto.randomUUID(), userId: profile.id, kind: "continuous", refId: "continuous", title: "Continuous practice",
      startedAt: started.current, completedAt: new Date().toISOString(), questionIds: ids, answers, times, modules: [],
      correct, total: count, rwScore: null, mathScore: null, totalScore: null,
    });
    setSavedMsg(t("Session saved: {c}/{t} correct.", { c: correct, t: count }));
    setAnswers({});
    setTimes({});
    setSeen(new Set());
    started.current = new Date().toISOString();
  };

  return (
    <div>
      <PageTitle
        title={t("Continuous practice")}
        subtitle={t("One question at a time, mixed across every domain. End the session to save your progress.")}
        icon={<InfinityIcon size={22} />}
        actions={<Segmented value={filter} onChange={(v) => { setFilter(v); const p = v === "all" ? QUESTIONS : QUESTIONS.filter((x) => x.section === v); next(p); }} options={[{ value: "all", label: "Mixed" }, { value: "rw", label: "Reading & Writing" }, { value: "math", label: "Math" }]} />}
      />
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="rounded-xl bg-soft px-4 py-2 text-[14px]">{t("{c}/{t} correct this session", { c: correct, t: count })}</div>
        <div className="flex items-center gap-1.5 rounded-xl bg-warn/10 px-4 py-2 text-[14px] text-warn"><Flame size={16} /> {t("Streak {n}", { n: streak })}</div>
        <Button variant="secondary" className="ml-auto" disabled={!count} onClick={() => void end()}>{t("End & save session")}</Button>
      </div>
      {savedMsg && <div className="mb-4 rounded-xl bg-good/10 px-4 py-3 text-[14px] text-good">{savedMsg}</div>}
      <Card className="p-6 sm:p-8">
        {q.image && <Figure src={q.image} />}
        {q.passage && <div className="mb-6 rounded-xl bg-[#fffafa] p-5 ring-1 ring-line"><Passage text={q.passage} /></div>}
        <QuestionView
          q={q}
          index={count - (checked ? 1 : 0)}
          answer={answer}
          onAnswer={setAnswer}
          marked={false}
          onToggleMark={() => undefined}
          saved={saved.has(q.id)}
          onToggleSave={() => void toggleSaved(q.id)}
          eliminated={elim}
          onToggleEliminate={(i) => setElim((e) => { const s = new Set(e); if (s.has(i)) s.delete(i); else s.add(i); return s; })}
          eliminatorOn={elimOn}
          onToggleEliminator={() => setElimOn((o) => !o)}
          reveal={checked}
        />
        <div className="mt-6 flex gap-2">
          {!checked ? <Button disabled={!answer} onClick={check}>{t("Check answer")}</Button> : <Button onClick={() => next()}>{t("Next question")}</Button>}
          {!checked && <Button variant="ghost" onClick={() => next()}>{t("Skip")}</Button>}
        </div>
      </Card>
    </div>
  );
}
