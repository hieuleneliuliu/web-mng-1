# QA Phase 7.1 — Visual QA & final polish

> Tiếp nối Phase 7. Có polish đã được triển khai và một số rủi ro CSS được sửa; **không có browser render/screenshot ở lượt này**, nên không tuyên bố giao diện hiển thị đúng hay visual fidelity đạt.

## Live preview và browser

- Vite process `t-ch-tr-qa-preview-31716c6e` vẫn chạy trên `0.0.0.0:5176` (log gần nhất báo Vite ready; HMR hoạt động).
- Địa chỉ nội bộ process: `http://localhost:5176/`.
- Địa chỉ Arena proxy tương ứng: `https://5176-idc9s5ui2pmp4gxyaiw2d.e2b.app/` (cũng có thể mở thẻ **Live Preview** của process `Tách Trà QA Preview`).
- Không tìm thấy Chromium/Chrome/Firefox/Playwright/Puppeteer hay thư viện `libnspr4.so`, `libnss3.so`, `libnssutil3.so`; không cài system packages. Browser QA/screenshot không chạy.
- Preview đang dùng source cập nhật qua HMR. Địa chỉ preview và server ready **không phải** bằng chứng tương tác hoặc pixel render.

## Phạm vi kiểm tra

Đã đối chiếu source HIMORIE local tại commit `57dbca754bdeed66e734089f95170cb7e818c43b` (không sửa repo tham chiếu), đọc trang live HIMORIE qua công cụ đọc trang, rà CSS/components/assets Tách Trà và báo cáo QA trước đó. Nội dung live page đọc được xác nhận landing có ảnh ngõ đêm, dấu “Mật”, tiêu đề serif lớn, metadata mono, dải thông tin và ba lối vào vụ án. Công cụ đọc trang không cho ảnh render/browser tương tác; các màn trong game live HIMORIE chưa quan sát được bằng mắt. Bảng đối chiếu ở `VISUAL_QA.md` đánh dấu rõ nguồn bằng chứng và phần chưa xác minh.

## Đã triển khai trong giao diện Tách Trà

- Thêm lớp polish CSS toàn ứng dụng: vật liệu panel kim loại tối, giấy hồ sơ, divider mảnh, focus state, token khoảng cách, giảm glow/shadow, hierarchy và chuyển động.
- Landing trình bày như hero ảnh hiện trường tràn chiều rộng; header thu gọn thành controls nhẹ ở góc, typography/briefing và dossier cards giữ credit bắt buộc. Không thay cốt truyện/credit.
- Scene marker chuyển từ vòng pulse phổ thông thành tab số vuông, nhãn rõ trên hover/focus, dấu đã khám; tăng chiều sâu khung ảnh, toolbar và caption. Chú thích không còn bị ẩn ở mobile. Dùng layer z-index để marker giữ tương tác phía trên vignette.
- Evidence inspector/modal có cạnh mảnh, tương phản giấy/kim loại, backdrop blur tiết chế và mobile bottom-sheet layout.
- Cards thẩm vấn, transcript và lựa chọn suy luận dùng surface/edge phân cấp; Board giữ pin/dây đỏ/ledger, refinement texture và pin glow thấp.
- Thêm lazy loading/async decode cho ảnh vật chứng và portrait trong sidebar; ảnh hero/scene chính giữ ưu tiên hiển thị.
- Duy trì `prefers-reduced-motion`; bổ sung giảm transition/pulse tại scene.

Không thêm ảnh giả, placeholder hoặc asset ngoài nguồn hiện có. Các ảnh local gồm hero nhà thuốc, scene, 4 portrait và 13 ảnh evidence; tổng cỡ từng asset trong repo được kiểm kê là khoảng 20–204 KB cho ảnh đơn. Audio ghi rõ là âm thanh tự tổng hợp riêng cho project trong `assets/audio/README.txt`.

## Kiểm tra chức năng liên quan

- Thay đổi component mới chỉ bọc markup của hotspot bằng `<span>` để tạo marker dễ đọc; lệnh chọn vẫn gọi `gameplay.discoverHotspot`.
- Không thay đổi reducer/domain rules, data canon, số hotspot/evidence/suspect/topic/deduction/board links, answer hoặc ending.
- Chạy kiểm tra tĩnh độc lập cho 13 ID evidence: từng file ảnh tương ứng tồn tại và có name/desc/significance; 4 portrait cũng có file. Đây không xác minh crop hoặc ảnh render trong browser.
- Không thực hiện browser interaction do thiếu browser automation runtime đã ghi nhận trong Phase 6. Không có ảnh chụp Phase 7 và không tuyên bố đã xem kết quả render sau CSS.

## Đã kiểm thử tự động

Kết quả chạy sau thay đổi Phase 7:

- `npx tsc --noEmit` — đạt.
- `npm run build` — đạt (Vite 6, 53 modules).
- `npm test` — đạt: 21 domain/static/QA test + 1 React DOM/jsdom test.
- `node --check assets/app.js` — đạt.
- `git diff --check` — đạt.

Build và test không đánh giá được color rendering, crop, pointer/touch, transition hoặc audio.

## Visual QA bằng browser

- Screenshot Tách Trà: chưa có.
- Screenshot HIMORIE: chưa có.
- So sánh cùng viewport: chưa thực hiện.
- Đạt visual fidelity: chưa thể kết luận.
- Checklist chụp/đánh giá cụ thể: `docs/VISUAL_QA.md`.

