import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/data/auth";
import { LanguageProvider } from "@/lib/i18n";
import { BRAND } from "@/lib/brand";
import { GhiLuot } from "@/components/thu-phong/DemLuot";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ctp001.github.io";
const TITLE = `Thư phòng ${BRAND.name}: luyện thi Digital SAT`;
const DESC = "Đề thi thử Digital SAT đầy đủ, bộ bài tập theo chủ đề, từ vựng và theo dõi điểm. Mỗi ngày một trang, mỗi tuần một đề.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: TITLE,
  description: DESC,
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: `${BRAND.name} by ${BRAND.org}`,
    title: TITLE,
    description: DESC,
    url: `${BASE}/`,
    images: [{ url: `${BASE}/og.jpg`, width: 1200, height: 630, alt: "Thư phòng ACAPG: cửa sổ tròn, đôi câu đối, quan văn và quan võ" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: [`${BASE}/og.jpg`] },
};

/* Đoạn mở màn ở trang chủ bắt đầu trong bóng tối: hạ đèn ngay trước khi trang vẽ, để không nháy sáng rồi mới tối lại
   (xem data-mo trong components/but-muc/but-muc.css). Các trang khác không bị đụng tới. */
const HA_DEN = `try{if(location.pathname.replace(/\\/+$/,"")===${JSON.stringify(BASE)}&&scrollY<5&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&!sessionStorage.getItem("bm.da-viet"))document.documentElement.dataset.mo="1"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: HA_DEN }} />
        <LanguageProvider>
          <AuthProvider>{children}</AuthProvider>
          <GhiLuot />
        </LanguageProvider>
      </body>
    </html>
  );
}
