# Phase 16 — Liquid Glass & chuyển động nâng cao

## Hệ kính dùng chung

Đã bổ sung `src/phase16.css`, được nạp sau stylesheet Phase 15 trong `src/main.tsx`. Ba cấp độ nhất quán dùng nền khói/đen pha burgundy, viền sáng mảnh, highlight tuyến tính và bóng đổ nội/ngoại:

- `glass-subtle`: topbar, nhóm metadata landing, thẻ nghi phạm.
- `glass-standard`: caption hero, menu tiện ích/audio, inspector hiện trường, sổ tay điều tra, bảng chứng cứ, phòng thẩm vấn.
- `glass-premium`: modal vật chứng và archive drawer.

Lớp vật liệu được mở rộng có chọn lọc tới report, ending, confession/reconstruction, locked panel, option, evidence/board node và topic. Không đổi nội dung hay điều kiện gameplay.

## Hiệu ứng và vị trí

- Highlight tĩnh, độ sâu và blur tăng theo cấp; không dùng grain, particle, light sweep liên tục hay blur toàn trang.
- Landing giữ nguyên split hero Phase 15; ảnh hero có parallax con trỏ giới hạn vài pixel và tự tắt với reduced-motion/thiết bị không hover.
- Hover/pressed/focus-visible cho điều khiển, card; board link có chuyển opacity khi gỡ.
- Hỏi cung hiện ba chấm phản hồi ngắn trước khi thực thi chủ đề, khóa nút trong thời gian đó và hủy timer khi đổi nghi phạm/unmount. Âm thanh giao diện chỉ phát qua sự kiện audio hiện có, không autoplay.
- Archive mở/đóng và mở modal vật chứng dùng sự kiện paper audio hiện có, vẫn chịu cấu hình của hệ thống audio.

## Hiệu năng, fallback, khả năng tiếp cận

Blur giới hạn trong các bề mặt, tối đa 18px trên premium và giảm xuống 8–12px ở màn hình nhỏ. Có nền opaque màu khói/burgundy khi trình duyệt không hỗ trợ backdrop-filter. Animation chủ yếu opacity/transform, không thêm thư viện; reduced-motion tắt hiệu ứng chuyển động. Focus-visible có viền tương phản; điều khiển disabled giữ trạng thái dễ nhận diện.

## Kiểm tra

- `npx tsc --noEmit`: đạt.
- `npm run build`: đạt (Vite 6.4.6, 54 modules).
- `npm test`: đạt, 29/29 test (28 test miền/QA + 1 React store).
- `git diff --check`: đạt.

## Giới hạn chưa xác minh

Không thực hiện kiểm tra screenshot trình duyệt cho Landing, Investigation, Interrogation và modal trên desktop/mobile trong lượt này; do đó responsive/độ tương phản được rà soát qua CSS và build, chưa được xác nhận bằng ảnh thực tế. Không xác minh thủ công trình duyệt không hỗ trợ backdrop-filter hoặc hiệu năng trên thiết bị cấu hình thấp. Các thay đổi không chỉnh `assets/data.js`, nội dung vụ án, gates hay save namespace.
