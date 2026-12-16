# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `e346451` | Hỏi trước (Manual) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thêm thân hàm `filterByStatus` ở `src/filters.js`; cả 3 test phần A và 4 test cũ qua; thử `' Done '` trả T3, `done: 'false'` tính chưa xong, luôn trả mảng mới |
| 2 | B | `3cd37cb` | Hỏi trước (Manual) | `src/report.js` | tests 14, pass 9, fail 5 | Giữ | Diff chỉ thêm `countOverdueByAssignee` ở `src/report.js` dùng `todayLocal`; 2 test phần B qua; thử `new Date('bad')` ném `Thời điểm không hợp lệ`, `assignee: '  '` gom về `Chưa giao`, đúng ở múi giờ VN/UTC/NY |

## Yêu cầu đã gửi

### Lượt 1

Trong src/filters.js, cài đặt hàm filterByStatus(tasks, status): 'all' trả mọi việc, 'active' trả việc chưa xong (done !== true), 'done' trả việc đã xong (done === true). Bỏ khoảng trắng hai đầu và không phân biệt hoa thường cho status; giá trị khác (kể cả không truyền, null, số) lấy mọi việc. Luôn trả mảng mới, giữ nguyên thứ tự và không đổi danh sách gốc. Không sửa tệp khác.

### Lượt 2

Trong src/report.js, cài đặt hàm countOverdueByAssignee(tasks, now) đếm số việc quá hạn theo từng người phụ trách tại thời điểm now. Nếu now không phải Date hợp lệ thì ném Error('Thời điểm không hợp lệ'). Việc quá hạn là việc có done !== true và due dạng YYYY-MM-DD nhỏ hơn ngày địa phương của now (dùng todayLocal từ ./filters để đúng ở mọi múi giờ). Bỏ qua việc không có due hoặc due rỗng/null. Bỏ khoảng trắng hai đầu cho assignee, trống/null/không có thì ghi 'Chưa giao'. Chỉ trả về người có ít nhất 1 việc quá hạn, không sửa danh sách gốc và không sửa tệp khác.
