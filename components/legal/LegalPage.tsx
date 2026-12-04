"use client";

import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { Logo } from "@/components/ui/ui";
import { LanguageSwitch, useLang } from "@/lib/i18n";

type Section = { h: string; p: string[] };

export function LegalPage({ vi, en }: { vi: { title: string; body: Section[] }; en: { title: string; body: Section[] } }) {
  const lang = useLang((s) => s.lang);
  const doc = lang === "vi" ? vi : en;
  return (
    <div className="min-h-dvh bg-white">
      <header className="mx-auto flex max-w-3xl items-center justify-between px-6 py-6">
        <Link href="/" className="flex items-center gap-2.5">
          <Logo />
          <span className="text-[19px] font-bold">{BRAND.name}</span>
          <span className="text-[13px] font-semibold text-muted">by {BRAND.org}</span>
        </Link>
        <LanguageSwitch />
      </header>
      <main className="mx-auto max-w-3xl px-6 pb-20">
        <h1 className="text-[30px] font-bold tracking-tight">{doc.title}</h1>
        <p className="mt-1 text-[14px] text-muted">{lang === "vi" ? "Cập nhật: 04/12/2026" : "Last updated: December 4, 2026"}</p>
        {doc.body.map((s) => (
          <section key={s.h} className="mt-8">
            <h2 className="text-[19px] font-bold">{s.h}</h2>
            {s.p.map((x, i) => <p key={i} className="mt-2 text-[15.5px] leading-relaxed text-[#333]">{x}</p>)}
          </section>
        ))}
        <p className="mt-10 text-[15px]">{lang === "vi" ? "Liên hệ: " : "Contact: "}<a className="font-semibold text-navy underline" href={`mailto:${BRAND.supportEmail}`}>{BRAND.supportEmail}</a></p>
      </main>
    </div>
  );
}
