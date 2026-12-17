"use client";

import { ChevronDown, GraduationCap, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { COURSE } from "@/lib/content/learn";
import { useUserData } from "@/lib/data/store";
import { Card, LinkButton, PageTitle, Pill, ProgressBar, cn } from "@/components/ui/ui";
import { t } from "@/lib/i18n";
import { SEAL } from "@/lib/nom";
import "@/components/thu-phong/thu-phong.css";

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
      {/* cả khóa học là một quyển sách đóng chỉ: mỗi phần một chương, mỗi bài một dòng mục lục */}
      <div className="tpa-so">
        {COURSE.map((u, ui) => (
          <section key={u.id} className="tpa-chuong">
            <div className="tpa-chuong-dau">
              <span className="tpa-chuong-so">{t("Chapter {n}", { n: ui + 1 })}</span>
              <h2 className="tpa-chuong-ten">{u.title}</h2>
              <Pill tone={u.section === "rw" ? "rw" : "math"}>{t(u.section === "rw" ? "Reading & Writing" : "Math")}</Pill>
              <span className="ml-auto text-[14px] text-muted">{t("{d}/{t} done", { d: u.lessons.filter((l) => doneIds.has(l.id)).length, t: u.lessons.length })}</span>
            </div>
            {u.lessons.map((l, li) => {
              const isOpen = open === l.id;
              const xong = doneIds.has(l.id);
              return (
                <div key={l.id} id={l.id} className="tpa-muc-luc">
                  <button onClick={() => setOpen(isOpen ? null : l.id)} aria-expanded={isOpen} className="tpa-muc-luc-dong">
                    <span className="tpa-muc-luc-so tabular">{ui + 1}.{li + 1}</span>
                    <span className="tpa-muc-luc-ten">{l.title}</span>
                    <span className="tpa-muc-luc-phut tabular">{t("{n} min", { n: l.minutes })}</span>
                    {xong
                      ? <span className="tpa-dau-nho" lang="vi-Hani" title={t("Done")}>{SEAL.chu}</span>
                      : <span className="tpa-dau-trong" aria-hidden />}
                    <span className="sr-only">{xong ? t("Done") : t("Not studied yet")}</span>
                    <ChevronDown size={17} className={cn("shrink-0 text-muted transition-transform", isOpen && "rotate-180")} />
                  </button>
                  {isOpen && (
                    <div className="tpa-muc-luc-than space-y-3 text-[15px] leading-relaxed text-ink-2">
                      {l.body.map((p, k) => <p key={k}>{p}</p>)}
                      <LinkButton href={`/test/?lesson=${l.id}`} className="mt-2"><Play size={14} fill="currentColor" /> {t("Practice this lesson")}</LinkButton>
                    </div>
                  )}
                </div>
              );
            })}
          </section>
        ))}
      </div>
    </div>
  );
}
