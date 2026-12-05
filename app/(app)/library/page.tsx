"use client";

import Link from "next/link";
import { Library } from "lucide-react";
import { LISTED_MODULES, DOMAINS, PRACTICE_TESTS } from "@/lib/content";
import { COURSE, GUIDES } from "@/lib/content/learn";
import { VOCAB } from "@/lib/content/vocab";
import { Card, PageTitle } from "@/components/ui/ui";
import { t } from "@/lib/i18n";

export default function LibraryPage() {
  const groups = [
    { title: "Practice tests", items: PRACTICE_TESTS.map((pt) => ({ href: "/sat/practice-tests/", label: t(pt.title), meta: t("98 questions") })) },
    { title: "Practice modules", items: LISTED_MODULES.map((m) => ({ href: `/test/?module=${m.id}`, label: `${t(m.testTitle)} · ${m.title.split(" · ")[0]} · ${t(m.title.split(" · ")[1])}`, meta: t("{n} min", { n: m.minutes }) })) },
    { title: "Problem sets", items: DOMAINS.map((d) => ({ href: "/sat/problem-sets/", label: d.label, meta: t(d.section === "rw" ? "Reading & Writing" : "Math") })) },
    { title: "Course units", items: COURSE.map((u) => ({ href: "/sat/course/", label: u.title, meta: t("{n} lessons", { n: u.lessons.length }) })) },
    { title: "Guides", items: GUIDES.map((g) => ({ href: `/sat/guides/#${g.id}`, label: g.title, meta: t("{n} min", { n: g.minutes }) })) },
    { title: "Vocabulary", items: [{ href: "/sat/vocabulary/", label: t("SAT word list"), meta: t("{n} words", { n: VOCAB.length }) }] },
  ];
  return (
    <div>
      <PageTitle title={t("Library")} subtitle={t("Everything available in your account.")} icon={<Library size={22} />} />
      <div className="grid gap-4 md:grid-cols-2">
        {groups.map((g) => (
          <Card key={g.title} className="p-5">
            <div className="mb-2 text-[17px] font-bold">{t(g.title)}</div>
            <div className="divide-y divide-line">
              {g.items.map((it) => (
                <Link key={it.label} href={it.href} className="flex items-center justify-between py-2 text-[14px] hover:text-navy">
                  <span className="truncate">{it.label}</span><span className="ml-3 shrink-0 text-[12px] text-muted">{it.meta}</span>
                </Link>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
