# Quy trình playtest — 3 người chơi, save trắng

Mục tiêu: kiểm chứng bằng người chơi thật rằng một người lần đầu, không biết trước
đáp án, phá trọn vụ án trong **khoảng 15 phút** (chấp nhận 12–18 phút), tự suy luận
được và giải thích được vì sao đáp án cuối cùng đúng. Lưu ý: 15 phút là thời gian
trải nghiệm của người chơi, không phải thời gian phát triển game và **không** phải
giới hạn đếm ngược trong game.

## Chuẩn bị cho mỗi người chơi

1. Mở game trong cửa sổ trình duyệt mới (hoặc bấm **“Chơi lại từ đầu”** và xác nhận
   xóa save). Kiểm tra đồng hồ “Thời gian điều tra” đang ở 00:00 trước khi bắt đầu.
2. Nói đúng một câu hướng dẫn, không hơn: *“Bạn hãy phá vụ án này. Không ai gợi ý
   trong lúc chơi; nếu bế tắc cứ tự khám phá trong sổ tay điều tra.”*
3. Không được: xem trước lời giải trong `docs/CASE_DESIGN.md`, dùng cheat/devtools,
   hỏi người khác, hoặc được người quan sát gợi ý đáp án/chủ đề.
4. Người quan sát chỉ ghi chép, không tương tác. Bắt đầu tính giờ khi người chơi
   bấm **“Mở hồ sơ & vào hiện trường”**.

## Ghi nhận sau mỗi lượt

- Bấm **“Xuất nhật ký playtest (JSON)”** (chân trang hoặc màn hình kết thúc) và lưu
  file theo tên `playtest-nguoi-01.json`, `playtest-nguoi-02.json`, `playtest-nguoi-03.json`.
  File chứa thời lượng thực tế, điểm hiện trường đã khám, vật chứng đã lấy, số lần
  trả lời suy luận/kết luận sai và mốc thời gian từng hành động.
- Hỏi lại người chơi **sau khi họ phá án xong** (không hỏi trong lúc chơi):
  1. “Bạn nghĩ ai gây án, bằng cách nào, động cơ gì — vì sao?” (đối chiếu với
     hung thủ/cách thức/động cơ thực tế trong game).
  2. “Bạn bị mắc/khó hiểu nhất ở đoạn nào? Vì sao?”
  3. “Có đoạn nào bạn phải đoán mò không?”
  4. “Có đoạn nào văn bản dài hoặc thao tác lặp lại khiến bạn chán không?”

## Mẫu bảng tổng hợp (điền cho 3 người)

| Người chơi | Thời gian thực tế | Phá án đúng? | Số lần chọn sai (suy luận + kết luận) | Điểm mắc kẹt / phải đoán mò | Ghi chú |
|---|---|---|---|---|---|
| 1 |  |  |  |  |  |
| 2 |  |  |  |  |  |
| 3 |  |  |  |  |  |
| **Trung vị** |  |  |  |  |  |

## Tiêu chí đạt và cách chỉnh nếu lệch

- **Trung vị ~12–18 phút, cả 3 người phá đúng và giải thích được:** đạt. Giữ nguyên.
- **Trung vị dưới ~10 phút vì giải quá dễ / đoán trúng:** tăng chiều sâu suy luận —
  ví dụ bắt buộc thêm một mắt xích đối chất trước khi mở bảng suy luận, hoặc thêm
  một câu hỏi suy luận trung gian. Không kéo dài bằng văn bản lặp lại.
- **Trung vị trên ~20 phút, hoặc có người kẹt vì không hiểu cần làm gì:** tinh giản —
  rút ngắn đoạn văn bị phàn nàn, làm rõ gợi ý trong sổ tay điều tra, bỏ thao tác thừa.
  Không được cắt bước suy luận then chốt khiến game thành đoán mò.
- **Có người bị khóa điều kiện oan (bảng suy luận không mở mà không rõ thiếu gì):**
  đây là lỗi nghiêm trọng — sửa ngay danh sách thiếu trong màn hình khóa của bảng
  suy luận / sổ tay điều tra trước khi playtest tiếp.

## Lưu ý trung thực khi báo cáo

Chỉ ghi nhận thời gian thực tế đo được từ đồng hồ trong game / file JSON xuất ra.
Không tự điền số liệu thay người chơi. Nếu môi trường hiện tại không mời được người
chơi thật, hãy báo cáo rõ là mới kiểm thử tự động (luồng đúng + nhánh sai) và để
bảng trên trống chờ 3 lượt playtest của người thật.
