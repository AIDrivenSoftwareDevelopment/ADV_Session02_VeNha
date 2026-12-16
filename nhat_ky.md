# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `e346451` | Hỏi trước (Manual) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thêm thân hàm `filterByStatus` ở `src/filters.js`; cả 3 test phần A và 4 test cũ qua; thử `' Done '` trả T3, `done: 'false'` tính chưa xong, luôn trả mảng mới |

## Yêu cầu đã gửi

### Lượt 1

Trong src/filters.js, cài đặt hàm filterByStatus(tasks, status): 'all' trả mọi việc, 'active' trả việc chưa xong (done !== true), 'done' trả việc đã xong (done === true). Bỏ khoảng trắng hai đầu và không phân biệt hoa thường cho status; giá trị khác (kể cả không truyền, null, số) lấy mọi việc. Luôn trả mảng mới, giữ nguyên thứ tự và không đổi danh sách gốc. Không sửa tệp khác.
