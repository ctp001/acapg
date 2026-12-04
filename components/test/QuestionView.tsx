"use client";

import { Bookmark } from "lucide-react";
import type { Question } from "@/lib/types";
import { normaliseGridIn } from "@/lib/content";
import { t } from "@/lib/i18n";
import { cn } from "@/components/ui/ui";
import { PassageTable, Underlined, parseBlocks } from "./rich";
export { Figure } from "./rich";

const LETTERS = ["A", "B", "C", "D"];
/** College Board–style accent used inside the test interface */
export const CB_BLUE = "#324dc7";

export function Passage({ text }: { text: string }) {
  return (
    <div className="passage text-[17px] leading-[1.75] text-[#1a1a1a]">
      {parseBlocks(text).map((b, i) =>
        b.kind === "table" ? <PassageTable key={i} rows={b.rows} /> : <p key={i}><Underlined text={b.text} under={b.under} /></p>,
      )}
    </div>
  );
}

/** Long black dashes used by Bluebook to separate the header, body and footer. */
export function DashedRule({ className }: { className?: string }) {
  return <div className={cn("h-[3px] w-full", className)} style={{ backgroundImage: "repeating-linear-gradient(90deg,#1a1a1a 0 22px,transparent 22px 30px)" }} />;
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
      {/* Question bar */}
      <div className="flex items-stretch bg-[#f0f0f0]">
        <span className="flex w-10 items-center justify-center bg-[#1a1a1a] text-[17px] font-bold text-white">{p.index + 1}</span>
        <button onClick={p.onToggleMark} className={cn("flex items-center gap-2 px-4 py-2.5 text-[16px]", p.marked ? "font-semibold text-[#c13145]" : "text-[#1a1a1a]")}>
          <Bookmark size={20} strokeWidth={1.8} fill={p.marked ? "currentColor" : "none"} /> {t("Mark for Review")}
        </button>
        <button onClick={p.onToggleSave} title={t("Save to your Saved list")} className={cn("flex items-center px-2 text-[13px] underline-offset-2 hover:underline", p.saved ? "font-semibold text-[#c13145]" : "text-[#555]")}>
          {t(p.saved ? "Saved" : "Save")}
        </button>
        {q.type === "mcq" && (
          <button
            onClick={p.onToggleEliminator}
            title={t("Answer eliminator")}
            className="my-1.5 mr-2 ml-auto flex h-9 w-11 items-center justify-center rounded-md border text-[13px] font-bold line-through"
            style={p.eliminatorOn ? { background: CB_BLUE, borderColor: CB_BLUE, color: "#fff" } : { borderColor: "#1a1a1a", color: "#1a1a1a" }}
          >
            ABC
          </button>
        )}
      </div>
      <DashedRule className="opacity-90" />

      <div className="mt-7 text-[18px] leading-relaxed whitespace-pre-line text-[#1a1a1a]">{q.prompt}</div>

      {q.type === "mcq" ? (
        <div className="mt-7 space-y-4">
          {q.choices.map((c, i) => {
            const selected = p.answer === String(i);
            const out = p.eliminated.has(i) && !p.reveal;
            const isRight = !!p.reveal && i === correctIndex;
            const isWrong = !!p.reveal && selected && i !== correctIndex;
            const border = isRight ? "#1c9a62" : isWrong ? "#d64545" : selected ? CB_BLUE : "#9b9b9b";
            return (
              <div key={i} className="flex items-center gap-4">
                <button
                  disabled={p.reveal}
                  onClick={() => p.onAnswer(String(i))}
                  className={cn("relative flex min-h-[64px] flex-1 items-center gap-4 rounded-[10px] bg-white px-4 py-3 text-left text-[18px] text-[#1a1a1a]", out && "opacity-50")}
                  style={{ boxShadow: `inset 0 0 0 ${selected || isRight || isWrong ? 3 : 1.5}px ${border}` }}
                >
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-[1.5px] text-[15px] font-semibold"
                    style={selected || isRight || isWrong ? { background: border, borderColor: border, color: "#fff" } : { borderColor: "#1a1a1a" }}
                  >
                    {LETTERS[i]}
                  </span>
                  <span className={cn(out && "line-through")}>{c}</span>
                  {out && <span className="pointer-events-none absolute inset-x-2 top-1/2 h-[2px] bg-[#1a1a1a]" />}
                </button>
                {p.eliminatorOn && !p.reveal && (
                  <button onClick={() => p.onToggleEliminate(i)} className="w-12 text-center" aria-label={`${t("Answer eliminator")} ${LETTERS[i]}`}>
                    {p.eliminated.has(i) ? (
                      <span className="text-[14px] font-semibold underline">{t("Undo")}</span>
                    ) : (
                      <span className="relative inline-flex h-7 w-7 items-center justify-center rounded-full border-[1.5px] border-[#1a1a1a] text-[13px] font-semibold">
                        {LETTERS[i]}
                        <span className="absolute inset-x-[-5px] top-1/2 h-[1.5px] bg-[#1a1a1a]" />
                      </span>
                    )}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="mt-7">
          <input
            value={p.answer ?? ""}
            disabled={p.reveal}
            onChange={(e) => p.onAnswer(e.target.value.slice(0, 6))}
            inputMode="decimal"
            className="h-14 w-52 rounded-lg border-[1.5px] border-[#1a1a1a] px-4 text-[20px] outline-none focus:border-[3px]"
            style={{ borderColor: p.answer ? CB_BLUE : undefined }}
            aria-label={t("Your answer")}
          />
          <div className="mt-3 text-[16px] text-[#1a1a1a]">
            {t("Answer preview:")} <span className="font-semibold">{p.answer ? (normaliseGridIn(p.answer) === null ? t("invalid entry") : p.answer) : ""}</span>
          </div>
          <div className="mt-2 max-w-md text-[13px] text-[#555]">{t("Enter up to 5 characters (6 for negatives). Fractions like 3/4 or decimals like .75 are accepted.")}</div>
          {p.reveal && <div className="mt-3 text-[16px]">{t("Correct answer:")} <span className="font-bold text-[#1c9a62]">{q.answers[0]}</span></div>}
        </div>
      )}

      {p.reveal && (
        <div className="mt-7 rounded-xl bg-[#f4f4f6] p-4 text-[16px] leading-relaxed">
          <div className="mb-1 font-bold">{t("Explanation")}</div>
          {q.explanation}
        </div>
      )}
    </div>
  );
}
