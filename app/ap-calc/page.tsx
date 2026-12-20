"use client";

import Link from "next/link";
import { t } from "@/lib/i18n";
import { BanDoKhaiNiem } from "@/components/apcalc/BanDoKhaiNiem";

const NGAN = [
  { so: "01", href: "/ap-calc/unit/1/", ten: "Theorem vault", mo: "Each unit's ideas, the formulas set in KaTeX, a figure for what they mean geometrically and the mistakes that cost points." },
  { so: "02", href: "/ap-calc/on-tap/", ten: "Practice", mo: "No-calculator and calculator questions by unit, with a hint first and a step-by-step solution after." },
  { so: "03", href: "/ap-calc/thi-thu/", ten: "Mock exam", mo: "Part A without a calculator, then Part B with one, on the clock, with flags and a scratchpad." },
  { so: "04", href: "/ap-calc/frq/", ten: "FRQ grader", mo: "Nine-point free-response questions scored line by line on the scoring guidelines, with a full model solution." },
];

export default function ApCalcHome() {
  return (
    <main className="ap-trang">
      <p className="ap-mo">AP Calculus AB, Unit 1–8</p>
      <h1 className="ap-tieu">{t("The graph paper room")}</h1>
      <p className="ap-dan">{t("A walnut desk, a wooden ruler and a notebook ruled in squares. Follow the arrows from limits to integrals and open any unit.")}</p>
      <BanDoKhaiNiem />
      <nav className="ap-ngan" aria-label={t("Graph paper room sections")}>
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
