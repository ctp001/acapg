"use client";

import { Bookmark, BookmarkX } from "lucide-react";
import { useState } from "react";
import { DOMAIN_LABEL, QUESTION_MAP } from "@/lib/content";
import { useUserData } from "@/lib/data/store";
import { Card, EmptyState, LinkButton, PageTitle, Pill } from "@/components/ui/ui";
import { t } from "@/lib/i18n";

export default function SavedPage() {
  const { saved, toggleSaved } = useUserData();
  const [open, setOpen] = useState<string | null>(null);
  const qs = [...saved].map((id) => QUESTION_MAP.get(id)).filter((q): q is NonNullable<typeof q> => !!q);
  return (
    <div>
      <PageTitle title={t("Saved questions")} subtitle={t("Questions you bookmarked during practice.")} icon={<Bookmark size={22} />} actions={qs.length ? <LinkButton href="/test/?saved=1">{t("Practice saved ({n})", { n: qs.length })}</LinkButton> : undefined} />
      {qs.length === 0 ? (
        <EmptyState icon={<Bookmark size={28} />} title={t("No saved questions yet")} body={t("Use the Save button on any question during a test or problem set to collect it here.")} action={<LinkButton href="/sat/problem-sets/">{t("Browse problem sets")}</LinkButton>} />
      ) : (
        <Card className="divide-y divide-line">
          {qs.map((q) => (
            <div key={q.id} className="p-4">
              <div className="flex items-center gap-3">
                <Pill tone={q.section === "rw" ? "rw" : "math"}>{DOMAIN_LABEL[q.domain]}</Pill>
                <button onClick={() => setOpen(open === q.id ? null : q.id)} className="min-w-0 flex-1 truncate text-left text-[15px] hover:underline">{q.prompt.split("\n").at(-1)}</button>
                <button onClick={() => void toggleSaved(q.id)} className="flex items-center gap-1 text-[13px] font-semibold text-muted hover:text-bad"><BookmarkX size={15} /> {t("Remove")}</button>
              </div>
              {open === q.id && <div className="mt-3 rounded-xl bg-soft p-4 text-[14px] leading-relaxed">{q.explanation}</div>}
            </div>
          ))}
        </Card>
      )}
    </div>
  );
}
