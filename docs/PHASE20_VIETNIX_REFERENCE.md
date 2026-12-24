# Phase 20 — Ghi nhận tham khảo Vietnix.vn

**Phạm vi:** chỉ tham khảo cấu trúc thông tin và nhịp trải nghiệm; không sao chép thương hiệu, nội dung, hình ảnh hay nhận diện Vietnix.

## Phương pháp và giới hạn

Đã đọc trang chủ live `https://vietnix.vn/` bằng trích xuất nội dung theo sáu phần (chunks 0–5). Đây là quan sát nội dung/luồng trang, không phải kiểm thử tương tác trình duyệt. Chưa xác minh hành vi sticky header, menu di động, hiệu ứng cuộn hay trạng thái hover trong browser; không suy diễn các hành vi đó thành kết quả nghiên cứu.

## Mẫu cấu trúc quan sát được

- Mở trang bằng hero nổi bật, lời hứa chính và CTA dễ nhận ra.
- Trang dài được chia thành nhiều cụm nội dung có mục đích riêng thay vì một khối giới thiệu duy nhất.
- Các nhóm dịch vụ và lợi ích dùng cách trình bày khác nhau; có nhịp xen kẽ giữa nội dung và hình ảnh.
- Các phần chứng thực/đối tác, đánh giá, tin tức, thư viện hình ảnh và FAQ tạo các lớp thông tin bổ sung trước CTA và chân trang liên hệ.
- Điều đáng học là phân cấp, nhịp cuộn, chuyển đổi từ giới thiệu sang chi tiết rồi CTA cuối; không phải mật độ quảng cáo hay claim dịch vụ.

## Chuyển hóa cho TÁCH TRÀ CUỐI CÙNG

| Mẫu tham khảo | Chuyển thành nội dung trò chơi có căn cứ |
|---|---|
| Hero + CTA | Hồ sơ 001, bối cảnh nhà thuốc Phúc Thọ, CTA bắt đầu và mở hướng dẫn; dùng ảnh hiện trường có sẵn. |
| Các cụm dịch vụ/lợi ích | Các hoạt động điều tra thực có: khám hiện trường, xem vật chứng, thẩm vấn, nối chứng cứ, suy luận và kết luận. |
| Split editorial | Kể bối cảnh và phòng bào chế bằng tư liệu hình ảnh sẵn có, không biến thành quảng cáo. |
| Chứng thực/thống kê/đối tác | Không tạo số liệu, đánh giá, chứng nhận hay người chơi giả; thay bằng metadata vụ án và mô tả chức năng đã tồn tại. |
| Tin tức/thư viện/FAQ | Trưng bày nhân vật đã có (4 người được hỏi và nạn nhân phân loại riêng), ảnh hiện trường/vật chứng, thông tin cách chơi và lưu tiến trình. |
| CTA cuối + footer | CTA điều tra lần nữa và credits chính xác của HIMORIE/xer0n./CRE/Discord. |

Thiết kế landing chỉ áp dụng khi chưa vào ván. Các màn Investigation, Telegram-style Interrogation, Evidence Board, Deduction và Accusation tiếp tục giữ giao diện gameplay riêng. Mọi nội dung phải giữ nguyên canon, luật mở khóa và dữ liệu vụ án; không chỉnh `assets/data.js`.
