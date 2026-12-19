import type { Metadata } from "next";
import "@/components/apush/apush.css";
import "@/components/aplang/aplang.css";
import { KhungLang } from "@/components/aplang/KhungLang";

export const metadata: Metadata = {
  title: "AP Lang, Tu từ và luận văn | Thư phòng ACAPG",
  description: "Phòng biên tập AP English Language and Composition: bản đồ 9 Unit theo bốn trụ cột kỹ năng, bài giảng gạch son biện pháp tu từ, câu hỏi Reading và Writing theo đoạn trích đánh số dòng, thi thử và chấm ba dạng bài luận theo rubric 6 điểm.",
};

export default function ApLangLayout({ children }: { children: React.ReactNode }) {
  return <KhungLang>{children}</KhungLang>;
}
