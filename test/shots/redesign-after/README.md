# Screenshot QA — redesign-after (chưa chụp trong sandbox)

Thư mục này dành cho ảnh chụp màn hình kiểm chứng redesign đỏ–đen.

**Trạng thái:** chưa chụp được trong môi trường agent này vì sandbox không có trình
duyệt headless/trình duyệt nào được cài sẵn, và nỗ lực tải `chrome-headless-shell`
qua `@puppeteer/browsers` bị chặn mạng (`ECONNRESET` tới `googlechromelabs.github.io`).
Không dùng ảnh giả lập làm screenshot.

## Cần chụp khi có trình duyệt thật

Desktop (1366×768) và mobile (390×844):

1. `01-landing.png` — nền nhà thuốc đêm, tiêu đề, nút bắt đầu/tiếp tục.
2. `02-scene-wide.png` — toàn cảnh hiện trường với hotspot.
3. `03-scene-inspector.png` — đã chọn một hotspot (ví dụ tách trà): ảnh zoom + inspector cận cảnh.
4. `04-evidence-modal.png` — modal một vật chứng với ảnh lớn và mã EV.
5. `05-suspect-spotlight.png` — phòng thẩm vấn với chân dung lớn.
6. `06-deduction.png` — bảng suy luận với chip chứng cứ thumbnail.
7. `07-accusation.png` — màn kết luận với chân dung hung thủ trong lựa chọn.
8. `08-ending.png` — màn kết thúc với lời thú tội.

## Cách chụp gợi ý (máy có mạng/trình duyệt)

```bash
python3 -m http.server 8000 --bind 0.0.0.0
# Dùng DevTools device toolbar hoặc Puppeteer/Playwright trên máy cá nhân:
# mở http://localhost:8000, thao tác tới từng màn hình rồi chụp.
```

Kiểm thử logic tự động (full playthrough, nhánh sai, cách ly save) đã chạy đạt bằng
jsdom và được ghi trong `docs/REDESIGN.md`; ảnh chụp ở trên phục vụ kiểm tra thị giác/responsive.
