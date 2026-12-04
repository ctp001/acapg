"use client";

import { BRAND } from "@/lib/brand";
import { LegalPage } from "@/components/legal/LegalPage";

const n = BRAND.name;

export default function TermsPage() {
  return (
    <LegalPage
      vi={{
        title: "Điều khoản sử dụng",
        body: [
          { h: "Mục đích", p: [`${n} là website luyện thi SAT của ${BRAND.org}, dùng cho mục đích học tập.`] },
          { h: "Tài khoản", p: ["Bạn chịu trách nhiệm giữ bí mật mật khẩu và mọi hoạt động trong tài khoản của mình."] },
          { h: "Điểm số", p: ["Điểm hiển thị trên website chỉ là điểm ước tính để tham khảo, không phải điểm SAT chính thức của College Board."] },
          { h: "Nội dung", p: ["Không sao chép hoặc phát tán lại nội dung đề thi trên website khi chưa được phép."] },
        ],
      }}
      en={{
        title: "Terms of Service",
        body: [
          { h: "Purpose", p: [`${n} is an SAT practice website by ${BRAND.org}, provided for study purposes.`] },
          { h: "Accounts", p: ["You are responsible for keeping your password secret and for activity in your account."] },
          { h: "Scores", p: ["Scores shown on the site are estimates for practice only, not official College Board SAT scores."] },
          { h: "Content", p: ["Do not copy or redistribute the practice content on this site without permission."] },
        ],
      }}
    />
  );
}
