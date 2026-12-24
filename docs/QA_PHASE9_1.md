# QA Phase 9.1 — xử lý release blockers

## Kết quả tóm tắt

- **Blocker 1 — playtest storage:** đã tách event log/participant consent khỏi save gameplay bằng storage key riêng, schema version rõ ràng và migration legacy có backup nguyên văn. Regression tests dùng storage giả đã qua; chưa xác nhận qua browser thật.
- **Blocker 2 — browser QA:** chưa thực hiện được. Môi trường hiện không có Chromium/Chrome/Firefox, Playwright hoặc Puppeteer cài sẵn; không cài browser tùy tiện. Checklist thao tác thủ công bên dưới còn chờ.
- **Blocker 3 — playtest thật:** chưa giải quyết; có **0** lượt người thật được ghi nhận. Phase 8 vẫn chưa hoàn tất. Protocol yêu cầu tối thiểu 5 người mới P01–P05; không có dữ liệu tổng hợp và không cân bằng nội dung.
- Kết luận phát hành: **NOT READY FOR RELEASE** đến khi browser QA và playtest người thật hoàn tất, cùng các checklist xác nhận.

## 1. Cấu trúc lưu trữ trước và sau

### Trước migration

- Gameplay key: `tach-tra-cuoi-cung-v1`.
- Các save trước đây không có trường version ổn định; có save không có `log`, và dạng cũ có trường `log: []` chứa event playtest. Không có chứng cứ trong repository về các phiên bản schema lịch sử khác ngoài dạng không version và code hiện tại.
- `saveGameState` trước đây tuần tự hóa toàn bộ `GameState`, nên event log bị ghi chung cùng scene/evidence, transcript, board links, stats và tiến độ.
- Consent phiên cũ dùng sessionStorage `tach-tra-playtest-consent-v1` với `enabled`, mã Pxx và `consentedAt`, nhưng không có liên kết record ID bền vững.

### Sau

- **Gameplay:** vẫn giữ key `tach-tra-cuoi-cung-v1`; schema `saveVersion: 2`; chỉ giữ tiến trình gameplay, không có thuộc tính `log`.
- **Playtest:** key localStorage riêng `tach-tra-playtest-v1`, `schemaVersion: 1`; lưu các record có `recordId`, `participantCode`, consent timestamp/status và event list.
- **Consent đang bật:** sessionStorage key `tach-tra-playtest-consent-v1`, định dạng có `recordId`; chỉ hợp lệ khi record tương ứng còn tồn tại, đang active và khớp participant ID/timestamp. Không tìm thấy consent thì mặc định tắt.
- **Backup save nguồn:** key `tach-tra-cuoi-cung-v1-legacy-backup-v1:<hash>` chứa raw save chính xác; không tự dọn. Envelope playtest cũng giữ `legacyArchives` với raw save, event list cũ và `participantCode: null` để cách ly.
- Không đổi save namespace gameplay. Không chuyển archive legacy sang P01/P02 hay participant nào.

## 2. Migration và xử lý lỗi

Khi khởi tạo store, save legacy được đọc trước mọi lần tự lưu. Chỉ phiên bản không version/1/2 hợp lệ mới được xét; JSON hỏng, cấu trúc sai, log không phải array hoặc version tương lai bị chặn ghi với thông báo cụ thể. Save không có log không cần migration.

Nếu có log legacy: (1) ghi backup raw theo hash và xác minh đọc lại; (2) đọc/kiểm định envelope playtest hiện có, không ghi đè nếu hỏng/không hỗ trợ; (3) sao chép log vào archive có participant null, ghi nguồn và save version; (4) ghi envelope đích và xác minh chính xác; (5) chỉ sau đó cập nhật gameplay key thành saveVersion 2, bỏ trường log, rồi xác minh. Backup gốc vẫn được giữ sau khi thành công.

Nếu bước nào thất bại trước khi cập nhật save gameplay, save nguồn không bị thay đổi. Nếu không xác minh được bước cuối, ứng dụng báo lỗi và lưu nguồn có thể phục hồi từ backup đã xác minh; tự động ghi gameplay bị khóa. Có hàm phục hồi tường minh chỉ chấp nhận raw khớp backup; migration không tự phục hồi/xóa dữ liệu. Không tạo event giả và không bật consent khi migrate.

Opt-out đánh dấu record hiện tại withdrawn, xóa events của record đó và gỡ consent session. Khi thao tác xóa không xác minh được, consent vẫn bị tắt để ngừng ghi tiếp, UI cảnh báo; bản ghi backup/archive legacy không bị xóa. Reset gameplay chỉ reset tiến trình, không xóa log đã lưu.

## 3. Kết quả bảo toàn và regression tests

Đã bổ sung test cho:

