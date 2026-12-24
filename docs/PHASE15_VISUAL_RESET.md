# Phase 15 — Complete Visual Reset & UI/UX Refinement

## Vấn đề nhận diện từ ảnh tham chiếu

Landing cũ dồn thanh công cụ, credits, con dấu, tiêu đề quá lớn và nhiều pill vào cùng vùng nhìn; ảnh nền thiếu phân tách; phần nhiệm vụ/người liên quan dùng hai bề mặt giấy sáng lệch tông. Hệ chữ có nhiều họ font, chữ viết hoa và tracking không thống nhất. Các màn gameplay còn kế thừa nhiều lớp CSS nối tiếp.

## Thay đổi cấu trúc thực tế

- `LandingPage.tsx` được dựng lại thành hero biên tập hai cột: bên trái hồ sơ/tiêu đề/mô tả/2 CTA; bên phải ảnh hiện trường riêng, có chú thích. Mã hồ sơ, địa điểm, thời gian và dấu vết được tách thành hàng metadata; nạn nhân và 4 người liên quan thành phần tiếp theo, credits xuống footer. Consent/save warning vẫn được giữ.
- `HeaderControls.tsx` gom Hồ sơ, hiệu ứng không khí, âm thanh và chơi lại (vẫn có xác nhận) vào menu Tiện ích; Cách chơi giữ thành thao tác rõ ràng riêng. Navigation giai đoạn chỉ hiện khi game đã bắt đầu.
- `assets/style.css` được rút về font faces/tokens/reset nền tảng. `src/main.tsx` chuyển khỏi các CSS phase 12–14 sang một entry `phase15.css`, tránh tiếp tục áp lớp CSS visual phase nối tầng.
- Các màn Tutorial, workspace/drawer, Scene/inspector, evidence modal, chat, board, deduction, accusation và ending được định nghĩa lại trong cùng hệ thống styles mới; gameplay components và event/gameplay calls được giữ.

## Visual system

Hai họ font: Playfair Display cho tiêu đề/editorial emphasis và Be Vietnam Pro cho body/UI. Tokens cho màu charcoal/ivory/burgundy/crimson dùng có tiết chế, khoảng cách 4–48px, surfaces phẳng theo vai trò, button hierarchy thống nhất, focus rõ và touch targets controls chính khoảng 44px. Bỏ grain/vignette trang trí toàn màn, không thêm hạt/particle/glow. Hero dùng asset hiện trường nội bộ với crop riêng, không overlay ảnh tối lên toàn bộ nội dung.

## Responsive composition

- Desktop 1440 / laptop 1280: hero 2 cột và header compact; nội dung hồ sơ có cấu trúc, danh sách nhân vật phân lưới.
- Tablet 768: header/navigation đổi hàng, hero tỷ lệ tablet, danh sách nhân vật 2 cột, facts tự nhóm lại.
- Mobile 390: hero xếp dọc, CTA full-width, facts 2 cột, danh sách nhân vật 2 cột, chat/composer và evidence board có bố cục riêng; modal thành sheet một cột.

Các kích thước là breakpoint/layout intent trong CSS; không tuyên bố đã đo render/overflow ở từng viewport.

## Chức năng / nội dung được giữ

Hồ sơ mật còn ở landing. Credits hiển thị đúng các dòng: `CREATED FOR HIMORIE`, `CREATED BY xer0n.`, `CRE — CREATIVE DEVELOPMENT`, `Discord: xer0n.`. Chơi lại vẫn xác nhận; audio volume/mute, archive, tutorial, ambient preference và playtest consent/export còn nguyên. Không sửa `assets/data.js`, logic, transcript, đáp án, điều kiện mở, số lượng game data, save namespace `tach-tra-cuoi-cung-v1` hoặc playtest storage `tach-tra-playtest-v1`.

## Kiểm tra và giới hạn

- `npx tsc --noEmit`: pass.
- `npm run build`: pass, 53 modules.
- `npm test`: 29/29 pass (28 domain/static + 1 React).
- `git diff --check`: pass.
- Ảnh người dùng đính kèm được dùng làm bằng chứng thiết kế cũ. Không có Chromium/Firefox/Playwright/Puppeteer trong môi trường này nên không thể chụp browser screenshot hoặc xác minh trực quan trước/sau và không claim visual QA. Dev preview đã khởi chạy để người dùng tự xem; browser viewport 1440/1280/768/390 chưa được kiểm tra tự động.
