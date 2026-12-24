# Kế hoạch playtest — Phase 8

**Trạng thái: CHỜ TUYỂN NGƯỜI CHƠI MỚI.** Chưa có lượt người thật nào được ghi nhận trong đợt này; không có kết luận về mục tiêu 15 phút. Mục tiêu lý tưởng là khoảng 15 phút, khoảng chấp nhận 12–18 phút; đây là mục tiêu phân tích, không phải giới hạn chơi.

## Mục tiêu và tiêu chí

Kiểm tra xem người mới có tự khám phá và phá án, hiểu chứng cứ–động cơ–diễn biến, dùng được Evidence Board và deduction gate hay không. Tuyển tối thiểu **5 người mới** chưa từng chơi, chưa đọc lời giải/thiết kế vụ án. Cấp cố định một mã ẩn danh cho từng lượt hợp lệ: P01, P02, P03, P04, P05 (người thứ sáu trở đi P06…). Không tái sử dụng mã cho người khác; không ghi tên/email/tài khoản. Báo cáo median, mean, min, max thời lượng; completion rate; thời lượng từng giai đoạn; sai lầm, trợ giúp, dừng giữa chừng và câu trả lời hậu kiểm. Với n<5 hoặc thiếu lượt, ghi rõ thiếu mẫu; không khẳng định đạt.

## Chuẩn bị và phiên chơi

1. Dùng môi trường cùng phiên bản, thiết bị/viewport phù hợp; ghi loại thiết bị và kích thước viewport, không ghi định danh thiết bị. Không dùng save cũ: ở trang đầu chọn **Chơi lại từ đầu**, xác nhận reset và kiểm tra save trắng trước người tiếp theo. Tốt nhất dùng browser profile riêng hoặc xóa riêng save game giữa các lượt; không xóa dữ liệu khác của người tham gia.
2. Giải thích nghiên cứu, dữ liệu được ghi cục bộ, export chỉ khi yêu cầu, không gửi mạng; hỏi đồng ý rõ ràng. Người không đồng ý vẫn được chơi, nhưng không bật ghi nhận. Chỉ sau đồng ý bật **Tham gia playtest ẩn danh**, nhập mã Pxx. Có thể tắt ở thanh trên; tắt sẽ xóa log lượt trong tab. Không nhập dữ liệu cá nhân.
3. Người chơi bắt đầu từ briefing. Không hướng dẫn, gợi ý đáp án, đặt giới hạn, nhắc đồng hồ hay tự động bỏ thoại/kết thúc. Tùy chọn think-aloud chỉ khi tự nguyện; người điều phối không phản hồi nội dung suy luận. Có thể dừng bất cứ lúc nào.
4. Ghi thời điểm wall-clock bắt đầu/kết thúc và các câu trả lời hậu kiểm. Game export chỉ có thời điểm bắt đầu/kết thúc lượt khi game state cung cấp; “thời gian briefing đến start” là ước lượng từ thời điểm consent, không thay thế quan sát viên và không nên dùng nếu form được bật trước phiên lâu. `elapsedSeconds` là wall elapsed; active time **không đo** và không được suy diễn. Giai đoạn lấy từ lần điều hướng màn đầu/cuối, không loại thời gian tab ẩn/nghỉ; diễn giải như wall time trong màn. Phân tích chi tiết xem schema export.
5. Sau phiên, chỉ theo yêu cầu rõ ràng bấm **Xuất nhật ký playtest** ở ending. JSON tải xuống trên máy; người điều phối bảo quản theo quy trình đã thông báo. Không gửi lên server tự động. Ghi trợ giúp/dừng và câu trả lời hậu kiểm vào bảng dưới đây, không đưa tên.

## Đồng ý tham gia

“Đây là phiên thử nghiệm tự nguyện. Trò chơi không giới hạn thời gian và bạn có thể dừng bất cứ lúc nào. Nếu đồng ý bật ghi nhận, ứng dụng lưu sự kiện trong kho playtest riêng của trình duyệt (khác save gameplay) và chỉ tạo tệp JSON khi bạn chủ động xuất. Dữ liệu gồm mã ẩn danh bạn nhập, dấu thời gian, tiến độ và thao tác trong game; không cần tên/email/tài khoản và không được gửi tự động ra ngoài. Bạn có thể tắt ghi nhận bất kỳ lúc nào; khi tắt, log của lượt consent hiện tại bị xóa khỏi kho playtest riêng. Archive legacy không có mã người tham gia được giữ cách ly, không gán cho mã mới. Bạn có đồng ý tham gia và ghi nhận playtest không?”

