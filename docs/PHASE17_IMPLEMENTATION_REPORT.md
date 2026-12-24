# Phase 17 — Báo cáo tái cấu trúc UI/UX

## Kết quả

Đã chuyển từ các override dồn trong một stylesheet sang `src/design/` với bốn phần có vai trò riêng: `tokens.css` (semantic tokens/spacing/elevation), `materials.css` (material riêng cho nav/panel/floating dialog), `motion.css` (focus, disabled, reduced motion/reveal), `phase17.css` (composition và responsive). Chúng được nạp sau nền Phase 15/16; giữ split-hero và cấu trúc component React/Vite hiện tại.

## Nghiên cứu → quyết định triển khai

Nghiên cứu source, demo/showcase, license và các component thực tế được ghi đầy đủ tại `docs/PHASE17_REFERENCE_RESEARCH.md`. Tóm tắt những điểm đã dùng:

- OpenGlass `Glass`: semantic surface/capability-aware design, CSS-first, tone/contrast và tách blur khỏi distortion; tạo material CSS gọn cho đúng vai trò, không thêm WebGL.
- GlassKit: phân tầng token, scrim/well/raised surfaces, responsive; dùng màu hồ sơ khói/burgundy và viền sáng theo cấp.
- GlassKit Web: section component rhythm, nav mobile, reveal một lần bằng IntersectionObserver, tilt pointer-only và reduced-motion; áp dụng reveal landing và parallax giới hạn.
- shadcn/ui Button/Dialog: native semantics, biến thể, focus/disabled, phân lớp modal overlay/content; thêm `CaseButton` native và giữ component nghiệp vụ hiện hữu.
- React Bits BlurText/TiltedCard/ScrollReveal: học cách trigger/stagger/reset có mục đích; không port component do license Commons Clause, motion chỉ thực hiện CSS/React nội bộ.

## Những gì đã thay đổi

- **Landing:** split hero giữ nguyên, nhưng hình ảnh trở thành stage chính bo sâu với viền nội, highlight hướng chéo, shade cinematic; tỷ lệ chữ display/CTA/lead mới; metadata chuyển thành facts strip; nhiệm vụ và nạn nhân tách thành đoạn editorial; bốn hồ sơ nhân vật có ảnh/hover riêng; playtest tách thành vùng điều khiển gọn. Không thêm lời khai hay thông tin cốt truyện mới.
- **Navigation:** topbar nổi dạng capsule kính có phân cấp, nav trạng thái active/hover và menu utilities đồng bộ; co lại thành hai hàng ở mobile.
- **Investigation:** stage title có thứ bậc lại; scene là work canvas, inspector/notebook là surfaces riêng; journal drawer giữ nội dung nhưng nâng chất panel; không gộp mọi nội dung vào cùng card style.
- **Interrogation:** rail nghi phạm, phòng chat, bubble người hỏi/người trả lời và composer được phân biệt rõ; tương tác vẫn là chủ đề từ game state.
- **Board/deduction/accusation/ending:** nền/bề mặt và scale headline phân biệt theo tác vụ; selection/connected state và ending hero có hierarchy riêng.
- **Modal/drawer:** overlay tối có blur nhẹ, panel entrance bằng opacity/transform, premium surface; giữ markup và semantics đang có.
- **Tái sử dụng:** thêm `CaseButton` (`src/components/ui/CaseButton.tsx`) với primary/secondary/quiet và size, dựa trên native button semantics; áp dụng cho CTA landing. Không đưa shadcn/Radix/Tailwind hay package mới vào dependency.

## Motion, responsive, hiệu năng, accessibility

Hero intro và ảnh xuất hiện một lần; section reveal theo viewport được unobserve sau reveal; parallax chỉ hoạt động trên pointer chuột nếu không bật reduced motion. Scene hotspot discovery, message, board-wire draw, stage/dialog entry là ngắn và gắn với state/mount, không có animation loop. `prefers-reduced-motion` tắt chuyển động; `prefers-reduced-transparency` có nền đặc; no-backdrop-filter có fallback đậm. Blur 12–22px chỉ dùng surface nổi, hạ trên mobile. CSS animations chỉ opacity/transform/stroke; không thêm thư viện, grain hay canvas.

Layout có breakpoint 980/700/390px; mobile nav xếp hàng, hero thành ảnh-trước/nội-dung-sau, cards thành hai cột, suspect rail cuộn ngang, modal thành bottom-sheet, drawer giới hạn chiều rộng viewport. Focus-visible ring và disabled affordance dùng selector chung.

## Bảo toàn game và credit/license

Chỉ sửa JSX/CSS presentation và import. Không sửa `assets/data.js`, nội dung canon, luật, unlock gate, số lượng/hành vi gameplay, save key `tach-tra-cuoi-cung-v1` hay playtest key `tach-tra-playtest-v1`. Không xóa/reset các diff có sẵn. Giữ credits bắt buộc hiện hữu.

Đã đọc license: OpenGlass UI MIT; GlassKit MIT; GlassKit Web MIT; shadcn/ui MIT; React Bits MIT + Commons Clause. Không sao chép code hoặc asset upstream, nên không thêm license notice upstream vào bundle; nguồn/license được attribution trong báo cáo nghiên cứu.

## Xác minh

- `npx tsc --noEmit`: đạt.
- `npm run build`: đạt (Vite 6.4.6, 59 modules).
- `npm test`: đạt 29/29 (28 game/QA + 1 React store).
- `git diff --check`: đạt.

## Giới hạn chưa xác minh

Visual QA bằng browser/screenshot chưa thể thực hiện: Chromium có ở workspace nhưng không khởi động do thiếu runtime library `libnspr4.so`; repository không có Playwright/Puppeteer trong dependency hiện tại. Vì vậy chưa chụp Landing trước/sau, Investigation, Interrogation, Evidence Board, Modal/Drawer, cũng chưa kiểm tra trực quan 1440, 1280, 768, 390px. Responsive đã rà bằng CSS breakpoint và compile, không đồng nghĩa xác nhận hình ảnh/contrast bằng browser. Không xác nhận thủ công forced fallback trên engine cũ hoặc device low-end.
