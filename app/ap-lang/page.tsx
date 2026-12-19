"use client";

import Link from "next/link";
import { t } from "@/lib/i18n";
import { BanDoTuTu } from "@/components/aplang/BanDoTuTu";

const NGAN = [
  { so: "01", href: "/ap-lang/unit/1/", ten: "Lectures", mo: "Nine units. Rhetorical terms are underlined in red as you read, with margin notes that compare the move to Vietnamese argument." },
  { so: "02", href: "/ap-lang/on-tap/", ten: "Passage drills", mo: "A line-numbered passage or a student draft on the left, a Reading or Writing question on the right, and an editor's verdict on every answer." },
  { so: "03", href: "/ap-lang/thi-thu/", ten: "Mock exam", mo: "45 questions in 60 minutes, then three essays in 2 hours 15 minutes, with flags, a scratchpad and a highlighter." },
  { so: "04", href: "/ap-lang/viet-luan/", ten: "Essays", mo: "Synthesis, rhetorical analysis and argument, scored on the six-point rubric, sentence by sentence." },
];

export default function ApLangHome() {
  return (
    <main className="ap-trang">
      <p className="ap-mo">AP English Language and Composition</p>
      <h1 className="ap-tieu">{t("The editing room")}</h1>
      <p className="ap-dan">{t("An English newsroom's proof desk beside a Vietnamese scholar's brush and ink. Pick a unit to see which skills it trains.")}</p>
      <BanDoTuTu />
      <nav className="ap-ngan" aria-label={t("Editing room sections")}>
        {NGAN.map((n) => (
          <Link key={n.so} href={n.href}>
            <span className="so">{n.so}</span>
            <h3><span className="ap-gon">{t(n.ten)}</span></h3>
            <p>{t(n.mo)}</p>
          </Link>
        ))}
      </nav>
    </main>
  );
}
