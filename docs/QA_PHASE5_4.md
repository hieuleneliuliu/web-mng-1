# QA Phase 5.4 — React orchestration & render ownership

> **Cập nhật theo closure Phase 5.5:** phần mô tả snapshot adapters và `useRuntimeSnapshot` bên dưới là trạng thái tại cuối Phase 5.4, không còn mô tả implementation hiện tại. Các adapter đã được gỡ trong Phase 5.5. Trạng thái mới nhất ở [`QA_PHASE5_5.md`](./QA_PHASE5_5.md).

## Kết quả lịch sử của Phase 5.4

Phase 5.4 chuyển quyền điều phối màn hình và command gameplay chính khỏi listener gameplay trong `assets/app.js`. React dùng một root; shell chọn màn hình theo state; components gọi gameplay service. Tại cuối phase, các view vẫn phụ thuộc snapshot adapters trong `assets/app.js` qua `useRuntimeSnapshot`, nên chưa thể kết luận React sở hữu hoàn toàn dữ liệu trình bày.

### Đã chuyển/tích hợp tại phase đó

- Một React root render shell, header, scene/interrogate/board/deduction/accuse/ending, sidebar và modal; bỏ portal và các section gameplay DOM độc lập.
- Start/continue/reset/navigation, khám scene/evidence, topic/confrontation, board, deduction, accusation và viewed evidence đi qua gameplay service/store.
- `assets/app.js` không còn gameplay command handlers, nhưng vẫn còn snapshot/projection adapters, audio, toast, export và browser lifecycle.
- Store dùng `useSyncExternalStore`; save JSON lỗi/shape sai được giữ thay vì tự ghi đè bởi state mặc định. Reset phải tường minh.

### Kiểm thử đã ghi nhận ở Phase 5.4

React DOM/jsdom test bao gồm rerender theo dispatch, navigation, snapshot identity, unmount cleanup và khôi phục store từ persistence giả. Bộ automated check ở lần kiểm tra closure hiện tại: typecheck/build pass; `npm test` domain/static 20/20 và React DOM 1/1; syntax `assets/app.js` và `git diff --check` pass. Chi tiết test mới nhất nằm trong QA Phase 5.5.

### Giới hạn được giữ nguyên

Không chạy browser QA tại Phase 5.4. Chromium khi đó thiếu `libnspr4.so`, `libnss3.so`, `libnssutil3.so`; không cài thư viện hệ thống. Không xác minh save thật trên browser, responsive, audio hoặc full playthrough. Đây là lịch sử của Phase 5.4, không phải bằng chứng browser QA ở Phase 5.5.
