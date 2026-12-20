"use client";

import Link from "next/link";
import { t } from "@/lib/i18n";
import { TrucWorld } from "@/components/apworld/TrucWorld";

const NGAN = [
  { so: "01", href: "/ap-world/unit/1/", ten: "Lectures", mo: "Themes marked by SPICE-T as you read, with margin notes comparing regions in the same years, Đại Việt included." },
  { so: "02", href: "/ap-world/on-tap/", ten: "Source drills", mo: "A primary source, table or trade map on the left, a reasoning question on the right, and the global context behind every answer." },
  { so: "03", href: "/ap-world/thi-thu/", ten: "Mock exam", mo: "A timed section with flags and a highlighter, scored by unit, by region and by historical thinking skill." },
  { so: "04", href: "/ap-world/viet-luan/", ten: "SAQ, DBQ, LEQ", mo: "Short answers, a seven-document DBQ and long essays, scored on the College Board rubrics." },
];

export default function ApWorldHome() {
  return (
    <main className="ap-trang">
      <p className="ap-mo">AP World History: Modern, c. 1200 {t("to the present")}</p>
      <h1 className="ap-tieu">{t("The chart room")}</h1>
      <p className="ap-dan">{t("Old sea charts, a brass compass and the routes that tied the world together. Pick a unit on the timeline to open its file.")}</p>
      <TrucWorld />
      <nav className="ap-ngan" aria-label={t("Chart room sections")}>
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
