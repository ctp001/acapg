"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useAuth } from "@/lib/data/auth";
import { t, LanguageSwitch } from "@/lib/i18n";
import { InkLoader, useRutMuc } from "@/components/thu-phong/InkLoader";
import { NenTieuBan } from "./NenTieuBan";

export const BIO_NAV = [
  { href: "/ap-bio/", label: "Unit map" },
  { href: "/ap-bio/unit/1/", label: "Lectures", match: "/ap-bio/unit/" },
  { href: "/ap-bio/on-tap/", label: "Data drills" },
  { href: "/ap-bio/thi-thu/", label: "Mock exam" },
  { href: "/ap-bio/frq/", label: "FRQ" },
];

const norm = (p: string | null) => (p ? (p.endsWith("/") ? p : `${p}/`) : "/");

/** Khung riêng của phòng tiêu bản AP Biology: nền sống, thanh đầu và nút về thư phòng luôn có mặt. */
export function KhungBio({ children }: { children: ReactNode }) {
  const { loading, profile } = useAuth();
  const router = useRouter();
  const path = norm(usePathname());

  useEffect(() => {
    if (!loading && !profile) router.replace(`/login/?next=${encodeURIComponent(path)}`);
  }, [loading, profile, router, path]);
  useRutMuc(!loading && !!profile);

  if (loading || !profile) return <InkLoader />;

  return (
    <div className="ap ab">
      <NenTieuBan />
      <header className="ap-dau">
        <Link href="/home/" className="ap-ve">
          <ArrowLeft size={17} aria-hidden />
          {t("Back to the study")}
        </Link>
        <div className="ap-hieu">
          <b>AP Biology</b>
          <span>{t("Specimen room")}</span>
        </div>
        <nav className="ap-dieu" aria-label="AP Biology">
          {BIO_NAV.map((n) => {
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
