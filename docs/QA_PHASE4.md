# Kiểm thử giai đoạn 4

## Phạm vi đã kiểm tra

- `npx tsc --noEmit`: biên dịch kiểu TypeScript thành công.
- `npm run build`: bản dựng Vite thành công.
- `npm test`: 6/6 kiểm tra nội dung, tài nguyên, lưu trữ và cú pháp thành công.
- `node --check assets/app.js`: cú pháp runtime thành công.
- `git diff --check`: không phát hiện lỗi khoảng trắng trong bản vá.
- Kiểm tra HTTP máy chủ Vite cho trang chính, `src/main.tsx`, thành phần sidebar và `assets/app.js`: cả bốn yêu cầu trả về mã 200. Đây chỉ là kiểm tra máy chủ/tài nguyên, không phải kiểm tra trình duyệt.

Các kết quả trên chỉ xác minh tĩnh và biên dịch, không xác minh hoạt động giao diện thực tế.

## Thử khởi chạy trình duyệt

Đã kiểm tra các lệnh trình duyệt có sẵn và dùng Playwright cùng Chromium đóng gói để thử chạy. Chromium dừng ngay khi nạp vì thiếu `libnspr4.so`, `libnss3.so` và `libnssutil3.so`. Đã tìm trong các thư mục thư viện hệ thống thông dụng và không thấy các thư viện này. Không cài package hệ thống hoặc thay đổi cấu hình hệ điều hành.

Do đó, không chụp ảnh màn hình và chưa thể xác minh trực tiếp landing, sidebar, header, scene viewer, Evidence Board, interrogation, ending, bố cục thích ứng hoặc phát âm thanh.

## Danh sách kiểm tra trình duyệt còn chờ

1. Mở trang landing ở màn hình rộng và điện thoại; kiểm tra ba dòng ghi công bắt buộc và nút bắt đầu/tiếp tục.
2. Bắt đầu lượt mới, kiểm tra header, đồng hồ, nút khởi động lại có xác nhận, bảng âm thanh, bốn thanh âm lượng và bật/tắt tiếng.
3. Khám hotspot scene, xác nhận đủ 10 điểm, vật chứng đúng, inspector, mở/đóng vật chứng, thu phóng bằng cuộn và kéo ảnh.
4. Kiểm tra túi vật chứng và ghi chú sidebar thay đổi đúng sau mỗi thao tác; mở vật chứng từ sidebar.
5. Nối/bỏ nối các mối liên hệ đúng và sai trên Evidence Board; tải lại và xác nhận trạng thái vẫn còn.
6. Thẩm vấn bốn nghi phạm, kiểm tra mở khóa bằng vật chứng và các lời khai đối chất.
7. Hoàn thành suy luận, thử cáo buộc sai và đúng; xác nhận phản hồi sai không kết thúc vụ án và ending đúng được lưu.
8. Tải lại giữa tiến trình và xác nhận save `tach-tra-cuoi-cung-v1` cũ vẫn được tiếp tục.
9. Chụp ảnh landing, scene, sidebar/header, board, interrogation và ending ở màn hình rộng lẫn hẹp để đối chiếu.

**Trạng thái:** chưa xác minh bằng trình duyệt. Không coi việc build thành công là kiểm thử gameplay.
