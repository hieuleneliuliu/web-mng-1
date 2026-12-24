# Phase 20 — Báo cáo tái cấu trúc landing

## Hạng mục hoàn thành trong lượt này

- Đã ghi nhận cấu trúc Vietnix và cách chuyển hóa an toàn tại [PHASE20_VIETNIX_REFERENCE.md](./PHASE20_VIETNIX_REFERENCE.md). Không sao chép thương hiệu/tài sản/nội dung; phần menu tương tác trên live site chưa được xác minh bằng browser.
- Landing được mở rộng thành các khu vực có nhịp riêng: hero/CTA hiện có, giới thiệu hồ sơ và metadata, hoạt động điều tra, thư viện nhân vật tái sử dụng `CharacterPortraitGallery`, ảnh phòng bào chế, mô tả tính năng với ảnh vật chứng, CTA cuối và tùy chọn playtest hiện hữu.
- Thêm điều hướng neo trên landing; khi vào ván, vẫn dùng `InvestigationNavigation` theo các giai đoạn gameplay.
- Thêm stylesheet riêng `src/design/phase20-layout.css` với nội dung giấy sáng, than/obsidian, nhấn burgundy, lưới editorial, breakpoints/tablet/mobile và reduced-motion.
- Footer tĩnh hiện hữu vẫn giữ nút xuất nhật ký và các credit: `CREATED FOR HIMORIE`, `CREATED BY xer0n.`, `CRE — CREATIVE DEVELOPMENT`, `Discord: xer0n.`

## Phạm vi dữ liệu và gameplay

Không thay đổi luật gameplay, nội dung canon bằng Phase 20; landing không sửa `assets/data.js`. Tuy nhiên, `assets/data.js` đã có diff từ trước trong workspace (các phần boardConnections/reveal, v.v.); tôi không ghi đè hoặc chỉnh sửa file đó. Giữ nguyên views riêng cho Investigation, Telegram Interrogation, Evidence Board, Deduction và Accusation.

## Kiểm tra

- `npm run build`: đạt.
- `npm test`: đạt, 30 bài test QA/domain và 1 bài test React store (31 tổng).
- Vite dev server đã khởi động tại cổng 5181.
- Đã kiểm kê các asset ảnh cục bộ và chỉ tham chiếu ảnh sẵn có.

## Responsive / ảnh chụp / giới hạn

Chưa thực hiện kiểm thử browser trực quan ở 1440, 1280, 1024, 768, 390 và 360 px; chưa chụp ảnh landing/hero/các section/gallery/footer/mobile hoặc Investigation/Interrogation. Môi trường shell hiện không có Chromium/Chrome hoặc Playwright (`require.resolve('playwright')` không tìm thấy), và tôi không cài thêm dependency chỉ để tạo ảnh. Vì vậy không có before/after screenshots, không khẳng định layout đã được xác nhận trực quan ở các kích thước yêu cầu. Cần chạy vòng browser QA và chụp ảnh trước khi coi Phase 20 đã đóng hoàn toàn.
