# Bản đồ HIMORIE × Tách Trà — Phase 5.5

## Nguyên tắc phân loại

- **Implemented**: có implementation trong project hiện tại.
- **Integrated**: gắn vào React tree/store hoặc runtime hiện hành.
- **Verified**: có kiểm thử chứng minh trong phạm vi ghi rõ. Build pass không chứng minh tương tác browser.
- Giao diện có cảm hứng hoặc phong cách tương tự không đồng nghĩa component được port từ source HIMORIE. Không xác nhận sao chép component nếu không có đối chiếu source cụ thể.

## Component / màn hình

| Vai trò | Tách Trà hiện tại | Nguồn/quan hệ HIMORIE | Trạng thái |
|---|---|---|---|
| Application shell | `src/main.tsx` | Viết/điều chỉnh cho cấu trúc một root; không dùng portal | Implemented, Integrated; build/typecheck Verified |
| Landing | `src/components/LandingPage.tsx` | UI theo hồ sơ vụ án Tách Trà; không khẳng định port nguyên component | Integrated; unit/domain coverage gián tiếp |
| Header/audio controls | `HeaderControls.tsx` + `assets/app.js` | Điều khiển được nối vào audio runtime; không phải gameplay state port | Integrated; browser audio chưa Verified |
| Điều hướng | `InvestigationNavigation.tsx` + gameplay service | Navigation gate Tách Trà; shell render theo state | Integrated; service/React DOM test Verified |
| Scene viewer | `SceneViewer.tsx` + `selectSceneView` | Scene/hotspot và nội dung Tách Trà; React implementation | Integrated; selector/build Verified, browser chưa Verified |
| Sidebar | `InvestigationSidebar.tsx` + `selectSidebarView` | Sổ tay, vật chứng, tiến độ Tách Trà | Integrated; selector/build Verified, browser chưa Verified |
| Evidence Inspector | `EvidenceModal.tsx` + `useGame` | Modal và viewed/open state qua store/service | Integrated; browser interaction chưa Verified |
| Interrogation | `InterrogationPanel.tsx` + `selectInterrogationView` | Dialogue/topic/confrontation theo canon Tách Trà | Integrated; domain logic Verified, browser component chưa Verified |
| Evidence Board | `EvidenceBoard.tsx` + `selectBoardView` | Luật kết nối Tách Trà qua gameplay service | Integrated; domain logic Verified, browser chưa Verified |
| Deduction | `DeductionPanel.tsx` + `selectDeductionView` | Câu hỏi/đáp án Tách Trà | Integrated; domain test Verified, browser chưa Verified |
| Accusation | `AccusationPanel.tsx` + `selectAccusationView` | Hung thủ/cách thức/động cơ Tách Trà | Integrated; domain test Verified, browser chưa Verified |
| Ending | `EndingPanel.tsx` + `selectEndingSummary` | Reveal/confession Tách Trà; export playtest infrastructure riêng | Integrated; selectors/build Verified, browser chưa Verified |
| Primitives | `HimoriePrimitives.tsx` | Tên/ý đồ hướng HIMORIE; không đủ bằng chứng để gọi là port source component | Implemented; source-level comparison chưa Verified |

Không có kết luận component nào được sao chép nguyên dạng từ repository HIMORIE chỉ dựa trên kiểu dáng/đặt tên. Tham chiếu HIMORIE được lưu tại `docs/REFERENCE_SOURCE.md`; repo gốc không bị sửa.

## State và luồng dữ liệu hiện tại

`index.html` nạp `assets/app.js` và `/src/main.tsx` dạng ES modules. Entry React import side-effect `assets/data.js`; module này gán object duy nhất lên `window.GAME_DATA`. `main.tsx` đọc object và đưa vào `GameProvider`. Vì imports ES module được evaluate trước body của `main.tsx`, object được khởi tạo trước khi provider/render cần dùng; đây vẫn là global bridge, không phải named/default data import.

`GameProvider` cấp `state`, `data` và gameplay service. Store dùng `useSyncExternalStore`; components lấy context qua `useGame()`. Presentation selectors là hàm thuần nhận state/data hiện hành. `useMemo` trong component chỉ cache theo identity state/data; không duy trì bản sao gameplay state. Local `useState` ở SceneViewer/EvidenceBoard/HeaderControls dành cho gesture, feedback/selection trên bảng và trạng thái panel/clock UI, không phải tiến trình gameplay.

## Luật Tách Trà được giữ

Gameplay data/canon ở `assets/data.js`; state transition và persistence ở `src/game/state.ts`; orchestration/action API ở `src/game/gameplay.ts`; luật bảng ghim, topic lock, deduction và accusation ở `src/game/rules.ts`; transcript resolver ở `src/game/dialogue.ts`. Test hiện có bao gồm luật/domain, service, migration/invalid save và React subscription. Không tuyên bố full HIMORIE port.

## Legacy dependency còn lại

- `window.GAME_DATA`: global tương thích với format dữ liệu hiện có; chỉ một nguồn object, được nạp qua module import. Cần cân nhắc chuyển hẳn sang export module trong một thay đổi riêng có kiểm soát, không được chỉnh canon/diff hiện hữu trong phase closure.
- `assets/app.js`: AudioEngine, audio preference localStorage `tach-tra-audio-v1`, toast DOM, listener audio/toast, `visibilitychange`, `pagehide`. Đây là infrastructure không sở hữu gameplay state.
- `window`/`document` trong component: browser APIs cho audio/toast events, confirm, media queries, focus/keyboard/resize/timer và download; không phải nguồn gameplay state.
- Footer export button tĩnh phải được đối chiếu handler thực tế (xem QA Phase 5.5); không xem sự tồn tại của nút là bằng chứng feature hoạt động.
- Không phát hiện trong `assets/app.js` gameplay reducer/store, gameplay navigation controller, DOM gameplay renderer, gameplay persistence, snapshot/projection adapter hay listener gameplay command. Audio/toast custom events không phải command gameplay.

## Verification

Automated checks Phase 5.5 và closure được ghi ở `docs/QA_PHASE5_5.md`; rà soát Phase 6 và checklist browser ở `docs/QA_PHASE6.md`. Phase 6 bổ sung guard accusation ở gameplay service để chống bypass gate khi gọi service trực tiếp; không tạo thêm store/context/service. Browser QA chưa chạy trong môi trường hiện tại; mọi trạng thái tương tác và visual fidelity vẫn chưa xác minh bằng browser.
