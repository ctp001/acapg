"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useState, type ReactNode } from "react";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { useAuth } from "@/lib/data/auth";
import { LanguageSwitch, t } from "@/lib/i18n";
import "./auth.css";

/* Auth screens in the "thư phòng" style: paper page, gothic headline, brown ink,
   a hanging painting of the study between a pair of couplet scrolls. */

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** "Welcome back" → ["Welcome", "back"]: the second half is set in brown. */
function splitTitle(title: string): [string, string] {
  const w = title.split(" ");
  const k = Math.ceil(w.length / 2);
  return [w.slice(0, k).join(" "), w.slice(k).join(" ")];
}

function Lien({ text, author }: { text: string; author?: string }) {
  return (
    <figure className="au-lien">
      <blockquote>{text.split(" ").map((w, i) => <span key={i}>{w}</span>)}</blockquote>
      {author && <figcaption>{author}</figcaption>}
    </figure>
  );
}

export function AuthLayout({ title, subtitle, children, footer }: { title: string; subtitle: string; children: ReactNode; footer: ReactNode }) {
  const { demo } = useAuth();
  const path = usePathname() ?? "";
  const onLogin = path.includes("/login");
  const [lead, rest] = splitTitle(title);
  return (
    <div className="au relative min-h-dvh overflow-hidden text-ink">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${BASE}/thu-phong/fgR.webp`} alt="" aria-hidden className="au-canh" />
      <div className="mai-roi pointer-events-none absolute inset-0 z-[1]" aria-hidden>
        {Array.from({ length: 10 }, (_, i) => <i key={i} style={{ left: `${8 + i * 9.5}%`, animationDelay: `${-i * 1.9}s`, animationDuration: `${15 + (i % 4) * 3}s` }} />)}
      </div>

      <header className="relative z-10 border-b border-line/80">
        <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between px-6">
          <Link href="/" className="flex items-baseline gap-2.5">
            <span className="font-display text-[30px] leading-none text-navy">{BRAND.name}</span>
            <span className="text-[11px] tracking-[0.3em] text-muted uppercase">by {BRAND.org}</span>
          </Link>
          <div className="flex items-center gap-4">
            <LanguageSwitch />
            <Link href={onLogin ? "/signup/" : "/login/"} className="btn-3d hidden h-10 items-center rounded-md bg-navy px-5 text-[15px] font-semibold text-cream sm:inline-flex">
              {onLogin ? t("Sign up") : t("Log in")}
            </Link>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto grid max-w-[1240px] items-center gap-10 px-6 pt-10 pb-24 lg:min-h-[calc(100dvh-72px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:pt-6">
        <section className="auth-rise max-w-[520px]">
          <div className="flex items-start gap-4">
            <span className="au-nom" lang="vi-Hani" title="thư phòng">書房</span>
            <h1 className="text-[clamp(56px,7vw,96px)] leading-[0.82]">
              <span>{lead} </span><span className="text-navy">{rest}</span>
            </h1>
          </div>
          <p className="mt-5 text-[clamp(17px,1.5vw,20px)] leading-snug text-ink-2 italic">{t(subtitle)}</p>
          {demo && (
            <div className="mt-6 max-w-[440px] rounded-md border border-warn/30 bg-warn/10 px-4 py-3 text-[14px] leading-relaxed text-warn">
              {t("Demo mode — accounts are saved only in this browser. Connect Supabase for real accounts.")}
            </div>
          )}
          <div className="mt-8 max-w-[440px]">{children}</div>
          <div className="mt-6 text-[15px] text-muted">{footer}</div>
        </section>

        <aside className="au-tranh hidden lg:flex" aria-hidden>
          <Lien text="Phải có danh gì với núi sông" />
          <div className="au-buc">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${BASE}/thu-phong/auth.webp`} alt="" />
            <span className="au-an">學</span>
          </div>
          <Lien text="Đã mang tiếng ở trong trời đất" />
        </aside>
      </main>

      <nav className="absolute inset-x-0 bottom-4 z-10 flex justify-center gap-5 text-[13px] text-muted">
        <span>© {new Date().getFullYear()} {BRAND.org}</span>
        <Link href="/privacy/" className="hover:text-ink">{t("Privacy Policy")}</Link>
        <Link href="/terms/" className="hover:text-ink">{t("Terms of Service")}</Link>
      </nav>
    </div>
  );
}

/** Floating-label field: thick rounded border, red focus ring. */
export function Field({ label, type = "text", value, onChange, autoComplete, placeholder }: { label: string; type?: string; value: string; onChange: (v: string) => void; autoComplete?: string; placeholder?: string }) {
  const id = useId();
  const [show, setShow] = useState(false);
  const isPassword = type === "password";
  return (
    <div>
      <div className="group relative">
        <input
          id={id}
          type={isPassword && show ? "text" : type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
          placeholder=" "
          required
          className="peer h-[56px] w-full rounded-md border border-[#d6c29c] bg-white px-4 pt-5 pb-1.5 text-[17px] text-ink transition-[border-color,box-shadow] outline-none focus:border-navy focus:ring-4 focus:ring-navy/10"
          style={isPassword ? { paddingRight: 48 } : undefined}
        />
        <label
          htmlFor={id}
          className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-[17px] text-muted transition-all duration-150 peer-focus:top-[15px] peer-focus:text-[12px] peer-[:not(:placeholder-shown)]:top-[15px] peer-[:not(:placeholder-shown)]:text-[12px]"
        >
          {t(label)}
        </label>
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-label={show ? t("Hide password") : t("Show password")}
            className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1.5 text-muted hover:bg-black/[0.04] hover:text-ink"
          >
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {placeholder && <p className="mt-1.5 px-1 text-[12px] text-muted">{t(placeholder)}</p>}
    </div>
  );
}

export function GoogleButton({ onClick, disabled }: { onClick: () => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="btn-3d btn-3d-light flex h-13 w-full items-center justify-center gap-3 rounded-md border border-[#d6c29c] bg-white py-3.5 text-[16px] font-semibold text-ink disabled:opacity-50"
    >
      <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden>
        <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
        <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
        <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
        <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
      </svg>
      {t("Continue with Google")}
    </button>
  );
}

/** "or" divider between Google and email sign-in. */
export function OrDivider() {
  return (
    <div className="flex items-center gap-4 py-1 text-[14px] font-semibold text-muted">
      <span className="h-px flex-1 bg-[#d6c29c]" />
      {t("or")}
      <span className="h-px flex-1 bg-[#d6c29c]" />
    </div>
  );
}

/** Primary pill button used on the auth screens. */
export function AuthSubmit({ busy, children }: { busy?: boolean; children: ReactNode }) {
  return (
    <button
      type="submit"
      disabled={busy}
      className="btn-3d mt-2 flex h-14 w-full items-center justify-center gap-2 rounded-md bg-navy font-display text-[26px] tracking-wide text-cream disabled:opacity-60"
    >
      {busy && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
      {children}
      {!busy && <ArrowRight size={20} strokeWidth={3} />}
    </button>
  );
}

export function FormError({ message }: { message: string | null }) {
  if (!message) return null;
  return <div className="rounded-md border border-bad/25 bg-bad/5 px-4 py-3 text-[14px] font-semibold text-bad" role="alert">{t(message)}</div>;
}
