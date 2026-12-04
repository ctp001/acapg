import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/data/auth";
import { LanguageProvider } from "@/lib/i18n";
import { BRAND } from "@/lib/brand";

export const metadata: Metadata = {
  title: `${BRAND.name} by ${BRAND.org} — SAT Prep`,
  description: "Digital SAT practice tests, problem sets, vocabulary and score tracking.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>
        <LanguageProvider>
          <AuthProvider>{children}</AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
