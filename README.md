# Tách Trà Cuối Cùng — Vụ án nhà thuốc Phúc Thọ

Mini-game trinh thám suy luận trên trình duyệt dành cho cộng đồng **HIMORIE** (xer0n. — CRE · Creative Development). Người chơi khám hiện trường, thu thập vật chứng, thẩm vấn bốn nghi phạm, kết nối chứng cứ và đưa ra cáo buộc. Mục tiêu trải nghiệm khoảng 15 phút; **không có đồng hồ đếm ngược, không tự kết thúc theo thời gian và không ép skip hội thoại**.

## Công nghệ

- React 19 + TypeScript, một React root, Vite 6.
- Store/reducer thuần cùng `useSyncExternalStore`; gameplay command API tách trong `src/game/gameplay.ts`; selectors thuần tạo view-model giao diện.
- CSS và tài nguyên cục bộ; `assets/app.js` là runtime độc lập cho Web Audio, toast và vòng đời trang.
- Kiểm thử Node.js, React DOM và jsdom. Đây không phải kiểm thử trình duyệt thật.

## Cài đặt và chạy

Yêu cầu Node.js hỗ trợ `--experimental-strip-types` (Node 22+ phù hợp) và npm.

```bash
npm install
npm run dev
```

Vite mở máy chủ trên `0.0.0.0`. Tạo bản phát hành với `npm run build`; xem bản build bằng `npm run preview`.

## Kiểm thử

```bash
npx tsc --noEmit
npm run build
npm test
node --check assets/app.js
git diff --check
```

`npm test` chạy kiểm tra domain/persistence/static và React DOM với jsdom. Kiểm thử bằng storage giả xác nhận logic migration/khôi phục; không chứng minh save thật hoạt động trên trình duyệt. Phase 6 đã bổ sung bảo vệ service để không thể kết thúc vụ án trước gate suy luận. Xem [QA Phase 6](docs/QA_PHASE6.md), [Visual QA](docs/VISUAL_QA.md), [Playtest Phase 8](docs/PLAYTEST.md), [QA Phase 8](docs/QA_PHASE8.md) và [QA Phase 9.1](docs/QA_PHASE9_1.md) để biết trạng thái kiểm chứng. Logging cần consent, chỉ lưu cục bộ và export thủ công; hiện Phase 8 chờ ít nhất 5 người chơi mới. Browser QA và playtest người thật chưa thực hiện.

## Cấu trúc dự án

- `index.html`: document shell, React host, footer, toast và module entrypoints.
- `src/main.tsx`: một React root, provider và lựa chọn màn hình theo state.
- `src/game/state.ts`: state/action/reducer/store, subscription và persistence.
- `src/game/gameplay.ts`: command/service gameplay duy nhất được component gọi.
- `src/game/rules.ts`, `dialogue.ts`: luật nghiệp vụ và resolver hội thoại thuần.
- `src/game/selectors.ts`: view-model cho scene, sidebar, interrogation, board, deduction, accusation và ending.
- `src/components/`: landing, header, navigation, scene, sidebar, evidence inspector, interrogation, board, deduction, accusation và ending.
- `src/services/playtestExport.ts`: tải JSON nhật ký playtest; `src/game/playtest.ts` dựng payload; `src/game/playtestStorage.ts` quản lý consent, kho log tách biệt và migration an toàn.
- `assets/data.js`: nguồn dữ liệu vụ án chuẩn. Module được import từ entry React để chạy side-effect khởi tạo `window.GAME_DATA`; không tạo bản dữ liệu thứ hai.
- `assets/app.js`: AudioEngine/preferences, toast và listener cho audio/toast cùng browser lifecycle. Không chứa gameplay reducer, navigation, persistence hoặc snapshot adapters.
- `assets/images/`, `assets/audio/`, `assets/fonts/`: ảnh, âm thanh và font tự host.
- `docs/`: bản đồ port, thiết kế vụ án và báo cáo QA theo phase.

## Dữ liệu vụ án

`assets/data.js` là nguồn dữ liệu gameplay duy nhất. Entry React nạp module đó trước khi render `GameProvider`, sau đó truyền cùng object vào context; selectors nhận `GameData` từ context. Dữ liệu có khai báo kiểu tại `assets/data.d.ts`. Không sửa hoặc sao chép canon để tạo một nguồn riêng.

## Save và khôi phục

Gameplay save dùng localStorage namespace **`tach-tra-cuoi-cung-v1`**. Store đọc/migrate save khi khởi tạo; `start`, `continue`, refresh/restore, restart và các hành động gameplay đi qua store/service. Audio preferences có namespace độc lập `tach-tra-audio-v1`. Save lỗi/không hợp lệ phải được giữ lại, không tự ghi đè bởi state mặc định; chỉ reset tường minh mới cho phép khởi tạo save mới. Tự kiểm thử bằng storage giả không thay thế việc mở trình duyệt với save thực.

## Tình trạng migration

Các màn hình chính đọc gameplay state qua `useGame()`/store và selectors; snapshot adapters cũ và `useRuntimeSnapshot` đã được gỡ. Một số component vẫn có local UI state cho tương tác trực quan (ví dụ kéo/pan scene, lựa chọn cục bộ trên bảng ghim, trạng thái audio panel); đây không phải bản sao gameplay progress. `window.GAME_DATA` còn là cầu nối dữ liệu legacy có chủ đích. Phase 7/7.1 thêm lớp visual polish theo ngôn ngữ dossier/panel/paper của source HIMORIE nhưng giữ palette và canon Tách Trà; rà CSS đã sửa caption scene không chặn hotspot và Board tablet 3 cột. Browser screenshot/visual fidelity vẫn chưa được xác minh. Live Preview hiện chạy trên cổng 5176; checklist và địa chỉ proxy nằm tại [QA Phase 7](docs/QA_PHASE7.md). Xem thêm [PORT_MAP](docs/PORT_MAP.md), [QA Phase 5.5](docs/QA_PHASE5_5.md), [QA Phase 6](docs/QA_PHASE6.md) và [Visual QA](docs/VISUAL_QA.md).
