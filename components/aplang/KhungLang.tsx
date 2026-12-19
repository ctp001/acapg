"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useAuth } from "@/lib/data/auth";
import { t, LanguageSwitch } from "@/lib/i18n";
import { InkLoader, useRutMuc } from "@/components/thu-phong/InkLoader";
import { NenBienTap } from "./NenBienTap";

export const LANG_NAV = [
  { href: "/ap-lang/", label: "Rhetoric map" },
  { href: "/ap-lang/unit/1/", label: "Lectures", match: "/ap-lang/unit/" },
  { href: "/ap-lang/on-tap/", label: "Passage drills" },
  { href: "/ap-lang/thi-thu/", label: "Mock exam" },
  { href: "/ap-lang/viet-luan/", label: "Essays" },
];

const norm = (p: string | null) => (p ? (p.endsWith("/") ? p : `${p}/`) : "/");

/** Khung riêng của phòng biên tập AP Lang: nền sống, thanh đầu và nút về thư phòng luôn có mặt. */
export function KhungLang({ children }: { children: ReactNode }) {
  const { loading, profile } = useAuth();
  const router = useRouter();
  const path = norm(usePathname());

  useEffect(() => {
    if (!loading && !profile) router.replace(`/login/?next=${encodeURIComponent(path)}`);
  }, [loading, profile, router, path]);
  useRutMuc(!loading && !!profile);

  if (loading || !profile) return <InkLoader />;

  return (
    <div className="ap al">
      <NenBienTap />
      <header className="ap-dau">
        <Link href="/home/" className="ap-ve">
          <ArrowLeft size={17} aria-hidden />
          {t("Back to the study")}
        </Link>
        <div className="ap-hieu">
          <b>AP Lang</b>
          <span>{t("Rhetoric and essays")}</span>
        </div>
        <nav className="ap-dieu" aria-label="AP English Language">
          {LANG_NAV.map((n) => {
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
