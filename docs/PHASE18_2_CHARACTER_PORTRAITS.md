# Phase 18.2 — Art direction & chân dung nhân vật

## Kết luận

Đã thay bộ ảnh chân dung cũ bằng năm artwork cinematic được tạo riêng và nén lại, giữ nguyên bốn đường dẫn ảnh mà gameplay đang dùng, thêm ảnh Đỗ Trọng Phúc (trước đây chưa có portrait). Landing có Character Portrait Gallery dạng dữ liệu, mỗi card mở hồ sơ chi tiết. Rail nhân vật trong phòng thẩm vấn được sửa để chân dung nhìn rõ trên desktop lẫn mobile.

Không chỉnh `assets/data.js`; không thêm nhân vật, tuổi, vai trò, quan hệ hoặc thông tin vụ án. Phần diện mạo trong ảnh là minh họa nghệ thuật, không được ghi thành dữ kiện canon. Tất cả artwork được sinh mới bằng công cụ tạo ảnh của phiên này; không tải ảnh mạng, không dùng ảnh stock/có bản quyền bên thứ ba.

## Audit ảnh trước khi thay

Cả bốn file trong `assets/images/characters/` cũ đều là JPEG sRGB 720×1280, tỷ lệ 0.5625 (9:16), JPEG quality 85; các nơi dùng chúng lại crop vào khung vuông/4:5 hoặc thumbnail nhỏ. Khi bị crop mạnh, mặt và vai khó nhận diện; chi tiết/độ nét giới hạn khi phóng lớn; ánh sáng nền các ảnh không thống nhất. Đã kiểm tra bằng mắt contact sheet trước tại `docs/phase18-2-artwork/characters-before-contact-sheet.jpg`.

| Nhân vật (danh tính trong game) | File trước | Cỡ/tỷ lệ; bytes | Nơi hiển thị trước | Nhận xét hình ảnh cũ |
|---|---|---:|---|---|
| Nguyễn Thu Mai — vợ nạn nhân, 62 tuổi | `assets/images/characters/mai.jpg` | 720×1280; 0.5625; 90,583 | Landing card nhỏ, rail/chat thẩm vấn, ghi chú sổ điều tra | Ảnh tối, mặt nhỏ trong frame; crop dọc không hợp các khung component ngang/vuông. |
| Đỗ Khánh Linh — con gái, điều dưỡng trưởng, 34 tuổi | `assets/images/characters/linh.jpg` | 720×1280; 0.5625; 73,312 | Như trên | Chi tiết khuôn mặt giảm khi phóng; color temperature/độ tương phản khác bộ; crop headshot không có không gian cho detail. |
| Trần Quốc Bảo — con rể, dược sĩ phụ việc, 32 tuổi | `assets/images/characters/bao.jpg` | 720×1280; 0.5625; 114,431 | Như trên | Nhìn được ở thumbnail nhưng ít chi tiết cho ảnh lớn; framing và ánh đỏ khác các portrait còn lại. |
| Vũ Minh Tuấn — đối tác phân phối, chủ nợ 200 triệu, 49 tuổi | `assets/images/characters/tuan.jpg` | 720×1280; 0.5625; 78,304 | Như trên | Ánh sáng rất tối, khó đọc mặt ở rail nhỏ; ít chi tiết khi mở rộng. |
| Đỗ Trọng Phúc — nạn nhân, 68 tuổi, chủ nhà thuốc đông y Phúc Thọ | Chưa có `characters/phuc.jpg` | Không có ảnh trước | Chỉ có thông tin chữ/vật chứng, không có portrait cá nhân | Không có ảnh để đối chiếu; không đưa Phúc vào danh sách nghi phạm. |

Tuổi/vai trò trên lấy từ hồ sơ hiện có. Người được hỏi vẫn đúng 4; portrait Phúc được đánh dấu riêng là **Nạn nhân**, không tham gia suspect list hoặc thay đổi gameplay.

## Artwork mới và xử lý ảnh

Art direction chung: cinematic realism, pharmacy/corridor/background có chiều sâu nhưng defocus, grade charcoal–burgundy–warm ivory, ánh sáng có hướng, mặt tự nhiên, không chữ/logo/watermark. Mỗi chân dung có framing, biểu cảm, trang phục và background khác nhau; không dùng lại một gương mặt rồi đổi màu.

