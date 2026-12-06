"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, type ReactNode } from "react";
import { Loader2, Printer, X } from "lucide-react";
import type { Question } from "@/lib/types";
import { DOMAINS, LISTED_MODULES, PRACTICE_TESTS, QUESTIONS, questionsFor } from "@/lib/content";
import { COURSE, GUIDES } from "@/lib/content/learn";
import { REFERENCE_SHEETS, VOCAB_SETS } from "@/lib/content/library";
import { VOCAB } from "@/lib/content/vocab";
import { PassageTable, Underlined, parseBlocks } from "@/components/test/rich";
import { Logo } from "@/components/ui/ui";
import { useAuth } from "@/lib/data/auth";
import { BRAND } from "@/lib/brand";
import { t, tModule } from "@/lib/i18n";

const LETTERS = ["A", "B", "C", "D"];
const DIFF_ORDER = { easy: 0, medium: 1, hard: 2 } as const;

interface Part { heading: string; questions: Question[] }
interface Doc { title: string; subtitle?: string; parts?: Part[]; body?: ReactNode; worksheet?: boolean }

function answerOf(q: Question): string {
  return q.type === "mcq" ? LETTERS[q.answer] : q.answers.join("  or  ");
}

function PrintPassage({ text }: { text: string }) {
  return (
    <div className="mb-2 text-[12.5px] leading-[1.6]">
      {parseBlocks(text).map((b, i) => (b.kind === "table" ? <PassageTable key={i} rows={b.rows} /> : <p key={i} className="mb-1.5"><Underlined text={b.text} under={b.under} /></p>))}
    </div>
  );
}

function PrintQuestion({ q, n }: { q: Question; n: number }) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return (
    <div className="mb-5 break-inside-avoid border-b border-dashed border-[#ccc] pb-4">
      <div className="mb-1.5 flex items-center gap-2">
        <span className="flex h-6 min-w-6 items-center justify-center bg-black px-1.5 text-[12px] font-bold text-white">{n}</span>
      </div>
      {q.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`${base}/${q.image.replace(/^\//, "")}`} alt="" className="my-2 max-h-[260px] w-auto max-w-full" />
      )}
      {q.passage && <PrintPassage text={q.passage} />}
      <p className="mb-2 text-[12.5px] leading-[1.55] font-medium whitespace-pre-line">{q.prompt}</p>
      {q.type === "mcq" ? (
        <div className="space-y-1">
          {q.choices.map((c, i) => (
            <div key={i} className="flex gap-2 text-[12.5px] leading-[1.5]"><span className="font-bold">{LETTERS[i]})</span><span className="whitespace-pre-line">{c}</span></div>
          ))}
        </div>
      ) : (
        <div className="mt-1 flex items-center gap-2 text-[12px] text-[#555]">{t("Answer:")} <span className="inline-block h-7 w-40 border border-[#999]" /></div>
      )}
    </div>
  );
}

