"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useAuth } from "@/lib/data/auth";
import { t, LanguageSwitch } from "@/lib/i18n";
import { InkLoader, useRutMuc } from "@/components/thu-phong/InkLoader";
import { NenHaiDo } from "./NenHaiDo";

export const WORLD_NAV = [
  { href: "/ap-world/", label: "Timeline" },
  { href: "/ap-world/unit/1/", label: "Lectures", match: "/ap-world/unit/" },
  { href: "/ap-world/on-tap/", label: "Source drills" },
  { href: "/ap-world/thi-thu/", label: "Mock exam" },
  { href: "/ap-world/viet-luan/", label: "SAQ, DBQ, LEQ" },
];

const norm = (p: string | null) => (p ? (p.endsWith("/") ? p : `${p}/`) : "/");

/** Khung riêng của phòng hải đồ AP World: nền sống, thanh đầu và nút về thư phòng luôn có mặt. */
export function KhungWorld({ children }: { children: ReactNode }) {
  const { loading, profile } = useAuth();
  const router = useRouter();
  const path = norm(usePathname());

  useEffect(() => {
    if (!loading && !profile) router.replace(`/login/?next=${encodeURIComponent(path)}`);
  }, [loading, profile, router, path]);
  useRutMuc(!loading && !!profile);

  if (loading || !profile) return <InkLoader />;

  return (
    <div className="ap aw">
      <NenHaiDo />
      <header className="ap-dau">
        <Link href="/" className="ap-ve">
          <ArrowLeft size={17} aria-hidden />
          {t("Back to the study")}
        </Link>
        <div className="ap-hieu">
          <b>AP World</b>
          <span>{t("Trade routes room")}</span>
        </div>
        <nav className="ap-dieu" aria-label="AP World History">
          {WORLD_NAV.map((n) => {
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
