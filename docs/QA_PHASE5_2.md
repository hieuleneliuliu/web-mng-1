# QA Phase 5.2 — React state ownership & legacy decoupling

## Mục tiêu và trạng thái

Phase 5.3 tiếp nối file này: gameplay service đã được nối vào một số đường gọi runtime thực tế (khám hotspot, xử lý topic, liên kết board, trả lời deduction và accusation). Đây vẫn là chuyển đổi từng phần; `assets/app.js` còn giữ bộ listener, snapshot adapter, lifecycle, UI effects và một số xử lý nghiệp vụ. Báo cáo cập nhật: [`QA_PHASE5_3.md`](./QA_PHASE5_3.md).

## Mục tiêu và trạng thái

Đây là migration theo lát cắt, **chưa hoàn tất**. Reducer/store `src/game/state.ts` là nguồn gameplay state mà runtime dispatch action vào; React provider đọc store qua `useSyncExternalStore`. `useRuntimeSnapshot` giờ memo hóa snapshot theo identity của state store để các component React render lại sau dispatch. `assets/app.js` vẫn là bộ điều phối nghiệp vụ cho nhiều thao tác và tạo snapshot adapter; chưa phải ownership React hoàn chỉnh.

## Đã chuyển / tích hợp

- Store dùng chung tự persist action, phát thông báo cho subscribers, reset và tiếp tục từ namespace `tach-tra-cuoi-cung-v1`; `landingBoot` là trạng thái phiên transient.
- React đọc snapshot của landing, header, sidebar, scene, thẩm vấn, suy luận, board, cáo buộc, ending; modal vật chứng mở/đóng qua action store.
- Runtime đã bỏ renderer/update bridge legacy cho các component React được chuyển, đồng hồ render định kỳ và save/render thủ công; vẫn còn event bridge cho command từ React.
- Tách xử lý topic/interrogation/confrontation thuần vào `src/game/dialogue.ts`; rule suy luận gate tách khỏi runtime và được gọi từ module domain. Ending summary selector dùng state chuẩn.
- Nội dung dữ liệu canon `assets/data.js` không được chủ ý sửa; không thêm HS-001. Kiểm tra tự động giữ quy mô chuẩn.

## Ownership còn lại

- React **đã tích hợp nhưng chưa là nơi phát sinh toàn bộ gameplay command**: `assets/app.js` vẫn điều phối start/continue/restart, khám scene/evidence, topic, deduction, accusation, board, audio và export; React phát `CustomEvent` cho nhiều nghiệp vụ.
- Runtime vẫn thao tác DOM cho toast/audio preferences/lifecycle, scroll; `src/main.tsx` còn toggle class section. Navigation chưa xác nhận là đường điều hướng duy nhất.
- Topic attempt được phân tích thuần trong domain, nhưng runtime còn thực thi side effects, log, âm thanh và dispatch. Chưa tách toàn bộ interrogation/transcript rendering khỏi runtime.
- Không xóa runtime song song do còn phụ thuộc/handler; trạng thái save thật và khôi phục trên browser chưa được xác minh.

## Automated QA

Đã chạy thành công: `npx tsc --noEmit`, `npm run build`, `npm test` (**17/17**), `node --check assets/app.js`, `git diff --check`. Test gồm reducer/store notify+persistence/reset/restore, migration/round-trip, dialogue ready/locked/completed, gate suy luận, board, deduction, accusation và canon. Đây là kiểm thử domain/integration tự động, không phải playthrough UI.

## Browser QA

Chưa chạy. Môi trường Chromium trước đó không khởi chạy do thiếu `libnspr4.so`, `libnss3.so`, `libnssutil3.so`; không cài package hệ thống. Không có screenshot và không xem HTTP 200 là kiểm thử tương tác.

## Còn phải xác minh

1. Browser playthrough từ save mới và save chuyển đổi: landing/start/continue/refresh/reset, state modal evidence và các lần đóng modal.
2. Mọi section/navigation sau state dispatch, timer/header elapsed, replay/ending và responsive.
3. Transcript/topic unlock + grants, đủ bảy board links, bốn deduction và accusation đúng/sai qua UI.
4. Bảo toàn trường mở rộng/save cũ trong browser thật và không ghi đè migration không an toàn.
5. Rà soát các CustomEvent/DOM handlers còn lại rồi chuyển command ownership sang React actions; chỉ sau đó mới bỏ legacy.

## Báo cáo ngắn

- **Implemented:** store/actions/persistence adapters, hook subscribe render, pure dialogue/gate/ending selectors.
- **Integrated:** các components snapshot và modal React; runtime dispatch store cho nhiều gameplay operation.
- **Verified:** typecheck/build/17 tests/syntax/diff check.
- **Legacy-owned:** phần lớn orchestration/side effects/audio/export và các command handlers còn trong `assets/app.js`; section visibility còn DOM-side.
- **Browser-verified:** chưa.
