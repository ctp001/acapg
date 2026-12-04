"use client";

import { ArrowLeft, BookOpen, Clock } from "lucide-react";
import { useEffect, useState } from "react";
import { GUIDES } from "@/lib/content/learn";
import { Card, PageTitle } from "@/components/ui/ui";
import { t } from "@/lib/i18n";

export default function GuidesPage() {
  const [id, setId] = useState<string | null>(null);
  useEffect(() => {
    const sync = () => setId(location.hash.slice(1) || null);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  const g = GUIDES.find((x) => x.id === id);
  if (g) {
    return (
      <article className="max-w-3xl">
        <a href="#" className="mb-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-navy"><ArrowLeft size={15} /> {t("All guides")}</a>
        <h1 className="text-[32px] font-bold tracking-tight">{g.title}</h1>
        <div className="mt-2 flex items-center gap-1.5 text-[14px] text-muted"><Clock size={14} /> {t("{n} min read", { n: g.minutes })}</div>
        {g.sections.map((s) => (
          <section key={s.heading} className="mt-8">
            <h2 className="text-[21px] font-bold">{s.heading}</h2>
            {s.paragraphs.map((p, k) => <p key={k} className="mt-3 text-[16px] leading-relaxed text-ink-2">{p}</p>)}
          </section>
        ))}
      </article>
    );
  }
  return (
    <div>
      <PageTitle title={t("Guides")} subtitle={t("Strategy articles on format, scoring, pacing and planning.")} icon={<BookOpen size={22} />} />
      <div className="grid gap-4 md:grid-cols-2">
        {GUIDES.map((x) => (
          <a key={x.id} href={`#${x.id}`}>
            <Card className="h-full p-6 transition-colors hover:bg-soft">
              <div className="text-[18px] font-bold">{x.title}</div>
              <p className="mt-1.5 text-[14px] text-muted">{x.summary}</p>
              <div className="mt-4 flex items-center gap-1.5 text-[13px] text-faint"><Clock size={13} /> {t("{n} min read", { n: x.minutes })}</div>
            </Card>
          </a>
        ))}
      </div>
    </div>
  );
}
