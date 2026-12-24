# QA Phase 5.3 — decoupling legacy runtime

> Báo cáo lịch sử tại cuối Phase 5.3. Phase 5.4 đã chuyển orchestration/navigation và xóa gameplay listeners khỏi legacy runtime; trạng thái mới nhất ở [`QA_PHASE5_4.md`](./QA_PHASE5_4.md). Bảng kiểm kê bên dưới ghi nhận trạng thái trước lần chuyển đó.

## Kiểm kê `assets/app.js`

| Nhóm | Vị trí / hiện trạng | Caller và state | Thay thế / phụ thuộc | Migration |
|---|---|---|---|---|
| Global gameplay state | Đầu file: `gameStore`, `state` mirror, `justGrantedEvidence` | Runtime listeners và snapshot functions; game state dùng store, `justGrantedEvidence` phục vụ UI feedback | Store `src/game/state.ts` là backing state duy nhất; biến mirror còn để adapters legacy đọc tiện | Một phần; cần bỏ snapshot adapter để bỏ mirror |
| Event handlers | Khoảng 230–660: begin/restart, examine, topic, modal, deduction, accusation, board | React components gửi `CustomEvent`; HTML còn continue/restart/export | Gameplay service nhận một số flow scene/topic/board/deduction/accusation; còn handlers start/restart/navigation/modal | Một phần; chưa gỡ legacy handlers |
| Event listeners | `window`: audio, view, start/continue/restart, scene/evidence/deduction/accusation/topic/board/ending; `document`: visibility, click delegation, modal/export | `src/components/*` dispatch custom events; DOM continue/restart/export còn HTML caller | Chưa chuyển toàn bộ sang React callbacks | Còn legacy-owned |
| DOM rendering | Audio mute, toast `textContent`/`classList`; scroll; click delegation | Audio/controls và browser lifecycle | Component React render UI chính; toast/audio và một số affordance còn DOM | Còn |
| Navigation | `setView`, `beginInvestigation`, `restartInvestigation`, listener `case:view-enter`; `src/main.tsx` toggle section class | Landing/header/navigation components phát events | `gameplay.navigate/start/reset` có API; React shell còn toggle class; runtime còn audio/scroll and command listener | Chưa hợp nhất |
| Business logic | Scene grant, topic gate/resolve, deduction gate/check, board validate, accusation evaluate; snapshots/ending | UI components qua events | Service gọi domain resolver/rules cho một số action; sidebar/snapshot projections và side effects còn legacy | Một phần |
| Persistence | Runtime khởi tạo qua `getGameStore`; audio prefs riêng key `tach-tra-audio-v1` | Shared store tự persist gameplay; audio panel riêng | Gameplay serialize tập trung ở `state.ts`; runtime không tự save gameplay trực tiếp | Store-owned, malformed-save overwrite safety cần xác minh thêm |
| Side effects | `AudioEngine`, visibility/pagehide, timers toast, scroll, Blob export | UI events / document lifecycle | Audio/UI/browser integration vẫn nằm trong `assets/app.js` | Còn legacy-owned |

Bảng là kiểm kê mã hiện tại, không phải tuyên bố các listener đã bị loại bỏ. Event delegation được tính đến: document click xử lý continue và đóng modal; nút export còn listener trực tiếp.

## Đã triển khai / tích hợp

- Tạo `src/game/gameplay.ts`, service nhận data và shared store, trả về kết quả nghiệp vụ rõ ràng; không đụng DOM, Audio hay localStorage.
- Nối gameplay service vào đường xử lý đang chạy: scene discovery/evidence, topic resolution + transcript/flag/grant, board link validation, deduction answer, accusation submit. Runtime hiện làm phần hiệu ứng/log/toast tiếp theo.
- Store vẫn là backing state gameplay; không tạo bản sao mutable riêng của luật. Namespace `tach-tra-cuoi-cung-v1` và data canon giữ nguyên so với trước patch này.
- Bổ sung integration test service cho discovery, invalid hotspot, topic/evidence grant, board link/unlink, navigation/start và accusation incomplete.

## Kiểm thử tự động

Lần chạy cuối: `npx tsc --noEmit`, `npm run build`, `npm test` (19/19), `node --check assets/app.js`, `git diff --check` thành công. Test service dùng bộ dữ liệu nhỏ giả lập, không thay playthrough với dữ liệu game đầy đủ. Chưa có component test thực tế xác nhận React rerender sau dispatch; subscription được kiểm tra riêng ở store test, vì vậy yêu cầu rerender UI vẫn cần xác minh.

## Còn legacy-owned / chưa xong

- `assets/app.js` còn gameplay event handlers và listener registry, projection/snapshot functions, start/continue/restart, modal command, navigation side effects, timeline/sidebar derivation, audio, toast, export, browser lifecycle và DOM delegation.
- React vẫn gửi nhiều `CustomEvent`; `main.tsx` còn trực tiếp toggle section visibility. React chưa điều phối toàn bộ navigation từ state.
- Deduction/accusation orchestration đã gọi service nhưng runtime còn feedback presentation/log/audio. Một vài decision/gate trong snapshot còn tính ở runtime.
- `getGameStore`/persistence parse lỗi vẫn cần hardening để bảo toàn nguyên văn invalid payload cho tới explicit recovery; chưa coi migration malformed-save an toàn hoàn toàn.
- Chưa có test component rerender/unmount, cũng chưa có browser playthrough.

## Browser QA

Chưa chạy. Chromium tại môi trường đã biết thiếu `libnspr4.so`, `libnss3.so`, `libnssutil3.so`; không cài thư viện hệ thống. Không có screenshot và không xem HTTP status là interaction QA.

## Kết luận

Đã chuyển trách nhiệm nghiệp vụ thực tế sang service cho một số luồng ưu tiên, nhưng **Phase 5.3 chưa hoàn tất tiêu chuẩn migration**: legacy runtime chưa còn là bootstrap/effect-only, React chưa trực tiếp phát toàn bộ command, chưa loại bỏ toàn bộ các bridge/implementation phụ thuộc. Cần tiếp tục chuyển component event handlers thành gọi gameplay API qua provider, đưa section visibility vào React render, cô lập audio/browser/export services, bổ sung component test và chỉ sau đó gỡ handlers/snapshot adapters cũ.
