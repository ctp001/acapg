"use client";

import { ClipboardList, Clock, Play } from "lucide-react";
import Link from "next/link";
import { PRACTICE_TESTS } from "@/lib/content";
import { allModulesOf } from "@/lib/content/define";
import { useUserData } from "@/lib/data/store";
import { fullTests } from "@/lib/stats";
import { Card, LinkButton, PageTitle, Pill } from "@/components/ui/ui";

export default function PracticeTestsPage() {
  const { attempts } = useUserData();
  const done = fullTests(attempts);
  return (
    <div>
      <PageTitle title="Practice tests" subtitle="Full-length, timed digital SAT practice with estimated scores." icon={<ClipboardList size={22} />} />
      <div className="space-y-4">
        {PRACTICE_TESTS.map((t) => {
          const mine = done.filter((a) => a.refId === t.id);
          const last = mine.at(-1);
          return (
            <Card key={t.id} className="p-6">
              <div className="flex flex-wrap items-start gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2"><h2 className="text-[20px] font-bold">{t.title}</h2>{last && <Pill tone="good">Completed {mine.length}×</Pill>}</div>
                  <p className="mt-1 text-[15px] text-muted">{t.description}</p>
                  <div className="mt-3 flex items-center gap-1.5 text-[14px] text-ink-2"><Clock size={15} /> 2 h 14 min · 98 questions · adaptive Module 2</div>
                  <p className="mt-2 max-w-2xl text-[13px] text-muted">Answer at least {Math.round(t.routing.threshold * 100)}% of Module 1 correctly to get the harder Module 2, which can reach 800. The easier Module 2 tops out around {t.routing.easierCap}, as on the real test.</p>
                </div>
                <div className="ml-auto flex gap-2">
                  {last && <LinkButton variant="secondary" href={`/results/?id=${last.id}`}>Last result: {last.totalScore}</LinkButton>}
                  <LinkButton href={`/test/?test=${t.id}`}><Play size={15} fill="currentColor" /> Start test</LinkButton>
                </div>
              </div>
              <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {allModulesOf(t).map((m) => (
                  <Link key={m.id} href={`/test/?module=${m.id}`} className="rounded-xl border border-line p-4 hover:bg-soft">
                    <Pill tone={m.section === "rw" ? "rw" : "math"}>{m.section === "rw" ? "Reading & Writing" : "Math"}</Pill>
                    <div className="mt-2 font-semibold">{m.title.split(" · ")[1]}</div>
                    <div className="text-[13px] text-muted">{m.questionIds.length} questions · {m.minutes} min</div>
                  </Link>
                ))}
              </div>
            </Card>
          );
        })}
        <Card className="p-6">
          <div className="text-[15px] font-bold">More tests coming</div>
          <p className="mt-1 text-[14px] text-muted">New tests added in <code className="rounded bg-soft px-1">lib/content/tests</code> appear here automatically (see HUONG-DAN-THEM-DE.md).</p>
        </Card>
      </div>
    </div>
  );
}
