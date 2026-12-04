# ACAPG (GCH): web luyện thi SAT

Ứng dụng luyện Digital SAT, có đăng nhập, gồm: thi thử đầy đủ (giao diện kiểu Bluebook), module lẻ, problem sets, luyện liên tục, từ vựng, bài học, hướng dẫn, công cụ học tập và trang thống kê điểm.

Tên sản phẩm (ACAPG) và tổ chức (GCH) nằm trong `lib/brand.ts`.

## Chạy thử ngay (chế độ demo)

```bash
npm install
npm run dev        # mở http://localhost:3000
```

Khi chưa có khóa Supabase, app chạy ở **chế độ demo**: tài khoản và tiến độ chỉ lưu trong trình duyệt đang dùng.

## Bật đăng nhập thật (Supabase, gói miễn phí)

1. Vào https://supabase.com, đăng ký và bấm **New project**.
2. Vào **SQL Editor → New query**, dán toàn bộ nội dung file `supabase/schema.sql` và bấm **Run**. Lệnh này tạo các bảng, bật Row Level Security (mỗi người chỉ thấy dữ liệu của mình) và tự tạo hồ sơ khi có người đăng ký.
3. Vào **Project Settings → API**, chép **Project URL** và **anon public key**.
4. Sao chép `.env.example` thành `.env.local` rồi điền hai giá trị vừa chép:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
   ```
5. Vào **Authentication → URL Configuration**:
   - Site URL: địa chỉ web của anh (ví dụ `https://acapg.onrender.com`)
   - Redirect URLs: thêm `https://<địa-chỉ-web>/**` và `http://localhost:3000/**`
6. (Tùy chọn) Đăng nhập Google: vào **Authentication → Providers → Google**, bật lên và điền Client ID / Secret tạo từ Google Cloud Console. Supabase có hướng dẫn chi tiết ngay trong trang đó.

Khởi động lại `npm run dev`. Dải cảnh báo "Demo mode" sẽ biến mất, và từ đây đăng ký, đăng nhập, quên mật khẩu đều chạy thật.

## Đưa lên mạng

### Render (khuyên dùng)

1. Vào https://render.com và đăng nhập bằng GitHub (tài khoản ctp001).
2. Chọn **New → Blueprint** rồi chọn repo `acapg`. Render đọc file `render.yaml` và tự điền mọi thiết lập.
3. Render hỏi hai biến `NEXT_PUBLIC_SUPABASE_URL` và `NEXT_PUBLIC_SUPABASE_ANON_KEY`: có Supabase thì điền, chưa có thì để trống (web chạy chế độ demo).
4. Bấm **Apply**. Sau vài phút web chạy tại `https://acapg.onrender.com` (hoặc tên Render cấp).

Mỗi lần `git push`, Render tự build lại.

### GitHub Pages

Workflow `.github/workflows/deploy.yml` build sẵn vào nhánh `gh-pages`. Vào **Settings → Pages**, chọn nhánh `gh-pages` → web chạy tại `https://ctp001.github.io/acapg/`.

### Vercel / Netlify

Build command `npm run build`, thư mục xuất `out`, thêm hai biến Supabase như trên.

## Máy tính Desmos

Phần Toán có máy tính đồ thị Desmos như đề thật (nút **Calculator** trên phòng thi). App đang dùng API key demo của Desmos, chỉ dành cho thử nghiệm. Trước khi cho học sinh dùng thật, anh lấy key riêng tại https://www.desmos.com/my-api rồi thêm biến môi trường `NEXT_PUBLIC_DESMOS_API_KEY` (trên Render: Environment; trên GitHub: Settings → Secrets → Actions).

## Ngôn ngữ

Nút **Tiếng Việt / English** nằm ở thanh bên và trang đăng nhập. Bản dịch tiếng Việt nằm trong `lib/i18n-vi.ts`. Câu hỏi, đoạn văn và lời giải giữ tiếng Anh như đề SAT thật.

## Lệnh

| Lệnh | Việc |
|---|---|
| `npm run dev` | Chạy khi phát triển |
| `npm run build` | Build production, xuất ra `out/` |
| `npm run typecheck` | Kiểm tra TypeScript |
| `npm test` | Test kho câu hỏi, đáp án toán, cách chấm điểm |

## Cấu trúc

```
app/(app)/sat/...        Các trang SAT (Overview, Course, Practice tests...)
app/test/                Phòng thi (thi thử, module, problem set, ôn câu sai)
app/(app)/results/       Kết quả và chữa bài
app/login, signup, forgot  Đăng nhập
lib/content/             Câu hỏi (rw1, rw2, math), từ vựng, bài học, hướng dẫn
lib/data/                Supabase, đăng nhập, lưu dữ liệu (có bản demo dự phòng)
lib/scoring/             Điểm ước tính
supabase/schema.sql      Cơ sở dữ liệu và phân quyền
```

## Thêm đề thi mới

Xem hướng dẫn từng bước trong **HUONG-DAN-THEM-DE.md**.

## Module 2 thích ứng

Giống đề thật: làm xong Module 1 của mỗi phần, app tính tỉ lệ đúng. Đạt từ **60%** trở lên thì vào **Module 2 (Harder)**, điểm tối đa phần đó là 800; dưới 60% thì vào **Module 2 (Easier)**, điểm tối đa là **650**. Học sinh không thấy mình đang ở nhánh nào cho tới trang kết quả. Hai con số 60% và 650 chỉnh được cho từng đề (`routingThreshold`, `easierCap`), vì College Board không công bố quy tắc chính xác.

## Lưu ý

- **Nội dung tự soạn:** toàn bộ 147 câu hỏi (98 câu mỗi lượt thi, tính cả hai nhánh module 2), đoạn văn, từ vựng và bài học đều tự viết, không lấy từ đề của College Board. Nhân vật và nhà nghiên cứu trong đoạn văn là hư cấu.
- **Điểm là ước tính:** điểm quy đổi tuyến tính từ tỉ lệ câu đúng của từng phần sang thang 200–800. Điểm SAT chính thức dùng thang riêng cho từng đề, và giao diện luôn ghi rõ "Estimated".
