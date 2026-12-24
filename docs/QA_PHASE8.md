# QA Phase 8 — instrumentation và playtest

## Trạng thái

- **Implemented:** consent tùy chọn theo tab, mã Pxx, event logging opt-in, tắt/xóa log, export chủ động khi consent còn hiệu lực; thời lượng wall elapsed và stage, tiến độ lúc export, không gửi mạng.
- **Automated-tested:** typecheck, test suite, build và diff check (cập nhật trạng thái sau khi hoàn tất).
- **Browser-tested:** chưa xác minh trực quan trong trình duyệt ở lượt này.
- **Real-user-playtested:** chưa thực hiện; Phase 8 đang chờ ít nhất 5 người chơi mới. Không có kết quả duration/completion.

## Bao phủ logic đã kiểm tra tự động

Test domain hiện bao gồm lưu/khôi phục, scene/evidence, dialogue và topic gate, board đúng/sai, deduction gate/đúng sai, accusation sai/đúng, ending, reset và logging không consent. Test mới xác nhận export yêu cầu consent, anonymous code, stage durations và `activeTimeSeconds: null`.

## Thủ tục browser QA còn cần

1. Tab mới, checkbox off: chơi thử; xác nhận không tích lũy event log và nút export không tải dữ liệu.
2. Opt-in P01: chơi qua scene, evidence inspector, interrogation, board, deduction, accusation; xác nhận export chỉ khi nhấn chủ động, schema v2 và timestamps/stage/events hợp lệ.
3. Mở/tắt consent giữa lượt: xác nhận tắt xóa log, export bị chặn; bật lại thì chỉ sự kiện sau consent mới được ghi. Reload tab xác nhận consent theo tab không tự bật lại.
4. Kiểm tra save trắng cho từng người, resume/save hiện tại, restart; xác nhận namespace `tach-tra-cuoi-cung-v1` không đổi.
5. Kiểm tra desktop/mobile, reduced motion và layout checkbox/status. Gameplay không hiển thị bộ đếm; thời lượng chỉ ở kết quả/export.
6. Mời ít nhất 5 người chơi mới theo `docs/PLAYTEST.md`; không hướng dẫn trong lượt. Chỉ sau đó tính thống kê mô tả và cân nhắc cân bằng.

## Giới hạn đo lường

Active time không đo vì chưa có cơ chế đáng tin cậy phân biệt nghỉ/tab ẩn với suy nghĩ. `elapsedSeconds` và stage là wall time, có thể gồm tab ẩn/nghỉ. Stage đầu tiên suy ra từ màn scene khi có dữ liệu; thời gian briefing không phải stage. Evidence inspector là phân đoạn riêng có thể chồng lên thời lượng stage. Consent opt-in nằm trong sessionStorage; bản ghi định danh pseudonymous, consent timestamp và event log nằm trong key playtest tách biệt `tach-tra-playtest-v1`. Save gameplay `tach-tra-cuoi-cung-v1` không lưu log. Không dùng đồng hồ để giới hạn hoặc điều khiển gameplay.
