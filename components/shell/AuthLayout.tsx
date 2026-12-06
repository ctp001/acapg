"use client";

import Link from "next/link";
import { useId, useState, type ReactNode } from "react";
import { ArrowDownRight, Eye, EyeOff } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { useAuth } from "@/lib/data/auth";
import { Logo } from "@/components/ui/ui";
import { LanguageSwitch, t } from "@/lib/i18n";
import { TiltCard } from "./Iridescent";
import { DreamScene } from "./DreamScene";
import "@fontsource/be-vietnam-pro/300.css";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/cormorant-garamond/300-italic.css";
import "@fontsource/cormorant-garamond/400-italic.css";

/* Editorial auth screens: a soft 3D set behind, an italic serif + grotesk headline, one frosted card. */

const SANS = '"Be Vietnam Pro", system-ui, sans-serif';
const SERIF = '"Cormorant Garamond", "Times New Roman", serif';

/** Splits a title into an italic serif part and a plain grotesk part: "Welcome back" → ["Welcome", "back"]. */
function splitHero(title: string): [string, string] {
  const w = title.split(" ");
  const k = Math.ceil(w.length / 2);
  return [w.slice(0, k).join(" "), w.slice(k).join(" ")];
}

export function AuthLayout({ title, subtitle, children, footer }: { title: string; subtitle: string; children: ReactNode; footer: ReactNode }) {
  const { demo } = useAuth();
  const [lead, rest] = splitHero(title);
  return (
    <div className="relative min-h-dvh overflow-hidden text-[#21171c]" style={{ fontFamily: SANS }}>
      <DreamScene />

      <header className="relative z-10">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <Logo size={26} />
            <span className="text-[19px] font-light tracking-[-0.03em]">{BRAND.name.toLowerCase()}</span>
            <span className="text-[17px] italic opacity-70" style={{ fontFamily: SERIF }}>by {BRAND.org}</span>
          </Link>
          <div className="rounded-full bg-white/50 backdrop-blur-md"><LanguageSwitch /></div>
        </div>
      </header>

      <main className="relative z-10 mx-auto grid min-h-[calc(100dvh-64px-56px)] max-w-[1280px] items-center gap-10 px-6 py-8 lg:grid-cols-[1fr_430px] lg:gap-16">
        <div className="auth-rise text-center lg:text-left">
          <div className="text-[11px] font-medium tracking-[0.22em] text-[#21171c]/70 uppercase">{BRAND.name} · Digital SAT Prep</div>
          <h1 className="mt-4 leading-[0.92]">
            <span className="block text-[clamp(52px,8vw,118px)] font-light tracking-[-0.02em] italic" style={{ fontFamily: SERIF }}>{lead}</span>
            <span className="block text-[clamp(46px,7vw,104px)] font-medium tracking-[-0.055em]">{rest}</span>
          </h1>
          <p className="mx-auto mt-5 max-w-[380px] text-[16px] leading-relaxed font-light text-[#21171c]/75 lg:mx-0">{t(subtitle)}</p>
        </div>

        <section className="auth-rise mx-auto w-full max-w-[430px] [animation-delay:120ms]">
          <TiltCard>
            <div className="rounded-[28.5px] bg-white/60 p-7 shadow-[0_30px_80px_-24px_rgba(90,30,60,0.45)] backdrop-blur-2xl backdrop-saturate-150 sm:p-9">
              {demo && (
                <div className="mb-6 rounded-2xl bg-[#fff7ed]/90 px-4 py-3 text-[13px] leading-relaxed text-[#9a3412]">
                  {t("Demo mode — accounts are saved only in this browser. Connect Supabase for real accounts.")}
                </div>
              )}
              {children}
            </div>
          </TiltCard>
          <div className="mt-5 text-center text-[14px] text-[#21171c]/80">{footer}</div>
        </section>
      </main>

      <footer className="relative z-10 mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-4 px-6 text-[12px] text-[#21171c]/70">
        <nav className="flex gap-5 whitespace-nowrap">
          <Link href="/privacy/" className="hover:text-[#21171c]">{t("Privacy Policy")}</Link>
          <Link href="/terms/" className="hover:text-[#21171c]">{t("Terms of Service")}</Link>
        </nav>
        <span className="whitespace-nowrap">©{new Date().getFullYear()} {BRAND.org}</span>
      </footer>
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
          className="peer h-[56px] w-full rounded-2xl border border-white/70 bg-white/80 px-4 pt-5 pb-1.5 text-[17px] text-[#1d1d1f] transition-[border-color,box-shadow] outline-none focus:border-[#21171c]/40 focus:bg-white focus:ring-4 focus:ring-white/60"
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
      className="flex h-12 w-full items-center justify-center gap-3 rounded-full border border-white/70 bg-white/80 text-[15px] font-medium text-[#1d1d1f] transition-colors hover:bg-white disabled:opacity-50"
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
      className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#21171c] text-[15px] font-medium text-white transition-[background-color,transform] hover:bg-[#3a2a31] active:scale-[0.99] disabled:opacity-60"
    >
      {busy && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
      {children}
      {!busy && <ArrowDownRight size={16} />}
    </button>
  );
}

export function FormError({ message }: { message: string | null }) {
  if (!message) return null;
  return <div className="rounded-2xl bg-[#fff1f2] px-4 py-3 text-[14px] text-[#be123c]" role="alert">{t(message)}</div>;
}
