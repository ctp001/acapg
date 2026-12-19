import type { Metadata } from "next";
import "@/components/apush/apush.css";
import { KhungApush } from "@/components/apush/KhungApush";

export const metadata: Metadata = {
  title: "APUSH, Lịch sử Hoa Kỳ | Thư phòng ACAPG",
  description: "Phòng lưu trữ AP U.S. History: trục 9 Period, bài giảng có ghi chú so sánh với sử Việt, trắc nghiệm theo tư liệu gốc, thi thử và chấm DBQ, LEQ theo rubric College Board.",
};

export default function ApushLayout({ children }: { children: React.ReactNode }) {
  return <KhungApush>{children}</KhungApush>;
}
