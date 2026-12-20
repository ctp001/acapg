"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useAuth } from "@/lib/data/auth";
import { t, LanguageSwitch } from "@/lib/i18n";
import { InkLoader, useRutMuc } from "@/components/thu-phong/InkLoader";
import { NenOLy } from "./NenOLy";

export const CALC_NAV = [
  { href: "/ap-calc/", label: "Concept map" },
  { href: "/ap-calc/unit/1/", label: "Theorem vault", match: "/ap-calc/unit/" },
  { href: "/ap-calc/on-tap/", label: "Practice" },
  { href: "/ap-calc/thi-thu/", label: "Mock exam" },
  { href: "/ap-calc/frq/", label: "FRQ grader" },
];

const norm = (p: string | null) => (p ? (p.endsWith("/") ? p : `${p}/`) : "/");

/** Khung riêng của phòng AP Calculus: nền giấy ô ly sống, thanh đầu và nút về thư phòng luôn có mặt. */
export function KhungCalc({ children }: { children: ReactNode }) {
  const { loading, profile } = useAuth();
  const router = useRouter();
  const path = norm(usePathname());

  useEffect(() => {
    if (!loading && !profile) router.replace(`/login/?next=${encodeURIComponent(path)}`);
  }, [loading, profile, router, path]);
  useRutMuc(!loading && !!profile);

  if (loading || !profile) return <InkLoader />;

  return (
    <div className="ap ac">
      <NenOLy />
      <header className="ap-dau">
        <Link href="/" className="ap-ve">
          <ArrowLeft size={17} aria-hidden />
          {t("Back to the study")}
        </Link>
        <div className="ap-hieu">
          <b>AP Calculus</b>
          <span>{t("Graph paper room")}</span>
        </div>
        <nav className="ap-dieu" aria-label="AP Calculus">
          {CALC_NAV.map((n) => {
            const on = n.match ? path.startsWith(n.match) : path === n.href;
            return (
              <Link key={n.href} href={n.href} aria-current={on ? "page" : undefined}>
                {t(n.label)}
              </Link>
            );
          })}
        </nav>
        <div className="hidden sm:block"><LanguageSwitch /></div>
      </header>
      {children}
    </div>
  );
}