Người điều phối đánh dấu đồng ý riêng trên form kiểm soát, không lưu thông tin nhận dạng trong JSON. Không đồng ý thì vẫn cho chơi, không bật checkbox.

## Bảng tổng hợp kết quả (để trống trước khi có người thật)

| Mã | Thiết bị / viewport | Bắt đầu | Kết thúc | Tổng phút | Hiện trường | Kiểm tra chứng cứ / board | Thẩm vấn | Suy luận | Kết luận | Hoàn tất? | Sai board / deduction / cáo buộc | Trợ giúp | Mắc / dừng | Hiểu động cơ và diễn biến (hậu kiểm) |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---|---|---|---|---|
| P01 | | | | | | | | | | | | | | |
| P02 | | | | | | | | | | | | | | |
| P03 | | | | | | | | | | | | | | |
| P04 | | | | | | | | | | | | | | |
| P05 | | | | | | | | | | | | | | |

## Câu hỏi hậu kiểm không dẫn dắt

- Theo bạn chuyện gì đã xảy ra? Vì sao bạn nghĩ vậy?
- Bằng chứng nào quan trọng nhất? Có chi tiết nào mâu thuẫn hoặc khó hiểu?
- Động cơ của người bạn chọn là gì? Mức chắc chắn 1–5 và vì sao?
- Có lúc nào bạn không biết cần làm gì tiếp theo? Kể lại điểm đó.
- Có nội dung lặp, thừa, khó đọc hoặc thiếu thông tin không? Điều gì khiến bạn nghĩ vậy?
- Bạn có cần trợ giúp hoặc muốn dừng không? Nếu có, lúc nào và vì sao?

## Định nghĩa giai đoạn dự kiến

Briefing ~1 phút; scene ~4; phân tích evidence ~2; 4 suspects ~4; Board/deduction ~3; kết luận ~1. Đây là giả thuyết để đối chiếu, không phải target ép từng người. Export ghi `scene`, `interrogate`, `board`, `deduction`, `accuse`, `ending` theo lần điều hướng; khoảng thời gian ngoài các màn đó (ví dụ briefing) không bị gán vào stage. Mở/đóng evidence inspector được ghi riêng với thời lượng tham chiếu; có thể chồng lên stage nên không cộng hai số như các khoảng độc lập.

## Đọc export và bảo vệ dữ liệu

Schema payload export v2: `participantCode`; `startedAt`, `completedAt`, `exportedAt`; `elapsedSeconds`; `activeTimeSeconds: null` kèm lý do; `stageElapsedSeconds`; `stageVisits`; `evidenceInspection`; tiến độ màn, scene/evidence/topics, board đúng, số lỗi deduction/final/board, `solved`, `progressAtExport`, `events`. Event chi tiết chỉ bắt đầu được thêm sau opt-in. Không có telemetry/network upload. Export không có browser viewport tự động; điều phối viên ghi vào bảng. Nếu consent bị tắt, log hiện tại bị xóa và export không khả dụng. Tránh chia sẻ JSON thô ngoài nhóm được thông báo vì nó có thời điểm và chuỗi thao tác chi tiết.

Kho dữ liệu playtest riêng dùng key `tach-tra-playtest-v1`, schemaVersion 1; consent đang bật được giữ theo session riêng, mặc định tắt. Save gameplay `tach-tra-cuoi-cung-v1` dùng `saveVersion: 2` và không chứa trường `log`. Log legacy được sao chép nguyên trạng vào `legacyArchives` với `participantCode: null`; bản save nguồn chính xác được giữ ở key backup có hậu tố hash. Không tự gán archive cũ cho P01–P05, không tự bật consent, và không tự xóa archive/backup. Không sửa nội dung/nút thắt để chạy nhanh hơn trước khi tối thiểu 5 lượt hợp lệ được xem xét. Đồng hồ ở thanh gameplay đã được gỡ; người chơi không thấy timer chạy trong lúc điều tra. Thời lượng chỉ xuất hiện sau khi kết thúc hoặc trong export. Chỉ cân bằng khi có bằng chứng lặp lại, và regression lại toàn bộ đường chứng cứ, board, gate, cáo buộc, ending, save/load/restart; bảo toàn canon và số lượng nội dung.
