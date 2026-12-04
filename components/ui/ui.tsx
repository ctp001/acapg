"use client";

import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

export function cn(...p: (string | false | null | undefined)[]) {
  return p.filter(Boolean).join(" ");
}

type Variant = "primary" | "secondary" | "ghost" | "danger";
const V: Record<Variant, string> = {
  primary: "bg-navy text-white hover:bg-navy-2",
  secondary: "border border-line bg-white text-ink hover:bg-soft",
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
        <h1 className="text-[26px] font-bold tracking-tight">{title}</h1>
        {subtitle && <p className="mt-0.5 text-[15px] text-muted">{subtitle}</p>}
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
          {o.label}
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
    <div className="flex flex-col items-start gap-2 rounded-2xl border border-line bg-[#fbfbfd] p-8">
      {icon && <div className="text-navy">{icon}</div>}
      <div className="text-[18px] font-bold">{title}</div>
      {body && <p className="max-w-lg text-[14px] text-muted">{body}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}

export function Logo({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <rect width="40" height="40" rx="11" fill="#2e2862" />
      <path d="M11 27c4-1 6-4 8-8s4-7 10-8" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      <circle cx="11" cy="27" r="3" fill="#8fb0ff" />
      <path d="M26 8l5 3-4 4" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
