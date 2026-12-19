import type { Metadata } from "next";
import "@/components/apush/apush.css";
import "@/components/apbio/apbio.css";
import { KhungBio } from "@/components/apbio/KhungBio";

export const metadata: Metadata = {
  title: "AP Biology, Sinh học | Thư phòng ACAPG",
  description: "Phòng tiêu bản AP Biology: bản đồ 8 Unit, bài giảng có ghi chú cơ chế và phương trình, câu hỏi theo số liệu thí nghiệm, thi thử có bảng công thức và chấm FRQ theo hướng dẫn chấm của College Board.",
};

export default function ApBioLayout({ children }: { children: React.ReactNode }) {
  return <KhungBio>{children}</KhungBio>;
}
