# Phase 22 — Button system & global UI/UX overhaul

## Tóm tắt thay đổi

- Chuyển hệ palette sang **MIDNIGHT GRAPHITE × ELECTRIC TEAL × SIGNAL AMBER**. `src/design/tokens.css` là nguồn màu, surface, border, typography alias, radius, spacing, shadow, focus và motion.
- Viết lại `materials.css` với surface opaque cho card/nội dung; chỉ blur nhẹ ở navigation/floating layer. Cập nhật layout Phase 20 dùng token mới.
- Thay `phase21-system.css`/button recipe Phase 21 bằng `phase22-system.css`, `phase22-primitives.css`, `phase22-controls.css`, `phase22-finishing.css`. Giữ layout/giao diện nhắn tin một lượt hỏi–một lượt đáp Phase 19; các semantic class bridge giúp không đổi DOM/state handlers của mọi màn cũ.
- Thay `CaseButton` thành native React primitive tách bạch variant, size và state. Không thêm dependency.
- Thêm showcase chỉ ở development (`?ui=buttons`), không có link/menu và điều kiện build production không render route này.
- Dùng Chromium headless đóng gói tạm trong `/tmp` để browser QA, không đưa browser/playwright vào dependencies của project.

## Audit button hiện hữu

Đã quét JSX trong `src/components` và rà các class/button quy tắc tại `src/phase15.css`, `src/design/phase17.css`, Phase 18/19; có 47 dòng có button/component trigger trong kết quả rà nguồn. Các hành động/handler đang có được giữ, không thay gameplay behavior.

| Component/khu vực | Nút, hành động và trạng thái theo code | Vấn đề trước khi tái thiết kế / áp dụng Phase 22 |
|---|---|---|
| `LandingPage` | `CaseButton` bắt đầu/tiếp tục gọi `begin`, disabled nếu save không an toàn; nút hướng dẫn dispatch `case:guide-open`; CTA cuối cũng gọi `begin`; anchor header điều hướng section. | CTA trước thiếu phân cấp thị giác và dùng màu đỏ/kem; hero CTA lớn nhưng button phụ cạnh tranh. Primary nay teal, secondary outline, touch 50–54px. |
| `HeaderControls` + `InvestigationNavigation` | Hướng dẫn; `details/summary` mở tiện ích; mở archive; toggle atmosphere/audio; restart sau confirmation; giai đoạn điều tra navigate, disabled theo `canNavigate`. | Một số menu actions cỡ 40px, styles lệch. Bộ điều khiển giờ chung focus/disabled/44px và active teal; reset dùng Coral danger. |
| `CharacterPortraitGallery` | Card trigger mở profile dialog; nút đóng dialog; focus trap/restore và Escape có sẵn. | Card/button trigger thừa warm accents, close 40px; đã theme sang ice/graphite, hit target 44px, profile dialog cùng hệ. |
| `SceneViewer` | Hotspot khám hiện trường; reset zoom; zoom +/-; evidence chip mở hồ sơ. | Hotspot 38–40px, đỏ khi hover; controls không đồng dạng. Đặt 44px, amber marker, teal active/found state; chip thành 44px. |
| `InvestigationSidebar` | Tiếp tục; evidence cards mở EvidenceModal; drawer nội dung checklist/timeline/note. | Nút tiện ích nhỏ, panel cũ nâu/đen. Drawer graphitic; action và interactive rows đồng bộ. |
| `InterrogationPanel` | Chọn nghi phạm; back mobile; profile; mở question/evidence picker; chọn topic gửi (`done`/`busy` disabled, locked không chạy); attachment; chọn câu hỏi send; `Hỏi tiếp` chỉ khi queue còn; dismiss notice. | Phase 19 có icon hits nhỏ (31–36px) và state selected chủ yếu dựa vào màu. Đặt icon action tối thiểu 44px, selected nền teal + border/inset, disabled giữ logic; không đổi một-lượt/một-phản-hồi. `busy` dùng typing indicator sẵn có. |
| `EvidenceBoard` | Chọn node để link/reject; remove link sau delay 260ms; liên kết xác thực mới theo selector/state. | Corkboard vàng nâu, chữ node tối khó đọc và pin hồng/đỏ. Chuyển nền midnight grid, cards steel, chữ sáng, pin teal, nút gỡ Coral; callbacks nguyên vẹn. |
| `DeductionPanel` | Chọn option, kiểm chứng, next/accuse, trở lại scene/interrogation, mở evidence refs; incomplete gate giữ disabled/locked presentation. | Selected row chỉ accent yếu; nhất quán mới có nền/border teal; primary teal rõ. |
| `AccusationPanel` | Chọn suspect/method/motive; submit qua `send`; open decisive evidence. | Choice variants không phân biệt đủ rõ; selected state giờ có nền/viền/inset teal, submit là primary. |
| `EvidenceModal` | Close backdrop/X, expand analysis, mở evidence liên quan, chuyển interrogation, đóng hồ sơ. | Modal khung màu nâu cũ, control X nhỏ, analysis section tương phản yếu. Opaque graphite, icon 44px, amber labels/teal focus. |
| `GuidedTutorial` | Chọn bài; prev/next/close. Prev disabled tại bài đầu; close hành vi nguyên. | Nút hướng dẫn cũ cùng kiểu với CTA; áp secondary/primary/icon semantic và focus chung. |
| `EndingPanel` | Restart có confirmation; export JSON. | Restart có trọng số như CTA thông thường. Đồng bộ màu Coral danger ở tiện ích/toast/ngữ nghĩa; chưa thay hành vi confirmation hiện có. |
| Footer / toast / misc | Export playtest từ footer; custom event toast; chip/buttons ở component. | Export trước 36px, một số inline controls 32–40px. Tăng footer 44px, màu toast/feedback semantic. |

