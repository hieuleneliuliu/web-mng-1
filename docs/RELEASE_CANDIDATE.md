# Release Candidate — Tách Trà Cuối Cùng

**Kết luận RC: `NOT READY FOR RELEASE`.** Build và automated checks có thể xác minh trong sandbox, nhưng browser QA chưa chạy và không có dữ liệu playtest người thật. Không dùng checklist trống làm bằng chứng hoàn thành, không tự tạo log/metric và không kết luận game đạt mục tiêu 12–18 phút.

## 1. Tổng kết Phase 8–10

- **Phase 8 — playtest:** quy trình opt-in, mã ẩn danh, export chủ động và kế hoạch tuyển tối thiểu 5 người được viết; không có người chơi thật trong dữ liệu repository. Phase 8 **chưa hoàn thành**.
- **Phase 9 — final audit:** xác nhận giới hạn browser và thiếu playtest; phát hiện logging từng nằm trong game save. Kết luận lịch sử ở `docs/FINAL_AUDIT.md` được bổ sung ngữ cảnh ở đầu file.
- **Phase 9.1 — release blockers:** event log/consent được tách khỏi payload gameplay, migration có version/backup/archive, test regression thêm. Xem `docs/QA_PHASE9_1.md`.
- **Phase 10 — RC:** đọc và đối chiếu các QA/protocol, kiểm kê file log, chạy regression/build/security scan. Chỉ tạo tài liệu RC; không sửa canon, `assets/data.js`, gameplay hoặc thiết kế đã duyệt.

## 2. Browser QA

**Chưa hoàn thành; không có xác nhận browser.** Kiểm tra môi trường không tìm thấy executable Chromium/Chrome/Firefox, Playwright/Puppeteer hoặc package browser local; không cài browser để ép automation chạy. `docs/QA_PHASE7.md`, `docs/VISUAL_QA.md`, `docs/QA_PHASE8.md` và `docs/QA_PHASE9_1.md` đều ghi rõ các giới hạn tương ứng. Server/build thành công không thay cho browser test.

Chưa có bằng chứng chạy viewport **1440px desktop**, **768px tablet**, **390px mobile**. Chưa xác minh thực tế Landing → Ending, 10 hotspot/touch targets, inspector/modal, Board, thẩm vấn, Deduction, accusation, ending, reload/restore, audio, focus/keyboard, console hoặc asset 404. Dùng checklist 1440/768/390 trong `docs/QA_PHASE9_1.md`; ghi browser/OS, viewport, console/network và bằng chứng ảnh thật trước khi đổi trạng thái sang browser-tested.

## 3. Thống kê playtest thật

Rà repository không tìm thấy file export playtest/session/participant dạng JSON. Không thể đọc localStorage/sessionStorage trên browser của người dùng từ sandbox; vì vậy không khẳng định dữ liệu ngoài repository không tồn tại.

| Chỉ số | Kết quả có thể xác minh |
|---|---|
| Lượt playtest hợp lệ trong dữ liệu được cung cấp | **0** |
| Người chơi mới được xác minh | **0** |
| Median / mean / min / max hoàn thành | Không có dữ liệu |
| Phân bố thời lượng | Không có dữ liệu |
| Thời lượng từng giai đoạn | Không có dữ liệu người chơi |
| Completion rate | Không có dữ liệu |
| Lỗi Deduction / Evidence Board | Không có dữ liệu người chơi |
| Nghi phạm bị buộc tội nhầm | Không có dữ liệu người chơi |
| Vật chứng/câu hỏi gây khó và điểm mắc kẹt | Không có dữ liệu người chơi |

Không tính automation, thời gian developer, log lỗi hoặc dữ liệu chưa xác định được consent/participant vào thống kê. Mục tiêu là **12–18 phút, median gần 15 phút**, nhưng hiện không thể đánh giá đạt/không đạt. Không có căn cứ để cân bằng nội dung.

## 4. Gameplay và canon

Kiểm tra tự động `test/qa.test.cjs` xác nhận **10 scene/hotspot, 13 evidence, 4 suspects, 20 interrogation topics, 4 deductions, 7 board links** và đáp án chuẩn killer `bao`. Dữ liệu định nghĩa reveal/reconstruction/confession/innocent; source ending hiển thị confession, reconstruction, giải thích ba người còn lại và kết quả điều tra. Đây là kiểm tra source/test, không phải một lượt chơi browser đầu-cuối.

Domain tests kiểm tra:

- Gate deduction lấy đủ scene/evidence/flags bắt buộc; accusation bị khóa đến khi gate đạt và toàn bộ deduction được giải.
- Cặp board đúng/sai, evidence đã thu thập và số lỗi.
- Lựa chọn accusation sai không hoàn tất ending; hoàn tất đúng đi qua gate và cấu hình đáp án.
- Save/restore, restart, persistence lỗi và không ghi đè save lỗi.

Không có lỗi canon được chứng minh trong lượt này; không thay đổi cốt truyện, đáp án, quan hệ chứng cứ, số lượng nội dung hoặc ending. Browser interaction và kiểm tra toàn bộ các topic/hotspot vẫn cần người QA xác nhận.

## 5. Save, migration và privacy

