# Phase 18.1 — Final Visual QA & Defect Closure

**Kết luận:** đã chạy browser thật trên ứng dụng Vite đang chạy, sửa các lỗi xác định được, chụp lại và mở xem bằng mắt các contact sheet cùng các khung hình đại diện. Typecheck, build, tests và `git diff --check` đều đạt. Đây là QA đóng các khiếm khuyết đã xác nhận; các giới hạn kiểm tra ở cuối vẫn được giữ minh bạch.

## Cách kiểm tra và bằng chứng

- Browser Chromium headless điều khiển bằng Playwright, truy cập dev server thật tại `http://127.0.0.1:5179/`; không dùng mockup. Landing/Investigation và các thao tác UI chạy ứng dụng; các màn cần tiến trình (ví dụ Board) dùng fixture QA trong browser context tách biệt để vào đúng state, không phải playtest, không ghi/xuất dữ liệu người chơi và không sửa `assets/data.js`.
- **27/27 ảnh trong `assets/images/`** được đưa vào `docs/phase18-visual-qa/asset-contact-sheet.jpg` và xem bằng mắt: hero, toàn cảnh/phần cận scene, 4 portrait, 13 ảnh vật chứng. Nội dung khớp chủ thể và tên file; không phát hiện ảnh sai nội dung, hỏng, vỡ hoặc thiếu. Các cảnh rộng, vật chứng ngang và portrait dọc có hình dạng kỳ vọng. Không tự thay ảnh.
- `docs/phase18-visual-qa/screenshot-contact-sheet.jpg` là contact sheet các capture giao diện trước đó. Đã xem contact sheet và mở ảnh lớn để kiểm tra các màn/khung trọng điểm. Capture browser bổ sung sau sửa nằm trong `docs/phase18-visual-qa/after/`.
- Không có request ảnh hỏng hay lỗi JavaScript (`broken: []`, `errors: []`) trong các state đã quét. Không giả lập request mạng hỏng hoặc mất mạng; vì vậy graceful fallback của ảnh khi server trả lỗi không được xác nhận.

## Lỗi tìm được và đã sửa

1. **P1 — crop làm sai mặt phẳng tọa độ hotspot trên mobile.** Scene source là 1280×720 (16:9), trong khi khung mobile 4:3 khiến `object-fit: cover` cắt ngang ảnh nhưng overlay hotspot vẫn tính theo toàn khung. Screenshot 390px trước sửa cho thấy vùng ảnh bị crop và hotspot mép trái sát/cụt. Đặt scene ở 16:9 nhất quán với nguồn, và clamp vị trí tâm marker cách mép tối thiểu 20px. Không thay đổi bất kỳ tọa độ nào trong `assets/data.js`.
2. **P1 — chuyển màn sau CTA trên mobile giữ scroll cũ.** Tap CTA bắt đầu điều tra có thể giữ vị trí cuộn của nút landing; sticky header chồng lên đầu heading Scene. Thêm reset cuộn lên đầu khi đổi view/trạng thái bắt đầu. Screenshot 360px sau sửa có khoảng cách rõ dưới topbar, tiêu đề không bị che.
3. **P1 — reduced motion chỉ đưa duration về 0.01ms.** Quy tắc trước đây làm phần lớn animation cực ngắn nhưng vẫn tạo animation; đường nối board cũng có thể còn dash offset ban đầu. Chuyển sang `animation:none` và `transition:none`, đưa reveal về trạng thái hiện rõ, bỏ nhịp zoom mở Scene khi giảm chuyển động, và để dây board ở trạng thái nét tĩnh (dash offset 0). Zoom chủ động của người chơi vẫn hoạt động.
4. **P1 — drawer nền xuyên chữ trang phía sau.** Làm nền drawer đục, bỏ blur bên trong panel để chữ hồ sơ không lẫn nội dung nền.
5. **P2 — tiện ích vẫn mở sau khi mở Sổ điều tra.** Đóng menu khi mở drawer; Escape đóng menu native và trả focus về `summary`.
6. **P1 — trap focus cần chặn cả khi focus bị đưa ra ngoài dialog.** Evidence modal và archive drawer nay đưa Tab/Shift+Tab trở lại bên trong khi focus thoát; drawer khóa cuộn body và khôi phục trạng thái cuộn/focus sau khi đóng. Escape đóng tutorial/drawer/modal; tutorial và modal khôi phục focus kích hoạt.

