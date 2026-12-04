"use client";

import { BookA, RotateCcw, Shuffle } from "lucide-react";
import { useMemo, useState } from "react";
import type { VocabStatus } from "@/lib/types";
import { VOCAB } from "@/lib/content/vocab";
import { useUserData } from "@/lib/data/store";
import { Button, Card, PageTitle, Pill, ProgressBar, Segmented, cn } from "@/components/ui/ui";

export default function VocabularyPage() {
  const { vocab, setVocab } = useUserData();
  const [mode, setMode] = useState<"cards" | "quiz" | "list">("cards");
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [order, setOrder] = useState(() => VOCAB.map((_, k) => k));
  const statusOf = (w: string): VocabStatus => vocab[w] ?? "new";
  const mastered = VOCAB.filter((w) => statusOf(w.word) === "mastered").length;
  const learning = VOCAB.filter((w) => statusOf(w.word) === "learning").length;

  // Quiz
  const [qi, setQi] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState({ c: 0, t: 0 });
  const quiz = useMemo(() => {
    const target = VOCAB[order[qi % order.length]];
    const others = VOCAB.filter((w) => w.word !== target.word).sort(() => Math.random() - 0.5).slice(0, 3);
    const opts = [...others, target].sort(() => Math.random() - 0.5);
    return { target, opts, answer: opts.indexOf(target) };
  }, [qi, order]);

  const card = VOCAB[order[i % order.length]];
  const mark = (s: VocabStatus) => {
    void setVocab(card.word, s);
    setFlipped(false);
    setI((x) => x + 1);
  };

  return (
    <div>
      <PageTitle title="Vocabulary" subtitle={`${VOCAB.length} high-utility words for Words in Context questions.`} icon={<BookA size={22} />} actions={<Segmented value={mode} onChange={setMode} options={[{ value: "cards", label: "Flashcards" }, { value: "quiz", label: "Quiz" }, { value: "list", label: "Word list" }]} />} />
      <Card className="mb-6 p-5">
        <div className="mb-2 flex justify-between text-[14px]"><span><b>{mastered}</b> mastered · <b>{learning}</b> learning</span><span className="text-muted">{VOCAB.length - mastered - learning} new</span></div>
        <ProgressBar value={mastered / VOCAB.length} tone="good" />
      </Card>

      {mode === "cards" && (
        <div className="mx-auto max-w-xl">
          <button onClick={() => setFlipped((f) => !f)} className="flex h-72 w-full flex-col items-center justify-center rounded-3xl border border-line bg-white p-8 text-center shadow-sm transition hover:shadow-md">
            {!flipped ? (
              <>
                <div className="text-[36px] font-bold">{card.word}</div>
                <div className="mt-1 text-[15px] text-muted italic">{card.pos}</div>
                <div className="mt-6 text-[13px] text-faint">Click to reveal</div>
              </>
            ) : (
              <>
                <div className="text-[20px] font-bold">{card.definition}</div>
                <div className="mt-4 text-[15px] text-ink-2 italic">“{card.example}”</div>
              </>
            )}
          </button>
          <div className="mt-2 text-center text-[13px] text-muted">Card {(i % order.length) + 1} of {order.length} · status: {statusOf(card.word)}</div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            <Button variant="secondary" onClick={() => mark("new")}>Don’t know</Button>
            <Button variant="secondary" onClick={() => mark("learning")}>Learning</Button>
            <Button onClick={() => mark("mastered")}>Know it</Button>
          </div>
          <div className="mt-3 flex justify-center gap-2">
            <Button variant="ghost" onClick={() => { setOrder((o) => [...o].sort(() => Math.random() - 0.5)); setI(0); setFlipped(false); }}><Shuffle size={15} /> Shuffle</Button>
            <Button variant="ghost" onClick={() => { setI(0); setFlipped(false); }}><RotateCcw size={15} /> Restart</Button>
          </div>
        </div>
      )}

      {mode === "quiz" && (
        <Card className="mx-auto max-w-xl p-6">
          <div className="text-[13px] text-muted">Score {score.c}/{score.t}</div>
          <div className="mt-3 text-[15px] text-ink-2">Which word means:</div>
          <div className="mt-1 text-[21px] font-bold">“{quiz.target.definition}”</div>
          <div className="mt-5 space-y-2">
            {quiz.opts.map((o, k) => (
              <button
                key={o.word}
                disabled={picked !== null}
                onClick={() => {
                  setPicked(k);
                  const ok = k === quiz.answer;
                  setScore((s) => ({ c: s.c + (ok ? 1 : 0), t: s.t + 1 }));
                  void setVocab(quiz.target.word, ok ? (statusOf(quiz.target.word) === "learning" ? "mastered" : "learning") : "learning");
                }}
                className={cn("block w-full rounded-xl border-2 px-4 py-3 text-left text-[16px] font-semibold", picked === null ? "border-line hover:border-ink-2" : k === quiz.answer ? "border-good bg-good/10" : k === picked ? "border-bad bg-bad/5" : "border-line opacity-60")}
              >
                {o.word}
              </button>
            ))}
          </div>
          {picked !== null && (
            <div className="mt-4">
              <div className="rounded-xl bg-soft p-3 text-[14px] italic">“{quiz.target.example}”</div>
              <Button className="mt-3" onClick={() => { setPicked(null); setQi((x) => x + 1); }}>Next word</Button>
            </div>
          )}
        </Card>
      )}

      {mode === "list" && (
        <Card className="divide-y divide-line">
          {VOCAB.map((w) => (
            <div id={w.word} key={w.word} className="flex flex-wrap items-center gap-3 px-5 py-3">
              <div className="w-40"><div className="font-bold">{w.word}</div><div className="text-[12px] text-muted italic">{w.pos}</div></div>
              <div className="min-w-0 flex-1 text-[14px] text-ink-2">{w.definition}</div>
              <Pill tone={statusOf(w.word) === "mastered" ? "good" : statusOf(w.word) === "learning" ? "warn" : "neutral"}>{statusOf(w.word)}</Pill>
            </div>
          ))}
        </Card>
      )}
    </div>
  );
}