function AnswerKey({ parts, full }: { parts: Part[]; full: boolean }) {
  return (
    <div className={full ? "" : "break-before-page pt-2"}>
      <h2 className="mb-3 text-[18px] font-bold">{t("Answer key")}</h2>
      {parts.map((p) => (
        <div key={p.heading} className="mb-5">
          <h3 className="mb-2 text-[13px] font-bold tracking-wide uppercase">{p.heading}</h3>
          {full ? (
            <div className="space-y-2.5">
              {p.questions.map((q, i) => (
                <div key={q.id} className="break-inside-avoid text-[12px] leading-[1.55]">
                  <span className="font-bold">{i + 1}. {answerOf(q)}</span>
                  <span className="ml-2 text-[11px] text-[#666]">{q.skill} · {t(q.difficulty[0].toUpperCase() + q.difficulty.slice(1))}</span>
                  <p className="mt-0.5 text-[#333]">{q.explanation}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-6 gap-x-4 gap-y-1 text-[12px] sm:grid-cols-9">
              {p.questions.map((q, i) => <div key={q.id}><span className="font-bold">{i + 1}.</span> {answerOf(q)}</div>)}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function resolve(p: URLSearchParams): Doc | null {
  const test = p.get("test"), mod = p.get("module"), domain = p.get("domain"), vocab = p.get("vocab"), ref = p.get("ref"), unit = p.get("unit"), guide = p.get("guide");
  if (test) {
    const pt = PRACTICE_TESTS.find((x) => x.id === test);
    if (!pt) return null;
    const mods = LISTED_MODULES.filter((m) => m.testId === test && m.stage !== "m2-easier");
    return { title: `${t(pt.title)} · ${t("Full test")}`, subtitle: t(pt.description), worksheet: true, parts: mods.map((m) => ({ heading: tModule(m.title), questions: questionsFor(m.questionIds) })) };
  }
  if (mod) {
    const m = LISTED_MODULES.find((x) => x.id === mod);
    if (!m) return null;
    return { title: `${t(m.testTitle)} · ${tModule(m.title)}`, subtitle: t("{n} questions · {m} min", { n: m.questionIds.length, m: m.minutes }), worksheet: true, parts: [{ heading: tModule(m.title), questions: questionsFor(m.questionIds) }] };
  }
  if (domain) {
    const d = DOMAINS.find((x) => x.id === domain);
    if (!d) return null;
    const qs = QUESTIONS.map((q, i) => ({ q, i })).filter(({ q }) => q.domain === domain).sort((a, b) => DIFF_ORDER[a.q.difficulty] - DIFF_ORDER[b.q.difficulty] || a.i - b.i).slice(0, 30).map(({ q }) => q);
    return { title: `${d.label} · ${t("Problem set")}`, subtitle: t("{n} questions, easiest first", { n: qs.length }), worksheet: true, parts: [{ heading: d.label, questions: qs }] };
  }
  if (vocab) {
    const set = vocab === "all" ? { label: t("all words"), words: [...VOCAB].sort((a, b) => a.word.localeCompare(b.word)) } : VOCAB_SETS.find((s) => String(s.id) === vocab);
    if (!set) return null;
    return {
      title: `${t("SAT vocabulary")} · ${set.label}`, subtitle: t("{n} words", { n: set.words.length }),
      body: (
        <table className="w-full border-collapse text-[12px]">
          <tbody>
            {set.words.map((w) => (
              <tr key={w.word} className="break-inside-avoid border-b border-[#ddd] align-top">
                <td className="w-[26%] py-2 pr-3"><div className="text-[14px] font-bold">{w.word}</div><div className="text-[11px] text-[#666] italic">{w.pos}</div></td>
                <td className="py-2"><div className="font-medium">{w.definition}</div><div className="mt-0.5 text-[#555] italic">{w.example}</div></td>
              </tr>
            ))}
          </tbody>
        </table>
      ),
    };
  }
  if (ref) {
    const r = REFERENCE_SHEETS.find((x) => x.id === ref);
    if (!r) return null;
    return {
      title: r.title, subtitle: r.subtitle,
      body: (
        <div className="columns-1 gap-8 sm:columns-2">
          {r.groups.map((g) => (
            <div key={g.heading} className="mb-5 break-inside-avoid">
              <h3 className="mb-1.5 border-b-2 border-black pb-1 text-[13px] font-bold tracking-wide uppercase">{g.heading}</h3>
              {g.rows.map((row) => (
                <div key={row.term} className="border-b border-[#e5e5e5] py-1.5 text-[12px] leading-snug">
                  <div className="font-semibold">{row.term}</div>
                  <div className="text-[#333]">{row.detail}</div>
                </div>
              ))}
            </div>
          ))}
        </div>
      ),
    };
  }
  if (unit) {
    const u = COURSE.find((x) => x.id === unit);
    if (!u) return null;
    return {
      title: u.title, subtitle: t(u.section === "rw" ? "Reading & Writing" : "Math"),
      body: u.lessons.map((l, i) => (
        <section key={l.id} className="mb-6 break-inside-avoid">
          <h2 className="mb-2 text-[16px] font-bold">{i + 1}. {l.title}</h2>
          {l.body.map((para, k) => <p key={k} className="mb-2 text-[13px] leading-relaxed">{para}</p>)}
        </section>
      )),
    };
  }
  if (guide) {
    const g = GUIDES.find((x) => x.id === guide);
    if (!g) return null;
    return {
      title: g.title, subtitle: g.summary,
      body: g.sections.map((s) => (
        <section key={s.heading} className="mb-6 break-inside-avoid">
          <h2 className="mb-2 text-[16px] font-bold">{s.heading}</h2>
          {s.paragraphs.map((para, k) => <p key={k} className="mb-2 text-[13px] leading-relaxed">{para}</p>)}
        </section>
      )),
    };
  }
  return null;
}

function PrintInner() {
  const params = useSearchParams();
  const router = useRouter();
  const { loading, profile } = useAuth();
  useEffect(() => {
    if (!loading && !profile) router.replace(`/login/?next=${encodeURIComponent(`/print/?${params.toString()}`)}`);
  }, [loading, profile, router, params]);

  const doc = useMemo(() => resolve(params), [params]);
  const keyOnly = params.get("key") === "1";
  useEffect(() => {
    if (doc) document.title = `${doc.title}${keyOnly ? ` · ${t("Answer key")}` : ""} · ${BRAND.name}`;
  }, [doc, keyOnly]);

  if (loading || !profile) return <div className="flex h-screen items-center justify-center"><Loader2 className="animate-spin text-muted" /></div>;
  if (!doc) return <div className="p-10 text-center text-[15px] text-muted">{t("This document could not be found.")}</div>;

  let n = 0;
  return (
    <div className="min-h-screen bg-[#e9e9ec] print:bg-white">
      <div className="sticky top-0 z-10 flex items-center gap-3 border-b border-black/10 bg-white/90 px-5 py-3 backdrop-blur print:hidden">
        <Logo size={26} />
        <div className="min-w-0 flex-1 truncate text-[14px] font-semibold">{doc.title}{keyOnly && ` · ${t("Answer key")}`}</div>
        <button onClick={() => window.print()} className="inline-flex h-9 items-center gap-2 rounded-lg bg-navy px-4 text-[13px] font-semibold text-white hover:bg-navy-2"><Printer size={15} /> {t("Print / Save as PDF")}</button>
        <button onClick={() => (history.length > 1 ? history.back() : window.close())} className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-ink-2 hover:bg-soft" aria-label={t("Close")}><X size={18} /></button>
      </div>

      <article className="mx-auto my-6 w-full max-w-[820px] bg-white px-10 py-10 text-[#111] shadow-sm print:my-0 print:max-w-none print:px-0 print:py-0 print:shadow-none">
        <header className="mb-6 border-b-2 border-black pb-3">
          <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-[#444]"><Logo size={18} /> {BRAND.name} · {BRAND.org}</div>
          <h1 className="mt-2 text-[22px] leading-tight font-bold">{doc.title}{keyOnly && ` · ${t("Answer key")}`}</h1>
          {doc.subtitle && <p className="mt-1 text-[12px] text-[#555]">{doc.subtitle}</p>}
          {doc.worksheet && !keyOnly && (
            <div className="mt-3 flex gap-8 text-[12px]"><span>{t("Name")}: ______________________________</span><span>{t("Date")}: ______________</span></div>
          )}
        </header>

        {doc.body}

        {doc.parts && !keyOnly && doc.parts.map((p, pi) => {
          n = 0;
          return (
            <section key={p.heading} className={pi > 0 ? "break-before-page pt-2" : ""}>
              <h2 className="mb-4 bg-black px-3 py-1.5 text-[13px] font-bold tracking-wide text-white uppercase">{p.heading}</h2>
              <div className="sm:columns-2 sm:gap-8 print:columns-2 print:gap-8">
                {p.questions.map((q) => <PrintQuestion key={q.id} q={q} n={++n} />)}
              </div>
            </section>
          );
        })}

        {doc.parts && <AnswerKey parts={doc.parts} full={keyOnly} />}
      </article>
    </div>
  );
}

export default function PrintPage() {
  return (
    <Suspense>
      <PrintInner />
    </Suspense>
  );
}