1. Save gameplay cũ không có log/thiếu trường và round-trip save mới có `saveVersion: 2`.
2. Save legacy có log: migration, xác minh backup raw, archive giữ đúng event, participant null, không tự consent, giữ custom fields và key gameplay.
3. Migration lỗi khi playtest storage hỏng: save nguồn và storage lỗi giữ nguyên; tự lưu bị khóa và có lỗi.
4. Save mới chỉ lưu tiến trình, không tạo record/log/consent mặc định.
5. Consent P01, event persistence ở storage riêng, export, khôi phục state sau reload, restart không xóa log, opt-out xóa log hiện tại và rút consent.
6. Các test domain hiện hữu về save/load, luật, deduction gate, accusation/ending, cùng test không consent.

Test không mô phỏng đầy đủ quota/permission của trình duyệt thật; mọi trường hợp storage lỗi vẫn cần checklist browser/manual xác nhận.

## 4. Browser QA và giới hạn

Đã kiểm tra sự hiện diện của executable `chromium`, `chromium-browser`, `google-chrome`, `firefox`, `playwright` và package local Playwright/Puppeteer; không tìm thấy. Không cài thêm browser. Do đó chưa xác nhận console, network request/404, focus, audio, touch, cuộn, crop hay render thực tế. Dưới đây là checklist thao tác thủ công cho người có browser:

### Thiết lập chung

- Dùng save trắng và profile riêng cho lượt; bật DevTools Console + Network, bật “Preserve log”, disable cache khi kiểm tra tải mới.
- Lần lượt đặt viewport rộng **1440px**, **768px**, **390px**; ghi browser/OS và kết quả. Với mỗi chiều rộng, kiểm tra landing, gameplay header/sidebar, scene/hotspot, evidence inspector/modal, interrogation/confrontation, board, deduction, accusation, ending, toast và panel âm thanh.
- Không thao tác xóa storage tổng thể. Khi thử migration, dùng bản sao profile/storage test; không chạy thử migration trên browser có save người chơi thật.

### Tương tác và kỹ thuật

- Scene: dùng chuột/touch và Tab/Enter/Space trên cả 10 hotspot; xác nhận caption không chặn hotspot, vùng bấm rõ, khám mở đúng chi tiết/evidence, không có scroll ngang.
- Evidence: mở/đóng inspector từ scene/sidebar, kiểm tra Escape/close/focus trap nếu thiết kế hỗ trợ, ảnh/crop/scroll và quay lại đúng màn.
- Interrogation: đổi đủ 4 nghi phạm, hỏi topic mở/khóa, thử confrontation khi thiếu/đủ evidence; xác nhận transcript không mất sau reload.
- Board: empty, chọn hai evidence, đúng/sai, bỏ link; kiểm tra wire/card/scroll tại 1440/768/390.
- Deduction/accusation: thử vào trước gate, câu sai/đúng, bốn deduction và các tổ hợp buộc tội; xác nhận không thể lách gate hoặc đến ending bằng đoán sớm.
- Ending: xác nhận confession, reconstruction, loại trừ ba nghi phạm, stats, export chỉ khi consent, restart.
- Reload ở scene, interrogation, board và ending; xác nhận state gameplay được khôi phục mà log không nằm trong save gameplay. Với consent P01 đang bật, xác nhận log được khôi phục từ key riêng và participant khớp; phiên mới/migration không tự đồng ý.
- Audio: khởi tạo sau gesture, đổi từng volume/mute, chuyển màn, tab hidden/visible, reload/pagehide; kiểm tra không có audio chồng sau restart.
- Console không có exception/unhandled rejection; Network không có asset 404/failed; `document.documentElement.scrollWidth` không vượt viewport; Tab focus nhìn thấy, reduced-motion không chạy chuyển động không cần thiết.

## 5. Playtest người thật còn thiếu

`docs/PLAYTEST.md` đã hướng dẫn tối thiểu 5 người mới, mã P01–P05, chưa biết vụ án, save trắng, không hướng dẫn, consent rõ ràng, không thu thập thông tin cá nhân, ghi wall duration, giai đoạn, trợ giúp/mắc/dừng và hậu kiểm. Mục tiêu là 12–18 phút, median gần 15 phút, không phải giới hạn.

Tại thời điểm lập báo cáo: **n=0**. Không có median/min/max, phân bố giai đoạn, completion rate hay nguyên nhân mắc kẹt. Không dùng automated test/developer làm dữ liệu người chơi và không chỉnh nội dung theo phỏng đoán.

## 6. Blocker còn mở

1. Hoàn thành browser QA checklist trên browser thật ở 1440/768/390, ghi rõ kết quả và lỗi.
2. Tổ chức tối thiểu 5 phiên người chơi mới hợp lệ và phân tích dữ liệu thật; Phase 8 hiện chưa hoàn thành.
3. Cập nhật `docs/FINAL_AUDIT.md` sau khi có bằng chứng browser và người chơi; chưa được tuyên bố READY FOR RELEASE.
