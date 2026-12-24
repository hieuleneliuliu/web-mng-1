# Phase 18 — Audit tham chiếu và tài nguyên

## Phạm vi

Đã rà soát cấu trúc ứng dụng và các thay đổi hiện có; giữ nguyên kiến trúc React/Vite và CSS hiện hữu. Không cài thêm thư viện, không chép component/asset từ nguồn tham khảo. `assets/data.js` không thuộc phần chỉnh sửa Phase 18. Các ghi chú Phase 15–17 được đối chiếu tại `docs/PHASE15_VISUAL_RESET.md`, `docs/PHASE16_LIQUID_GLASS.md`, `docs/PHASE17_IMPLEMENTATION_REPORT.md` và `docs/PHASE17_REFERENCE_RESEARCH.md`.

## Ưu tiên lỗi giao diện

- **P0 — nghiêm trọng:** tràn ngang, ảnh hỏng/sai tỷ lệ, nội dung hoặc chữ bị cắt, modal/drawer không thể thao tác. Kiểm tra Playwright ghi nhận `docWidth` bằng viewport trên các screenshot đã tạo; không có ảnh lỗi tải hay lỗi console trong log của lượt chạy. Không coi dữ liệu này là bằng chứng cho mọi trạng thái chưa chụp.
- **P1 — cao:** font fallback/glyph tiếng Việt, căn chỉnh và responsive chưa nhất quán, hotspot lệch khi đổi kích thước. Đã xác nhận Playfair Display, Be Vietnam Pro và IBM Plex Mono được trình duyệt nạp trong Landing tại các viewport được log; bản build phát sinh font Latin và Vietnamese riêng. Bổ sung intrinsic `width`/`height`, `loading`/`decoding` và quy tắc bố cục responsive cho ảnh/scene.
- **P2 — hoàn thiện:** nhịp khoảng cách, độ đồng nhất thẻ/nút, nhấn nhá chuyển động. Giữ Liquid Glass chọn lọc, ưu tiên độ tương phản và đọc nội dung; không thêm hiệu ứng để che lỗi bố cục.

## Phông chữ và hình ảnh

- Bộ font self-hosted được build: Playfair Display 600/700/800/900, Be Vietnam Pro 400/500/600/700/800, IBM Plex Mono 400/500/600. Bản build thành công và phát hành subset Latin/Vietnamese riêng; trình duyệt chạy QA báo font chính loaded. Các weight ghi `unloaded` trong `document.fonts` là weight không được dùng tại trang/state đó, không đồng nghĩa tải font thất bại.
- Rà lại nguồn khai báo và metadata ảnh trong component React. Ảnh bằng chứng dùng tỷ lệ nội tại 1248×832; quy tắc `object-fit`/khung được giữ theo ngữ cảnh thay vì ép ảnh hồ sơ và ảnh hiện trường vào cùng một crop.
- Tài nguyên game được đối chiếu bằng test tự động; không chỉnh nội dung vụ án, câu trả lời hay `assets/data.js` trong Phase 18.

## Nghiên cứu 17 nguồn (demo, source, license)

Yêu cầu nghiên cứu là tối thiểu 12/17. Năm nguồn Phase 17 được kiểm tra đầy đủ qua demo/showcase và source/license trong `docs/PHASE17_REFERENCE_RESEARCH.md`: OpenGlass UI (MIT), GlassKit (MIT), GlassKit Web (MIT), shadcn/ui (MIT), React Bits (MIT + Commons Clause; hạn chế phân phối component độc lập).

Thêm 12 repository được shallow-clone trong `/tmp/phase18-*`; demo/source/license được rà soát cục bộ. Repo/đường dẫn quan sát:

| Nguồn | Demo/triển khai đã xem | Source implementation đã đọc | License quan sát | Quyết định |
|---|---|---|---|---|
| Tailgrids | docs component gallery | `apps/docs/src/components/ui/Button.tsx` | MIT | Chỉ tham khảo variants/focus/disabled; không port |
| Web Design Chronicle | demo app | `src/App.tsx`, `src/index.css` | Không xác nhận trong lần kiểm tra | Không dùng component; ghi nhận typography/motion |
| Motus UI | component showcase | `TextMotion.tsx`, `CopyLinkButton.tsx` | MIT | Tham khảo reduced-motion và cleanup |
| Pinky UI | component demo | `magnetic-button.tsx`, `media-card.tsx` | MIT | Tham khảo native button, aspect-ratio slot |
| Fontsource | package/docs examples | CSS generation snapshots/core font-face | MIT | Tham khảo font-display/unicode-range; không lấy font từ đây |
| Fuse UI | UI docs | `layout.tsx`, `dialog.tsx` | MIT | Tham khảo Container/Stack/Cluster và dialog semantics |
| Radix Primitives | Dialog docs | React Dialog `dialog.tsx` | MIT | Tham khảo focus scope/dismiss layer; không thêm dependency |
| Motion | docs/examples | `AnimatePresence`, `LayoutGroup`, `MotionConfig` source | MIT | Chỉ tham khảo API/ý tưởng; không cài thêm |
| React Photo Gallery | gallery demo | `Gallery.js`, `Photo.js` | MIT | ResizeObserver và intrinsic dimension; không cần gallery package |
| Unpic Image | docs/examples | React `image.tsx` | MIT | Prop transformation; không dùng wrapper |
| ReactVibe | landing demo | `VibeHero.tsx` | Không tìm thấy `LICENSE*` tại root đã kiểm tra | Không sử dụng do không rõ quyền |
| Open-source UI demos trong các clone trên | Trang showcase đi kèm | Các implementation cụ thể trong bảng | Theo license repository tương ứng | Chỉ ghi nhận kỹ thuật, không sao chép code |

**Giới hạn minh bạch:** với 12 repo bổ sung, việc mở “demo” là xem trang showcase/docs được clone hoặc ví dụ được repo cung cấp; không khẳng định đã tương tác với demo production bên ngoài bằng trình duyệt. License không rõ ở Web Design Chronicle và ReactVibe được ghi rõ, không dùng code. Tổng số nguồn có kiểm tra source là 17 (5 Phase 17 + 12 bổ sung); với bất kỳ license chưa xác nhận, quyết định là không port. Các bản clone nằm ngoài repository, không tạo dependency hay runtime asset.

## Thay đổi Phase 18

Các thay đổi chính: `src/design/phase18-repair.css`, thuộc tính tải/kích thước ảnh tại component React liên quan; quản lý focus/Escape/Tab và khôi phục focus/scroll cho evidence modal, archive drawer, tutorial. Không sửa nội dung canon/gameplay/save namespace. Báo cáo này không xác nhận hành vi bàn phím đã được kiểm tra thủ công toàn diện.
