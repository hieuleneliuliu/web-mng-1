# Screenshot QA — HIMORIE reference transfer (chưa chụp trong sandbox)

**Trạng thái:** chưa có screenshot thật của cả bản mẫu HIMORIE lẫn Tách Trà trong
thư mục này. Sandbox không có trình duyệt tương tác; việc tải headless browser bị
chặn mạng. Không dùng ảnh minh họa thay screenshot.

Tham chiếu đã quan sát bằng công cụ đọc trang: landing HIMORIE (văn bản + ảnh chính).
Các màn hình bên trong của bản mẫu chưa truy cập được — xem `docs/HIMORIE_REFERENCE_AUDIT.md`.

## Cần chụp khi có trình duyệt thật

Desktop 1440×900 / laptop 1366×768 / mobile 390×844:

1. `01-reference-landing.png` — landing HIMORIE bản mẫu (chỉ để đối chiếu nội bộ, không sửa bản mẫu).
2. `02-tach-landing.png` — landing Tách Trà: ảnh nhà thuốc, wordmark HIMORIE, credit CRE.
3. `03-tach-desk.png` — bàn điều tra/sidebar hồ sơ.
4. `04-tach-scene.png` — hiện trường toàn cảnh + hotspot.
5. `05-tach-inspector.png` — inspector vật chứng/hotspot.
6. `06-tach-evidence-modal.png` — modal vật chứng ảnh lớn.
7. `07-tach-suspects.png` — danh sách bốn nghi phạm.
8. `08-tach-interrogation.png` — thẩm vấn spotlight + biên bản.
9. `09-tach-deduction.png` — bảng ghim suy luận.
10. `10-tach-accusation.png` — báo cáo kết luận.
11. `11-tach-ending.png` — màn kết + credit.
12. `12-mobile-landing.png`, `13-mobile-scene.png` — mobile 390×844.

Kiểm thử logic tự động (full playthrough, nhánh sai, restart, cách ly save, lưu volume)
đã chạy bằng jsdom; ảnh chụp phục vụ kiểm tra thị giác/responsive trên máy có trình duyệt.
