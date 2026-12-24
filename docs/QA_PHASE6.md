# QA Phase 6 — Gameplay verification & browser QA

## Kết luận lượt QA trong môi trường hiện tại

Đã kiểm tra lại các binary, Node packages và shared libraries có sẵn: không tìm thấy Chromium/Chrome/Firefox, Playwright/Puppeteer hay `libnspr4.so`, `libnss3.so`, `libnssutil3.so`. Không cài package hệ thống. Vì vậy lượt này **không thực hiện browser automation**, không chụp screenshot và không xác nhận tương tác thật, responsive hay audio. Vite dev server đã được khởi chạy để người dùng có thể mở live preview và thực hiện checklist thủ công; sự kiện server lắng nghe/HTTP không được tính là QA.

## Kiểm tra mã nguồn và sửa lỗi

- Rà lại landing, navigation, scene, inspector, interrogation, board, deduction, accusation, ending, store/service/rules và persistence.
- Phát hiện `createGameplay().submitAccusation()` không tự kiểm tra deduction gate và đủ bốn deduction đã giải; UI/navigation khóa đường thông thường nhưng service API có thể bị gọi trực tiếp. Đây là lỗ hổng logic **High** vì cho phép bypass gate qua service.
- Đã sửa service: chỉ cho submit accusation khi `getDeductionGateMissing()` rỗng và toàn bộ deduction của dữ liệu đã được giải; nếu không trả `locked`, không tạo ending. Bổ sung test regression cho submit/completeCase khi state ban đầu chưa đủ điều kiện.
- Không thay đổi logic canon hoặc chỉnh `assets/data.js`; diff có trước trong file được giữ nguyên.

### Phân loại lỗi

| Mức | Phát hiện | Trạng thái |
|---|---|---|
| High | Service accusation trước đây không cưỡng chế gate suy luận; UI route đã khóa nhưng service không tự bảo vệ | Đã sửa, có test regression |
| Critical | Không phát hiện bằng static/domain audit | Không đồng nghĩa đã loại trừ lỗi browser |
| Medium/Low | Không thể đánh giá chất lượng tương tác/hiển thị khi thiếu browser | Chưa xác minh |

## Automated QA

Kết quả lần chạy cuối sau sửa service:

- `npx tsc --noEmit` — đạt.
- `npm run build` — đạt.
- `npm test` — đạt sau regression test: 21 domain/static/QA + 1 React DOM/jsdom.
- `node --check assets/app.js` — đạt.
- `git diff --check` — đạt sau cập nhật tài liệu.

Automated tests kiểm tra state/service, luật và một phần React subscription với jsdom; không render/test mọi production screen và không thay browser automation.

## Checklist browser thủ công — chưa chạy

Mở live preview được cung cấp trong Arena. Trước mỗi lượt, dùng browser profile riêng hoặc reset có xác nhận; không dùng dữ liệu người chơi thật. Ghi browser/OS, kích thước viewport, kết quả, console/network error và ảnh chụp do người kiểm tra tự chụp. Không lưu screenshot giả lập vào repo.

### A. Landing, header, navigation, refresh

- [ ] Landing/briefing hiển thị đầy đủ, ảnh hero không lỗi, không có nội dung lặp hoặc trắng.
- [ ] Bắt đầu vụ án → scene; đồng hồ khởi tạo, không có countdown.
- [ ] Refresh ở từng view; trạng thái đang chơi được restore, không nhảy về đầu.
- [ ] Continue đưa tới view/state đã lưu; restart chỉ xóa sau confirm; hủy confirm giữ save.
- [ ] Điều hướng scene/interrogation/board/deduction/accusation: route khóa/mở đúng gate, active state đúng; kiểm tra browser back nếu được hỗ trợ.
- [ ] Không có modal treo; Evidence Modal đóng bằng nút, backdrop và Escape; focus quay về trigger.

### B. Scene và evidence

Với từng 10 hotspot: bấm/chạm, xác nhận tiêu đề/nội dung/ảnh đúng, phản hồi trực quan/audio phù hợp, `sceneFound` chỉ tăng lần đầu, evidence chỉ cấp đúng điều kiện và không nhân đôi; refresh để kiểm tra persistence.

| Hotspot | ID | Đã kiểm tra | Vật chứng/ghi chú |
|---|---|---|---|
| Thi thể | `body` | [ ] | |
| Tách trà | `tea` | [ ] | |
| Sổ quỹ | `ledger` | [ ] | |
| Tủ thuốc | `cabinet` | [ ] | |
| Điện thoại | `phone` | [ ] | |
| Camera | `cameraBox` | [ ] | |
| Thùng rác | `trash` | [ ] | |
| Cửa sổ | `window` | [ ] | |
| Kệ chén | `shelf` | [ ] | |
| Két sắt | `safe` | [ ] | |

