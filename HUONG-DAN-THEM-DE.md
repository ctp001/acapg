# Hướng dẫn thêm đề thi mới vào ACAPG

Mỗi đề là **một file** trong thư mục `lib/content/tests/`. Thêm đề gồm 4 bước, không phải sửa chỗ nào khác.

## Bước 1: Tạo file đề

Sao chép file mẫu `lib/content/tests/_template.ts` thành file mới, ví dụ `lib/content/tests/pt2.ts`.

Trong file, đổi `id: "pt2"` và `title: "Practice Test 2"` theo đề của anh.

## Bước 2: Điền câu hỏi vào 6 danh sách

Mỗi đề cần đủ 6 danh sách (vì Module 2 có hai nhánh):

| Danh sách | Số câu |
|---|---|
| `RW_MODULE_1` | 27 |
| `RW_MODULE_2_EASIER` (nhánh dễ) | 27 |
| `RW_MODULE_2_HARDER` (nhánh khó) | 27 |
| `MATH_MODULE_1` | 22 |
| `MATH_MODULE_2_EASIER` | 22 |
| `MATH_MODULE_2_HARDER` | 22 |

### Câu trắc nghiệm (A/B/C/D)

```ts
mc("pt2-rw1-05",                    // mã câu: không được trùng với bất kỳ câu nào khác
   "conventions",                   // domain (xem bảng dưới)
   "Boundaries",                    // tên kỹ năng (tự đặt)
   "medium",                        // easy | medium | hard
   `The museum opened in ${BLANK} it has welcomed millions of visitors.`, // đoạn văn (không có thì ghi undefined)
   "Which choice completes the text so that it conforms to the conventions of Standard English?", // câu hỏi
   ["1990", "1990,", "1990;", "1990 and,"],  // 4 đáp án A, B, C, D
   2,                               // đáp án đúng: 0 = A, 1 = B, 2 = C, 3 = D
   "Two independent clauses need a semicolon."), // lời giải
```

### Câu toán điền đáp án (grid-in)

```ts
spr("pt2-m1-07", "algebra", "Linear equations in one variable", "easy",
    "If 5x − 4 = 21, what is the value of x?",   // câu hỏi
    ["5"],                                       // các đáp án được chấp nhận
    "Add 4: 5x = 25. Divide by 5: x = 5."),      // lời giải
```

Nhập phân số như `"3/4"` là đủ: app tự chấp nhận `0.75` và `.75`.

### Domain

- **Reading & Writing:** `craft-structure`, `information-ideas`, `conventions`, `expression-ideas`
- **Math:** `algebra`, `advanced-math`, `data-analysis`, `geometry-trig`

Domain quyết định câu hỏi sẽ xuất hiện trong Problem sets và Analytics nào.

### Lưu ý khi soạn

- Đặt mã câu có tiền tố là mã đề (`pt2-rw1-01`, `pt2-m2e-05`…) để không bao giờ trùng.
- Đoạn văn nhiều dòng thì xuống dòng bằng `\n`.
- Chỗ trống điền từ dùng `${BLANK}` bên trong dấu backtick `` ` ``.
- Nhánh **Harder** nên nhiều câu medium và hard; nhánh **Easier** nhiều câu easy và medium.

## Bước 3: Đăng ký đề

Mở `lib/content/tests/index.ts` và thêm hai dòng:

```ts
import pt1 from "./pt1";
import pt2 from "./pt2";          // ← thêm

export const REGISTERED_TESTS = [pt1, pt2];   // ← thêm pt2
```

## Bước 4: Kiểm tra

```bash
npm test
```

Nếu có lỗi, thông báo chỉ rõ chỗ sai, ví dụ:

```
pt2: rw.module2Harder has 26 questions, expected 27
Duplicate question id: pt2-m1-03
```

Sửa xong, chạy `npm run dev` để xem. Đề mới tự xuất hiện ở Practice tests, Practice modules và Library. Câu hỏi mới cũng tự vào Problem sets, Continuous practice và bài luyện của Course theo domain.

## Chỉnh ngưỡng phân nhánh (tùy chọn)

Trong file đề, bỏ dấu `//` ở hai dòng này rồi đổi số:

```ts
routingThreshold: 0.6,   // đúng từ 60% Module 1 trở lên → vào nhánh khó
easierCap: 650,          // điểm tối đa của một phần nếu vào nhánh dễ
```

## Thêm từ vựng, bài học, bài hướng dẫn

- **Từ vựng:** thêm một dòng vào `lib/content/vocab.ts` theo đúng mẫu có sẵn.
- **Bài học (Course):** thêm vào `COURSE` trong `lib/content/learn.ts`.
- **Bài hướng dẫn (Guides):** thêm vào `GUIDES` trong cùng file.

## Hình, bảng và gạch chân trong câu hỏi

- **Hình (đồ thị, biểu đồ, hình học):** bỏ file ảnh PNG vào `public/figures/`, rồi thêm `image: "figures/ten-file.png"` vào câu hỏi.
- **Bảng:** trong `passage`, mỗi dòng bảng bắt đầu bằng `| ` và các ô cách nhau bằng ` | `. Dòng đầu là tiêu đề.
  ```
  | x | y
  | 1 | 5
  | 2 | 7
  ```
- **Gạch chân:** bọc đoạn cần gạch chân bằng `[u]` và `[/u]`, ví dụ `[u]Câu được gạch chân.[/u]`.

## Đề đã nhập từ file PDF

| Đề | Nguồn | Module 1 + Module 2 (Khó) | Module 2 (Dễ) |
|---|---|---|---|
| Practice Test 2 | `SAT_Practice_Test_2.pdf` | lấy từ file | ACAPG tự soạn |
| Practice Test 2B | `SAT_Practice_Test_variant.pdf` | lấy từ file | ACAPG tự soạn |
| Practice Test 5 | College Board SAT Practice Test #5 (bản giấy, 33/27 câu mỗi module) | lấy từ file | ACAPG tự soạn |

Trong file `SAT_Practice_Test_2.pdf`, một số lựa chọn sai bị hình mờ "b59o" che mất chữ. Các lựa chọn đó đã được viết lại thành đáp án sai hợp lý; đáp án đúng giữ nguyên theo file.
