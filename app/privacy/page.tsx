"use client";

import { BRAND } from "@/lib/brand";
import { LegalPage } from "@/components/legal/LegalPage";

const n = BRAND.name;

export default function PrivacyPage() {
  return (
    <LegalPage
      vi={{
        title: "Chính sách quyền riêng tư",
        body: [
          { h: "Thông tin chúng tôi thu thập", p: [`Khi bạn tạo tài khoản ${n}, chúng tôi lưu email, tên hiển thị, điểm mục tiêu và ngày thi (nếu bạn nhập). Khi bạn đăng nhập bằng Google, chúng tôi chỉ nhận tên, email và ảnh đại diện từ Google.`, "Khi bạn luyện tập, chúng tôi lưu bài làm, đáp án, thời gian làm từng câu, câu hỏi đã lưu và tiến độ từ vựng để hiển thị kết quả và kế hoạch học cho bạn."] },
          { h: "Cách chúng tôi dùng thông tin", p: ["Thông tin chỉ dùng để đăng nhập, lưu tiến độ học và tính điểm ước tính. Chúng tôi không bán, không cho thuê và không dùng thông tin của bạn để quảng cáo."] },
          { h: "Lưu trữ và bảo mật", p: ["Dữ liệu được lưu trên Supabase. Mỗi tài khoản chỉ đọc và sửa được dữ liệu của chính mình."] },
          { h: "Quyền của bạn", p: ["Bạn có thể sửa hồ sơ trong trang Tài khoản. Để xoá tài khoản và toàn bộ dữ liệu, hãy gửi email cho chúng tôi; chúng tôi sẽ xoá trong vòng 30 ngày."] },
        ],
      }}
      en={{
        title: "Privacy Policy",
        body: [
          { h: "What we collect", p: [`When you create a ${n} account we store your email, display name, target score and test date (if you enter them). If you sign in with Google, we receive only your name, email address and profile picture from Google.`, "When you practice, we store your attempts, answers, time per question, saved questions and vocabulary progress so we can show your results and study plan."] },
          { h: "How we use it", p: ["We use this information only to sign you in, save your progress and estimate your scores. We do not sell or rent your information or use it for advertising."] },
          { h: "Storage and security", p: ["Data is stored with Supabase. Each account can read and change only its own data."] },
          { h: "Your choices", p: ["You can edit your profile on the Account page. To delete your account and all of its data, email us and we will delete it within 30 days."] },
        ],
      }}
    />
  );
}