| File cuối (đường dẫn) | Kích thước | Tỷ lệ | Quality / dung lượng | Sử dụng |
|---|---:|---:|---:|---|
| `assets/images/characters/mai.jpg` | 1816×2270 | 0.800 | JPEG 92 · 921,673 B | Thay ảnh cũ; landing, hồ sơ, interrogation |
| `assets/images/characters/linh.jpg` | 1638×2048 | 0.800 | JPEG 92 · 664,318 B | Thay ảnh cũ; landing, hồ sơ, interrogation |
| `assets/images/characters/bao.jpg` | 1792×2240 | 0.800 | JPEG 92 · 502,150 B | Thay ảnh cũ; landing, hồ sơ, interrogation |
| `assets/images/characters/tuan.jpg` | 912×1140 | 0.800 | JPEG 92 · 251,808 B | Thay ảnh cũ; landing, hồ sơ, interrogation |
| `assets/images/characters/phuc.jpg` | 922×1152 | 0.800 | JPEG 92 · 208,138 B | Ảnh mới cho hồ sơ nạn nhân ở gallery/detail |

Đầu ra được crop/chuẩn hóa xấp xỉ 4:5, chuyển sRGB, bỏ metadata thừa và mã hóa JPEG quality 92. Không upscale ảnh Tuấn: nguồn 912×1140 vẫn lớn hơn khung detail hiển thị lớn nhất, không bị kéo giãn. Ảnh Phúc được tinh chỉnh một lượt để xóa nhãn giả chữ khỏi background; production dùng `phuc-portrait-refined.png` (928×1152) rồi crop 922×1152, đủ cho frame detail 526×660 nhưng là ảnh nhỏ nhất trong bộ. PNG masters và bản tinh chỉnh được giữ tại `docs/phase18-2-artwork/`; JPEG production tổng khoảng 2.6 MB. Contact sheet trước/sau: `characters-before-contact-sheet.jpg`, `characters-after-contact-sheet.jpg`; contact sheet UI tổng hợp ở `character-qa-contact-sheet.jpg`.

**Ảnh được giữ lại:** không giữ file pixel nào từ bộ cũ; bốn đường dẫn Mai/Linh/Bảo/Tuấn được giữ nguyên để `selectors.ts`, landing, notes và interrogation không phải đổi data reference. **Ảnh được tạo mới:** thay nội dung cả bốn JPEG; thêm Phúc vì trước đó không có ảnh. Không tạo các bản thumbnail riêng; lazy-load ảnh danh sách và dùng cùng ảnh cho detail, còn trình duyệt được cung cấp kích thước/aspect intrinsic.

## Character Portrait Component

- `src/components/CharacterPortraitGallery.tsx`: gallery dùng data nghi phạm hiện có để lấy tên/role/summary; thêm đúng profile nạn nhân Phúc từ thông tin đã có ở Landing. Card native `<button>` có `aria-label`, portrait framing 4:5, tên, phân loại, role/tuổi, và nút dẫn “Xem hồ sơ”. Không đặt chữ phủ lên artwork.
- Detail dùng native `<dialog>` top-layer, ảnh `object-fit:contain` để giữ toàn bộ chân dung, panel thông tin có phân cấp, Escape/click ngoài, khóa cuộn, Tab wrap, focus ban đầu và trả focus về card. Artwork không bị blur; chỉ backdrop nền được blur nhẹ.
- `src/design/phase18-2-portraits.css`: frame đồng tỷ lệ, grid 5 cột desktop / 3 cột tablet / 2 cột mobile, focus/hover, modal responsive và `prefers-reduced-motion`.
- `LandingPage.tsx` dựng 4 profile theo `caseData.suspects` và thêm profile Phúc; component tiếp tục dùng ảnh nghi phạm đã map trong `src/game/selectors.ts`. Không thay `assets/data.js`, thứ tự/chủ đề hỏi cung, suspect count hay gate.
- Rail thẩm vấn trước đây quá hẹp ở desktop và xếp thành các dải cao, thiếu diện tích ảnh trên mobile. Cùng stylesheet này mở rail desktop lên 190–224px với portrait 68×84px; mobile chuyển thành rail ngang có thumbnail 48×60px, role và trạng thái chủ đề.

## Nghiên cứu nguồn mở

