"use client";

import Link from "next/link";
import { t } from "@/lib/i18n";
import { BanDoUnit } from "@/components/apbio/BanDoUnit";

const NGAN = [
  { so: "01", href: "/ap-bio/unit/1/", ten: "Lectures", mo: "Eight units on one map. Each lecture marks the key processes and keeps mechanism and equation notes in the margin." },
  { so: "02", href: "/ap-bio/on-tap/", ten: "Data drills", mo: "A table, graph, sequence or gel on the left, an analysis question on the right, and the biology behind every answer." },
  { so: "03", href: "/ap-bio/thi-thu/", ten: "Mock exam", mo: "A timed section with the formula sheet, flags and a highlighter, scored by unit and by science practice." },
  { so: "04", href: "/ap-bio/frq/", ten: "FRQ", mo: "Long and short free-response questions, scored point by point against a College Board style guide." },
];

export default function ApBioHome() {
  return (
    <main className="ap-trang">
      <p className="ap-mo">AP Biology, Unit 1 {t("to")} Unit 8</p>
      <h1 className="ap-tieu">{t("The specimen room")}</h1>
      <p className="ap-dan">{t("A naturalist's field notebook on one side, a modern lab bench on the other. Pick a unit to open its file.")}</p>
      <BanDoUnit />
      <nav className="ap-ngan" aria-label={t("Lab sections")}>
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
