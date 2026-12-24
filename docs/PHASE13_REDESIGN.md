# Phase 13 — Complete visual & layout redesign

## Bố cục cũ

AppShell đặt nội dung và sổ điều tra cạnh nhau như hai cột cố định, khiến sidebar giống dashboard và thu hẹp scene. Inspector được ghép cạnh ảnh; kho vật chứng nằm trong cùng một cột dài. Hướng dẫn là coach nổi trên gameplay. Thẩm vấn có nhiều chủ đề hiện cùng lúc ở chân khung chat.

## Cấu trúc mới

- AppShell dùng workspace một cột, header/nav ở trên và sân khấu trung tâm có chiều rộng độc lập; sidebar không còn chiếm cột thường trực.
- “Hồ sơ” mở drawer riêng theo yêu cầu để truy cập mục tiêu, timeline, evidence archive và ghi chú nghi phạm; đóng bằng nút, nền hoặc Escape, không đổi route gameplay.
- Scene là khung toàn chiều rộng; inspector là dải đọc độc lập bên dưới, không chen cạnh ảnh.
- Evidence Board có canvas rộng và ledger tách lớp. Suy luận/cáo buộc dùng hierarchy bước, lựa chọn và feedback thay bố cục form/card lồng nhau.
- Responsive đổi composition: header/nav cuộn trên tablet/mobile; hồ sơ thành drawer toàn chiều rộng; scene chuyển 4:3 và chat có rail nghi phạm dạng hàng.

## Hướng dẫn độc lập

`GuidedTutorial` nay là màn onboarding độc lập phủ toàn viewport: chỉ mục chương, minh họa sơ đồ tương ứng, nội dung từng chương và điều hướng trước/tiếp. Mở từ landing hoặc header. Không tự đổi màn gameplay; đóng/Escape quay lại đúng state và view trước đó.

## Thẩm vấn

Giữ transcript và các hàm gameplay hiện có, nhưng đổi khung thành workspace chat cao cố định: header chân dung/vai trò, vùng hội thoại cuộn, bubble hai phía và composer cuối. Hai nhóm chủ đề hỏi/đối chất là tabs mở/đóng; danh sách bị giới hạn chiều cao và tự cuộn, trạng thái done/locked hiển thị riêng. Không thêm hoặc sửa thoại, không đổi điều kiện đối chất.

## Components / files

- Viết lại cấu trúc AppShell trong `src/main.tsx` sang workspace đơn cột và drawer hồ sơ.
- Viết lại `src/components/GuidedTutorial.tsx` thành onboarding screen riêng.
- Cập nhật `src/components/HeaderControls.tsx` để mở drawer hồ sơ.
- `src/phase13.css` định nghĩa type/spacing/layout/control system và composition theo viewport; được import sau CSS phase trước.
- `docs/PHASE13_REDESIGN.md` ghi nhận thay đổi.

## Bảo toàn và xác minh tự động

`assets/data.js` không bị sửa trong Phase 13; transcript, game rules, gates, save namespace `tach-tra-cuoi-cung-v1`, board logic và playtest storage giữ nguyên. Typecheck thành công, production build thành công (57 modules), `npm test` pass 29 tests (28 domain/static + 1 React), `git diff --check` sạch. Browser QA không chạy theo yêu cầu phase; chưa tuyên bố đã xác minh trực quan qua render.