Không cần cài package. Dựa trên nghiên cứu source/license đã ghi ở `docs/PHASE17_REFERENCE_RESEARCH.md` và `docs/PHASE18_REFERENCE_AUDIT.md`: React Photo Gallery (MIT) được tham khảo về intrinsic dimensions, Radix Dialog (MIT) về focus scope, Pinky UI media card (MIT) về image frame/aspect ratio. Chỉ dùng nguyên tắc; không sao chép component/CSS/source. Detail dùng phần tử HTML `<dialog>` native và gallery dùng React/CSS hiện có.

## Visual QA bằng browser thật

Playwright + Chromium trên Vite thật; state Landing/Game thực tế, không dùng mockup. Các state gameplay chỉ dùng fixture test trong browser context cô lập. Capture đã được xem bằng mắt:

- Trước/sau artwork: `characters-before-contact-sheet.jpg`, `characters-after-contact-sheet.jpg`; bộ QA kết hợp ảnh/UI: `character-qa-contact-sheet.jpg`.
- Danh sách profile desktop/mobile: `docs/phase18-visual-qa/after/characters-list-1440.png`, `characters-list-390.png`, `characters-list-bottom-390.png`.
- Detail từng nhân vật desktop: `character-profile-mai-1440.png`, `character-profile-linh-1440.png`, `character-profile-bao-1440.png`, `character-profile-tuan-1440.png`, `character-profile-phuc-1440.png`; detail mobile: `character-profile-mai-390.png`.
- Bốn portrait nghi phạm ở thẩm vấn: `character-interrogation-1440.png`, `character-interrogation-390.png`.
- Đã mở xem ảnh lớn của Mai desktop/mobile, Phúc desktop, contact sheet sau, danh sách năm card, và screenshots thẩm vấn desktop/mobile. Mắt/mặt rõ, tự nhiên, không watermark hoặc AI artifact thấy được ở kích thước sử dụng; grade nhất quán nhưng nhân vật không trùng gương mặt/cảm xúc. Mai giữ nét trưởng thành; Linh khác ba nhân vật nam; Bảo/Tuấn tách biệt; Phúc già hơn và có bối cảnh chủ nhà thuốc. Đây là diễn giải nghệ thuật, không phải hồ sơ ngoại hình canon.
- Browser đo gallery 5 card ở cả 1440 và 390px; `documentElement.scrollWidth` bằng viewport; 5/5 ảnh `naturalWidth>0`, không có broken image/console error. Card desktop đo 222×278px; mobile 159×199px. Tỷ lệ khung hiển thị 4:5 trùng nguồn gần như tuyệt đối. Detail dùng `contain`: ảnh desktop 526×660px; mobile 368×405px, không upscale hoặc crop mất phần thân ảnh. 4 ảnh thẩm vấn cũng tải đúng đường dẫn, không broken.
- Dialog đã mở thử cho cả năm profile trên desktop và mobile; text/role khớp profile hiện có; Escape đóng, focus về trigger, scroll body khôi phục; Tab giữ focus trong dialog; click ngoài đóng. `prefers-reduced-motion` tắt animation mở dialog/hover transition.
- Interrogation screenshot dùng transcript rỗng để tập trung kiểm tra rail ảnh; gameplay rendering/transcript không đổi. Không dùng dữ liệu/ảnh để thay đổi nội dung lời khai.

## Chưa thể xác minh

- Không có lịch sử ngoại hình canon cho từng nhân vật; artwork là đề xuất minh họa mới dựa trên danh tính/tuổi/vai trò đã ghi, không được coi thành dữ kiện cốt truyện.
- Không chạy test screen reader/phần cứng trợ năng; không giả lập offline/HTTP lỗi; không đo performance trên thiết bị di động thật hoặc network chậm. Các screenshot là Chromium desktop-emulation/touch-emulation 1440/390px.
- Ảnh Tuấn có nguồn nhỏ nhất (912×1140) nhưng vẫn hi-res đủ cho khung detail 526×660 và được hiển thị nguyên tỷ lệ; trên màn in/hiển thị vượt kích thước này chưa đánh giá.

## Bảo toàn và test

Không chỉnh `assets/data.js`. Suspect count 4, victim là người đã có trong hồ sơ, các thông tin tuổi/vai trò lấy nguyên từ dataset và Landing hiện có. Không đổi gameplay, ending, unlock gates, save/playtest namespace, không thêm dependency, không commit/push/deploy.

- `npx tsc --noEmit`: đạt.
- `npm run build`: đạt.
- `npm test`: 30/30 tests đạt (29 domain/QA + 1 React store).
- `git diff --check`: đạt.
