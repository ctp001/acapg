"use client";

import { Fragment, useEffect, type ReactNode } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { VI } from "./i18n-vi";

export type Lang = "vi" | "en";

/**
 * Interface language. Question content (passages, questions, explanations)
 * stays in English, like the real SAT; everything around it is translated.
 * Keys are the English strings, so untranslated text falls back to English.
 */
let current: Lang = "vi";

export function t(en: string, vars?: Record<string, string | number>): string {
  // nối thông tin bằng dấu phẩy, không dùng dấu chấm giữa "·"
  let s = (current === "vi" ? (VI[en] ?? en) : en).replaceAll(" · ", ", ");
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
  return s;
}

/** Translates module titles such as "Reading and Writing · Module 2 (Harder)". */
export function tModule(title: string): string {
  return title
    .replace("Reading and Writing", t("Reading & Writing"))
    .replace(/^Math/, t("Math"))
    .replace("Module 2 (Easier)", t("Module 2 (Easier)"))
    .replace("Module 2 (Harder)", t("Module 2 (Harder)"))
    .replaceAll(" · ", ", ");
}

/** "Practice Test 1 · Reading and Writing · Module 1" → "Đề thi thử 1, Đọc và Viết, Module 1". */
export function tTitle(title: string): string {
  // cả cụm đã có bản dịch (vd "US November · A") thì dùng luôn
  if (current === "vi" && VI[title]) return t(title);
  return title
    .split(" · ")
    .map((p) => {
      const m = /^Practice Test (\d+)$/.exec(p);
      return m ? t("Practice test {n}", { n: m[1] }) : tModule(t(p));
    })
    .join(", ");
}

export const useLang = create<{ lang: Lang; setLang: (l: Lang) => void }>()(
  persist((set) => ({ lang: "vi", setLang: (lang) => set({ lang }) }), { name: "acapg.lang" }),
);

/** Re-renders the whole app (keyed by language) so plain t() calls pick up the change. */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useLang((s) => s.lang);
  current = lang;
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return <Fragment key={lang}>{children}</Fragment>;
}

export function LanguageSwitch({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <div className={`inline-flex rounded-lg border border-line bg-soft p-0.5 text-[13px] font-bold ${className}`} role="group" aria-label="Language">
      {(["vi", "en"] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`h-7 rounded-md px-2.5 ${lang === l ? "bg-white text-navy shadow-sm" : "text-ink-2 hover:text-ink"}`}
          aria-pressed={lang === l}
        >
          {l === "vi" ? "Tiếng Việt" : "English"}
        </button>
      ))}
    </div>
  );
}
