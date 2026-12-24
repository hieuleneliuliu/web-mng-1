# QA Phase 5.5 — Đóng migration và kiểm chứng quyền sở hữu React

## Kết luận

Đã gỡ snapshot adapters cũ và hook `useRuntimeSnapshot`; các component chính đọc gameplay state từ context/store, presentation data từ selectors hoặc state/data trực tiếp. `assets/app.js` hiện chỉ còn runtime audio/toast và browser lifecycle. Đây là kết luận từ kiểm tra mã nguồn + automated tests; **không phải xác nhận browser gameplay**. Không tuyên bố full HIMORIE port.

## Thành phần và nguồn state

| Thành phần | Nguồn gameplay/presentation | State cục bộ và global | Kiểm tra cập nhật |
|---|---|---|---|
| Landing | `useGame()` → `state`, gameplay service | Không có gameplay shadow state; `window` cho media query/audio/toast | Rerender theo context; browser click chưa xác minh |
| Header | `useGame()` state + service; thời gian derive từ state | local UI: panel, audio prefs, timer tick; `localStorage` chỉ audio prefs | Context rerender; timer không lưu gameplay |
| Navigation | `useGame()` state và `gameplay.canNavigate/navigate` | Audio event qua `window` | Service/React DOM coverage navigation; mọi route browser chưa xác minh |
| Sidebar | `selectSidebarView(state,data)` | Không có gameplay local copy | Selector useMemo phụ thuộc state/data; browser chưa xác minh |
| Scene viewer | `selectSceneView(state,data)` | local UI: pan/zoom/drag; browser media query/audio/toast | Selector recompute khi state/data identity đổi; browser chưa xác minh |
| Evidence Inspector (`EvidenceModal`) | `useGame()` → open evidence/state; service mark viewed/close | `document` keyboard/focus lifecycle | Service coverage; modal production browser chưa xác minh |
| Interrogation | `selectInterrogationView(state,data)` | Không có snapshot/global GAME_DATA callsite; audio/toast events | Store context rerender; domain dialogue tests; browser chưa xác minh |
| Evidence Board | `selectBoardView(state)` + `data` từ context | local selection/feedback/removal/coordinates chỉ UI | Selector theo store state; domain board tests; browser chưa xác minh |
| Deduction | `selectDeductionView(state,data)` | Service thao tác; audio events | Domain/reducer tests; browser chưa xác minh |
| Accusation | `selectAccusationView(state,data)` | Service thao tác; audio/toast events | Domain/reducer tests; browser chưa xác minh |
| Ending | `selectEndingSummary(state,data,duration)`; export payload derive từ state | `window.confirm`, download service | Domain/build coverage; ending browser chưa xác minh |

`useMemo` ở các component chỉ cache view-model theo state/data. Local state của SceneViewer, EvidenceBoard, HeaderControls là trạng thái tương tác/trình bày cục bộ, không chứa tiến trình gameplay. Store subscription React được test với dispatch nối tiếp, rerender và cleanup.

## Dữ liệu vụ án

`assets/data.js` giữ canon/diff có trước và không bị format/ghi đè trong closure. `src/main.tsx` import module side-effect; entrypoint module tải trước khi body React chạy, module gán object duy nhất lên `window.GAME_DATA`, rồi object được truyền vào `GameProvider`. Do đó không phụ thuộc thứ tự hai thẻ `<script>` để gán dữ liệu trước render. Tuy nhiên global bridge còn tồn tại và không phải module export thuần; `assets/data.d.ts` mô tả kiểu. Không có nguồn dữ liệu thứ hai.

## Legacy runtime audit: `assets/app.js`

Còn lại: `AudioEngine`, `tach-tra-audio-v1` preferences, toast DOM, listener cho `case:audio-*`/`case:toast`, `visibilitychange` suspend/resume và `pagehide` dừng âm thanh. Đây là side effect/infrastructure, không dispatch gameplay action.

Không còn trong file: gameplay state/store/reducer, gameplay handler/navigation controller, persistence namespace gameplay, renderer DOM scene/sidebar, snapshot/view/projection adapters, listener nhận gameplay command. Gameplay persistence và orchestration nằm tại `src/game/state.ts`/`gameplay.ts`.

Các component vẫn dùng browser globals cho audio/toast custom events, confirm, download, media query, keyboard/focus, timer và layout gesture. Đây là dependency runtime browser có chủ đích; cần browser QA. Footer export button được nối từ `AppShell` tới payload `selectPlaytestLog`/`downloadPlaytestLog` và listener được cleanup khi component unmount/state đổi.

## Save / persistence

Namespace gameplay giữ nguyên `tach-tra-cuoi-cung-v1`; audio dùng namespace độc lập. Automated tests với storage giả kiểm tra migration/round-trip, save cũ/field thiếu/field mở rộng, invalid JSON/shape không bị tự ghi đè, service chặn start/continue khi save lỗi và reset tường minh, reducer/store save sau action. Coverage domain có state cho evidence, topic, board link, deduction, accusation/ending và navigation. React test kiểm tra restore store mới từ persistence giả.

**Chưa kiểm tra save thật trong browser**: start → refresh → continue/restore → restart, tương tác đủ các lát gameplay và lưu localStorage trên trình duyệt thực chưa được thực hiện. Không diễn giải storage giả là browser verification.

## Browser QA và môi trường

Đã kiểm tra PATH và module Node hiện có cho Chromium/Chrome/Firefox/Playwright/Puppeteer; không tìm thấy binary hoặc automation package. Kiểm tra dynamic linker cũng không thấy `libnspr4`, `libnss3`, `libnssutil3`. Theo ràng buộc, không cài system packages. Vì vậy không có browser QA, screenshot, responsive/browser audio check hoặc full playthrough. HTTP/build/test không được tính thay thế.

## Automated checks

Lần kiểm tra closure:

- `npx tsc --noEmit` — đạt.
- `npm run build` — đạt.
- `npm test` — đạt: 20 domain/static/QA tests và 1 React DOM/jsdom subscription test.
- `node --check assets/app.js` — đạt.
- `git diff --check` — đạt sau khi dọn newline thừa phát sinh lúc gỡ dòng export phụ; các canon/data diff hiện có được giữ nguyên.
- Search source không còn `useRuntimeSnapshot`, `tachTra*Snapshot`, `window.GAME_DATA` trong component ngoài cầu nối main, hoặc callsite adapter cũ. `assets/app.js` không có snapshot adapter.

Các test không bao phủ đầy đủ DOM interaction của từng màn production; selector/build pass không chứng minh UI flow chạy đúng trên browser.

## Trạng thái theo nhóm

- **Đã triển khai:** component presentation selectors, xóa hook/adapters, export playtest từ React state, tài liệu kiến trúc/QA cập nhật.
- **Đã tích hợp:** component chính đọc state/context, gửi command qua gameplay service; infrastructure audio/toast riêng.
- **Đã kiểm thử tự động:** typecheck, build, domain/static, React DOM/jsdom, JS syntax và diff hygiene đạt.
- **Đã kiểm thử bằng browser:** chưa có.
- **Chưa xác minh:** full browser navigation/scene/inspector/sidebar/interrogation/board/deduction/accusation/ending; refresh/restore save thật; responsive; audio trong browser; screenshot.
- **Legacy dependency còn lại:** global `window.GAME_DATA`; browser APIs và audio/toast integration. Không còn legacy gameplay state/adapter trong `assets/app.js`.
