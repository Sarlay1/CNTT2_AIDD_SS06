# Nhật ký Bài tổng hợp: hạn của việc

- Họ tên: (chưa cung cấp)
- Lớp: (chưa cung cấp)
- Ngày làm: 2026-12-14

Mỗi bước điền một khối. Cột "Quyết định" chỉ ghi Giữ, Sửa hoặc Loại bỏ. Nếu không thấy chỗ hỏng, ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.

## Bước 1: add có hạn

- Chế độ và mức hỏi trước đã dùng: Không có Antigravity trong công cụ của phiên làm bài; tự viết phần bước 1 theo khung đã commit.

| Nguồn bằng chứng | Lệnh đã chạy | Kết quả đọc được |
|---|---|---|
| Bộ kiểm tra | `node kiem_tra.js 1` | 10/10 đạt; không còn dòng HỎNG |
| Diff | `git status --short`, `git diff --stat` | Chỉ `todo.js` bị đổi; không đụng tệp ngoài phạm vi |
| Chạy thật | `node todo.js add "A" --han 2026-12-20`; `node todo.js add "A" --han 2026-02-30`; `node todo.js add "A" --han` | Câu hợp lệ ra đúng dòng và mã 0; hai câu lỗi ra một dòng, mã 1 |
| Bản lưu | `git diff --no-index ../ban_luu_b1.txt ../ban_sau_b1.txt` | Không có output; hai bản list dữ liệu cũ giống nhau |

| Điều thấy | Quyết định | Vì sao |
|---|---|---|
| Parsing chỉ lấy phần trước `--han` làm tên, kiểm ngày trước khi load/save | Giữ | Bộ test 10/10 và chạy thật xác nhận dữ liệu không đổi khi lỗi |

Số lượt gửi cho agent: 0 (không có Antigravity) | Số lần quay lui: 0 | Bộ kiểm tra ngay khi tự viết xong: 10/10 | Sau khi xử lý: 10/10

## Bước 2: list hiện hạn

- Chế độ và mức hỏi trước đã dùng: Không có Antigravity trong công cụ của phiên làm bài; tự viết phần bước 2 theo khung đã commit.

| Nguồn bằng chứng | Lệnh đã chạy | Kết quả đọc được |
|---|---|---|
| Bộ kiểm tra | `node kiem_tra.js 2` | 14/14 đạt; không còn dòng HỎNG |
| Diff | `git status --short`, `git diff --stat` | Chỉ `todo.js` bị đổi; diff có 2 dòng thêm, 1 dòng đổi |
| Chạy thật | `node todo.js add "A" --han 2026-12-20`; `node todo.js add "B"`; `node todo.js list`; `node todo.js done 4`; `node todo.js list` | Việc có hạn hiện đúng; việc không hạn giữ dòng cũ; done không mất hạn |
| Bản lưu | `git diff --no-index ../ban_luu_b2.txt ../ban_sau_b2.txt` | Không có output; hai bản list dữ liệu cũ giống nhau |

| Điều thấy | Quyết định | Vì sao |
|---|---|---|
| Chỉ thêm hậu tố due khi trường due tồn tại | Giữ | Dữ liệu cũ không có due vẫn in đúng; test 14/14 đạt |

Số lượt gửi cho agent: 0 (không có Antigravity) | Số lần quay lui: 0 | Bộ kiểm tra ngay khi tự viết xong: 14/14 | Sau khi xử lý: 14/14

## Bước 3: lệnh due

- Chế độ và mức hỏi trước đã dùng: Không có Antigravity trong công cụ của phiên làm bài; tự viết phần bước 3 theo khung đã commit.

| Nguồn bằng chứng | Lệnh đã chạy | Kết quả đọc được |
|---|---|---|
| Bộ kiểm tra | `node kiem_tra.js 3` | 20/20 đạt; không còn dòng HỎNG |
| Diff | `git status --short`, `git diff --stat` | Chỉ `todo.js` bị đổi; diff có 26 dòng thêm, 2 dòng đổi |
| Chạy thật | `node todo.js due 2026-12-20`; `node todo.js due 2026-12-31`; `node todo.js due 2026-13-40` | due 20/12 trả đúng thứ tự và quá hạn; due 31/12 loại done/không hạn; ngày sai mã 1 |
| Bản lưu | `git diff --no-index ../ban_luu_b3.txt ../ban_sau_b3.txt` | Không có output; hai bản list dữ liệu cũ giống nhau |

| Điều thấy | Quyết định | Vì sao |
|---|---|---|
| Chỉ đọc dữ liệu trong due, không save | Giữ | Test 20/20 xác nhận todos.json không đổi; chạy thật cũng không ghi |

Số lượt gửi cho agent: 0 (không có Antigravity) | Số lần quay lui: 0 | Bộ kiểm tra ngay khi tự viết xong: 20/20 | Sau khi xử lý: 20/20
