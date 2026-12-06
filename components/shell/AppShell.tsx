"use client";

import {
  BookOpen, ChevronDown, ClipboardCheck, CircleUserRound, Globe, Home, Landmark, Library, Loader2, LogOut, PanelLeft, Search, X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { BRAND } from "@/lib/brand";
import { useAuth } from "@/lib/data/auth";
import { useUserData } from "@/lib/data/store";
import { COURSE, GUIDES } from "@/lib/content/learn";
import { VOCAB } from "@/lib/content/vocab";
import { cn, Logo } from "@/components/ui/ui";
import { LanguageSwitch } from "@/lib/i18n";
import { t } from "@/lib/i18n";

export const SAT_NAV = [
  { href: "/sat/", label: "Overview" },
  { href: "/sat/course/", label: "Course" },
  {
    href: "/sat/practice-tests/", label: "Practice tests",
    children: [
      { href: "/sat/practice-tests/", label: "Practice" },
      { href: "/sat/practice-tests/saved/", label: "Saved" },
      { href: "/sat/practice-tests/analytics/", label: "Analytics" },
    ],
  },
  { href: "/sat/practice-modules/", label: "Practice modules" },
  { href: "/sat/problem-sets/", label: "Problem sets" },
  { href: "/sat/continuous-practice/", label: "Continuous practice" },
  { href: "/sat/vocabulary/", label: "Vocabulary" },
  { href: "/sat/guides/", label: "Guides" },
  { href: "/sat/study-tools/", label: "Study tools" },
];

const norm = (p: string | null) => (p ? (p.endsWith("/") ? p : `${p}/`) : "/");

function SearchBox() {
  const [q, setQ] = useState("");
  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (s.length < 2) return [];
    const pages = SAT_NAV.flatMap((n) => [n, ...(n.children ?? [])]).map((n) => ({ href: n.href, label: n.label, kind: "Page" }));
    const lessons = COURSE.flatMap((u) => u.lessons.map((l) => ({ href: `/sat/course/#${l.id}`, label: l.title, kind: "Lesson" })));
    const guides = GUIDES.map((g) => ({ href: `/sat/guides/#${g.id}`, label: g.title, kind: "Guide" }));
    const words = VOCAB.map((v) => ({ href: `/sat/vocabulary/#${v.word}`, label: v.word, kind: "Vocabulary" }));
    return [...pages, ...lessons, ...guides, ...words].filter((r) => r.label.toLowerCase().includes(s)).slice(0, 8);
  }, [q]);
  return (
    <div className="relative">
      <label className="flex h-11 items-center gap-2 rounded-xl bg-soft px-3 text-muted focus-within:ring-2 focus-within:ring-navy/15">
        <Search size={17} />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("Search")} className="w-full bg-transparent text-[15px] text-ink outline-none placeholder:text-faint" />
        {q && <button onClick={() => setQ("")} aria-label={t("Clear")}><X size={15} /></button>}
      </label>
      {results.length > 0 && (
        <div className="absolute inset-x-0 top-12 z-40 rounded-xl border border-line bg-white p-1 shadow-xl">
          {results.map((r) => (
            <Link key={r.href + r.label} href={r.href} onClick={() => setQ("")} className="flex items-center justify-between rounded-lg px-3 py-2 text-[14px] hover:bg-soft">
              <span className="truncate">{r.label}</span>
              <span className="ml-2 shrink-0 text-[11px] font-semibold text-faint">{t(r.kind)}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const path = norm(usePathname());
  const { signOut } = useAuth();
  const router = useRouter();
  const [satOpen, setSatOpen] = useState(true);
  const item = (href: string, label: string, icon: ReactNode) => (
    <Link href={href} onClick={onNavigate} className={cn("flex h-11 items-center gap-3 rounded-xl px-3 text-[16px] text-ink-2 hover:bg-soft", path === href && "bg-soft text-ink")}>
      {icon}
      {t(label)}
    </Link>
  );
  return (
    <div className="flex h-full flex-col">
      <div className="space-y-1 px-3 pt-3">
        <SearchBox />
      </div>
      <nav className="scroll-thin mt-3 min-h-0 flex-1 overflow-y-auto px-3 pb-4">
        {item("/home/", "Home", <Home size={20} strokeWidth={1.7} />)}
        {item("/library/", "Library", <Library size={20} strokeWidth={1.7} />)}
        {item("/college-admissions/", "College admissions", <Landmark size={20} strokeWidth={1.7} />)}
        <div className="mt-5 mb-2 px-3 text-[16px] font-bold text-ink">{t("All programs")}</div>
        <button onClick={() => setSatOpen((o) => !o)} className="flex h-11 w-full items-center gap-3 rounded-xl px-3 text-[16px] font-semibold text-ink hover:bg-soft">
          <ClipboardCheck size={20} strokeWidth={1.7} />
          {t("SAT")}
          <ChevronDown size={17} className={cn("ml-auto text-ink-2 transition-transform", !satOpen && "-rotate-90")} />
        </button>
        {satOpen && (
          <div className="mt-0.5 space-y-0.5">
            {SAT_NAV.map((n) => {
              const inGroup = n.children?.some((c) => path === c.href) ?? false;
              const active = path === n.href && !n.children;
              return (
                <div key={n.href}>
                  <Link
                    href={n.href}
                    onClick={onNavigate}
                    className={cn(
                      "flex h-10 items-center rounded-xl pl-[52px] text-[15px] hover:bg-soft",
                      active ? "bg-soft font-semibold text-ink" : inGroup ? "font-bold text-ink" : "text-ink-2",
                    )}
                  >
                    {t(n.label)}
                  </Link>
                  {n.children && inGroup && (
                    <div className="mt-0.5 space-y-0.5">
                      {n.children.map((c) => (
                        <Link key={c.href} href={c.href} onClick={onNavigate} className={cn("flex h-9 items-center rounded-xl pl-[66px] text-[14px] hover:bg-soft", path === c.href ? "bg-soft font-bold text-ink" : "text-muted")}>
                          {t(c.label)}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </nav>
      <div className="space-y-0.5 border-t border-line px-3 py-3">
        <div className="px-3 pb-2"><LanguageSwitch /></div>
        {item("/account/", "Account", <CircleUserRound size={20} strokeWidth={1.7} />)}
        <button
          onClick={async () => {
            await signOut();
            useUserData.getState().reset();
            router.replace("/login/");
          }}
          className="flex h-11 w-full items-center gap-3 rounded-xl px-3 text-[16px] text-ink-2 hover:bg-soft"
        >
          <LogOut size={20} strokeWidth={1.7} />
          {t("Log out")}
        </button>
        <a href={BRAND.website} target="_blank" rel="noreferrer" className="flex h-10 items-center gap-3 rounded-xl px-3 text-[14px] text-muted hover:bg-soft">
          <Globe size={18} strokeWidth={1.7} />
          {t("{name} website", { name: BRAND.name })}
        </a>
      </div>
    </div>
  );
}

function TopTabs() {
  const path = norm(usePathname());
  return (
    <div className="scroll-thin flex h-[78px] shrink-0 items-end gap-7 overflow-x-auto border-b border-line px-6">
      {SAT_NAV.map((n) => {
        const active = n.children ? path.startsWith(n.href) : path === n.href;
        return (
          <Link
            key={n.href}
            href={n.href}
            className={cn("relative shrink-0 pb-6 text-[16px] whitespace-nowrap", active ? "text-ink after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:rounded-full after:bg-ink" : "text-ink-2 hover:text-ink")}
          >
            {t(n.label)}
          </Link>
        );
      })}
    </div>
  );
}

const PAGE_TITLES: Record<string, string> = { "/home/": "Home", "/library/": "Library", "/college-admissions/": "College admissions", "/account/": "Account", "/results/": "Results" };

export function AppShell({ children }: { children: ReactNode }) {
  const { loading, profile, demo } = useAuth();
  const load = useUserData((s) => s.load);
  const router = useRouter();
  const path = norm(usePathname());
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!loading && !profile) router.replace(`/login/?next=${encodeURIComponent(path)}`);
    if (profile) void load(profile.id);
  }, [loading, profile, router, path, load]);

  if (loading || !profile) {
    return (
      <div className="flex h-dvh items-center justify-center gap-2 text-muted">
        <Loader2 className="animate-spin" size={18} /> {t("Loading…")}
      </div>
    );
  }

  const isSat = path.startsWith("/sat/");

  return (
    <div className="flex h-dvh overflow-hidden">
      {/* Desktop sidebar */}
      <aside className={cn("hidden shrink-0 flex-col border-r border-line bg-cream lg:flex", collapsed ? "w-0 overflow-hidden border-r-0" : "w-[250px]")}>
        <div className="flex h-[78px] shrink-0 items-center gap-3 px-5">
          <button onClick={() => setCollapsed(true)} className="text-ink-2 hover:text-ink" aria-label={t("Collapse sidebar")}>
            <PanelLeft size={21} strokeWidth={1.7} />
          </button>
          <Link href="/sat/" className="flex items-center gap-2.5">
            <Logo />
            <span className="leading-tight">
              <span className="block font-[family-name:var(--font-display)] text-[21px] leading-none font-extrabold text-navy lowercase">{BRAND.name}</span>
              <span className="block text-[11px] font-semibold text-muted">by {BRAND.org}</span>
            </span>
          </Link>
        </div>
        <div className="min-h-0 flex-1">
          <Sidebar />
        </div>
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/30" onClick={() => setMobileOpen(false)} />
          <aside className="absolute inset-y-0 left-0 flex w-[280px] flex-col bg-cream">
            <div className="flex h-16 items-center gap-2.5 px-5"><Logo /><span className="text-[18px] font-bold">{BRAND.name}</span></div>
            <div className="min-h-0 flex-1"><Sidebar onNavigate={() => setMobileOpen(false)} /></div>
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center">
          {(
            <button
              onClick={() => (window.innerWidth >= 1024 ? setCollapsed(false) : setMobileOpen(true))}
              className={cn("ml-4 text-ink-2 hover:text-ink", !collapsed && "lg:hidden")}
              aria-label={t("Open sidebar")}
            >
              <PanelLeft size={21} strokeWidth={1.7} />
            </button>
          )}
          <div className="min-w-0 flex-1">{isSat ? <TopTabs /> : <div className="flex h-[78px] items-center border-b border-line px-6 text-[20px] font-bold tracking-tight">{t(PAGE_TITLES[path] ?? "")}</div>}</div>
        </div>
        {demo && (
          <div className="flex items-center gap-2 border-b border-warn/20 bg-warn/5 px-6 py-2 text-[13px] text-warn">
            <BookOpen size={14} /> {t("Demo mode: accounts and progress are stored only in this browser. Add Supabase keys to enable real sign-in (see README).")}
          </div>
        )}
        <main className="scroll-thin min-h-0 flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-[1180px] px-5 py-8 sm:px-8">{children}</div>
        </main>
      </div>
    </div>
  );
}