## Chưa xác minh / việc cần người kiểm tra với live preview

1. So sánh landing và các màn game với HIMORIE ở cùng viewport; xác nhận ảnh hero full-bleed, safe areas, header overlay.
2. Hover/focus/selected/hit target của đủ 10 hotspot; marker trên scene sáng/tối và crop.
3. Cả 13 evidence image, 4 portrait, crop, alt/fallback và modal trên mobile.
4. Transcript dài, thẩm vấn 4 nghi phạm, Board 7 đường nối, deduction/accusation/ending ở desktop/tablet/mobile.
5. Scene pan/zoom bằng chuột/trackpad/touch, Evidence Board resize/line positioning.
6. `prefers-reduced-motion`, keyboard focus, contrast, overflow và font fallback.
7. Web Audio thật: music/ambience/SFX, volume/mute, tab hidden/visible và autoplay.
8. Đo hiệu năng thực tế trong browser laptop phổ thông; không có profiling browser ở lượt này.

## Đánh giá trung thực

- **Đã triển khai:** art-direction refinement theo chất liệu hồ sơ/kim loại/giấy trong source HIMORIE và palette Tách Trà; style pass xuyên màn, hotspot, modal, transcript/board, responsive overrides, lazy image loading.
- **Đã kiểm tra bằng source:** cấu trúc HIMORIE component và token/surface CSS; không khẳng định component nội bộ được port nguyên dạng.
- **Đã kiểm tra tự động:** `tsc`, Vite build, 22 test (21 domain/static/QA + 1 React/jsdom), cú pháp app và diff check đều đạt; không thay browser QA.
- **Đã kiểm tra browser:** chưa.
- **Đã playtest:** chưa.
- **Chưa xác minh:** visual fidelity thực tế, responsive, audio và performance browser.

## Phase 7.1 — phát hiện/sửa dựa trên rà CSS và mã nguồn

| Màn/thành phần | Vấn đề có thể xác định từ code | Hành động | Bằng chứng/giới hạn |
|---|---|---|---|
| Scene caption + hotspot | Caption phủ lên phần đáy ảnh; có thể chặn pointer ở hotspot nằm dưới nó (đặc biệt mobile khi caption đã được bật lại) | Thêm `pointer-events:none` để hit target xuyên qua caption tới hotspot | Rà stacking/position CSS; chưa xác nhận bằng click/touch browser |
| Evidence Board tablet | Board chỉ chuyển 4→2 cột tại `max-width:760px`; ở 768×1024 vẫn 4 cột, card hẹp hơn cần thiết | Thêm breakpoint 761–900px: 3 cột, tăng ảnh, ledger 1 cột | Suy ra từ width/breakpoint CSS; chưa đo DOM overflow thật |
| Scene markers | Trước đó các số là marker tròn với pulse; giao diện có thể cạnh tranh với nội dung ảnh | Giữ phiên bản tab số vuông, label hover/focus, pulse idle tắt; trạng thái found rõ | Đã kiểm tra selector CSS/markup; độ tương phản trên ảnh thật cần browser |
| Landing/Header | Landing dùng hero ảnh; header có nhiều action/nav cạnh tranh không gian trên mobile | Landing chỉ hiển thị controls gọn, brand/nav/clock được ẩn bằng `:has()` selector | CSS source review; chưa xác minh support/render trên từng browser |
| Ảnh / crop | `object-fit:cover` có thể cắt mất chi tiết dù file tồn tại | Không thể chọn crop thay thế khi chưa xem render; ghi nhận là chưa xác minh thay vì đoán | Static audit xác nhận đường dẫn/metadata, không xác nhận nội dung ảnh/crop |

### Responsive theo source CSS (không phải browser QA)

| Kích thước mục tiêu | Quy tắc source hiện hành | Điểm cần kiểm tra trực tiếp |
|---|---|---|
| 1920×1080 | Layout max-width 1460px, sidebar 348px; scene chuyển 2 cột khi vùng scene vượt 960px; board 4 cột | Cân đối khoảng trống, crop hero/scene, sidebar sticky |
| 1366×768 | Layout hai cột chính theo breakpoint 1080px; vùng scene thường gần 960px nên inspector có thể xếp dưới scene | Header wrapping, vùng nhìn thấp, sidebar/scene density |
| 768×1024 | Sidebar và scene xếp dọc theo 1080/960px; board mới chuyển 3 cột trong khoảng 761–900px | Kích thước hotspot, board card/readability, scroll dài |
| 390×844 | Header/navigation wrap; suspect cards 1 cột dưới 460px; board 2 cột; modal dạng bottom sheet; caption được hiện | Touch target, horizontal overflow, dialog/timeline nội dung dài |

Các dòng trên mô tả cách media query dự kiến hoạt động. Không khẳng định đã render ở các độ phân giải này.

## Checklist ngắn cho người phát triển

Mở Arena Live Preview ở URL trên, sau đó kiểm tra: (1) 390×844: landing/header, nav wrap, scene và caption; chạm hotspot đáy khung; (2) 768×1024: board 3 cột, card không tràn; (3) 1366×768 và 1920×1080: sidebar/scene split và crop; (4) mở evidence modal, đóng Escape/nút/backdrop; (5) kiểm tra console và ảnh load; (6) bật `prefers-reduced-motion`; (7) thử audio/mute rồi ẩn/hiện tab. Ghi browser/viewport và chụp screenshot thật nếu có. Đừng xóa save người chơi thật; dùng profile thử nghiệm.
