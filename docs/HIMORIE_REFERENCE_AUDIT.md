# HIMORIE reference audit → chuyển giao cho Tách Trà Cuối Cùng

## Nguồn tham khảo đã truy cập trực tiếp

`https://himorie.vercel.app/` — truy cập bằng công cụ đọc trang (fetch) trong lượt này.
Phần đọc được: toàn bộ landing dạng văn bản + ảnh chính của trang (mô tả ảnh ngõ đêm:
đèn đường vàng, tường gạch cũ, một cửa sổ sáng). Các khu vực phía sau nút bắt đầu
(workspace/ hiện trường/ inspector/ thẩm vấn/ bảng ghim trong bản mẫu) **không truy cập
được bằng công cụ này** vì không có trình duyệt tương tác trong sandbox; bash trong
sandbox cũng bị chặn kết nối SSL tới vercel. Vì vậy tài liệu này chỉ khẳng định những gì
đã quan sát thật ở landing, không suy diễn bề mặt bên trong của bản mẫu.

## Đã quan sát ở landing HIMORIE

- Ảnh nền toàn trang: ngõ đêm mưa, đèn vàng, gạch cũ, một ô cửa sáng — ảnh chiếm vị trí chủ đạo.
- Nhãn nhỏ “Hồ sơ 001” kèm dấu đỏ “Mật”; dòng wordmark “Himorie · Hồ sơ mật”.
- Tiêu đề serif lớn hai dòng kiểu câu văn: “Người biến mất / ở ngõ 17”.
- Dòng metadata một dòng phân tách bằng dấu gạch chéo/chấm: địa điểm · thời gian · địa danh.
- Hai đoạn dẫn truyện ngắn, giọng văn hồ sơ-kể chuyện; sau đó là dải chi tiết dạng thẻ mono:
  mã hồ sơ, cửa khoá trong, đồng hồ dừng 23:17, tách trà còn ấm, cuộn băng không nhãn.
- Cụm kêu gọi thầm lặng “Bắt đầu từ đâu”.
- Mục “Ba lối vào cùng một vụ án” với phụ đề “Một lượt chơi · không có đáp án sẵn” và
  ba cột biên tập: hiện trường (bao nhiêu điểm khảo sát), nhân vật (bao nhiêu chủ đề, mở dần),
  suy luận (bảng ghim/dòng thời gian/số chặng), mỗi cột có dòng thống kê mono ở đáy.
- Footer biên tập: tên hồ sơ, “Được thực hiện bởi xer0n”, câu chữ “một vụ án duy nhất ·
  không tài khoản · tiến độ lưu trên máy bạn”, và link cộng đồng Discord do chủ sở hữu cung cấp.

## Đối chiếu và cách áp dụng cho Tách Trà

| Khu vực HIMORIE (đã quan sát) | Cách áp dụng cho Tách Trà |
|---|---|
| Ảnh đêm toàn trang + vùng tối cho chữ | Landing dùng ảnh nhà thuốc Phúc Thọ đêm mưa làm nền chính, giới chữ đặt ở vùng tối bên trái, parallax con trỏ rất nhẹ |
| Nhãn “Hồ sơ 001” + tem “Mật” | Giữ `CASE FILE / 001` và dấu niêm phong đỏ xoay ở landing + topbar |
| Wordmark “Himorie · Hồ sơ mật” | Wordmark typography HIMORIE ở topbar/landing, subtitle `A HIMORIE MYSTERY GAME` — không tự chế logo |
| Tiêu đề serif hai dòng kiểu câu văn | Đổi tiêu đề toàn hoa văn thành “Tách Trà / *cuối cùng*” (dòng hai italic) |
| Metadata gạch chéo một dòng | Thêm `Phố cổ/Tháng 11 · Đêm 14/11/Nhà thuốc Phúc Thọ` dưới subtitle |
| Dải chi tiết thẻ mono | Thêm hàng chip mono: Hồ sơ 001 · Cửa khoá trong · Tách trà còn dở · Sổ quỹ còn mở · Bốn người có mặt hôm đó (không lộ lời giải) |
| “Ba lối vào cùng một vụ án” + 3 cột biên tập | Thêm cụm ba cột tương ứng quy mô mini: 10 điểm hiện trường · 20 chủ đề mở dần theo vật chứng · 4 câu suy luận tự chứng minh |
| Footer “Được thực hiện bởi xer0n · một vụ án duy nhất · tiến độ lưu trên máy bạn” + link Discord được cung cấp | Footer Tách Trà dùng đúng cấu trúc này, link `discord.gg/himorie` do chủ sở hữu cung cấp, đặt kín đáo dạng chữ |
| Các bề mặt bên trong (workspace/scene/inspector/interview/board) — **chưa quan sát được** | Không khẳng định đã sao chép từ bản mẫu; tiếp tục theo ngôn ngữ đã xây ở các lượt trước (bàn điều tra nhiều lớp, inspector ảnh cận cảnh, biên bản thẩm vấn, bảng ghim có dây đỏ + tem đóng, báo cáo kết luận) và ghi rõ là thiết kế nội bộ của Tách Trà |

## Giới hạn kiểm chứng

- Không có trình duyệt tương tác trong sandbox (không Chrome/Chromium/Firefox; tải
  headless browser bị chặn mạng), nên chưa chụp được screenshot landing của bản mẫu
  lẫn các màn hình của Tách Trà. Thư mục `test/shots/himorie-reference-transfer/`
  chứa checklist chụp, không chứa ảnh giả.
- Nội dung/cốt truyện/bối cảnh của HIMORIE không được đưa vào Tách Trà; chỉ chuyển
  các mẫu trình bày quan sát được ở landing sang dữ liệu riêng của vụ án nhà thuốc.

## Giữ nguyên khi chuyển giao

10 hotspot · 13 vật chứng · 4 nghi phạm · 20 chủ đề · 4 câu suy luận · lời giải ·
điều kiện mở khóa · phản biện nhánh sai · lời thú tội · nhật ký playtest ·
khóa save `tach-tra-cuoi-cung-v1` (khóa âm thanh riêng `tach-tra-audio-v1` chỉ lưu volume).
