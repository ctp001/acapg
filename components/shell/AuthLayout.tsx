"use client";

import Link from "next/link";
import { useId, useState, type ReactNode } from "react";
import { Eye, EyeOff } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { useAuth } from "@/lib/data/auth";
import { Logo } from "@/components/ui/ui";
import { LanguageSwitch, t } from "@/lib/i18n";
import { PRACTICE_TESTS } from "@/lib/content";

/* Apple-style auth screens: system typography, generous whitespace, one calm card, pill buttons. */

const SYSTEM_FONT = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Inter", "Segoe UI", system-ui, sans-serif';

export function AuthLayout({ title, subtitle, children, footer }: { title: string; subtitle: string; children: ReactNode; footer: ReactNode }) {
  const { demo } = useAuth();
  return (
    <div className="relative min-h-dvh overflow-hidden bg-[#f5f5f7] text-[#1d1d1f]" style={{ fontFamily: SYSTEM_FONT }}>
      {/* soft brand glow */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[620px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(225,29,72,0.16),transparent)] blur-2xl" />
        <div className="absolute -bottom-48 -left-24 h-[480px] w-[620px] rounded-full bg-[radial-gradient(closest-side,rgba(249,115,22,0.10),transparent)] blur-2xl" />
      </div>

      {/* top bar */}
      <header className="sticky top-0 z-10 border-b border-black/[0.06] bg-[#f5f5f7]/75 backdrop-blur-xl">
        <div className="mx-auto flex h-12 max-w-[1120px] items-center justify-between px-5">
          <Link href="/" className="flex items-center gap-2">
            <Logo size={24} />
            <span className="text-[15px] font-semibold tracking-tight">{BRAND.name}</span>
            <span className="text-[12px] text-[#86868b]">by {BRAND.org}</span>
          </Link>
          <LanguageSwitch />
        </div>
      </header>

      <main className="relative mx-auto grid min-h-[calc(100dvh-48px)] max-w-[1120px] items-center gap-14 px-5 py-12 lg:grid-cols-[1.1fr_420px] lg:py-0">
        {/* hero (desktop) */}
        <section className="auth-rise hidden lg:block">
          <p className="text-[17px] font-semibold text-[#e11d48]">{t("Digital SAT prep")}</p>
          <h2 className="mt-3 text-[52px] leading-[1.06] font-semibold tracking-[-0.035em] text-balance xl:text-[56px]">
            <span className="whitespace-nowrap">{t("Practice like test day.")}</span>
            <br />
            <span className="bg-gradient-to-r from-[#e11d48] via-[#f43f5e] to-[#f97316] bg-clip-text text-transparent">{t("Improve every week.")}</span>
          </h2>
          <p className="mt-6 max-w-[480px] text-[19px] leading-relaxed text-[#6e6e73]">
            {t("Full-length digital SAT practice, targeted problem sets, vocabulary and score tracking in one place.")}
          </p>
          <dl className="mt-12 grid max-w-[480px] grid-cols-3 gap-8 border-t border-black/[0.08] pt-8">
            {[["1600", t("Total")], [String(PRACTICE_TESTS.length), t("Adaptive tests")], ["Desmos", t("Built-in calculator")]].map(([n, l]) => (
              <div key={l}>
                <dt className="text-[28px] font-semibold tracking-tight">{n}</dt>
                <dd className="mt-1 text-[13px] text-[#86868b]">{l}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* card */}
        <section className="auth-rise mx-auto w-full max-w-[440px] [animation-delay:80ms]">
          <div className="rounded-[28px] bg-white/90 p-8 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_24px_64px_-16px_rgba(0,0,0,0.12)] ring-1 ring-black/[0.05] backdrop-blur sm:p-10">
            <div className="mb-7 flex justify-center lg:hidden"><Logo size={48} /></div>
            <h1 className="text-center text-[30px] leading-tight font-semibold tracking-[-0.02em]">{t(title)}</h1>
            <p className="mx-auto mt-2 max-w-[320px] text-center text-[15px] leading-snug text-[#6e6e73]">{t(subtitle)}</p>
            {demo && (
              <div className="mt-6 rounded-2xl bg-[#fff7ed] px-4 py-3 text-[13px] leading-relaxed text-[#9a3412]">
                {t("Demo mode — accounts are saved only in this browser. Connect Supabase for real accounts.")}
              </div>
            )}
            <div className="mt-8">{children}</div>
          </div>
          <div className="mt-6 text-center text-[14px] text-[#6e6e73]">{footer}</div>
          <nav className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12px] whitespace-nowrap text-[#86868b]">
            <span>© {new Date().getFullYear()} {BRAND.org}</span>
            <Link href="/privacy/" className="hover:text-[#1d1d1f]">{t("Privacy Policy")}</Link>
            <Link href="/terms/" className="hover:text-[#1d1d1f]">{t("Terms of Service")}</Link>
          </nav>
        </section>
      </main>
    </div>
  );
}

/** Floating-label field in the style of Apple ID forms. */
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
          className="peer h-[56px] w-full rounded-2xl border border-[#d2d2d7] bg-white px-4 pt-5 pb-1.5 text-[17px] text-[#1d1d1f] transition-[border-color,box-shadow] outline-none focus:border-[#e11d48] focus:ring-4 focus:ring-[#e11d48]/12"
          style={isPassword ? { paddingRight: 48 } : undefined}
        />
        <label
          htmlFor={id}
          className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-[17px] text-[#86868b] transition-all duration-150 peer-focus:top-[15px] peer-focus:text-[12px] peer-[:not(:placeholder-shown)]:top-[15px] peer-[:not(:placeholder-shown)]:text-[12px]"
        >
          {t(label)}
        </label>
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-label={show ? t("Hide password") : t("Show password")}
            className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1.5 text-[#86868b] hover:bg-black/[0.04] hover:text-[#1d1d1f]"
          >
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {placeholder && <p className="mt-1.5 px-1 text-[12px] text-[#86868b]">{t(placeholder)}</p>}
    </div>
  );
}

export function GoogleButton({ onClick, disabled }: { onClick: () => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="flex h-12 w-full items-center justify-center gap-3 rounded-full border border-[#d2d2d7] bg-white text-[15px] font-medium text-[#1d1d1f] transition-colors hover:bg-[#f5f5f7] disabled:opacity-50"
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
    <div className="flex items-center gap-4 py-1 text-[13px] text-[#86868b]">
      <span className="h-px flex-1 bg-[#e5e5ea]" />
      {t("or")}
      <span className="h-px flex-1 bg-[#e5e5ea]" />
    </div>
  );
}

/** Primary pill button used on the auth screens. */
export function AuthSubmit({ busy, children }: { busy?: boolean; children: ReactNode }) {
  return (
    <button
      type="submit"
      disabled={busy}
      className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#e11d48] text-[16px] font-medium text-white transition-[background-color,transform] hover:bg-[#be123c] active:scale-[0.99] disabled:opacity-60"
    >
      {busy && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
      {children}
    </button>
  );
}

export function FormError({ message }: { message: string | null }) {
  if (!message) return null;
  return <div className="rounded-2xl bg-[#fff1f2] px-4 py-3 text-[14px] text-[#be123c]" role="alert">{t(message)}</div>;
}
