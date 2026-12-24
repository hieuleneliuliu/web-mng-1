# Phase 12 — Modern UI/UX overhaul

Đã triển khai trực tiếp trên project hiện tại; không thay đổi `assets/data.js`, canon hay luật chơi.

## Đã redesign

- **Landing:** đưa CTA bắt đầu và xem cách chơi lên gần tiêu đề, rút độ nặng phần brief qua layout gọn hơn; giữ credits và phần giới thiệu hiện có.
- **Gameplay / navigation / sổ tay:** điều chỉnh tỷ lệ cột, nhịp đọc, surfaces và phân cấp giữa màn chính với notebook; cải thiện nút và trạng thái focus/disabled.
- **Scene / inspector / evidence modal:** scene là bề mặt trung tâm; hotspot có phản hồi rõ; inspector và modal có hierarchy ảnh–tên–nội dung.
- **Thẩm vấn:** chuyển sang phòng hỏi cung dạng chat với rail chọn nghi phạm, header chân dung/trạng thái, bubble hai phía, transcript từ dữ liệu dialogue hiện hành và composer chia nhóm hỏi/đối chất. Danh sách chủ đề thu gọn/mở, có trạng thái đã hỏi/khóa; cuộn transcript không tự giành vị trí nếu người chơi đang đọc phía trên.
- **Evidence Board:** nền bảng ghim, thẻ vật chứng kiểu hồ sơ, đường nối/ledger dễ đọc và hướng dẫn thao tác hiện hữu được nhấn mạnh.
- **Deduction / accusation / ending:** tăng độ rõ tiến độ câu hỏi, lựa chọn, feedback và sức nặng quyết định/kết thúc.
- **Responsive:** bố cục nghi phạm dạng rail trên desktop, hàng thẻ trên mobile; chat/composer co lại cho thao tác một tay; modal giới hạn theo viewport và safe-area.

## Hệ thống hướng dẫn mới

Component `GuidedTutorial` cung cấp tour ngắn 7 bước: scene, thu thập, inspector, thẩm vấn, board, deduction, accusation. Có quay lại/tiếp tục/đóng; highlight khu vực đang hiện và có thể mở lại từ nút **Cách chơi** ở header hoặc landing. Bước khóa gameplay được giải thích mà không mở khóa hay tiết lộ đáp án. Hints theo màn hình tiếp tục nằm cạnh thao tác hiện hành.

## File chính

- `src/components/GuidedTutorial.tsx` — tour hướng dẫn tương tác.
- `src/components/InterrogationPanel.tsx` — giao diện chat, dùng transcript/topic snapshot hiện tại.
- `src/components/HeaderControls.tsx`, `LandingPage.tsx`, `src/main.tsx` — điểm mở hướng dẫn, CTA và wiring.
- `src/phase12.css` — layout và design layer Phase 12 cho màn hình/components.
- `docs/PHASE12_UI_UX_OVERHAUL.md` — ghi chú phase.

## Gameplay invariants và kiểm tra

Giữ nguyên 10 hotspot, 13 vật chứng, 4 nghi phạm, 20 chủ đề hỏi cung, 4 câu suy luận, 7 liên kết board; đối thoại, gate, logic, đáp án, ending; save namespace `tach-tra-cuoi-cung-v1` và playtest storage tách biệt. Typecheck, build và automated tests đều chạy thành công: 29 tests pass (28 domain/static + 1 React). Không chạy browser QA/usability testing theo yêu cầu phase; đây là giới hạn còn lại, không phải xác nhận render mọi kích thước.
