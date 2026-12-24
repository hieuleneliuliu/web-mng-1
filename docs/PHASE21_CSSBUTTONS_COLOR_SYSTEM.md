# Phase 21 — CSSButtons Integration & Color System

## Nghiên cứu mẫu

Nguồn tổng hợp được mở: [CSSButtons.io](https://cssbuttons.io/) (liên kết sang Uiverse). Đã mở trang chi tiết, xem demo và đọc phần HTML/CSS được trích xuất, tác giả và nhãn license cho 10 mẫu sau. Đánh giá dựa trên cấu trúc, motion/feedback hiển thị qua code, mức phù hợp game và khả năng thích nghi; không xếp hạng theo view.

| Mẫu | Tác giả / nguồn | Điểm thiết kế và nhận xét | License hiển thị |
|---|---|---|---|
| [smart-moth-68](https://uiverse.io/adamgiebl/smart-moth-68) | adamgiebl | Icon SVG trượt kết hợp label; feedback động tốt cho CTA gửi/bắt đầu. Màu royalblue gốc không dùng. Chọn cảm hứng icon trượt. | MIT |
| [lucky-fireant-71](https://uiverse.io/Voxybuns/lucky-fireant-71) | Voxybuns | `button_top` trên nền phía sau, trạng thái nhấn vật lý; hợp CTA quan trọng nhưng giảm tương phản viền dày. Chọn cấu trúc lớp tactile. | MIT |
| [afraid-falcon-17](https://uiverse.io/vinodjangid07/afraid-falcon-17) | vinodjangid07 | Nút tròn icon, footprint thấp; dùng tiện ích, không thay CTA text. Được chọn cho control icon (nguyên tắc). | MIT |
| [little-penguin-13](https://uiverse.io/barisdogansutcu/little-penguin-13) | barisdogansutcu | Cấu trúc nhiều lớp icon/document, CSS dày hơn; cân nhắc nhưng không dùng ở gameplay thường xuyên. | MIT |
| [new-bird-34](https://uiverse.io/adamgiebl/new-bird-34) | adamgiebl | CTA với mũi tên có motion nhẹ, cấu trúc React-friendly. Được dùng cho arrow/icon của CTA primary. | MIT |
| [wonderful-squid-57](https://uiverse.io/vinodjangid07/wonderful-squid-57) | vinodjangid07 | Nút tròn download + tooltip; dễ chiếm không gian và tooltip cần xử lý mobile, không chọn làm mẫu tích hợp. | MIT |
| [unlucky-mayfly-5](https://uiverse.io/Nawsome/unlucky-mayfly-5) | Nawsome | Animation folder/pencil nhiều chi tiết, tốn chuyển động và gợi nghiệp vụ khác; không chọn. | MIT |
| [pink-chicken-70](https://uiverse.io/adamgiebl/pink-chicken-70) | adamgiebl | Icon code và chuyển động gradient, màu tím/gradient không phù hợp màu nhận diện mới; không chọn. | MIT |
| [heavy-badger-29](https://uiverse.io/vinodjangid07/heavy-badger-29) | vinodjangid07 | Bookmark pill icon + label, hợp lưu nhưng không có hành động tương ứng cần thiết; không chọn. | MIT |
| [fuzzy-bullfrog-72](https://uiverse.io/barisdogansutcu/fuzzy-bullfrog-72) | barisdogansutcu | Hover glow/letter spacing dễ đọc nhưng feedback thị giác hơi mạnh cho noir; không chọn. | MIT |

**License:** từng trang chi tiết ở bảng hiển thị nhãn `MIT License`; không suy rộng nhãn này sang toàn bộ CSSButtons/Uiverse. Tích hợp chỉ lấy cấu trúc nhỏ, chuyển ngữ/cấu hình màu; giữ attribution tại báo cáo này. Phần HTML/CSS trên trích xuất page có đoạn code rút gọn ở một số mẫu, do đó chưa thể xác nhận từng declaration đầy đủ ngoài những đoạn được công cụ trả về. Không thêm dependency.

## Mẫu được đưa vào hệ thống

Trong `src/components/ui/CaseButton.tsx` và `src/design/phase21-system.css`:

- **PrimaryButton:** phối hợp anatomy `.button_top` tactile của Voxybuns (nền brass phía sau, lớp trên lún khi nhấn) với mũi tên SVG trượt trong CTA theo adamgiebl/new-bird-34. Native `<button>` giữ `onClick`, `disabled`, keyboard và loading.
- **Icon control:** giữ nguyên các nút utility hình tròn hiện có, motion hover/active tinh tế theo vinodjangid07/afraid-falcon-17; chỉ áp cho icon controls, không biến CTA thành nút tròn.
- **Secondary:** kế thừa transition/glow bóng nhẹ của barisdogansutcu/fuzzy-bullfrog-72, hạ độ sáng để giữ vẻ kín đáo.
- **Ghost / Glass / Danger:** semantic variants cùng bộ focus/disabled/touch sizing, nhưng không gán animation dày cho mọi hành động. Lớp Glass dùng riêng khi phù hợp.
- Loading prop của `CaseButton` render spinner và `aria-busy`; hiện chưa biến đổi các thao tác game sang async/loading giả. Native button khác vẫn giữ cách hoạt động và handler vốn có.

Primary được dùng ở CTA đầu landing (qua `CaseButton`) và các component đã sử dụng class `primary-btn` như xác nhận, tiếp tục, kết luận. Các button cũ trong scene, chat, evidence, tutorial, modal/drawer giữ handler và class, nhận focus/disabled/touch rules và màu semantic toàn cục. Nút gỡ evidence board vẫn chạy hành vi hiện tại. Các nút lựa chọn câu hỏi và vật chứng không bị đổi markup hay state.

## Color system

`src/design/tokens.css` là nguồn token:

| Token | Giá trị | Vai trò |
|---|---|---|
| `--color-ink` | `#171C22` | canvas tối chính |
| `--color-slate` | `#252D35` | panels/gameplay surfaces |
| `--color-ivory` | `#F4F0E8` | nền giấy/heading |
| `--color-parchment` | `#E6DED1` | section sáng thứ cấp |
| `--color-brass` | `#B38A57` | tương tác, CTA, focus |
| `--color-oxblood` | `#7D4147` | nguy cơ/cảnh báo hạn chế |
| `--color-text-dark` | `#262B30` | chữ trên nền sáng |
| `--color-text-light` | `#F4F0E8` | chữ trên nền tối |
| `--color-muted` | `#858780` | nội dung phụ |
| `--color-border-light` | `#D7D0C4` | viền nền sáng |
| `--color-border-dark` | `#3A4249` | viền nền tối |

Tokens khác bao gồm surface (ink/smoke/glass/ivory), border, font aliases, radius, spacing, shadow, focus và motion. `materials.css` được dọn lại theo vai trò Ink/Smoke/Ivory glass; không blur tất cả controls. Palette được áp dụng qua token aliases Phase 17 và lớp tương thích Phase 21 cho gameplay/Telegram, không đổi cấu trúc Phase 19.

Landing nhịp nền: hero Ink; hồ sơ/gallery Ivory; hoạt động Slate; hiện trường Ink; feature Slate; CTA cuối Ink; footer Ink. Gallery và nhân vật vẫn reuse component Phase 18.2.

## QA và giới hạn

- `npm run build`: đạt.
- `npm test`: đạt (30 domain/QA + 1 React store).
- `npx tsc --noEmit`: đạt.
- Không có dependency mới; CSS/SVG nhẹ và không có timer ngoài spinner loading; animation tuân reduced-motion, hover được vô hiệu hóa/giảm trên touch. Controls chính có min-height 44–48px.
- Chưa mở browser thực tế/chưa tạo before-after screenshots và chưa xác minh trực quan viewport 1440/1280/1024/768/390/360, cũng như kiểm tra toàn bộ state modal/drawer/gameplay. Môi trường shell không có Chromium/Chrome/Playwright tại thời điểm kiểm tra; cần browser QA để xác nhận tương phản thực, cascade legacy và giao diện các trạng thái. Vì vậy không có ảnh để tuyên bố đối chiếu before/after.
- Chưa xác minh bằng browser demo tương tác Uiverse; đã dùng nội dung demo/code được trang chi tiết trả về. Một số code blocks bị extraction rút gọn, đã nêu rõ ở phần License.

Không sửa `assets/data.js`; các diff tồn tại trước đó ở workspace được bảo toàn. Không thay đổi canon, luật, IDs, counts, namespaces hoặc ending.
