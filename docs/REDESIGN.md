# HIMORIE × CRE — Red & Black Cinematic Redesign

## Nhận diện

- Wordmark typography **HIMORIE** (không tự chế logo) ở topbar và landing, kèm
  `A HIMORIE MYSTERY GAME` / `CREATED FOR HIMORIE`.
- Credit đúng vị trí: landing (`CREATOR — xer0n.` · `Discord: xer0n.` ·
  `CRE — CREATIVE DEVELOPMENT`), footer (`HIMORIE COMMUNITY` · `CREATED BY xer0n.`),
  và màn hình kết thúc (`AN ORIGINAL DETECTIVE MINI GAME` / `BY xer0n. FOR HIMORIE`).
  Không có Discord invite.

## Bảng màu Obsidian × Blood Red (đã thay toàn bộ token)

Nền `#070707` / sâu `#090809` / phụ `#0E0C0D`; surface `#141012` `#1B1316` `#241619`;
burgundy `#350B13`, crimson `#590D1A`, blood `#821827`, primary `#A52335`, soft `#C04B59`;
chữ `#F3ECEA` / `#B5A7A5` / `#786B6B`; viền `#302025`.

Background nhiều lớp theo màn hình: base obsidian → ánh đỏ trầm theo vùng → ảnh thật
từng màn (hero đêm, toàn cảnh hiện trường, bàn làm việc cho thẩm vấn/suy luận,
hero cho kết luận) → film grain → vignette. Không dùng một ảnh nền phẳng cho mọi trang.

## Asset hình ảnh (đều local)

| Nhóm | Vị trí |
|---|---|
| Hero nền | `assets/images/backgrounds/hero-pharmacy-night.jpg` |
| Hiện trường toàn cảnh + cận cảnh | `assets/images/scenes/pharmacy-room-wide.jpg`, `assets/images/scenes/closeups/` |
| Bốn chân dung | `assets/images/characters/mai.jpg`, `linh.jpg`, `bao.jpg`, `tuan.jpg` |
| 13 ảnh vật chứng riêng | `assets/images/evidence/` — body-report, lab-tea, fingerprint, cup-shelf, ledger, memo, cabinet-log, phone-log, camera, glove, window-mark, cafe-bill, shift-log |
| Font tự host | `assets/fonts/*.woff2` (Fontsource OFL, subset vietnamese + latin) |
| Audio tự tổng hợp tại chỗ | `assets/audio/*.wav` (xem `assets/audio/README.txt`) |

Ảnh vật chứng được tạo riêng theo từng nội dung (tách trà, vân tay trên tách, sổ quỹ
khoanh đỏ, tủ độc thiếu lọ, điện thoại bàn cổ, màn hình CCTV, găng tay + lọ rỗng nơi
thùng rác, then cửa sổ + dấu giày, hóa đơn café trống, clipboard ca trực, thẻ ghi nhớ
trắng, báo cáo giám định với thanh che đỏ). Giấy tờ trong ảnh không chứa chữ đọc được;
nội dung chữ thật hiển thị bằng HTML trong modal.

## Thay đổi theo màn hình

- **Landing:** nền nhà thuốc đêm gần full viewport, parallax con trỏ rất nhẹ, dòng
  HIMORIE × CRE ở trên, `CASE FILE / 001`, dấu niêm phong đỏ, nút
  BẮT ĐẦU/TIẾP TỤC ĐIỀU TRA theo save.
- **Bàn điều tra (sidebar):** thẻ định danh vụ án + nút TIẾP TỤC ĐIỀU TRA, mục tiêu dạng
  hồ sơ với trạng thái đỏ, dòng thời gian đã xác minh, kho vật chứng gom nhóm
  Pháp y / Xét nghiệm / Hiện trường / Thẩm vấn theo loại bề mặt
  (document / forensic / object), ghi chú nghi phạm kèm chân dung thu nhỏ.
- **Hiện trường:** ảnh sáng rõ không phủ đen; hotspot nhỏ kín đáo (34px, nhãn tên điểm
  hiện khi hover/focus, inspected có dấu ✓ nhỏ, selected có vòng crimson trầm);
  chọn điểm → camera zoom theo tọa độ vật thể + inspector ảnh cận cảnh riêng.
- **Thẩm vấn:** spotlight chân dung lớn trên nền tối có ánh đỏ, biên bản hội thoại,
  heading đối chất dạng tem đỏ.
- **Suy luận:** bàn ghim với nền ảnh bàn làm việc, chip chứng cứ có thumbnail và ghim
  đỏ nối bằng một sợi dây đỏ; phản hồi đúng có hiệu ứng đóng tem.
- **Kết luận:** dải “BÁO CÁO KẾT LUẬN — Bằng chứng quyết định” với 5 vật chứng then chốt
  mở xem được trước 3 nhóm lựa chọn; lựa chọn hung thủ kèm chân dung.
- **Kết thúc:** nền hero đêm, lời thú tội, bước tái dựng so le, credit HIMORIE × CRE.

## Motion & audio

Motion riêng theo hành động: landing reveal + parallax nhẹ, chuyển view, folder/object
pickup (`NEW` + sóng đỏ), camera focus/zoom hiện trường, thoại vào theo nhịp, tem đóng
khi đúng ở bảng suy luận, reveal so le ở kết thúc. Tôn trọng `prefers-reduced-motion`.

Audio giữ engine hiện có, đổi mix theo không gian: mưa lớn nhất ở hiện trường, room-tone
áp đảo ở thẩm vấn/suy luận/kết luận, nhạc nền xuyên suốt sau tương tác đầu tiên.
Mixer Master/Nhạc/Môi trường/Hiệu ứng + tắt tiếng; không autoplay trước tương tác.

## Kiểm thử đã chạy

- Full playthrough save trắng (10/10 hotspot, 13/13 vật chứng, 4/4 nghi phạm,
  20/20 chủ đề, 4/4 suy luận, kết thúc): đạt.
- Nhánh sai suy luận + buộc tội sai bị phản biện, không mở kết; sửa đúng → kết thúc: đạt.
- Cách ly save khi restart; khóa save giữ nguyên `tach-tra-cuoi-cung-v1`: đạt.
- 71 tài nguyên tĩnh local đều HTTP 200; không URL ngoài cho game code.

## Screenshot QA — CHƯA chụp được trong sandbox

Sandbox hiện tại không có trình duyệt nào được cài sẵn và tải chrome-headless-shell bị
chặn mạng (ECONNRESET tới `googlechromelabs.github.io`) nên **không có screenshot thật**
trong `test/shots/himorie-red-black-final/` — thư mục chỉ có checklist chụp. Cần chụp ở
máy có trình duyệt: landing, bàn điều tra, hiện trường, inspector vật chứng, danh sách
nghi phạm, thẩm vấn, bảng suy luận, kết luận, kết thúc, mobile landing, mobile hiện trường.