### Những mẫu/variant bị loại bỏ

- Bỏ recipe `button_top`/mũi tên và lớp shadow/nhấn theo Phase 21 (tactile dày, thiếu nhất quán trong app).
- Bỏ palette oxblood/brass làm accent diện rộng; chỉ giữ amber cho metadata/evidence và Coral cho danger.
- Bỏ đặc điểm glass phủ panel hàng loạt; content card opaque, glass chỉ nav/floating control.
- Không còn mặc định nút trắng kiểu browser trong showcase; mọi variant có explicit style.

## Button system mới

Primitive ở `src/components/ui/CaseButton.tsx` có các variant `primary`, `secondary`, `ghost`, `glass`, `danger`, `icon` và sizes `sm`, `md`, `lg`, `icon`. Style không lẫn hành vi; native `<button>` giữ `onClick`, type, disabled; loading đặt `aria-busy`, khóa interaction và giữ label width cùng spinner. Các màn cũ có lớp bridge semantic tương thích.

- **Primary:** electric solid, text midnight, icon arrow, subtle inset, shadow thấp, press translateY 1px.
- **Secondary:** transparent/steel, border mảnh, không tranh spotlight.
- **Ghost:** không có panel nền trước hover, dùng cho tiện ích/inline.
- **Glass:** smoke translucent với blur hạn chế, chỉ cho controls floating/header.
- **Danger:** muted Coral, button `Chơi lại` vẫn yêu cầu confirmation hiện có.
- **Icon:** tròn 44×44px, focus ring teal; tooltip/aria-label từ markup hiện có, icon-only phải có accessible name.
- **Choice/segmented:** chọn hiển thị bằng nền teal alpha + border + inset rail, không chỉ màu chữ.

## Tham khảo code mở

