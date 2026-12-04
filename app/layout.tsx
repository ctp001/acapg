import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/data/auth";
import { BRAND } from "@/lib/brand";

export const metadata: Metadata = {
  title: `${BRAND.name} by ${BRAND.org} — SAT Prep`,
  description: "Digital SAT practice tests, problem sets, vocabulary and score tracking.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
