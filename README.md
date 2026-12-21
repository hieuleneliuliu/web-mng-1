# Tách Trà Cuối Cùng — Vụ án nhà thuốc Phúc Thọ

Mini-game trinh thám suy luận trên trình duyệt dành cho cộng đồng **HIMORIE**
(Creator: **xer0n.** — CRE · Creative Development), phong cách điện ảnh
**Obsidian Black × Blood Red**: mở hồ sơ đêm ở nhà thuốc, khám hiện trường trên ảnh chụp
toàn cảnh, thu thập vật chứng, thẩm vấn và đối chất bốn nghi phạm bằng chân dung riêng,
kết nối chứng cứ trên bảng suy luận rồi đưa ra kết luận buộc tội (hung thủ · cách thức · động cơ).

Trò chơi được thiết kế cho **một lượt phá án trọn vẹn khoảng 15 phút** với người chơi
lần đầu (chấp nhận được trong khoảng 12–18 phút). Đây là mục tiêu về **thời lượng trải
nghiệm của người chơi** — game **không có đồng hồ đếm ngược**, không tự kết thúc khi
hết giờ và không ép tốc độ đọc. Đồng hồ nhỏ ở góc trên chỉ ghi nhận thời gian điều
tra thực tế để phục vụ playtest.

## Cách chạy

Không cần build hay cài dependency. Dùng một máy chủ tĩnh bất kỳ, ví dụ:

```bash
python3 -m http.server 8000 --bind 0.0.0.0
# rồi mở http://localhost:8000
```

Hoặc mở trực tiếp `index.html` bằng trình duyệt. Tiến trình chơi tự động lưu trong
`localStorage` với khóa `tach-tra-cuoi-cung-v1`; bấm **“Chơi lại từ đầu”** để xóa save
và bắt đầu một lượt mới (save trắng) — thao tác bắt buộc trước mỗi lượt playtest.

## Cấu trúc

| File | Vai trò |
|---|---|
| `index.html` | Landing điện ảnh, hiện trường ảnh thật với hotspot, thẩm vấn, suy luận, kết luận |
| `assets/style.css` | Design system đỏ–đen: token màu, typography tự host, motion, responsive |
| `assets/data.js` | Toàn bộ dữ kiện vụ án: 13 vật chứng, 10 hotspot, 4 nghi phạm, 20 chủ đề, 4 câu suy luận |
| `assets/app.js` | State/lưu tiến trình, zoom hiện trường, inspector, đối chất, bảng suy luận, audio mixer, nhật ký playtest |
| `assets/images/` | `backgrounds/` hero đêm, `scenes/` toàn cảnh + cận cảnh, `characters/` 4 chân dung, `evidence/` ảnh vật chứng |
| `assets/audio/` | Nhạc nền nguyên bản, room-tone/mưa đêm và SFX tổng hợp tại chỗ (xem `assets/audio/README.txt`) |
| `assets/fonts/` | Font tự host (Fontsource OFL): Playfair Display, Literata, Be Vietnam Pro, IBM Plex Mono |
| `docs/CASE_DESIGN.md` | Kinh thánh vụ án (spoiler): chuỗi suy luận, ma trận loại trừ nghi phạm, điều kiện mở khóa |
| `docs/PLAYTEST.md` | Quy trình cho 3 người chơi thử chưa biết đáp án + mẫu bảng ghi nhận |
| `docs/REDESIGN.md` | Hiện trạng redesign đỏ–đen, danh mục asset, audio, QA và phần asset còn thiếu |

## Kiểm thử

- Toàn bộ luồng đúng (khám 10/10 điểm hiện trường → 20 chủ đề thẩm vấn/đối chất →
  4 câu suy luận → buộc tội → màn kết) chạy qua bằng test tự động trên DOM thật.
- Nhánh sai: trả lời suy luận sai và buộc tội sai đều bị phản biện bằng chứng,
  không mở màn kết; sửa lại lựa chọn thì phá án thành công.
- Kiểm tra cách ly save khi restart và tính nhất quán dữ liệu (mọi tham chiếu vật
  chứng đều tồn tại, mỗi câu suy luận có đúng một đáp án đúng).
- Screenshot QA theo checklist: xem `test/shots/himorie-red-black-final/README.md`
  (sandbox hiện tại không có trình duyệt nên chưa chụp được; xem `docs/REDESIGN.md`).

## Playtest với người thật

Trong game có sẵn nút **“Xuất nhật ký playtest (JSON)”** ở chân trang và màn hình kết
thúc, ghi thời gian thực tế, các điểm đã khám, câu trả lời sai và mốc thời gian từng
hành động. Hãy làm đúng quy trình trong `docs/PLAYTEST.md`: mỗi người bắt đầu từ save
trắng, không được gợi ý đáp án trong lúc chơi. Mục tiêu: thời lượng trung vị khoảng
15 phút, người chơi tự suy luận được và giải thích được vì sao đáp án cuối cùng đúng.