- Gameplay namespace không đổi: **`tach-tra-cuoi-cung-v1`**; save hiện hành có `saveVersion: 2` và serializer loại trường `log` khỏi save gameplay.
- Playtest storage riêng: **`tach-tra-playtest-v1`**, `schemaVersion: 1`; consent active trong sessionStorage chỉ hợp lệ khi đối chiếu được `recordId`, code và consent timestamp với record.
- Consent mặc định tắt; không có consent thì gameplay event logger không append event.
- Migration legacy log giữ raw save trong backup key `tach-tra-cuoi-cung-v1-legacy-backup-v1:<hash>`, archive event trong envelope, và `participantCode: null`. Bản sao được xác minh trước khi save gameplay được cập nhật; backup/archive không tự xóa. Có hàm phục hồi tường minh từ backup đã xác minh.
- Log mới được lưu riêng và phục hồi khi phiên consent hợp lệ; export do người dùng chủ động yêu cầu; opt-out gỡ consent và xóa event của record hiện tại. Nếu không xác minh xóa được, consent vẫn bị tắt và có thông báo. Reset gameplay không xóa playtest archive.
- Không thấy log export cá nhân, participant list, `.env`/token hay dữ liệu người chơi trong gói `dist` được build. Điều này chỉ áp dụng repository/build quan sát được, không phải máy người chơi. Không tạo invite Discord; credit chỉ ghi `Discord: xer0n.`.
- Các test migration dùng storage giả; chưa chứng minh quota, crash/power loss, storage privacy mode hoặc hành vi localStorage thật. Không xóa bất kỳ backup/archive nào.

## 6. Performance, tương thích và responsive

Build production đã phát ra 54 modules trong lần kiểm tra cuối. Kích thước đo từ build hiện tại:

- JavaScript entry: khoảng **364.15 kB** (gzip khoảng **112.42 kB**).
- CSS entry: khoảng **65.97 kB** (gzip khoảng **14.61 kB**).
- Thư mục `dist`: khoảng **6.2 MB**, gồm ảnh, font và audio; audio assets khoảng **1.9 MB** và được khởi tạo sau tương tác theo source.
- Hero ảnh khoảng **164 kB** trong build.

Đây là số liệu kích thước file, **không phải** thời gian tải, FPS, memory profile hay benchmark thiết bị cấu hình thấp. Chưa đo performance browser/mobile, cache, decode ảnh/audio hay latency mạng. Source có lazy loading cho ảnh sidebar, `prefers-reduced-motion`, focus-visible rules và CSS breakpoint; không được đánh dấu responsive/keyboard/audio pass khi chưa render.

`npm audit` không phát hiện advisory tại lần chạy cuối. Build Vite không báo warning/error. Vite dev/preview cấu hình bind `0.0.0.0` và `allowedHosts: true`; bản production là static build, không phải Vite dev server. Deploy giả định phục vụ từ root origin; chưa xác minh deploy provider, custom subpath, headers/CSP hoặc production network.

## 7. Lỗi đã sửa trong giai đoạn trước

- Phase 6 đã gia cố accusation service để chặn gọi buộc tội trước deduction gate (được regression test).
- Phase 7.1 sửa khả năng caption chặn pointer hotspot và thêm breakpoint board tablet theo CSS; chưa browser-test.
- Phase 9.1 tách event log khỏi gameplay save; migration versioned, backup hash, archive unassigned, fail-closed và regression tests.
- Không có source gameplay/canon edits trong Phase 10.

## 8. Giới hạn còn lại / điều kiện để xem xét phát hành

1. Chạy browser QA thủ công hoặc môi trường browser được phép trên 1440/768/390; hoàn tất checklist, kiểm tra console/network/404, save thật, focus, audio và reduced motion.
2. Tổ chức ít nhất 5 lượt người mới hợp lệ P01–P05 theo `docs/PLAYTEST.md`: save trắng, consent, không hướng dẫn, không dữ liệu cá nhân; nhập dữ liệu thực và phân tích đúng tiêu chuẩn.
3. Chỉ sau đủ dữ liệu mới báo median/mean/min/max, phân bố stage, completion, sai deduction/board, nhầm nghi phạm và điểm mắc; không chỉnh gameplay theo suy đoán.
4. Xác minh migration/export/opt-out trên browser profile thử nghiệm; không sử dụng hoặc xóa save thật để test.

## 9. Hướng dẫn build và deploy

Yêu cầu Node.js 22+ và npm. Từ thư mục repository:

```bash
npm install
npx tsc --noEmit
npm test
npm run build
npm run preview
```

`npm run build` tạo thư mục `dist/`; triển khai **nội dung trong `dist/`** lên static hosting phục vụ từ root URL. Không deploy `node_modules`, test fixtures, docs nội bộ hoặc dữ liệu localStorage/sessionStorage. Không chạy Vite dev server như production server. Sau deploy, xác minh bằng browser trên host production: HTML, hashed JS/CSS, `assets/app.js`, ảnh/font/audio và response code; chưa có production deployment/browser smoke-test trong Phase 10.

Credits đã rà trong giao diện: **CREATED FOR HIMORIE**, **CREATED BY xer0n.**, **CRE — CREATIVE DEVELOPMENT**, **Discord: xer0n.** Không có invite được tạo.

## 10. Kiểm tra cuối Phase 10

Kết quả chạy cuối lượt:

- `npx tsc --noEmit` — đạt.
- `npm run build` — đạt; Vite 6.4.6, 54 modules transformed.
- `npm test` — đạt; 28 test domain/static + 1 React/jsdom, 0 fail.
- `git diff --check` — đạt.
- `node --check assets/app.js` — đạt.
- `npm audit` — 0 vulnerabilities.

`git status`/`git diff` được dùng để nhận diện và giữ các thay đổi có trước; không reset/clean/revert, không commit/push/deploy trong Phase 10.

## Trạng thái RC

# NOT READY FOR RELEASE

Lý do quyết định: chưa có browser QA trên các viewport yêu cầu và chưa có playtest người thật/dữ liệu đủ để đánh giá thời lượng, hoàn thành hay điểm mắc. Build/test tự động qua không thay thế các bằng chứng này.
