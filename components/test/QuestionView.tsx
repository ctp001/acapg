"use client";

import { Bookmark, BookmarkCheck, Flag } from "lucide-react";
import type { Question } from "@/lib/types";
import { normaliseGridIn } from "@/lib/content";
import { cn } from "@/components/ui/ui";
import { t } from "@/lib/i18n";

const LETTERS = ["A", "B", "C", "D"];

export function Passage({ text }: { text: string }) {
  return (
    <div className="passage text-[17px] leading-[1.75] text-ink">
      {text.split("\n").map((line, i) => (line.trim() ? <p key={i}>{line}</p> : null))}
    </div>
  );
}

export interface QuestionViewProps {
  q: Question;
  index: number;
  answer: string | undefined;
  onAnswer: (v: string) => void;
  marked: boolean;
  onToggleMark: () => void;
  saved: boolean;
  onToggleSave: () => void;
  eliminated: Set<number>;
  onToggleEliminate: (i: number) => void;
  eliminatorOn: boolean;
  onToggleEliminator: () => void;
  /** When set, shows correctness and explanation */
  reveal?: boolean;
}

export function QuestionView(p: QuestionViewProps) {
  const { q } = p;
  const correctIndex = q.type === "mcq" ? q.answer : -1;
  return (
    <div>
      <div className="flex items-center gap-2 border-b-2 border-dashed border-line bg-soft/60 px-1 py-1.5">
        <span className="flex h-8 min-w-8 items-center justify-center rounded bg-ink px-2 text-[15px] font-bold text-white">{p.index + 1}</span>
        <button onClick={p.onToggleMark} className={cn("flex items-center gap-1.5 rounded-md px-2 py-1 text-[14px] hover:bg-white", p.marked ? "font-bold text-bad" : "text-ink-2")}>
          <Flag size={16} fill={p.marked ? "currentColor" : "none"} /> {t("Mark for Review")}
        </button>
        <button onClick={p.onToggleSave} title={t("Save to your Saved list")} className={cn("flex items-center gap-1.5 rounded-md px-2 py-1 text-[14px] hover:bg-white", p.saved ? "font-bold text-navy" : "text-ink-2")}>
          {p.saved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />} {t(p.saved ? "Saved" : "Save")}
        </button>
        {q.type === "mcq" && (
          <button
            onClick={p.onToggleEliminator}
            title={t("Answer eliminator")}
            className={cn("ml-auto rounded-md border px-2 py-0.5 text-[13px] font-bold line-through", p.eliminatorOn ? "border-navy bg-navy text-white" : "border-ink-2 text-ink-2")}
          >
            ABC
          </button>
        )}
      </div>

      <div className="mt-5 text-[17px] leading-relaxed whitespace-pre-line">{q.prompt}</div>

      {q.type === "mcq" ? (
        <div className="mt-5 space-y-3">
          {q.choices.map((c, i) => {
            const selected = p.answer === String(i);
            const out = p.eliminated.has(i);
            const isRight = p.reveal && i === correctIndex;
            const isWrong = p.reveal && selected && i !== correctIndex;
            return (
              <div key={i} className="flex items-center gap-2">
                <button
                  disabled={p.reveal}
                  onClick={() => p.onAnswer(String(i))}
                  className={cn(
                    "flex min-h-[56px] flex-1 items-center gap-3 rounded-xl border-2 px-3 py-2 text-left text-[16px] transition-colors",
                    isRight
                      ? "border-good bg-good/10 ring-1 ring-good"
                      : isWrong
                        ? "border-bad bg-bad/5 ring-1 ring-bad"
                        : selected && !p.reveal
                          ? "border-rw bg-rw-bg ring-1 ring-rw"
                          : "border-[#dcc5c9] hover:border-ink-2",
                    out && !p.reveal && "opacity-45",
                  )}
                >
                  <span className={cn("flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-[14px] font-bold", isRight ? "border-good bg-good text-white" : isWrong ? "border-bad bg-bad text-white" : selected ? "border-rw bg-rw text-white" : "border-ink-2")}>{LETTERS[i]}</span>
                  <span className={cn(out && !p.reveal && "line-through")}>{c}</span>
                </button>
                {p.eliminatorOn && !p.reveal && (
                  <button onClick={() => p.onToggleEliminate(i)} className="w-12 text-[13px] font-bold text-ink-2 underline" aria-label={`Eliminate choice ${LETTERS[i]}`}>
                    {out ? t("Undo") : <span className="line-through">{LETTERS[i]}</span>}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="mt-5">
          <input
            value={p.answer ?? ""}
            disabled={p.reveal}
            onChange={(e) => p.onAnswer(e.target.value.slice(0, 6))}
            inputMode="decimal"
            className="h-14 w-48 rounded-xl border-2 border-[#dcc5c9] px-4 text-[20px] font-semibold outline-none focus:border-rw"
            placeholder=""
            aria-label={t("Your answer")}
          />
          <div className="mt-2 text-[14px] text-muted">
            {t("Answer preview:")} <span className="font-semibold text-ink">{p.answer ? (normaliseGridIn(p.answer) === null ? t("invalid entry") : p.answer) : "—"}</span>
          </div>
          <div className="mt-1 text-[12px] text-faint">{t("Enter up to 5 characters (6 for negatives). Fractions like 3/4 or decimals like .75 are accepted.")}</div>
          {p.reveal && <div className="mt-3 text-[15px]">{t("Correct answer:")} <span className="font-bold text-good">{q.answers[0]}</span></div>}
        </div>
      )}

      {p.reveal && (
        <div className="mt-6 rounded-xl bg-soft p-4 text-[15px] leading-relaxed">
          <div className="mb-1 font-bold">{t("Explanation")}</div>
          {q.explanation}
        </div>
      )}
    </div>
  );
}
