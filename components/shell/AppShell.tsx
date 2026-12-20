"use client";

import {
  BookOpen, ChevronDown, ClipboardCheck, CircleUserRound, DoorOpen, Feather, Globe, Leaf, PenLine, Home, Landmark, Library, LogOut, NotebookPen, PanelLeft, ScrollText, Search, Sigma, X,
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
import { InkLoader, useRutMuc } from "@/components/thu-phong/InkLoader";
import { laQuanTri } from "@/lib/data/luot";
import { bienAnh } from "@/components/thu-phong/anh";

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
      <label className="tpa-o-tim flex h-11 items-center gap-2 rounded-lg px-3 text-ink-2 focus-within:ring-2 focus-within:ring-navy/25">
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
  // mục "Sổ khách" chỉ hiện với quản trị; dữ liệu vẫn được Supabase chặn với người khác
  const [quanTri, setQuanTri] = useState(false);
  useEffect(() => { void laQuanTri().then(setQuanTri); }, []);
  const item = (href: string, label: string, icon: ReactNode) => (
    <Link href={href} onClick={onNavigate} className={cn("tpa-ke-nut flex h-11 items-center gap-3 px-3 text-[16px] text-ink-2", path === href && "tpa-gay")}>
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
        {item("/", "Study room", <DoorOpen size={20} strokeWidth={1.7} />)}
        {item("/home/", "Home", <Home size={20} strokeWidth={1.7} />)}
        {item("/library/", "Library", <Library size={20} strokeWidth={1.7} />)}
        {item("/college-admissions/", "College admissions", <Landmark size={20} strokeWidth={1.7} />)}
        {item("/so-thi/", "Exam record", <ScrollText size={20} strokeWidth={1.7} />)}
        <div className="tpa-tam-ke mt-5 mb-3 px-3 text-[16px] font-bold text-ink">{t("All programs")}</div>
        <button onClick={() => setSatOpen((o) => !o)} className="tpa-ke-nut flex h-11 w-full items-center gap-3 px-3 text-[16px] font-semibold text-ink">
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
                      "tpa-ke-nut flex h-10 items-center pl-[52px] text-[15px]",
                      active ? "tpa-gay font-semibold" : inGroup ? "font-bold text-ink" : "text-ink-2",
                    )}
                  >
                    {t(n.label)}
                  </Link>
                  {n.children && inGroup && (
                    <div className="mt-0.5 space-y-0.5">
                      {n.children.map((c) => (
                        <Link key={c.href} href={c.href} onClick={onNavigate} className={cn("tpa-ke-nut flex h-9 items-center pl-[66px] text-[14px]", path === c.href ? "tpa-gay font-bold" : "text-muted")}>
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
        <Link href="/apush/" onClick={onNavigate} className="tpa-ke-nut mt-1 flex h-11 items-center gap-3 px-3 text-[16px] font-semibold text-ink">
          <Feather size={20} strokeWidth={1.7} />
          {t("APUSH, U.S. History")}
        </Link>
        <Link href="/ap-bio/" onClick={onNavigate} className="tpa-ke-nut mt-1 flex h-11 items-center gap-3 px-3 text-[16px] font-semibold text-ink">
          <Leaf size={20} strokeWidth={1.7} />
          {t("AP Biology")}
        </Link>
        <Link href="/ap-lang/" onClick={onNavigate} className="tpa-ke-nut mt-1 flex h-11 items-center gap-3 px-3 text-[16px] font-semibold text-ink">
          <PenLine size={20} strokeWidth={1.7} />
          {t("AP Lang, Rhetoric and Essays")}
        </Link>
        <Link href="/ap-world/" onClick={onNavigate} className="tpa-ke-nut mt-1 flex h-11 items-center gap-3 px-3 text-[16px] font-semibold text-ink">
          <Globe size={20} strokeWidth={1.7} />
          {t("AP World History")}
        </Link>
        <Link href="/ap-calc/" onClick={onNavigate} className="tpa-ke-nut mt-1 flex h-11 items-center gap-3 px-3 text-[16px] font-semibold text-ink">
          <Sigma size={20} strokeWidth={1.7} />
          {t("AP Calculus")}
        </Link>
      </nav>
      <div className="tpa-chan-ke space-y-0.5 px-3 pt-4 pb-3">
        <div className="px-3 pb-2"><LanguageSwitch /></div>
        {quanTri && item("/so-khach/", "Visitor log", <NotebookPen size={20} strokeWidth={1.7} />)}
        {item("/account/", "Account", <CircleUserRound size={20} strokeWidth={1.7} />)}
        <button
          onClick={async () => {
            await signOut();
            useUserData.getState().reset();
            router.replace("/login/");
          }}
          className="tpa-ke-nut flex h-11 w-full items-center gap-3 px-3 text-[16px] text-ink-2"
        >
          <LogOut size={20} strokeWidth={1.7} />
          {t("Log out")}
        </button>
        <a href={BRAND.website} target="_blank" rel="noreferrer" className="tpa-ke-nut flex h-10 items-center gap-3 px-3 text-[14px] text-muted">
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
            className={cn("tpa-tab relative shrink-0 pb-6 text-[16px] whitespace-nowrap", active ? "tpa-tab--chon text-ink" : "text-ink-2 hover:text-ink")}
          >
            {t(n.label)}
          </Link>
        );
      })}
    </div>
  );
}

const PAGE_TITLES: Record<string, string> = { "/home/": "Home", "/library/": "Library", "/college-admissions/": "College admissions", "/account/": "Account", "/results/": "Results", "/so-khach/": "Visitor log", "/so-thi/": "Exam record" };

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

  useRutMuc(!loading && !!profile);

  if (loading || !profile) {
    return (
      <InkLoader />
    );
  }

  const isSat = path.startsWith("/sat/");

  return (
    <div className="flex h-dvh overflow-hidden">
      {/* Desktop sidebar */}
      <aside style={bienAnh({ "--tpa-anh-go": "go.webp" })} className={cn("tpa-ke hidden shrink-0 flex-col lg:flex", collapsed ? "w-0 overflow-hidden" : "w-[250px]")}>
        <div className="flex h-[78px] shrink-0 items-center gap-3 px-5">
          <button onClick={() => setCollapsed(true)} className="text-ink-2 hover:text-ink" aria-label={t("Collapse sidebar")}>
            <PanelLeft size={21} strokeWidth={1.7} />
          </button>
          <Link href="/sat/" className="flex items-center gap-2.5">
            <Logo size={36} />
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
          <aside style={bienAnh({ "--tpa-anh-go": "go.webp" })} className="tpa-ke absolute inset-y-0 left-0 flex w-[280px] flex-col">
            <div className="flex h-16 items-center gap-2.5 px-5"><Logo size={36} /><span className="text-[18px] font-bold">{BRAND.name}</span></div>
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
