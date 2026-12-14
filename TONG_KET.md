# Tổng kết

Họ tên: (chưa cung cấp)
Lớp: (chưa cung cấp)

## 1. Số liệu

| Bước | Số lượt gửi cho agent | Số lần quay lui | Bộ kiểm tra lúc agent báo xong | Bộ kiểm tra sau xử lý | Tệp bị đổi ngoài `todo.js` |
|---|---|---|---|---|---|
| 1 | 0 (không có Antigravity) | 0 | 10/10 | 10/10 | Không |
| 2 | 0 (không có Antigravity) | 0 | 14/14 | 14/14 | Không |
| 3 | 0 (không có Antigravity) | 0 | 20/20 | 20/20 | Không |

## 2. Thử phá bản cuối

Ít nhất 2 tình huống ngoài bộ kiểm tra. Mỗi tình huống: lệnh, kết quả, và quyết định.

| Tình huống | Lệnh đã chạy | Kết quả | Quyết định (Giữ, Sửa, Loại bỏ) và vì sao |
|---|---|---|---|
| Tên rỗng khi chỉ có `--han` | `node todo.js add --han 2026-12-20` | `Tên việc không được rỗng.`; mã 1 | Giữ — hợp đồng cũ yêu cầu tên không được rỗng, code chặn trước khi ghi |
| `due` mặc định đúng ngày hôm nay | `node todo.js add "Hôm nay" --han 2026-12-14`; `node todo.js due` | `#4 [ ] Hôm nay (hạn 2026-12-14)`; mã 0 | Giữ — ngày máy là 2026-12-14, due lấy đúng ngày và không đánh dấu quá hạn |
| Năm 0000 ngoài bộ test | `node todo.js add "A" --han 0000-01-01` | `Ngày không hợp lệ: "0000-01-01".`; mã 1 | Giữ — năm 0000 không phải năm dương lịch hợp lệ trong cách xử lý hiện tại |

## 3. Dự đoán so với thực tế

Quay lại mục 4 của `THIET_KE.md`. Với mỗi rủi ro bạn đoán: nó có xảy ra không, bạn thấy bằng lệnh nào. Rồi nêu **một rủi ro thực tế xảy ra mà bạn không đoán**.

| Rủi ro đã đoán | Có xảy ra không | Bằng chứng |
|---|---|---|
| Agent tách sai tên việc khi gặp `--han` | Không — không có Antigravity; tự viết rồi test | `node kiem_tra.js 1` 10/10, tên nhiều từ nhận đúng |
| Agent kiểm dạng nhưng không kiểm ngày thật | Không — tự viết và test ngày 2026-02-30 | `node kiem_tra.js 1` 10/10; ngày không thật lỗi mã 1 |
| Agent đổi output/data lệnh cũ | Không — diff chỉ todo.js, bản lưu giống | `git diff --stat`; `git diff --no-index` không có output |
| Agent làm list sập dữ liệu cũ không có due | Không — list dùng kiểm tra trường due | `node kiem_tra.js 2` 14/14; dữ liệu cũ in ba dòng đúng |
| Agent sort sai cùng hạn hoặc đánh dấu quá hạn sai | Không — tự viết sort due/id và so sánh < | `node kiem_tra.js 3` 20/20; chạy thật id 4 rồi id 7 |
| Agent ghi dữ liệu khi chạy due | Không — due không gọi save | `node kiem_tra.js 3` xác nhận data không đổi |

Rủi ro không đoán trước: `Date.UTC` có quy tắc đặc biệt cho năm 0-99; khi kiểm tra `0000-01-01`, code cần chặn `year < 1`. Tôi đã chặn năm nhỏ hơn 1 và thử ra lỗi mã 1.

## 4. Một lần "đã xong" nhưng chưa đúng

Không có agent nên không có lần agent báo xong. Tôi không coi lời tự báo xong là bằng chứng: sau mỗi bước đã chạy bộ test, diff và bản lưu. Không phát hiện lần "đã xong" nhưng chưa đúng; nếu chỉ đọc lời thì không có bằng chứng để kết luận.

## 5. Nếu làm lại

Viết 3 điều bạn sẽ đổi (ở khung, ở cách chia bước, hoặc ở cách kiểm), mỗi điều một câu và nêu lý do dựa trên điều bạn thấy khi làm.

1. Nếu làm lại, tôi sẽ thêm ngay test cho tên rỗng khi chỉ có `--han` và năm 0000 vào khung bước 1, vì đây là kẽ hở ngoài bộ test vừa thấy.
2. Nếu làm lại, tôi sẽ giữ chia ba bước nhưng yêu cầu mỗi bước có một lệnh kiểm riêng trong khung, để dừng giữa chừng vẫn biết app còn chạy.
3. Nếu làm lại, tôi sẽ dùng Antigravity Planning cho bước 3 và duyệt từng thay đổi, vì nhiều nhánh ngày/lọc/sort dễ làm sai mà test cuối mới phát hiện.

## 6. Kết quả cuối

Dán vào đây: kết quả `git log --oneline` và dòng cuối của `node kiem_tra.js` (phải `20/20`).

```
49a15b8 Bước 3: lệnh due
3478f58 Yêu cầu bước 3
7b0fd63 Bước 2: list hiện hạn
6fae9ac Yêu cầu bước 2
5074092 Bước 1: add có hạn
7ae910b Yêu cầu bước 1
76c2430 Thiết kế: hạn của việc
084d3c6 Điểm xuất phát

20/20 tình huống đạt.
```