## Kiểm tra ảnh, tỉ lệ và hotspot

- Contact sheet 27 ảnh đã được xem. Ảnh phòng bào chế và các close-up tương ứng đúng chủ thể; 4 chân dung phù hợp vai trò/nhân vật; ảnh vật chứng đọc được, các portrait giữ hướng dọc, evidence giữ tỷ lệ ảnh nguồn. Hero được xem trên nền tối trong Landing; gallery assets cùng bộ hiển thị thumbnail trên nền board tối/sáng tương đối.
- Browser đo `scene-img` tại **1440, 1280, 1024, 768, 390, 360px** lần lượt có tỷ lệ **1.7778 (16:9)**; `documentElement.scrollWidth` bằng đúng viewport ở cả sáu kích thước; 10 hotspot hiện diện ở tất cả.
- Tại 360px, tap marker hoạt động; Enter/Space trên marker tăng tiến độ điều tra từ `0/10` lên `1/10`, rồi `2/10`. Các nút có `aria-label`, `tabIndex=0`; marker đã khám được gắn class trạng thái `found`, marker chưa khám giữ kiểu chưa hoàn tất. Không sửa dữ liệu tọa độ.
- Vị trí hotspot được đo trước, trong và sau mở/đóng drawer ở trạng thái layout ổn định: marker đầu giữ cùng `left=179.23px`, `top=461.61px` ở viewport 360px. Không phát hiện trôi do drawer. Ảnh qa có tại `qa-scene-hotspots-1440.png`, `qa-scene-hotspots-360.png`, `qa-scene-hotspots-390.png`.
- Các kích cỡ ảnh nội tại/lazy loading được bổ sung từ Phase 18 được giữ. Chưa cưỡng bức mạng chậm để đo layout shift hoặc thử server trả HTTP lỗi.

## Typography và nội dung tiếng Việt

Đã xem chữ tiếng Việt thật trên Landing, Scene, Interrogation, Board, Deduction, Accusation, Ending và modal; bao gồm heading, body, metadata, mô tả vật chứng và nút. Chưa thấy dấu tiếng Việt bị mất, font fallback, chữ cắt/tràn ngang hoặc dòng bị clip trong các capture đã kiểm tra. Browser nhận các font Playfair Display, Be Vietnam Pro và IBM Plex Mono; `npm run build` có subset Latin/Vietnamese. Nút/nhãn ngắn và thông tin metadata rõ ở ảnh desktop/mobile đã xem. Kiểm thử này không đo tương phản từng cặp màu hoặc mọi chuỗi cực dài.

## Keyboard accessibility

Đã kiểm tra trong browser, không chỉ suy luận từ mã:

- `Tab` từ landing đưa focus tới nút có outline `focus-visible`.
- Tutorial mở bằng Enter; focus vào nút đóng, Shift+Tab bị giữ trong dialog; Escape đóng và focus trở lại `.guide-launch`.
- Utility menu (`details/summary`) mở bằng Enter và Space; Escape đóng và trả focus về summary.
- Modal vật chứng: focus đầu vào nút đóng; Shift+Tab vẫn nằm trong modal; Escape đóng, khôi phục focus cho nút vật chứng đã mở và trả body overflow về ban đầu.
- Drawer: focus ban đầu ở nút đóng; Shift+Tab vẫn nằm trong drawer; Escape đóng, trả focus về summary đã mở; body scroll khóa khi mở và được khôi phục khi đóng.
- Click ngoài modal và drawer đóng đúng hành vi hiện có. Hotspot là button native và Enter/Space đều hoạt động.

Không phát hiện focus bị mất trong các luồng trên. Chưa audit screen reader bằng thiết bị/phần mềm trợ năng thực tế, hay kiểm tra mọi control/audio slider bằng bàn phím qua toàn bộ gameplay.

## Reduced motion

Đã bật `prefers-reduced-motion: reduce` thực tế trong Chromium:

- `getComputedStyle` không còn animation đang chạy trên các phần tử ở Scene và Board (`animation-name:none`).
- Scene bắt đầu ở 100%, không tự zoom/reveal; thao tác zoom thủ công còn dùng được.
- Board screenshot `qa-reduced-motion-board.png`: bảy liên kết thấy được ở trạng thái tĩnh; dây có `stroke-dasharray:none`, `stroke-dashoffset:0`, không animation.
- Landing reveal chuyển sang trạng thái hiện ngay; parallax không cập nhật trong reduced mode; modal/drawer/chat/ending và mọi transition bị quy tắc giảm chuyển động chung vô hiệu hóa.
- Gameplay marker vẫn tương tác được trong browser reduced-motion.

