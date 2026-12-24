# Kiểm định cuối và mức sẵn sàng phát hành — Phase 9

> **Cập nhật Phase 9.1:** blocker tách playtest storage đã được xử lý theo `docs/QA_PHASE9_1.md` với migration/versioning và regression tests. Phần dưới là biên bản Phase 9 ban đầu; các blocker browser QA và playtest người thật vẫn đang mở. Kết luận hiện tại vẫn **NOT READY FOR RELEASE**.

**Kết luận: NOT READY FOR RELEASE.** Các kiểm tra tự động trong sandbox đều qua, nhưng còn hai hạng mục bắt buộc chưa đạt: (1) chưa có playtest người thật Phase 8, vì vậy không thể xác nhận thời lượng, completion hay điểm mắc; (2) giao diện/luồng trên browser và các viewport thật chưa được kiểm tra. Ngoài ra, rà soát lưu trữ phát hiện event log playtest hiện nằm trong cùng `GameState` và được lưu dưới namespace gameplay; đây là rủi ro phân tách dữ liệu cần xử lý/xác minh trước phát hành.

## 1. Hạng mục đã kiểm tra

- Đọc README, toàn bộ danh sách tài liệu trong `docs/` gồm thiết kế vụ án, protocol playtest, QA các phase và visual/reference audits; rà cấu trúc `src/`, `index.html`, `assets/app.js`, `assets/data.js`, cấu hình build và test.
- Rà nguồn dữ liệu và test kiểm kê: **10 hotspot, 13 vật chứng, 4 nghi phạm, 20 chủ đề, 4 suy luận, 7 liên kết board và một ending chính**. Không sửa `assets/data.js`, đáp án/canon hoặc nội dung vụ án trong Phase 9.
- Rà logic scene/evidence, dialogue/confrontation, board, deduction gate, accusation, ending, save/restore, reset và playtest consent/export ở source cùng các test domain hiện có.
- Rà namespace `tach-tra-cuoi-cung-v1`, xử lý save lỗi/không hợp lệ, cấu hình Vite và build production.
- Rà dấu hiệu credentials, Discord invite, `console.log`/`debugger` trong source runtime; không tìm thấy. Không tìm thấy file JSON playtest trong repository. Đây không chứng minh không có dữ liệu ở máy người chơi.
- Kiểm tra dependency: `npm audit` báo **0 vulnerabilities** tại thời điểm chạy.
- Kiểm tra credit landing; bổ sung dòng **Discord: xer0n.** bằng chữ, không tạo hoặc đoán invite. Sửa câu dẫn tài liệu README bị lặp liên từ.

## 2. Lỗi/rủi ro phát hiện và xử lý

| Mức | Phát hiện | Xử lý / trạng thái |
|---|---|---|
| Cao | Chưa có dữ liệu playtest Phase 8 của người mới; không thể tính median/min/max, completion rate hoặc stage durations và không thể đánh giá mục tiêu 12–18 phút. | Không tạo số liệu giả và không chỉnh nội dung theo phỏng đoán. Ghi rõ chờ tối thiểu 5 người thật trong `docs/PLAYTEST.md`; **còn chặn phát hành** nếu tiêu chí release yêu cầu xác nhận gameplay. |
| Cao | `GameState.log` chứa event playtest và `saveGameState` tuần tự hóa state vào `tach-tra-cuoi-cung-v1`. Nghĩa là log consented đang cùng payload/key với tiến độ gameplay, trái yêu cầu tách biệt. | Phát hiện được ghi nhận; **chưa sửa trong lượt này** để tránh migration/ghi/xóa save hiện hữu hoặc mất log bất kỳ. Cần thiết kế key riêng, migration không phá hủy và test opt-out/reset trước khi phát hành. |
| Cao | Không có browser automation/trình duyệt trong môi trường đã xác minh; chưa kiểm tra console, network, 404, layout, focus, audio hay tương tác thực. | Không tuyên bố browser-tested. Tài liệu QA trước đó cũng ghi giới hạn browser; giữ trạng thái chưa xác minh và checklist cần chạy trên browser thật. |
| Thấp | README có liên từ lặp; credit Discord bằng tên chưa có ở landing. | Đã sửa README và thêm “Discord: xer0n.”, không thêm link mời. |
| Chưa tái hiện | Không tìm thấy lỗi logic cụ thể trong các đường domain đã được automated tests bao phủ. | Không thay luật/canon chỉ để tạo diff; các trạng thái UI và chuỗi tương tác vẫn cần browser QA. |

## 3. Phần đã sửa trong Phase 9

- `README.md`: sửa câu liên kết tài liệu Phase 8 để bỏ liên từ lặp.
- `src/components/LandingPage.tsx`: thêm dòng credit chữ “Discord: xer0n.” trong khu vực creator; không tạo invite.
- `docs/FINAL_AUDIT.md`: báo cáo này.

