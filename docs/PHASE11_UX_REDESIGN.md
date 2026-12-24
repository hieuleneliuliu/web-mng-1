# Phase 11 — Redesign UX/UI

**Dự án:** Tách Trà Cuối Cùng — Vụ án Nhà thuốc Phúc Thọ  
**Phạm vi:** hệ thống trình bày, không thay đổi luật chơi/canon.  
**Trạng thái xác minh:** typecheck/build/tests/audit/diff check đã chạy thành công; chưa có browser QA hay thử nghiệm người chơi thật.

## Rà soát và bằng chứng tham khảo

Đã đọc các component React hiện tại và stylesheet chính, gồm Landing, điều hướng giai đoạn, sổ điều tra, hiện trường, hồ sơ vật chứng, thẩm vấn, bảng ghim, suy luận, buộc tội và kết thúc. Đối chiếu ở mức source với repository HIMORIE tại commit `57dbca754bdeed66e734089f95170cb7e818c43b` và các tài liệu reference trong `docs/`. Source cho thấy cách tách screen/surface và primitives dùng chung; tham khảo cấu trúc, không sao chép canon/assets.

Không có browser screenshot hoặc browser automation trong lượt này; do đó không khẳng định đã quan sát hay so sánh trực quan website live. Không xác nhận kích thước 1440/768/390 qua render thực tế.

## Vấn đề UX được xử lý

- Các quy tắc responsive phân tán và ghi đè nhiều lớp; controls có kích thước nhỏ, sidebar dễ tạo cảm giác dashboard, trạng thái nút chưa thống nhất.
- Các khu vực tương tác cần giữ phân cấp rõ khi màn hình hẹp: giai đoạn, nội dung chính, sau đó mới tới sổ tay; navigation cần cuộn ngang thay vì ép nhãn.
- Một số bề mặt dùng bóng/gradient dày; giảm độ nổi khối và bỏ hiệu ứng chuyển động khỏi những phần không cần thiết trong layer mới.

## Quyết định và phạm vi giao diện

Thêm lớp override Phase 11 ở cuối `assets/style.css`, giữ component tree và data flow hiện hành. Chuẩn hóa focus ring, trạng thái disabled, chiều cao tối thiểu controls khoảng 44px, surfaces phẳng hơn và hover/focus không phụ thuộc màu đơn lẻ.

- **Landing / onboarding:** giữ briefing, dữ kiện vụ án, thông tin người liên quan và consent playtest; chỉ tinh chỉnh layout/controls hiện hành, không thay nội dung canon.
- **Điều hướng và tiến độ:** giữ các phase và trạng thái khả dụng do gameplay cung cấp; tăng target và để navigation cuộn ngang trên mobile.
- **Hiện trường / inspector:** xếp inspector thành một cột trên mobile; controls zoom đủ vùng chạm; giữ 10 hotspots và thao tác pan/zoom.
- **Kho vật chứng / modal:** giữ dạng thẻ và modal hiện có; thêm quy tắc focus chung và kích thước nút đóng phù hợp touch.
- **Thẩm vấn:** giữ bốn hồ sơ, transcript và chủ đề; căn một cột action trên mobile, giữ rõ nhóm hỏi/đối chất.
- **Evidence Board:** giữ canvas, lựa chọn cặp, ledger và liên kết; lưới co hai cột trên mobile, bỏ xoay thẻ để chữ dễ đọc.
- **Deduction / accusation / ending:** giữ các lựa chọn và feedback; controls xếp dọc ở màn nhỏ, tránh overflow của nội dung.

Không tạo dependency mới, không sửa `assets/data.js`, reducer, selectors, runtime, save namespace hoặc playtest separation. Các thay đổi đang có trước Phase 11 được giữ nguyên.

## Responsive intent

- **1440px desktop:** layout chính và sidebar song song theo breakpoint hiện tại; nội dung có `min-width:0` để tránh tràn do con.
- **768px tablet:** sidebar xuống dưới nội dung thay vì bị nén thành cột hẹp; bảng ghim chuyển bố cục linh hoạt.
- **390px mobile:** layout một cột, điều hướng cuộn ngang, hai cột hồ sơ nhân vật và bảng ghim khi đủ chỗ, action/inspector xếp dọc. Đây là ý đồ CSS, chưa được xác minh bằng render browser.

## Accessibility và states

- Focus-visible rõ, outline không phụ thuộc shadow; nút disabled được thể hiện bằng opacity và cursor.
- Các button điều hướng, nút phổ biến, zoom và modal close có min-height 44px; option/tile có vùng bấm lớn hơn.
- Giữ `aria-label`, `aria-current`, `aria-pressed`, `aria-live` vốn có trong component.
- Reduced motion tắt animation/transition chính trong layer mới.
- Empty/loading/confirmation/toast hiện hành được giữ; không bổ sung trạng thái loading giả khi không có trạng thái nghiệp vụ tương ứng.

## Checklist usability cho người mới (cần chạy với người thật)

- [ ] Người chơi mới tự nói được đang ở phase nào và bước kế tiếp là gì mà không cần hướng dẫn miệng.
- [ ] Tìm thấy và khám được 10 hotspot bằng chuột, bàn phím và touch; hiểu cách zoom/reset.
- [ ] Phân biệt vật chứng mới, đã xem, và cách mở inspector/modal.
- [ ] Hỏi chủ đề, nhận biết khóa, tìm đúng vật chứng để đối chất; transcript không làm mất vị trí thao tác.
- [ ] Tự hiểu cách chọn hai vật chứng, sửa liên kết và đọc ledger trên bảng ghim.
- [ ] Hiểu feedback của bốn câu suy luận, điều kiện mở cáo buộc và lựa chọn đủ ba phần.
- [ ] Có thể tiếp tục save, hiểu consent playtest là tùy chọn và biết dữ liệu lưu ở đâu.
- [ ] Hoàn tất ở viewport desktop 1440, tablet 768 và mobile 390; không tràn ngang, không che controls, target touch dễ bấm.
- [ ] Kiểm tra zoom 200%, tương phản, keyboard-only, reduced-motion và screen reader cơ bản.

Checklist trên chưa được thực hiện; không kết luận UX đã tốt hoặc usable cho người mới.

## Regression invariants

Giữ nguyên: 10 hotspot, 13 evidence, 4 suspects, 20 interrogation topics, 4 deductions, 7 board links; logic/gates/thứ tự/đáp án/động cơ/canon; save namespace `tach-tra-cuoi-cung-v1`; tách biệt playtest. Kết quả: `npx tsc --noEmit` thành công; `npm run build` thành công (54 modules, CSS 70.00 kB / 15.35 kB gzip, JS 364.15 kB / 112.42 kB gzip); `npm test` pass 29 tests (28 domain/static + 1 React); `git diff --check` sạch; `npm audit` không phát hiện lỗ hổng. Automated pass không đồng nghĩa browser QA hay user testing.

## Chưa xác minh / giới hạn

- Không có browser render/screenshot QA tại 1440/768/390.
- Không có usability test người chơi thật.
- Không đo accessibility bằng trình đọc màn hình hoặc audit tương phản tự động.
- Các breakpoint là chỉ dẫn CSS, không phải bằng chứng rằng layout thực tế không tràn.
