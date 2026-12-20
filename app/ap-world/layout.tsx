import type { Metadata } from "next";
import "@/components/apush/apush.css";
import "@/components/apworld/apworld.css";
import { KhungWorld } from "@/components/apworld/KhungWorld";

export const metadata: Metadata = {
  title: "AP World History, Lịch sử thế giới | Thư phòng ACAPG",
  description: "Phòng hải đồ AP World History: Modern: trục thời gian 9 Unit theo bốn mốc lớn, bài giảng tô theo chủ đề SPICE-T kèm so sánh toàn cầu, câu hỏi theo sử liệu, thi thử và chấm SAQ, DBQ, LEQ theo rubric College Board.",
};

export default function ApWorldLayout({ children }: { children: React.ReactNode }) {
  return <KhungWorld>{children}</KhungWorld>;
}
