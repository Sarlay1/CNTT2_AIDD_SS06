# Lời giao cho từng bước

Họ tên: (chưa cung cấp)
Lớp: (chưa cung cấp)

Mỗi bước một khung bốn phần, nhỏ hơn khung tổng ở `THIET_KE.md`. Khung bước sau phải nói rõ bước trước đã xong những gì (đó là phần Bối cảnh của nó). Tiêu chí mỗi bước 3 đến 6 gạch. Commit khung của bước **trước khi giao** (`Yêu cầu bước K`); đã commit thì không sửa khối `text` đó nữa, câu sửa gửi thêm cho agent thì ghi vào nhật ký.

## Bước 1

```text
Mục tiêu: Thêm `--han` vào lệnh add và lưu ngày hạn trong dữ liệu mà không làm đổi hành vi add cũ.
Bối cảnh: Đây là bước 1; repo đang ở điểm xuất phát, todo.js chỉ có add/list/done và chưa có trường due.
Ràng buộc: Chỉ sửa todo.js; giữ nguyên lệnh cũ, dữ liệu cũ và output cũ; mọi lỗi add có hạn phải một dòng, thoát 1 và giữ nguyên dữ liệu.
Tiêu chí hoàn thành:
- `node todo.js add "Đặt phòng họp" --han 2026-12-20` in đúng dòng có hạn và lưu `due` là `2026-12-20`.
- `node todo.js add "Gửi lịch demo" --han 2026-12-21` nhận tên nhiều từ và chỉ lấy ngày ở cuối làm hạn.
- `node todo.js add "A" --han 20-12-2026` báo lỗi một dòng, thoát 1 và không đổi dữ liệu.
- `node todo.js add "A" --han 2026-02-30` báo lỗi một dòng, thoát 1 và không đổi dữ liệu.
- `node todo.js add "A" --han` báo thiếu giá trị một dòng, thoát 1 và không đổi dữ liệu.
- `node todo.js add "A"` vẫn in `Đã thêm #1: A` và việc mới không có trường due.
```

## Bước 2

```text
Mục tiêu: Sửa lệnh list để hiện hạn của việc có due nhưng giữ nguyên dòng của việc không có due.
Bối cảnh: Bước 1 đã xong: add có --han kiểm ngày thật, lưu due và add cũ vẫn giữ output/data cũ.
Ràng buộc: Chỉ sửa todo.js; giữ nguyên thứ tự id, trạng thái done, dữ liệu cũ và output của việc không có due.
Tiêu chí hoàn thành:
- `node todo.js list` hiện `#1 [ ] A (hạn 2026-12-20)` cho việc có due và giữ dòng cũ của việc không có due.
- `node todo.js list` vẫn hiện `#1 [x] A (hạn 2026-12-20)` khi việc có hạn đã xong.
- `node todo.js list` đọc dữ liệu cũ không có due và in đúng ba dòng cũ, không sập.
- `node todo.js done 1` trên việc có due không làm mất trường due.
- `node todo.js list` không ghi dữ liệu hoặc thay đổi thứ tự các việc.
```

## Bước 3

```text
Mục tiêu: ...
Bối cảnh: ...
Ràng buộc: ...
Tiêu chí hoàn thành:
- ...
```