Kiểm tra cả 13 evidence: thumbnail/ảnh inspector, code, tên, mô tả, ý nghĩa, nguồn, NEW/seen, mở từ sidebar/board/deduction/accusation, đóng bằng nút/Escape/backdrop. Kiểm tra zoom/pan bằng wheel/trackpad/drag và reset vị trí nếu có.

### C. Interrogation

- [ ] Bốn profile/portrait/role và transcript đúng nhân vật; chuyển nghi phạm không trộn transcript.
- [ ] Duyệt cả 20 topic; chủ đề khóa có phản hồi, đã hỏi không lặp/cấp evidence lặp.
- [ ] Hoàn thành nhánh thông thường, nhánh confrontation bằng evidence chưa đủ/đủ; transcript, flags, topic completion và inventory khớp sau refresh.
- [ ] Đối chiếu UI đúng với unlock rule; không ép skip và không có hội thoại lặp vô hạn.

| Nghi phạm | Số topic theo data | Đã duyệt toàn bộ |
|---|---:|---|
| Mai |  | [ ] |
| Linh |  | [ ] |
| Bảo |  | [ ] |
| Tuấn |  | [ ] |

### D. Evidence Board

- [ ] Tạo 7 liên kết chuẩn theo `assets/data.js`; kết quả/insight đúng.
- [ ] Cặp sai, cùng một evidence hai lần, evidence chưa thu thập; phản hồi và wrong counter đúng.
- [ ] Gỡ liên kết, tạo lại; kiểm tra line animation/canvas và ledger đồng bộ.
- [ ] Refresh sau link/unlink; state và UI được khôi phục.

### E. Deduction và accusation/ending

- [ ] Trước đủ gate, deduction/accusation bị khóa và liệt kê thiếu sót chính xác.
- [ ] Với cả bốn deduction: lựa chọn sai → phản biện và có thể chọn lại; đúng → giải thích, lưu và chuyển câu; refresh giữa chừng.
- [ ] Không thể bỏ qua gate bằng route, component hoặc thao tác UI.
- [ ] Chọn accusation thiếu trường/sai từng trường; feedback không mở ending và có thể tiếp tục điều tra.
- [ ] Đúng đủ killer/method/motive sau gate → ending; kiểm tra lời thú tội, reconstruction, giải thích ba người vô tội, stats và replay.
- [ ] Thử gọi service state chưa đủ gate: regression test xác nhận bị chặn tự động; vẫn cần xác minh UI browser.

### F. Save / restore bằng browser thật

- [ ] Bắt đầu, thu một số evidence, hỏi topic, tạo board link, giải một deduction.
- [ ] Ghi key `tach-tra-cuoi-cung-v1` trong Application/Storage, refresh, continue và đối chiếu toàn bộ state.
- [ ] Tiếp tục gameplay, đóng/mở tab nếu phù hợp, restart có confirm và kiểm tra save mới.
- [ ] Đưa JSON sai cú pháp/shape vào key trên browser profile thử nghiệm; reload: save không bị ghi đè, UI báo rõ, chỉ reset khi xác nhận.
- [ ] Ghi nhận: save lỗi trên browser có thể khiến thao tác bị khóa; không xóa dữ liệu nếu chưa lưu bản sao và người kiểm tra xác nhận.

### G. Responsive và audio

| Thiết bị/viewport | Sidebar | Scene | Board | Modal | Nav/text overflow | Touch |
|---|---|---|---|---|---|---|
| Desktop | [ ] | [ ] | [ ] | [ ] | [ ] | N/A |
| Laptop | [ ] | [ ] | [ ] | [ ] | [ ] | N/A |
| Tablet | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |
| Điện thoại | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |

Kiểm tra audio sau gesture người dùng: music, ambience, từng SFX, sliders, mute, reload preference, tab hidden/visible, autoplay restriction; xác nhận không có loop/track chồng bất thường.

## Visual comparison với HIMORIE

Không chụp hoặc xem đồng thời bản live HIMORIE và game trong browser ở lượt này; không đưa ra kết luận visual fidelity. Bảng tiêu chí và trạng thái ở [`VISUAL_QA.md`](./VISUAL_QA.md). Mọi ảnh ở checklist phải chụp từ ứng dụng thật; chưa có screenshot Phase 6.

## Playtest 15 phút

Không có người chơi thật tham gia lượt này. 12–18 phút (trung vị mục tiêu khoảng 15 phút) vẫn là mục tiêu thiết kế, chưa được đo xác nhận. Dùng form và quy trình tại [`PLAYTEST.md`](./PLAYTEST.md), không điền dữ liệu giả.

## Kết luận phân loại

- **Đã triển khai:** sửa gate accusation trong service và thêm regression test.
- **Đã kiểm thử tự động:** domain/service/storage giả và React/jsdom hiện có; build/typecheck/test cần được chốt ở cuối lượt.
- **Đã kiểm thử browser:** chưa.
- **Đã playtest người thật:** chưa.
- **Chưa xác minh:** toàn bộ UI flows, real browser save/restore, responsive, audio, visual comparison và thời lượng 15 phút.
