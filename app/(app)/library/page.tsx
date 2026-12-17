"use client";

import Link from "next/link";
import { BookOpen, ExternalLink, Layers, Library, Printer, Search, Sigma, BookMarked } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { DOMAINS, LISTED_MODULES, PRACTICE_TESTS, QUESTIONS } from "@/lib/content";
import { COURSE, GUIDES } from "@/lib/content/learn";
import { DOMAIN_COVER, READING, REFERENCE_SHEETS, VOCAB_SETS, gutenbergUrl } from "@/lib/content/library";
import { VOCAB } from "@/lib/content/vocab";
import { NovelCover, SheetCover, StudyCover } from "@/components/library/Covers";
import { cn } from "@/components/ui/ui";
import { t, tModule, tTitle } from "@/lib/i18n";

type Action = { label: string; href: string; external?: boolean; primary?: boolean; icon?: ReactNode };
interface Item { key: string; title: string; meta: string; cover: ReactNode; actions: Action[]; search: string }
interface Group { title: string; kicker: string; items: Item[] }
interface Shelf { id: string; label: string; icon: ReactNode; blurb: string; groups: Group[] }

const READ_ICON = <BookOpen size={14} />;
const PDF_ICON = <ExternalLink size={13} />;

function buildShelves(): Shelf[] {
  const unitCover = (u: (typeof COURSE)[number]) => (
    <StudyCover color={DOMAIN_COVER[u.lessons[0].domain]} kicker={u.section === "rw" ? "Digital SAT · Reading and Writing" : "Digital SAT · Math"} title={u.title} lines={u.lessons.map((l) => l.title)} />
  );
  const unitItem = (u: (typeof COURSE)[number]): Item => ({
    key: u.id, title: u.title, search: u.title,
    meta: t("{n} lessons · {m} min", { n: u.lessons.length, m: u.lessons.reduce((s, l) => s + l.minutes, 0) }),
    cover: unitCover(u),
    actions: [
      { label: t("Read"), href: `/sat/course/#${u.lessons[0].id}`, primary: true, icon: READ_ICON },
      { label: t("Print"), href: `/print/?unit=${u.id}`, icon: <Printer size={13} /> },
    ],
  });

  const domainQs = (d: string) => QUESTIONS.filter((q) => q.domain === d).length;
  const testQs = (id: string) => LISTED_MODULES.filter((m) => m.testId === id && m.stage !== "m2-easier").reduce((s, m) => s + m.questionIds.length, 0);

  return [
    {
      id: "study", label: "Study guides", icon: <BookMarked size={18} />, blurb: "Read in your browser or print.",
      groups: [
        { kicker: "SAT", title: "The complete digital SAT: Reading and Writing", items: COURSE.filter((u) => u.section === "rw").map(unitItem) },
        { kicker: "SAT", title: "The complete digital SAT: Math", items: COURSE.filter((u) => u.section === "math").map(unitItem) },
        {
          kicker: "SAT", title: "Test strategy",
          items: GUIDES.map((g) => ({
            key: g.id, title: g.title, search: g.title, meta: t("{n} min read", { n: g.minutes }),
            cover: <StudyCover color={DOMAIN_COVER.strategy} kicker="Digital SAT · Strategy" title={g.title} lines={g.sections.map((s) => s.heading)} />,
            actions: [
              { label: t("Read"), href: `/sat/guides/#${g.id}`, primary: true, icon: READ_ICON },
              { label: t("Print"), href: `/print/?guide=${g.id}`, icon: <Printer size={13} /> },
            ],
          })),
        },
      ],
    },
    {
      id: "print", label: "Printable practice", icon: <Printer size={18} />, blurb: "Print, take on paper and check with the answer key.",
      groups: [
        {
          kicker: "SAT", title: "Full tests",
          items: PRACTICE_TESTS.map((pt) => ({
            key: pt.id, title: tTitle(pt.title), search: `${pt.title} ${tTitle(pt.title)}`, meta: t("{n} questions · with answer key", { n: testQs(pt.id) }),
            cover: <SheetCover color="#4a260b" title={`${tTitle(pt.title)}, ${t("Full test")}`} rows={11} />,
            actions: [
              { label: t("Open PDF"), href: `/print/?test=${pt.id}`, primary: true, icon: PDF_ICON },
              { label: t("Answer key"), href: `/print/?test=${pt.id}&key=1`, icon: PDF_ICON },
            ],
          })),
        },
        {
          kicker: "SAT", title: "Practice modules",
          items: LISTED_MODULES.map((m) => ({
            key: m.id, title: `${tTitle(m.testTitle)}, ${tModule(m.title)}`, search: `${m.testTitle} ${m.title}`, meta: t("{n} questions · {m} min", { n: m.questionIds.length, m: m.minutes }),
            cover: <SheetCover color={m.section === "rw" ? "#a82a22" : "#3f6b4f"} title={`${tTitle(m.testTitle)}, ${tModule(m.title)}`} />,
            actions: [
              { label: t("Open PDF"), href: `/print/?module=${m.id}`, primary: true, icon: PDF_ICON },
              { label: t("Answer key"), href: `/print/?module=${m.id}&key=1`, icon: PDF_ICON },
            ],
          })),
        },
        {
          kicker: "SAT", title: "Practice by domain",
          items: DOMAINS.map((d) => ({
            key: d.id, title: d.label, search: d.label, meta: t("{n} questions · with answer key", { n: Math.min(domainQs(d.id), 30) }),
            cover: <SheetCover color={DOMAIN_COVER[d.id]} title={`${d.label}, ${t("Problem set")}`} />,
            actions: [
              { label: t("Open PDF"), href: `/print/?domain=${d.id}`, primary: true, icon: PDF_ICON },
              { label: t("Answer key"), href: `/print/?domain=${d.id}&key=1`, icon: PDF_ICON },
            ],
          })),
        },
      ],
    },
    {
      id: "vocab", label: "Vocabulary and flashcards", icon: <Layers size={18} />, blurb: "Word lists to print, or study as flashcards.",
      groups: [
        {
          kicker: "SAT", title: "SAT vocabulary",
          items: [
            ...VOCAB_SETS.map((s) => ({
              key: `v${s.id}`, title: t("Set {n}: {r}", { n: s.id, r: s.label }), search: `${s.label} ${s.words.map((w) => w.word).join(" ")}`,
              meta: t("{n} words", { n: s.words.length }),
              cover: <SheetCover color="#6b2f3a" title={`${t("SAT vocabulary")}, ${s.label}`} rows={s.words.length > 10 ? 10 : s.words.length} />,
              actions: [
                { label: t("Open PDF"), href: `/print/?vocab=${s.id}`, primary: true, icon: PDF_ICON },
                { label: t("Flashcards"), href: "/sat/vocabulary/", icon: <Layers size={13} /> },
              ],
            })),
            {
              key: "vall", title: t("Full word list"), search: "all words", meta: t("{n} words", { n: VOCAB.length }),
              cover: <SheetCover color="#2b3a55" title={t("SAT vocabulary · all words")} rows={11} />,
              actions: [
                { label: t("Open PDF"), href: "/print/?vocab=all", primary: true, icon: PDF_ICON },
                { label: t("Flashcards"), href: "/sat/vocabulary/", icon: <Layers size={13} /> },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "ref", label: "Reference sheets", icon: <Sigma size={18} />, blurb: "Formulas and rules to keep beside you.",
      groups: [
        { kicker: "SAT", title: "Math", items: REFERENCE_SHEETS.filter((r) => r.section === "math").map(refItem) },
        { kicker: "SAT", title: "Reading and Writing", items: REFERENCE_SHEETS.filter((r) => r.section !== "math").map(refItem) },
      ],
    },
    {
      id: "reading", label: "Recommended reading", icon: <BookOpen size={18} />, blurb: "Classic texts in the style of SAT passages. All are free and public domain.",
      groups: [
        { kicker: "", title: "Literature", items: READING.filter((b) => b.kind === "fiction").map(bookItem) },
        { kicker: "", title: "History, science and essays", items: READING.filter((b) => b.kind === "nonfiction").map(bookItem) },
      ],
    },
  ];
}

function refItem(r: (typeof REFERENCE_SHEETS)[number]): Item {
  return {
    key: r.id, title: r.title, search: `${r.title} ${r.subtitle}`, meta: r.subtitle,
    cover: <SheetCover color={r.section === "math" ? "#3f6b4f" : "#a82a22"} title={r.title} />,
    actions: [{ label: t("Open PDF"), href: `/print/?ref=${r.id}`, primary: true, icon: PDF_ICON }],
  };
}

function bookItem(b: (typeof READING)[number]): Item {
  return {
    key: b.title, title: b.title, search: `${b.title} ${b.author}`, meta: `${t("by {a}", { a: b.author })}, ${b.year}`,
    cover: <NovelCover color={b.color} title={b.title} author={b.author} />,
    actions: [{ label: t("Read"), href: gutenbergUrl(b), external: true, primary: true, icon: READ_ICON }],
  };
}

function ActionLink({ a }: { a: Action }) {
  const cls = cn(
    "inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg text-[13px] font-semibold transition-colors",
    a.primary ? "bg-navy text-white hover:bg-navy-2" : "text-ink-2 hover:bg-soft",
  );
  return a.external || a.href.startsWith("/print/") ? (
    <a href={a.external ? a.href : `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${a.href}`} target="_blank" rel="noopener noreferrer" className={cls}>{a.label}{a.icon}</a>
  ) : (
    <Link href={a.href} className={cls}>{a.label}{a.icon}</Link>
  );
}

function ItemCard({ it }: { it: Item }) {
  return (
    <div className="flex flex-col">
      <div className="w-full">{it.cover}</div>
      <div className="mt-3 line-clamp-2 min-h-[38px] text-[14px] leading-snug font-semibold">{it.title}</div>
      <div className="mt-0.5 line-clamp-2 text-[12px] leading-snug text-muted">{it.meta}</div>
      <div className="mt-auto space-y-1 pt-3">{it.actions.map((a) => <ActionLink key={a.label} a={a} />)}</div>
    </div>
  );
}

export default function LibraryPage() {
  const shelves = useMemo(buildShelves, []);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(shelves[0].id);
  const refs = useRef<Record<string, HTMLElement | null>>({});

  const query = q.trim().toLowerCase();
  const filtered = useMemo(
    () => shelves.map((s) => ({ ...s, groups: s.groups.map((g) => ({ ...g, items: query ? g.items.filter((i) => i.search.toLowerCase().includes(query) || i.title.toLowerCase().includes(query)) : g.items })).filter((g) => g.items.length) })),
    [shelves, query],
  );
  const count = (s: Shelf) => s.groups.reduce((n, g) => n + g.items.length, 0);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-120px 0px -60% 0px" },
    );
    Object.values(refs.current).forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, [filtered]);

  const jump = (id: string) => {
    setActive(id);
    refs.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const total = filtered.reduce((n, s) => n + count(s), 0);

  return (
    <div>
      <div className="rounded-2xl border border-line bg-white p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-soft text-navy"><Library size={20} /></div>
          <div>
            <h1 className="text-[24px] font-bold tracking-tight">{t("Library")}</h1>
            <p className="text-[14px] text-muted">{t("Everything to read and print for your courses, on one page.")}</p>
          </div>
        </div>
        <label className="mt-5 flex h-11 items-center gap-2 rounded-xl border border-line px-3 focus-within:border-navy">
          <Search size={17} className="text-faint" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("Search your library")} className="h-full flex-1 bg-transparent text-[14px] outline-none" />
        </label>
      </div>

      <div className="sticky top-0 z-20 -mx-1 mt-4 border-b border-line bg-white px-1 py-3">
        <div className="flex gap-2 overflow-x-auto">
          {filtered.map((s) => (
            <button key={s.id} onClick={() => jump(s.id)} className={cn("shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold transition-colors", active === s.id ? "bg-navy text-white" : "bg-white text-ink-2 ring-1 ring-line hover:bg-soft")}>
              {t(s.label)} <span className={cn("ml-1", active === s.id ? "text-white/70" : "text-faint")}>{count(s)}</span>
            </button>
          ))}
        </div>
      </div>

      {total === 0 && <div className="py-16 text-center text-[14px] text-muted">{t("Nothing matches “{q}”.", { q })}</div>}

      {filtered.filter((s) => count(s) > 0).map((s) => (
        <section key={s.id} id={s.id} ref={(el) => { refs.current[s.id] = el; }} className="scroll-mt-20 pt-8">
          <div className="flex items-center gap-2.5">
            <span className="text-navy">{s.icon}</span>
            <h2 className="text-[21px] font-bold tracking-tight">{t(s.label)}</h2>
          </div>
          <p className="mt-0.5 text-[14px] text-muted">{t(s.blurb)}</p>
          {s.groups.map((g) => (
            <div key={g.title} className="mt-6">
              <div className="mb-4 flex items-baseline gap-2">
                {g.kicker && <span className="rounded-md bg-soft px-2 py-0.5 text-[11px] font-bold text-navy">{g.kicker}</span>}
                <h3 className="text-[15px] font-bold">{t(g.title)}</h3>
                <span className="text-[13px] text-faint">{g.items.length}</span>
              </div>
              <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {g.items.map((it) => <ItemCard key={it.key} it={it} />)}
              </div>
            </div>
          ))}
        </section>
      ))}
      <div className="h-24" />
    </div>
  );
}

