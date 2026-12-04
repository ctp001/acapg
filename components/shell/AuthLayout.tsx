"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { BRAND } from "@/lib/brand";
import { useAuth } from "@/lib/data/auth";
import { Logo } from "@/components/ui/ui";
import { LanguageSwitch } from "@/lib/i18n";
import { t } from "@/lib/i18n";

export function AuthLayout({ title, subtitle, children, footer }: { title: string; subtitle: string; children: ReactNode; footer: ReactNode }) {
  const { demo } = useAuth();
  return (
    <div className="grid min-h-dvh lg:grid-cols-[1fr_1.05fr]">
      <div className="relative flex flex-col px-6 py-8 sm:px-12">
        <Link href="/" className="flex items-center gap-2.5">
          <Logo />
          <span className="text-[19px] font-bold">{BRAND.name}</span>
          <span className="text-[13px] font-semibold text-muted">by {BRAND.org}</span>
        </Link>
        <LanguageSwitch className="absolute top-6 right-6" />
        <div className="mx-auto flex w-full max-w-[400px] flex-1 flex-col justify-center py-10">
          <h1 className="text-[30px] font-bold tracking-tight">{t(title)}</h1>
          <p className="mt-1.5 text-[15px] text-muted">{t(subtitle)}</p>
          {demo && (
            <div className="mt-5 rounded-xl border border-warn/25 bg-warn/5 px-3.5 py-2.5 text-[13px] leading-relaxed text-warn">
              {t("Demo mode — accounts are saved only in this browser. Connect Supabase for real accounts.")}
            </div>
          )}
          <div className="mt-6">{children}</div>
          <div className="mt-6 text-[14px] text-muted">{footer}</div>
          <div className="mt-8 flex gap-4 text-[13px] text-muted">
            <Link href="/privacy/" className="hover:underline">{t("Privacy Policy")}</Link>
            <Link href="/terms/" className="hover:underline">{t("Terms of Service")}</Link>
          </div>
        </div>
      </div>
      <div className="relative hidden overflow-hidden bg-navy lg:block">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(255,143,143,0.35),transparent_60%)]" />
        <div className="relative flex h-full flex-col justify-end p-14 text-white">
          <div className="mb-10 grid max-w-md grid-cols-3 gap-3">
            {[["1600", t("Total")], ["800", t("Reading & Writing")], ["800", t("Math")]].map(([n, l]) => (
              <div key={l} className="rounded-2xl bg-white/8 p-4 ring-1 ring-white/10">
                <div className="text-[26px] font-bold">{n}</div>
                <div className="text-[12px] text-white/70">{l}</div>
              </div>
            ))}
          </div>
          <h2 className="max-w-md text-[34px] leading-tight font-bold">{t("Practice like test day. Improve every week.")}</h2>
          <p className="mt-3 max-w-md text-[16px] text-white/75">{t("Full-length digital SAT practice, targeted problem sets, vocabulary and score tracking in one place.")}</p>
        </div>
      </div>
    </div>
  );
}

export function Field({ label, type = "text", value, onChange, autoComplete, placeholder }: { label: string; type?: string; value: string; onChange: (v: string) => void; autoComplete?: string; placeholder?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[14px] font-semibold text-ink-2">{t(label)}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        placeholder={placeholder ? t(placeholder) : undefined}
        required
        className="h-12 w-full rounded-xl border border-line bg-white px-3.5 text-[15px] outline-none focus:border-navy/50 focus:ring-4 focus:ring-navy/10"
      />
    </label>
  );
}

export function GoogleButton({ onClick, disabled }: { onClick: () => void; disabled?: boolean }) {
  return (
    <button type="button" onClick={onClick} disabled={disabled} className="flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-line text-[15px] font-semibold hover:bg-soft disabled:opacity-50">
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

export function FormError({ message }: { message: string | null }) {
  if (!message) return null;
  return <div className="rounded-xl bg-bad/8 px-3.5 py-2.5 text-[14px] text-bad" role="alert">{t(message)}</div>;
}
