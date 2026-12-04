"use client";

import { CheckCircle2, ChevronDown, Clock, GraduationCap, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { COURSE } from "@/lib/content/learn";
import { useUserData } from "@/lib/data/store";
import { Card, LinkButton, PageTitle, Pill, ProgressBar, cn } from "@/components/ui/ui";
import { t } from "@/lib/i18n";

export default function CoursePage() {
  const { attempts } = useUserData();
  const [open, setOpen] = useState<string | null>(null);
  useEffect(() => {
    const h = location.hash.slice(1);
    if (h) setOpen(h);
  }, []);
  const doneIds = new Set(attempts.filter((a) => a.refId.startsWith("lesson:")).map((a) => a.refId.slice(7)));
  const total = COURSE.reduce((s, u) => s + u.lessons.length, 0);
  return (
    <div>
      <PageTitle title={t("Course")} subtitle={t("Short lessons on every tested skill, each followed by practice questions.")} icon={<GraduationCap size={22} />} />
      <Card className="mb-6 p-5">
        <div className="mb-2 flex justify-between text-[14px]"><span className="font-semibold">{t("Course progress")}</span><span className="text-muted">{t("{d}/{t} lessons", { d: doneIds.size, t: total })}</span></div>
        <ProgressBar value={doneIds.size / total} />
      </Card>
      <div className="space-y-5">
        {COURSE.map((u) => (
          <Card key={u.id} className="overflow-hidden">
            <div className="flex items-center gap-3 border-b border-line px-6 py-4">
              <Pill tone={u.section === "rw" ? "rw" : "math"}>{t(u.section === "rw" ? "Reading & Writing" : "Math")}</Pill>
              <h2 className="text-[18px] font-bold">{u.title}</h2>
              <span className="ml-auto text-[13px] text-muted">{t("{d}/{t} done", { d: u.lessons.filter((l) => doneIds.has(l.id)).length, t: u.lessons.length })}</span>
            </div>
            {u.lessons.map((l) => {
              const isOpen = open === l.id;
              return (
                <div key={l.id} id={l.id} className="border-b border-line last:border-b-0">
                  <button onClick={() => setOpen(isOpen ? null : l.id)} className="flex w-full items-center gap-3 px-6 py-3.5 text-left hover:bg-soft">
                    {doneIds.has(l.id) ? <CheckCircle2 size={19} className="text-good" /> : <span className="h-[19px] w-[19px] rounded-full border-2 border-line" />}
                    <span className="flex-1 text-[15px] font-semibold">{l.title}</span>
                    <span className="flex items-center gap-1 text-[13px] text-muted"><Clock size={13} /> {t("{n} min", { n: l.minutes })}</span>
                    <ChevronDown size={17} className={cn("text-muted transition-transform", isOpen && "rotate-180")} />
                  </button>
                  {isOpen && (
                    <div className="space-y-3 px-6 pt-1 pb-6 pl-[58px] text-[15px] leading-relaxed text-ink-2">
                      {l.body.map((p, k) => <p key={k}>{p}</p>)}
                      <LinkButton href={`/test/?lesson=${l.id}`} className="mt-2"><Play size={14} fill="currentColor" /> {t("Practice this lesson")}</LinkButton>
                    </div>
                  )}
                </div>
              );
            })}
          </Card>
        ))}
      </div>
    </div>
  );
}
