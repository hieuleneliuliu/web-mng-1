# Phase 18 — Báo cáo visual QA

## Trạng thái

Đã chạy browser Playwright thực tế trên bản dev của repository; đã chụp screenshot các luồng nêu dưới đây và thu thập viewport/document width, tình trạng tải ảnh, lỗi console và font. Đây là smoke/visual QA cho các state được dựng trong script, không phải kiểm thử toàn bộ gameplay hay mọi đường dẫn tương tác. Các tệp nằm tại `docs/phase18-visual-qa/after/`.

## Screenshot đã tạo

- Landing: 1440, 1280, 1024, 768, 390, 360 px (có cả bản `landing-full-*`).
- Tutorial: 1280, 390 px.
- Investigation: 1440, 1024, 768, 390 px.
- Interrogation: 1440, 390 px.
- Evidence Board: 1440, 768, 390 px.
- Deduction: 1440, 390 px.
- Accusation: 1440, 390 px.
- Ending: 1440, 390 px.
- Evidence modal và archive drawer: 1280, 390 px.

Các screenshot đã có từ lượt trước gồm landing, tutorial, investigation, interrogation, board, deduction và ending; lượt tiếp nối đã chạy lại script, bổ sung các capture modal/drawer và xác minh metadata. `investigation-inspector-1440` được ghi log dưới tên không có phần mở rộng và không thấy file PNG tương ứng trong thư mục; không tính đó là capture hợp lệ.

## Kết quả kiểm tra tự động trên browser

- Trên các record hợp lệ trong `/tmp/phase18-after-v2.log`, `docWidth` khớp viewport; kiểm tra `broken: []`, `errors: []` ở các trang được ghi lại.
- Landing browser metrics ghi nhận Playfair Display, Be Vietnam Pro và IBM Plex Mono đã loaded. Vite production build tạo subset Latin và Vietnamese cho các weight đã cấu hình. Font weight `unloaded` chỉ cho biết không được sử dụng ở state đó.
- Modal/drawer screenshot có tại cả desktop và mobile; screenshot được chụp kiểu full-page nên ảnh có thể thể hiện nội dung trang bên dưới sau vùng modal. Điều này không đồng nghĩa overlay tràn viewport.
- Không chạy kịch bản tự động đo độ lệch hotspot giữa các kích thước. Chưa có bằng chứng đủ để kết luận mọi breakpoint đều không có layout shift.

## Quan sát bằng mắt và giới hạn

Đã xem một số screenshot đại diện ở các lượt trước (Landing desktop/mobile, Investigation, Interrogation, Board, Deduction, Ending, Tutorial); bố cục nội dung chính nhìn thấy được và ở mobile không phát hiện tràn ngang trong các mẫu đã xem. Screenshot evidence modal 390px cho thấy hộp modal và nội dung đọc được, nhưng ảnh full-page làm phần nền phía sau vẫn xuất hiện bên dưới dialog trong bản chụp. Cần đánh giá overlay bằng viewport screenshot/kiểm tra tương tác riêng nếu muốn xác nhận clipping/scroll trong mọi trạng thái.

**Chưa hoàn tất:** chưa rà soát bằng mắt từng screenshot trong danh sách; chưa có capture evidence inspector thành công; Tutorial chỉ có 1280/390 chứ không đủ tất cả desktop breakpoint; modal/drawer chỉ có 1280/390; không có kiểm thử hotspot resize alignment, keyboard Tab/Escape/focus return thực tế, reduced-motion, hoặc visual diff trước/sau. Vì vậy đây là QA trình duyệt có giới hạn, không tuyên bố nghiệm thu toàn diện theo mọi tiêu chí.

## Xác minh build/test

- `npx tsc --noEmit`: thành công.
- `npm run build`: thành công.
- `npm test`: 29 tests thành công, 0 thất bại.
- `git diff --check`: thành công.

Các lệnh trên xác nhận trạng thái tại lượt chạy; không thay thế kiểm thử browser thủ công nêu trên. Không commit, push, deploy hay release.
