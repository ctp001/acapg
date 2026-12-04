"use client";

import { Highlighter, X } from "lucide-react";
import { useRef, useState } from "react";
import { t } from "@/lib/i18n";
import { PassageTable, Underlined, parseBlocks } from "./rich";

export interface Highlight {
  p: number;
  start: number;
  end: number;
}

/** Splits one paragraph into plain and highlighted segments. */
function segments(text: string, ranges: Highlight[]) {
  const marks = new Array(text.length).fill(false);
  for (const r of ranges) for (let i = Math.max(0, r.start); i < Math.min(text.length, r.end); i++) marks[i] = true;
  const out: { text: string; on: boolean; start: number }[] = [];
  let i = 0;
  while (i < text.length) {
    const on = marks[i];
    let j = i;
    while (j < text.length && marks[j] === on) j++;
    out.push({ text: text.slice(i, j), on, start: i });
    i = j;
  }
  return out;
}

/**
 * Passage with Bluebook-style highlighting: select text, press "Highlight".
 * Click a highlight to remove it. Highlights are kept per question.
 */
export function HighlightPassage({ text, highlights, onChange, enabled }: { text: string; highlights: Highlight[]; onChange: (h: Highlight[]) => void; enabled: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [pending, setPending] = useState<{ h: Highlight; x: number; y: number } | null>(null);
  const blocks = parseBlocks(text);

  const onMouseUp = () => {
    if (!enabled) return;
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || !box.current) return setPending(null);
    const range = sel.getRangeAt(0);
    const pEl = (range.startContainer.parentElement as HTMLElement | null)?.closest("[data-p]");
    const pEnd = (range.endContainer.parentElement as HTMLElement | null)?.closest("[data-p]");
    if (!pEl || pEl !== pEnd || !box.current.contains(pEl)) return setPending(null);
    const p = Number(pEl.getAttribute("data-p"));
    const pre = document.createRange();
    pre.selectNodeContents(pEl);
    pre.setEnd(range.startContainer, range.startOffset);
    const start = pre.toString().length;
    const end = start + range.toString().length;
    if (end <= start) return setPending(null);
    const rect = range.getBoundingClientRect();
    const host = box.current.getBoundingClientRect();
    setPending({ h: { p, start, end }, x: rect.left - host.left + rect.width / 2, y: rect.top - host.top });
  };

  return (
    <div ref={box} className="relative" onMouseUp={onMouseUp}>
      <div className="passage text-[17px] leading-[1.75] text-[#1a1a1a]">
        {blocks.map((b, bi) => {
          if (b.kind === "table") return <PassageTable key={`t${bi}`} rows={b.rows} />;
          const pi = b.index;
          return (
            <p key={pi} data-p={pi}>
              {segments(b.text, highlights.filter((h) => h.p === pi)).map((s, si) =>
                s.on ? (
                  <mark
                    key={si}
                    title={t("Click to remove highlight")}
                    onClick={() => onChange(highlights.filter((h) => !(h.p === pi && h.start < s.start + s.text.length && h.end > s.start)))}
                    className="cursor-pointer rounded-[2px] bg-[#fde68a] text-inherit"
                  >
                    <Underlined text={s.text} under={b.under} offset={s.start} />
                  </mark>
                ) : (
                  <span key={si}><Underlined text={s.text} under={b.under} offset={s.start} /></span>
                ),
              )}
            </p>
          );
        })}
      </div>
      {pending && (
        <div className="absolute z-20 flex -translate-x-1/2 -translate-y-full items-center gap-1 rounded-lg bg-[#1a1a1a] p-1 shadow-lg" style={{ left: pending.x, top: pending.y - 6 }}>
          <button
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => {
              onChange([...highlights, pending.h]);
              setPending(null);
              window.getSelection()?.removeAllRanges();
            }}
            className="flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[13px] font-semibold text-white hover:bg-white/10"
          >
            <Highlighter size={14} /> {t("Highlight")}
          </button>
          <button onClick={() => setPending(null)} className="rounded-md p-1 text-white/70 hover:text-white" aria-label={t("Close")}>
            <X size={14} />
          </button>
        </div>
      )}
    </div>
  );
}