Không đo thời lượng frame hoặc kiểm tra từng animation ở mọi biến thể state; quy tắc CSS tổng quát loại bỏ animation/transition và capture Board/Scene xác nhận hai trường hợp chuyển động đáng kể.

## Modal và Drawer

- Capture viewport thực: `qa-modal-viewport-1280.png`, `qa-modal-viewport-390.png`, `qa-drawer-viewport-1280.png`, `qa-drawer-viewport-390.png`.
- Modal ở 390×800: hộp 366×685px nằm trong viewport; `overflow:auto`, trang nền `overflow:hidden`; nội dung mẫu không vượt chiều cao vùng scroll. Nút đóng ở đầu panel dễ thấy; ảnh, mô tả, metadata và action không tràn ngang.
- Drawer ở 390×800: phủ đúng viewport, `overflow:auto`, nội dung cao 1514px trong khung client 798px; cuộn tới cuối được; page width vẫn 390px và body bị khóa cuộn. Nền drawer đục, nút đóng ở góc trên.
- Escape, focus trap/return, khóa/mở cuộn và click ngoài đã thực thi thành công. Nội dung dài kiểm tra bằng cuộn DOM thực; screenshot mobile cho thấy vùng đầu drawer, phần cuối được xác nhận qua `scrollTop` thay vì chụp riêng ảnh trạng thái cuối.

## Screenshots thực tế đã xem

- Contact sheet ảnh nguồn: toàn bộ 27 file (`asset-contact-sheet.jpg`).
- Contact sheet UI: các capture trước sửa (`screenshot-contact-sheet.jpg`); trong đó các trang Landing, Tutorial, Investigation, Interrogation, Evidence Board, Deduction, Accusation, Ending, modal, archive ở desktop/mobile được quét tổng thể.
- Mở trực tiếp các capture mới/đại diện: `qa-scene-hotspots-1440.png`, `qa-scene-hotspots-360.png`, `qa-modal-viewport-1280.png`, `qa-modal-viewport-390.png`, `qa-drawer-viewport-390.png`, `qa-reduced-motion-board.png`. Đã so sánh Scene 360 trước/sau sửa: trước CTA chuyển trang heading bị topbar che; trước aspect-ratio chỉnh sửa marker mép trái chật/cắt; bản mới không còn hai lỗi đó.
- Capture sau Phase 18 ở các stage và viewport khác vẫn nằm trong `after/` (Tutorial, Investigation, Interrogation, Board, Deduction, Accusation, Ending, landing từ 360 tới 1440); vì không sửa các màn đó trong Phase 18.1, không tạo lại tất cả từng ảnh sau mỗi chỉnh sửa CSS cục bộ.

## Còn tồn tại / chưa thể xác minh

- Không xác minh trải nghiệm screen reader thực tế, contrast audit tự động, network chậm/offline/broken-image fallback, hay layout shift bằng performance trace.
- Không chạy test tay exhaustive cho từng menu audio, từng button/topic gameplay hoặc tất cả chuỗi văn bản tối đa; các state QA sâu hơn dùng fixture in-memory trong browser context cô lập.
- `investigation-inspector-1440` trong capture cũ không có PNG hợp lệ nên không tính là bằng chứng; modal/drawer long-scroll được xác nhận bằng scroll metrics chứ chưa chụp mọi vị trí cuộn.
- Các giới hạn này không phủ nhận bằng chứng browser desktop/mobile, touch, keyboard, reduced motion, ảnh tải, modal/drawer và hotspot resize đã ghi ở trên; nhưng không tuyên bố hoàn tất kiểm thử toàn diện ngoài phạm vi.

## Bảo toàn và xác minh cuối

- Không chỉnh `assets/data.js`; không thay canon, nội dung vụ án, gates, số lượng hotspot/vật chứng/nhân vật/chủ đề/câu hỏi/link/ending, save namespace `tach-tra-cuoi-cung-v1` hay playtest storage `tach-tra-playtest-v1`.
- Không thêm dependency, không ghi/xuất playtest data, không commit/push/deploy.
- `npx tsc --noEmit`: đạt.
- `npm run build`: đạt.
- `npm test`: 29/29 tests đạt (28 domain/QA + 1 React store).
- `git diff --check`: đạt.
