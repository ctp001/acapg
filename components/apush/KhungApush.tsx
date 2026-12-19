"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useAuth } from "@/lib/data/auth";
import { t, LanguageSwitch } from "@/lib/i18n";
import { InkLoader, useRutMuc } from "@/components/thu-phong/InkLoader";
import { NenLuuTru } from "./NenLuuTru";

export const APUSH_NAV = [
  { href: "/apush/", label: "Archive" },
  { href: "/apush/thoi-ky/3/", label: "Lectures", match: "/apush/thoi-ky/" },
  { href: "/apush/on-tap/", label: "Source drills" },
  { href: "/apush/thi-thu/", label: "Mock exam" },
  { href: "/apush/viet-luan/", label: "DBQ & LEQ" },
];

const norm = (p: string | null) => (p ? (p.endsWith("/") ? p : `${p}/`) : "/");

/** Khung riêng của phòng lưu trữ APUSH: nền sống, thanh đầu và nút về thư phòng luôn có mặt. */
export function KhungApush({ children }: { children: ReactNode }) {
  const { loading, profile } = useAuth();
  const router = useRouter();
  const path = norm(usePathname());

  useEffect(() => {
    if (!loading && !profile) router.replace(`/login/?next=${encodeURIComponent(path)}`);
  }, [loading, profile, router, path]);
  useRutMuc(!loading && !!profile);

  if (loading || !profile) return <InkLoader />;

  return (
    <div className="ap">
      <NenLuuTru />
      <header className="ap-dau">
        <Link href="/home/" className="ap-ve">
          <ArrowLeft size={17} aria-hidden />
          {t("Back to the study")}
        </Link>
        <div className="ap-hieu">
          <b>APUSH</b>
          <span>{t("U.S. History archive")}</span>
        </div>
        <nav className="ap-dieu" aria-label="APUSH">
          {APUSH_NAV.map((n) => {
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