Không reset/checkout/clean/revert. Không thay đổi `assets/data.js`, save namespace, luật gameplay hay ending. Các diff có sẵn từ các phase trước được giữ nguyên.

## 4. Kết quả kiểm thử trước/sau

### Trước các chỉnh sửa nhỏ Phase 9

Theo kết quả chạy trong lượt kiểm định này trước khi sửa README/credit: `npm audit` và `npm audit --omit=dev` đều báo 0 lỗ hổng; rà source cho thấy game event log đang được persistence cùng gameplay state. Không chạy lại toàn bộ suite trước lần sửa nhỏ này trong cùng lượt, nên không khẳng định thêm kết quả trước đó ngoài lịch sử đã ghi ở tài liệu QA Phase 8.

### Sau chỉnh sửa Phase 9

Sau các chỉnh sửa cuối, toàn bộ lệnh đều thành công: `npx tsc --noEmit`; `npm run build` (53 modules transformed); `npm test` (**23 domain/static + 1 React/jsdom**, không có test thất bại); `git diff --check`; `node --check assets/app.js`; `npm audit` (0 vulnerabilities).

`npm test` là test domain/static và React DOM/jsdom, không phải kiểm thử browser. Không có người chơi hoặc thời gian developer được tính là playtest.

## 5. Responsive và giao diện

- Đã rà CSS/component và breakpoints trong source; mã có các layout chuyển cột cho desktop/tablet/mobile, `:focus-visible`, `prefers-reduced-motion` và ảnh sidebar lazy-load.
- Các màn Landing, header/sidebar, scene/hotspot, evidence inspector, interrogation, board, deduction, accusation, ending, modal/toast **chưa được nhìn/nhấp trong browser** ở desktop, tablet hoặc mobile. Chưa xác minh crop ảnh, vùng bấm, tràn chữ, cuộn, tương phản, keyboard focus, animation/audio hay trạng thái loading.
- Các breakpoint trong CSS chỉ là bằng chứng đọc source, không được coi là responsive pass. Tham khảo checklist chi tiết tại `docs/VISUAL_QA.md` và `docs/QA_PHASE8.md`.

## 6. Playtest và thời lượng thực tế

- Lượt hợp lệ của Phase 8: **0**.
- Median / mean / min / max: **không có dữ liệu**.
- Completion rate: **không có dữ liệu**.
- Thời lượng từng giai đoạn, điểm mắc, câu hỏi/vật chứng gây nhầm lẫn: **không có dữ liệu người chơi**.
- Không kết luận đạt hay không đạt mục tiêu 12–18 phút. Không có đề xuất cân bằng gameplay dựa trên dữ liệu thật.
- Không tìm thấy JSON playtest trong repository; không truy cập hoặc xóa dữ liệu trong browser/localStorage của người chơi.

## 7. Giới hạn chưa thể xác minh

- Browser production/dev thực tế: console, network/asset 404, tải lại trang, chuyển tab, resume save, modal/toast, âm thanh và AudioContext lifecycle.
- Responsive render và khả năng tiếp cận bằng chuột/bàn phím/touch; `prefers-reduced-motion` khi chạy thực.
- Log consent/opt-out/export trong browser và việc không có request gửi dữ liệu; static source cho thấy download dùng Blob và không thấy uploader, nhưng network chưa quan sát.
- Tách biệt vật lý giữa payload save gameplay và event log playtest; hiện **đã xác nhận còn trộn trong cùng state/key**.
- Tối thiểu 5 lượt người chơi mới và các kết quả thực tế.

## 8. Vấn đề còn tồn tại

1. Tách playtest log khỏi save gameplay theo storage key riêng, có migration bảo toàn dữ liệu cũ, consent gating, opt-out/delete rõ ràng và test không làm mất save/log.
2. Chạy browser QA desktop/tablet/mobile theo checklist; xác minh console, requests/assets, keyboard/focus, audio, reload/restore/restart và reduced motion.
3. Tổ chức ít nhất 5 lượt playtest người mới, save trắng, không hướng dẫn; tổng hợp thống kê theo protocol trước mọi quyết định cân bằng.
4. Sau xử lý các điểm trên, chạy lại đầy đủ regression và cập nhật báo cáo này bằng bằng chứng thật.

## 9. Kết luận

# NOT READY FOR RELEASE

Build và automated tests có thể thông qua, nhưng điều đó chưa đủ cho phát hành cuối: thiếu browser QA và người chơi thật, đồng thời event log playtest chưa tách khỏi gameplay save. Không thay cốt truyện, điều kiện mở khóa hay nội dung để che lấp các thiếu hụt kiểm định này.
