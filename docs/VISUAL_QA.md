# Visual QA — đối chiếu HIMORIE × Tách Trà

## Nguồn và mức độ bằng chứng

- HIMORIE source được kiểm tra từ local reference commit `57dbca754bdeed66e734089f95170cb7e818c43b`, gồm `src/index.css`, `src/fonts.css` và các màn `Landing`, `Dashboard`, `CrimeScene`, `Evidence`, `Interrogation`, `Board`, `Analysis`, `Conclusion`, `Resolution`, `Summary`.
- Website live HIMORIE đọc được qua page fetch ở lượt này. Nội dung landing xác nhận ảnh ngõ 17 đêm mưa, tem “Mật”, title serif, metadata mono, hồ sơ ngắn, dải chi tiết và ba lối vào. Đây là trích xuất nội dung trang; **không phải screenshot hay quan sát render bằng browser**.
- Nội dung Tách Trà kiểm tra từ `src/components/`, `assets/style.css`, `src/scene.css`, `src/board.css`, assets ảnh/font/audio và tài liệu QA.
- Không có Chromium/Chrome/Firefox hoặc Playwright/Puppeteer trong sandbox và thiếu thư viện runtime Chromium đã ghi nhận ở QA Phase 6. Không chụp ảnh, không tuyên bố visual fidelity đạt.

## Bảng đối chiếu theo component

| Thành phần | HIMORIE — bằng chứng source/live | Tách Trà hiện tại — bằng chứng source | Khoảng cách/cải thiện Phase 7 | Xác minh trực quan |
|---|---|---|---|---|
| Landing | Live landing: ảnh ngõ đêm toàn màn, title serif lớn, metadata mono, stamp “Mật”, đoạn brief và ba cột entry; source `Landing.tsx` dùng ảnh hero, lớp gradient, editorial layout, hồ sơ kim loại | `LandingPage.tsx`, ảnh nhà thuốc đêm, title hai dòng, seal, briefing giấy sáng, chips và ba entry card | Đã đưa hero tràn chiều rộng, header overlay tối giản, paper docket/metal edge và hierarchy gần ngôn ngữ hồ sơ; giữ màu đỏ/ivory Tách Trà | Chưa chụp/render side-by-side |
| Header | Source có `Dashboard`/`CaseRoom`, `ui.tsx` và controls mono nhỏ, focus brass/steel | `HeaderControls.tsx`, nav pills, đồng hồ, audio, restart | Đã tinh chỉnh trạng thái focus/active và header overlay khi landing | Chưa xác minh browser |
| Sidebar | Source có dashboard/workspace tabs, case progress và surface-panel | `InvestigationSidebar.tsx` tạo progress, objectives, timeline, evidence, suspect notes | Dùng notebook panel/metal rules, ảnh thumbnails lazy, các lớp tiến độ/timeline; giữ density theo desktop | Chưa xác minh responsive thực tế |
| Scene viewer | Source `CrimeScene.tsx` có ảnh địa điểm, controls zoom/pan và khung hiện trường | `SceneViewer.tsx` hiển thị một ảnh nhà thuốc, 10 hotspot và inspector | Đã polish khung scene, tab marker có label/focus thay vòng pulse phổ thông, caption mobile, inspector surface; không đổi vị trí/canon | Chưa xác minh hotspot, pan/touch/crop |
| Evidence Inspector | Source `Evidence.tsx` có ảnh phóng, zoom controls và evidence view | `EvidenceModal.tsx` mở ảnh, mô tả, ý nghĩa, nguồn, evidence-seen state | Modal paper/metal frame, backdrop tiết chế, bottom sheet mobile, focus/close giữ logic hiện có | Chưa xác minh render/keyboard |
| Interrogation | Source `Interrogation.tsx` dựng room, portrait, nhánh thoại, topic state | `InterrogationPanel.tsx` có suspect cards, spotlight, transcript, topics/confrontation | Đã đồng nhất card edge, distinction speaker/narrator và typography; logic/text không đổi | Chưa xác minh đủ 20 topic |
| Evidence Board | Source `Board.tsx` là board điều tra với evidence facets, pin/link state | `EvidenceBoard.tsx`, CSS canvas/grid, pin, SVG wire, ledger, đúng 7 links | Giữ red-string accent Tách Trà, giảm glow, làm rõ paper cards và selected/focus states, mobile 2-column | Chưa xác minh line layout/animation |
| Deduction | Source `Analysis.tsx` dùng analysis steps/evidence references | `DeductionPanel.tsx` question, refs, options, feedback/locked state | Đồng bộ option cards, evidence reference pinning và locked/feedback panel với dossier surfaces | Chưa xác minh từng state browser |
| Accusation | Source `Conclusion.tsx` và verdict flow | `AccusationPanel.tsx` chọn killer/method/motive, evidence references, wrong feedback | Đồng bộ selector cards/report strip, giữ gate và service protection | Chưa xác minh flow tương tác |
| Ending | Source `Resolution.tsx`/`Summary.tsx` cho reveal và hồ sơ sau kết luận | `EndingPanel.tsx` confession, timeline reconstruction, innocence, stats/export/replay | Dùng hero case file, confession panel, reconstruction timeline và summary; giữ reveal Tách Trà | Chưa xác minh reveal/transition |

