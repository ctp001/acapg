"use client";

import Link from "next/link";
import { t } from "@/lib/i18n";
import { TrucThoiGian } from "@/components/apush/TrucThoiGian";

const NGAN = [
  { so: "01", href: "/apush/thoi-ky/3/", ten: "Lectures", mo: "Nine periods on one line. Each lecture marks the key concepts and sets Vietnamese history in the margin." },
  { so: "02", href: "/apush/on-tap/", ten: "Source drills", mo: "A primary source on the left, an inference question on the right, and a reason for every answer." },
  { so: "03", href: "/apush/thi-thu/", ten: "Mock exam", mo: "A timed section with flags and a highlighter, scored by period and by historical thinking skill." },
  { so: "04", href: "/apush/viet-luan/", ten: "DBQ & LEQ", mo: "Write against the clock with the documents at hand, then get a score on the College Board rubric." },
];

export default function ApushHome() {
  return (
    <main className="ap-trang">
      <p className="ap-mo">AP U.S. History, 1491 {t("to the present")}</p>
      <h1 className="ap-tieu">{t("The American history archive")}</h1>
      <p className="ap-dan">{t("Federalist essays and old sea charts on do paper, read beside the history of Vietnam in the same years. Pick a period to open its file.")}</p>

      <TrucThoiGian />

      <nav className="ap-ngan" aria-label={t("Archive sections")}>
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