- [shadcn/ui Button](https://ui.shadcn.com/docs/components/radix/button): đọc semantic variant, size/icon, disabled, spinner và button group. Tài liệu code dạng source-first; **không copy component/dependency**. License repo không dùng để đưa code vào project, vì không tích hợp snippet.
- [Reactive Button](https://github.com/arifszn/reactive-button): README mô tả loading/success/progress, giữ button state và kích thước; [LICENSE](https://github.com/arifszn/reactive-button/blob/main/LICENSE) xác nhận MIT (Copyright Ariful Alam, 2022). Chỉ tham khảo state-model/giữ kích thước; **không cài package hoặc vendor code**.
- [CSSButtons.io](https://cssbuttons.io/) và [Uiverse](https://uiverse.io/): xem thư viện/các trang mã mẫu và license từng item. Điều kiện license thuộc từng mẫu, không khẳng định một license chung; Phase 22 không sao chép CSS/HTML Uiverse. Mẫu Uiverse cũ của Phase 21 đã gỡ khỏi hệ thống.

## Palette tokens và phân khu màu

| Token | Giá trị | Dùng cho |
|---|---|---|
| `--midnight` | `#0E151B` | nền gameplay, hero, chat, canvas |
| `--graphite` | `#17232B` | nav, modal/drawer, panel |
| `--steel` | `#21323C` | card, elevated surface |
| `--steel-hover` | `#2B404A` | hover surface |
| `--ice` | `#F0F4F1` | editorial/gallery sáng, heading |
| `--ice-muted` | `#E2EBE6` | section/card sáng phụ |
| `--text-primary` | `#EAF3F0` | text dark surfaces |
| `--text-dark` | `#18262D` | text light surfaces |
| `--mist` | `#92A5A8` | nội dung phụ |
| `--electric` | `#48E1CF` | CTA/active/focus |
| `--electric-hover` | `#70F1E3` | hover/active |
| `--amber` | `#F2BB68` | metadata/evidence label |
| `--danger` | `#D96F75` | destructive/warning |
| `--success` | `#72D6A0` | xác nhận đúng |

Landing giữ nhịp Phase 20: hero Midnight; case/gallery Ice; activity Graphite; scene Midnight; feature Graphite; CTA cuối Midnight; footer Midnight. Gameplay duy trì nền tối nhưng có phân cấp Midnight/Graphite/Steel; Evidence Board chuyển khỏi corkboard nâu sang graphite grid. Phase 19 Telegram geometry và flow untouched.

Contrast từ token tính bằng WCAG relative luminance: text-primary/ice over Midnight 16.27:1; text-dark over Ice 13.97:1; Electric over Midnight 11.34:1; Mist over Midnight 7.16:1; Amber over Midnight 10.58:1; Danger over Midnight 5.68:1. Đây là phép tính cặp màu token, không thay thế kiểm tra contrast của mọi trạng thái/component.

## Browser visual QA

Chromium headless thực tế đã mở dev preview, chụp ảnh trong `docs/phase22-qa/` (screenshot trước Phase 22 không tồn tại, vì vậy không tạo ảnh “before” giả):

- `landing-hero-1440.png`, `landing-full-1440.png`, `landing-390.png`, `landing-1440.png`, `landing-1280.png`, `landing-1024.png`, `landing-768.png`, `landing-390.png`, `landing-360.png`.
- `button-showcase-1440.png`, `button-showcase-390.png`.
- `character-gallery-1440.png`, `character-profile-modal-1440.png`, `landing-cta-1440.png`.
- `scene-1440.png`, `evidence-modal-1440.png`, `archive-drawer-1440.png`.
- `interrogation-1440.png`, `question-picker-1440.png`, `interrogation-390.png`, `question-picker-390.png`, `interrogation-one-reply-1440.png`.
- `board-1440.png`, `deduction-1440.png`, `accuse-1440.png`, `ending-1440.png`.

| Viewport | Kết quả browser | Ghi chú |
|---:|---|---|
| 1440 | Không document overflow; CTA hero đo 54px, CTA cuối 54px. | Landing, header, showcase, game states, modal/drawer đã render/chụp. |
| 1280 | Không overflow; CTA 54px. | Screenshot viewport có trong thư mục. |
| 1024 | Không overflow; CTA 54px. | Screenshot viewport có trong thư mục. |
| 768 | Không overflow; CTA 54px. | Screenshot viewport có trong thư mục. |
| 390 | Không overflow; CTA 50–54px. | Landing, chat và question picker mobile. |
| 360 | Không overflow; CTA 50–54px. | Screenshot viewport có trong thư mục. |

Visual run không báo page error/console error. Kiểm tra keyboard Tab focus thấy ring electric. Trên mobile interrogation, cần chọn chat row để mở conversation rồi mới tương tác composer (đúng mobile list/chat behavior). Test chat gửi một topic trên browser cho kết quả 1 user question + 1 suspect answer; xác nhận giữ nguyên Phase 19 one-question/one-response. Màn gameplay khác được mở trong browser context cô lập với state seed chỉ phục vụ render QA; không ghi vào dữ liệu người chơi.

## Motion, performance, test và giới hạn

- Motion chỉ transform/color/opacity và spinner nhỏ; reduced-motion dùng transitions/animations gần 0, không có looping backdrop animation. Touch không phụ thuộc hover. Không có nhiều backdrop-filter lồng nhau.
- `npm run build`: đạt.
- `npm test`: đạt (30 QA/domain + 1 React store).
- `npx tsc --noEmit`: đạt.
- Không thêm runtime dependency. Browser/automation tạm ở `/tmp`, không nằm trong repo.
- Không có ảnh before Phase 21 trong workspace; so sánh trước/sau không thực hiện. Lighthouse/FPS device thật và screen reader thực chưa đo. Screenshot là browser Chromium headless, không phải thiết bị vật lý.
- Không sửa `assets/data.js`; canon/logic/unlock/counts/save namespace `tach-tra-cuoi-cung-v1`/playtest storage `tach-tra-playtest-v1` được giữ nguyên. Không commit/push/deploy.