**Lưu ý:** Tên/mô hình các component HIMORIE được xác nhận trong source. Không kết luận mọi chi tiết source đã render giống hệt live website. Landing HIMORIE có thể quan sát qua trích xuất live page nhưng không có screenshot browser. Các màn nội bộ được đánh giá ở mức mã nguồn.

## Art direction triển khai

Source HIMORIE sử dụng bốn vai trò chữ (Playfair Display, Literata, Be Vietnam Pro, IBM Plex Mono), surface desk/panel/paper/frame, steel/brass muted, focus-visible và noise nhẹ; không chỉ là một bảng màu. Tách Trà giữ các font tự host hiện có, lựa chọn đỏ/burgundy làm accent vụ án, và thêm token surface ink/metal/paper cùng rule/shadow tiết chế. Không thay đổi sang theme HS-001, không dùng asset HS-001 làm nội dung Tách Trà.

Assets Tách Trà được rà từ tree: hero nhà thuốc, scene toàn cảnh, 4 portrait, 13 ảnh evidence và closeups; mỗi evidence có file ảnh riêng. Ảnh audio được ghi là tự tổng hợp cho project trong `assets/audio/README.txt`. Không thêm placeholder hoặc asset mới trong lượt này.

## Checklist browser/screenshot — chưa thực hiện

Khi browser khả dụng, chụp riêng (không ghép hoặc giả ảnh):

- [ ] Landing / briefing — desktop và mobile
- [ ] Scene viewer + inspector — desktop, tablet, mobile
- [ ] Sidebar inventory + modal evidence
- [ ] Interrogation (ít nhất mỗi suspect một trạng thái topic/confrontation)
- [ ] Evidence Board (empty/selected/linked/wrong feedback)
- [ ] Deduction (locked/question/wrong/correct)
- [ ] Accusation (locked/selection/wrong)
- [ ] Ending / reconstruction
- [ ] HIMORIE live landing cùng viewport để so sánh composition và typography

Ghi browser, OS, viewport, nguồn ảnh, thời gian chụp và kết quả. Chỉ đưa screenshot thật của sản phẩm vào tài liệu. Không ghi “đạt” chỉ vì dùng palette giống nhau.

## Rà soát cuối Phase 7.1 — phát hiện source và chỉnh sửa

- Caption scene phủ đáy ảnh; hit target ở vị trí bên dưới có thể bị chặn. Đã đặt `pointer-events:none` cho caption, nhưng chưa xác nhận bằng thao tác browser.
- Board ở 768px trước đây còn 4 cột vì breakpoint 2 cột là 760px. Đã thêm layout 3 cột cho tablet 761–900px và một cột ledger trong range đó. Chưa đo overflow trên viewport thật.
- Scene markers đã là số dạng tab vuông, không pulse liên tục; có nhãn khi hover/focus và dấu trạng thái đã khám. Chưa kiểm tra độ tương phản/hit area trên ảnh render.
- Landing header compact được điều khiển bởi CSS `:has`; cần kiểm tra hỗ trợ và thứ tự hiển thị ở browser mục tiêu.
- Asset check xác nhận đường dẫn tới file 13 evidence/4 portrait và field mô tả hợp lệ; crop/object positioning, nội dung đúng đối tượng và fallback khi file lỗi vẫn cần xem trong browser.

Breakpoint map theo code: 1080px thu layout/sidebar thành một cột; 960px thu Scene/Inspector thành một cột; 900px đưa Board về 3 cột; 760px Board xuống 2 cột và inspector một cột; 460px suspect card một cột. Đây là kiểm tra mã nguồn, không phải thử render 1920×1080, 1366×768, 768×1024 hoặc 390×844.

## Kết quả hiện tại

- **Đã cải thiện từ source/code:** hierarchy chữ, surface/panels, header/landing behavior, scene marker, modal, transcript, evidence board, feedback, responsive styles và lazy loading ảnh sidebar.
- **Đã đối chiếu source:** có; reference repo đúng commit nêu trên.
- **Đã đọc live website:** có, phần landing text/content; không có browser screenshot.
- **Đã so sánh screenshot thực tế:** chưa.
- **Đã xác nhận visual fidelity:** chưa.
- **Các khoảng cách còn lại:** phải xem render/crop, responsive, animation, focus/contrast và audio trong browser; sau đó sửa theo bằng chứng screenshot.
