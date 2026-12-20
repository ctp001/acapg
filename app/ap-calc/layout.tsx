import type { Metadata } from "next";
import "@/components/apush/apush.css";
import "@/components/apcalc/apcalc.css";
import { KhungCalc } from "@/components/apcalc/KhungCalc";

export const metadata: Metadata = {
  title: "AP Calculus AB, Giải tích | Thư phòng ACAPG",
  description: "Phòng giấy ô ly AP Calculus AB: bản đồ khái niệm 8 Unit, kho định lý và công thức KaTeX kèm ý nghĩa hình học, luyện trắc nghiệm không máy tính và có máy tính với gợi ý và lời giải từng bước, thi thử Part A và Part B, chấm FRQ 9 điểm theo Scoring Guidelines.",
};

export default function ApCalcLayout({ children }: { children: React.ReactNode }) {
  return <KhungCalc>{children}</KhungCalc>;
}
