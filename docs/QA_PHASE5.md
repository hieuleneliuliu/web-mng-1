# QA Phase 5 — chuyển lõi React/domain

Phase 5 đã bổ sung reducer/persistence (`src/game/state.ts`), rules thuần và selectors; runtime đã dispatch một tập action. Kết quả kiểm thử tại thời điểm Phase 5 là 14/14 test, typecheck/build/syntax/diff check thành công. Các kết quả đó mô tả snapshot lịch sử trước patch Phase 5.2, không đại diện cho mã hiện tại.

Phase 5.2 tiếp tục store subscription, snapshot components, modal evidence, topic resolver và gate suy luận. Kết quả và ranh giới ownership mới nhất được ghi tại [`QA_PHASE5_2.md`](./QA_PHASE5_2.md). Browser QA chưa chạy; Chromium thiếu thư viện hệ thống cần thiết. Không có tương tác hoặc screenshot được xác minh.
