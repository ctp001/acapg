"use client";

import { Clock, Layers, Play } from "lucide-react";
import Link from "next/link";
import { ALL_MODULES } from "@/lib/content";
import { useUserData } from "@/lib/data/store";
import { Card, LinkButton, PageTitle, Pill } from "@/components/ui/ui";

export default function ModulesPage() {
  const { attempts } = useUserData();
  return (
    <div>
      <PageTitle title="Practice modules" subtitle="Take a single timed module when you don’t have time for a full test." icon={<Layers size={22} />} />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {ALL_MODULES.map((m) => {
          const mine = attempts.filter((a) => a.kind === "module" && a.refId === m.id);
          const last = mine.at(-1);
          return (
            <Card key={m.id} className="p-6">
              <Pill tone={m.section === "rw" ? "rw" : "math"}>{m.section === "rw" ? "Reading & Writing" : "Math"}</Pill>
              <h2 className="mt-3 text-[19px] font-bold">{m.testTitle} · {m.title.split(" · ")[1]}</h2>
              <div className="mt-1 flex items-center gap-1.5 text-[14px] text-muted"><Clock size={14} /> {m.minutes} min · {m.questionIds.length} questions</div>
              <div className="mt-5 flex items-center gap-3">
                <LinkButton href={`/test/?module=${m.id}`}><Play size={14} fill="currentColor" /> {last ? "Retake" : "Start"}</LinkButton>
                {last && <Link href={`/results/?id=${last.id}`} className="text-[14px] font-semibold text-navy hover:underline">Last: {last.correct}/{last.total} correct</Link>}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
