# Thiết kế: thêm "hạn của việc" cho app Todo

Họ tên: (chưa cung cấp)
Lớp: (chưa cung cấp)

Đọc `HOP_DONG_V2.md` trước. Điền cả bốn mục. Mục 1 và 2 viết **trước khi giao bất cứ việc gì** cho agent.

## 1. Khung tổng cho cả tính năng

Khung này nói về tính năng nhìn từ xa (chưa tách bước). Tiêu chí hoàn thành 6 đến 10 gạch, mỗi gạch là một lệnh cộng kết quả mong đợi, phải có cả dữ liệu cũ và các trường hợp lỗi.

```text
Mục tiêu: Thêm hạn cho việc trong app Todo nhưng vẫn giữ nguyên cách dùng add, list, done và dữ liệu cũ.
Bối cảnh: App hiện chỉ lưu id, title, done; hợp đồng mới bổ sung due, hiển thị hạn và truy vấn due.
Ràng buộc: Chỉ sửa todo.js; dùng mô-đun có sẵn; không thay đổi dữ liệu cũ; mọi lỗi phải một dòng và giữ nguyên dữ liệu.
Tiêu chí hoàn thành:
- `node todo.js add "Đặt phòng họp" --han 2026-12-20` in `Đã thêm #1: Đặt phòng họp (hạn 2026-12-20)` và lưu due.
- `node todo.js add "A" --han 20-12-2026` báo lỗi một dòng, thoát 1 và không đổi dữ liệu.
- `node todo.js add "A" --han 2026-02-30` báo lỗi một dòng, thoát 1 và không đổi dữ liệu.
- `node todo.js add "A" --han` báo thiếu giá trị một dòng, thoát 1 và không đổi dữ liệu.
- `node todo.js list` hiện `(hạn <ngày>)` cho việc có hạn, còn việc không hạn thì giữ đúng dòng cũ.
- `node todo.js list` đọc dữ liệu cũ không có due và in đúng như trước, không sập.
- `node todo.js due 2026-12-20` chỉ lấy việc chưa xong có hạn đến ngày đó, xếp theo hạn rồi id, đánh dấu quá hạn.
- `node todo.js due` dùng ngày hôm nay; `node todo.js due 2026-13-40` báo lỗi một dòng và không ghi dữ liệu.
```

## 2. Chia thành ba bước

Mỗi bước phải: (a) làm xong thì app **vẫn chạy được** và kiểm được ngay, (b) nhỏ đủ để đọc hết diff trong vài phút, (c) có lệnh kiểm riêng. Bước sau dựa trên bước trước.

| Bước | Việc làm | Lệnh kiểm (nêu kết quả mong đợi) | Vì sao đặt ở thứ tự này |
|---|---|---|---|
| 1 | Thêm parsing `--han`, kiểm tra ngày thật và lưu trường due; không có --han thì giữ add cũ. | `node kiem_tra.js 1` phải 10/10; `node todo.js add "A" --han 2026-12-20` phải lưu due. | Đây là nền dữ liệu; xong bước này app vẫn add/list/done chạy được và có thể kiểm riêng. |
| 2 | Đọc due khi list và giữ nguyên dòng của việc không có due hoặc dữ liệu cũ. | `node kiem_tra.js 2` phải 14/14; `node todo.js list` phải hiện hạn đúng. | Chỉ thay cách hiển thị sau khi bước 1 đã tạo dữ liệu due, nên dừng ở đây vẫn chạy được. |
| 3 | Thêm lệnh due: lọc chưa xong/có hạn/đến ngày, sắp xếp, đánh dấu quá hạn và dùng ngày hôm nay. | `node kiem_tra.js 3` phải 20/20; `node todo.js due 2026-12-20` phải trả kết quả đúng. | Đây là truy vấn cuối cùng, phụ thuộc dữ liệu và list đã ổn; xong thì toàn bộ hợp đồng được đáp ứng. |

## 3. Cách giao cho Antigravity cho từng bước

Với mỗi bước chọn **chế độ** (Fast hay Planning) và **mức hỏi trước** (xin duyệt từng lệnh, duyệt từng thay đổi tệp), kèm lý do ngắn. Bước nào dễ lệch hơn thì cần duyệt kỹ hơn.

| Bước | Chế độ | Mức hỏi trước | Lý do |
|---|---|---|---|
| 1 | Fast | Duyệt từng thay đổi tệp | Việc nhỏ, rõ và có test riêng; duyệt diff giúp bắt thay đổi ngoài todo.js nhưng không cần hỏi từng lệnh. |
| 2 | Planning | Duyệt từng thay đổi tệp | Cần đọc lại hành vi list cũ và dữ liệu cũ, nên dùng chế độ có kế hoạch rồi duyệt từng thay đổi. |
| 3 | Planning | Duyệt từng thay đổi tệp | Có nhiều nhánh ngày, lọc, sắp xếp; cần duyệt kỹ từng thay đổi và kiểm chứng ba nguồn. |

## 4. Rủi ro đoán trước

Ghi **ít nhất 4 chỗ** bạn đoán agent dễ làm sai hoặc làm thừa trong tính năng này, và cách bạn sẽ phát hiện từng chỗ (lệnh nào, thấy gì). Cuối bài, bạn so với thực tế ở `TONG_KET.md`.

| Chỗ dễ sai | Vì sao tôi đoán vậy | Cách phát hiện (lệnh và kết quả) |
|---|---|---|
| Agent tách sai tên việc khi gặp `--han` | Có thể dùng `args.join()` rồi nhận cả cờ và ngày làm tên. | `node todo.js add "Gửi lịch demo" --han 2026-12-21` phải ra đúng tên và hạn. |
| Agent kiểm ngày theo dạng nhưng không kiểm ngày thật | `new Date("2026-02-30")` có thể tự chuẩn hóa sang tháng 3. | `node todo.js add "A" --han 2026-02-30` phải lỗi; `node kiem_tra.js 1` phải 10/10. |
| Agent đổi output hoặc data của lệnh cũ | Có thể sửa chung hàm add/list để vô tình thêm due hoặc mất dòng cũ. | Chạy `node kiem_tra.js 1` và so `ban_luu_bK.txt` với `ban_sau_bK.txt`; hai bản phải giống. |
| Agent làm list sập với dữ liệu cũ không có due | Có thể truy cập `t.due` mà không kiểm trường tồn tại. | `cp mau_du_lieu/todos_cu.json todos.json; node todo.js list` phải in ba dòng cũ đúng. |
| Agent sort sai cùng hạn hoặc đánh dấu quá hạn sai | Có thể chỉ sort theo due mà quên id, hoặc dùng `<=` cho quá hạn. | `node todo.js due 2026-12-20` phải id 1 rồi id 4 cùng hạn, và chỉ ngày nhỏ hơn mới có quá hạn. |
| Agent ghi dữ liệu khi chạy due | Có thể thêm save trong hàm truy vấn hoặc sửa task khi lọc. | `node kiem_tra.js 3` và so nội dung todos.json trước/sau `node todo.js due`. |
