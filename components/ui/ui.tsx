"use client";

import Link from "next/link";
import logoSrc from "./logo.png";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { t } from "@/lib/i18n";

export function cn(...p: (string | false | null | undefined)[]) {
  return p.filter(Boolean).join(" ");
}

type Variant = "primary" | "secondary" | "ghost" | "danger";
const V: Record<Variant, string> = {
  primary: "btn-3d bg-navy font-[family-name:var(--font-display)] !font-bold tracking-wide text-white",
  secondary: "btn-3d btn-3d-light border-2 border-[#e6ddd2] bg-white text-ink",
  ghost: "text-ink-2 hover:bg-soft",
  danger: "text-bad hover:bg-bad/5",
};

export function Button({ variant = "primary", className, ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button
      className={cn(
        "inline-flex h-10 items-center justify-center gap-2 rounded-xl px-4 text-[14px] font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50",
        V[variant],
        className,
      )}
      {...p}
    />
  );
}

export function LinkButton({ href, variant = "primary", className, children }: { href: string; variant?: Variant; className?: string; children: ReactNode }) {
  return (
    <Link href={href} className={cn("inline-flex h-10 items-center justify-center gap-2 rounded-xl px-4 text-[14px] font-semibold transition-colors", V[variant], className)}>
      {children}
    </Link>
  );
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("rounded-2xl border border-line bg-white", className)}>{children}</div>;
}

export function PageTitle({ title, subtitle, icon, actions }: { title: string; subtitle?: string; icon?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-center gap-4">
      {icon && <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-white">{icon}</div>}
      <div className="min-w-0">
        <h1 className="text-[26px] font-bold tracking-tight">{t(title)}</h1>
        {subtitle && <p className="mt-0.5 text-[15px] text-muted">{t(subtitle)}</p>}
      </div>
      {actions && <div className="ml-auto flex items-center gap-2">{actions}</div>}
    </div>
  );
}

export function Segmented<T extends string>({ value, onChange, options, className }: { value: T; onChange: (v: T) => void; options: { value: T; label: string }[]; className?: string }) {
  return (
    <div className={cn("inline-flex rounded-xl border border-line bg-soft p-1", className)}>
      {options.map((o) => (
        <button
          key={o.value}
          onClick={() => onChange(o.value)}
          className={cn("h-9 rounded-lg px-4 text-[14px] font-semibold transition-colors", value === o.value ? "bg-white text-ink shadow-[0_1px_2px_rgba(30,27,75,0.08)]" : "text-ink-2 hover:text-ink")}
        >
          {t(o.label)}
        </button>
      ))}
    </div>
  );
}

export function ProgressBar({ value, tone = "navy" }: { value: number; tone?: "navy" | "rw" | "math" | "good" }) {
  const color = { navy: "bg-navy", rw: "bg-rw", math: "bg-math", good: "bg-good" }[tone];
  return (
    <div className="h-2 overflow-hidden rounded-full bg-soft">
      <div className={cn("h-full rounded-full transition-[width]", color)} style={{ width: `${Math.round(Math.max(0, Math.min(1, value)) * 100)}%` }} />
    </div>
  );
}

export function Pill({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "rw" | "math" | "good" | "bad" | "warn" }) {
  const t = {
    neutral: "bg-soft text-ink-2",
    rw: "bg-rw-bg text-rw",
    math: "bg-math-bg text-math",
    good: "bg-good/10 text-good",
    bad: "bg-bad/10 text-bad",
    warn: "bg-warn/10 text-warn",
  }[tone];
  return <span className={cn("inline-flex h-6 items-center rounded-full px-2.5 text-[12px] font-bold", t)}>{children}</span>;
}

export function EmptyState({ icon, title, body, action }: { icon?: ReactNode; title: string; body?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-2 rounded-2xl border border-line bg-[#fffafa] p-8">
      {icon && <div className="text-navy">{icon}</div>}
      <div className="text-[18px] font-bold">{t(title)}</div>
      {body && <p className="max-w-lg text-[14px] text-muted">{t(body)}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}

export function Logo({ size = 34 }: { size?: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={logoSrc.src} width={size} height={size} alt="" className="rounded-[10px]" />;
}
