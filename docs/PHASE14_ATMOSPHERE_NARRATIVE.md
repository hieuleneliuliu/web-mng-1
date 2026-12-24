# Phase 14 — Atmosphere & Narrative Depth

## Narrative audit — trước khi mở rộng

Rà soát `assets/data.js`, `src/game/dialogue.ts`, selectors và các view hiện hành. **Không sửa `assets/data.js` trong phase này.** Phân loại nguồn:

- **Hồ sơ vật chứng / dữ kiện điều tra:** nội dung 13 vật chứng; kết quả xét nghiệm, dấu vết, log, hóa đơn, pháp y. Đây là evidence text hiện hành, không đồng nghĩa mọi diễn giải bên trong đã được độc lập chứng minh.
- **Lời khai:** mọi entry `w: "suspect"` (và phần hỏi của điều tra viên) trong 20 topic. Lời nói có thể né tránh/sai; chỉ đối chiếu mới nâng thành kết luận.
- **Suy luận được xác nhận:** đáp án và giải thích bốn deduction; thông điệp narrator/insight của bảy board link là lời giải game, không phải một nguồn chứng cứ mới.
- **Canon ending:** confession, timeline reconstruction, innocent profiles và outcome trong `reveal`. Chỉ hiện sau kết luận gameplay hợp lệ.
- **Chưa xác định độc lập:** nét diễn ngoài lời thoại, cảm xúc ngoài nội dung đã ghi, các lỗ hổng hoặc mâu thuẫn timeline, và chi tiết không có trong hồ sơ. Phase này không bịa phần còn thiếu.

### Sơ đồ vụ án theo dữ liệu hiện có

- **Nạn nhân:** Đỗ Trọng Phúc, chủ nhà thuốc Phúc Thọ. Nhà thuốc, sổ sách và tủ thuốc là quan hệ trung tâm của vụ việc.
- **Nguyễn Thu Mai:** vợ, 62 tuổi; pha trà cho chồng 40 năm; giấu việc biết Bảo biển thủ. Lời khai về trình tự trà/chén, chìa khóa và tiếng “cạch” cần đọc như testimony cho đến khi kiểm tra với evidence.
- **Đỗ Khánh Linh:** con gái, điều dưỡng trưởng; muốn bán mặt tiền để trả nợ cho cha/mở phòng khám; tranh cãi với cha, đem bánh; ngoại phạm ca trực và cuộc gọi được kiểm tra qua log/bảng trực.
- **Trần Quốc Bảo:** con rể, dược sĩ phụ việc; giữ chìa dự phòng từ 2023, làm việc 10 năm; canon reveal xác nhận làm giả hóa đơn, biển thủ 182 triệu để trả nợ đánh bạc, sợ cuộc kiểm kê sáng 15/11 và gây án để trì hoãn/giá họa cho Tuấn.
- **Vũ Minh Tuấn:** đối tác phân phối, chủ nợ 200 triệu; công khai cãi với Phúc. Hóa đơn, ảnh/quán/các lời khai là cơ sở kiểm tra ngoại phạm và hóa đơn giả.
- **Mốc chính theo hồ sơ:** Linh đến 17:40, Tuấn cãi 18:10/rời 18:35, Linh đi 19:05/chấm công 20:02, Bảo khai rời 19:30, Mai pha trà 20:10 và bưng tách 20:14, camera ghi người 20:24–20:31, cuộc gọi Phúc–Linh 20:42, Phúc–Bảo 20:48, tử vong 21:05–21:35, Mai phát hiện 22:05. Timeline entry có điều kiện mở khóa; lời khai và mốc đã corroborate phải giữ đúng nhãn nguồn.

**Điểm cần bảo toàn, không tự “sửa canon”:** một số mô tả nói thời điểm chất độc vào cơ thể khoảng 20:30–20:45, trong khi camera ghi người rời hẻm 20:31 và cuộc gọi triệu chứng lúc 20:42; có câu hỏi suy luận nói độc phải vào trước 20:42. Confession/reconstruction cũng là nguồn canon sau phá án nhưng không xóa khác biệt giữa bằng chứng trực tiếp, lời khai và suy luận. UI mới không thêm timestamp hay giải thích nguyên nhân cho phần chưa khớp.

### Mạng lưới dữ liệu được giữ nguyên

**13 vật chứng:** Khám nghiệm ban đầu; Kết quả xét nghiệm trà; Dấu vân tay trên tách; Kệ tách & chén bà Mai; Sổ quỹ & hai hóa đơn; Giấy ghi kiểm kê 15/11; Tủ độc & nhật ký xuất thuốc; Nhật ký điện thoại; Trích xuất camera hẻm sau; Găng tay & lọ rỗng; Then cửa sổ lỏng & dấu giày; Hóa đơn & ảnh Café Lành; Bảng trực & log điểm danh Linh.

**20 chủ đề (Mai / Linh / Bảo / Tuấn):**
- Mai (5): Bà pha trà tối qua thế nào?; Bà phát hiện thi thể ra sao?; Ai giữ chìa tủ thuốc độc?; Đưa giấy kiểm kê — bà biết chuyện tiền bạc từ khi nào?; Đưa dấu vết cửa sổ — bà có nghe tiếng gì lúc tối?
- Linh (5): Chiều qua cô đến nhà và mang theo gì?; Cô cãi với cha về chuyện gì?; Đưa kết quả xét nghiệm bánh; Cô có bằng chứng ở bệnh viện không?; Cuộc gọi 20:42 của cha cô.
- Bảo (7): Anh làm việc đến mấy giờ tối qua?; Ai giữ chìa tủ thuốc độc?; Đưa giấy kiểm kê — anh sắp bị lộ chuyện tiền; Đưa ảnh camera 20:24 — anh quay lại tiệm; Đưa dấu vân tay trên tách; Đưa găng tay dính bột trắng; Đưa dấu vết cửa sổ — anh từng sửa then này.
- Tuấn (3): Anh cãi với ông Phúc chuyện gì?; Sau 18:35 anh ở đâu?; Đưa hai hóa đơn giả — công ty anh có giao hàng không?

**4 deduction:** cách chất độc được đưa vào; ai có thể lấy thạch tín; ai có mặt trong khoảng gây án; động cơ/kế hoạch.  
**7 board link:** tea-after-pour (Độc ở tách riêng); arsenic-access (Đường lấy thạch tín); time-and-touch (Thời điểm và dấu chạm); entry-route (Lối vào hẻm sau); fraud-deadline (182 triệu và hạn kiểm kê); tuan-alibi (Đối chiếu ngoại phạm Tuấn); linh-alibi (Cuộc gọi và ca trực Linh).  
**Ending chính:** lời thú tội Bảo, dựng lại 11 mốc, giải oan Mai/Linh/Tuấn và outcome đóng cửa tiệm/giữ lại nhà thuốc theo dữ liệu canon.

## Triển khai storytelling / atmosphere

- **Không khí toàn game:** thêm lớp ánh sáng burgundy drift chậm và hạt bụi cực thưa; grain giảm opacity; có nút “Không khí” để tắt lớp ambient. Tất cả đều pointer-events none, được tôn trọng `prefers-reduced-motion`.
- **Nhịp chuyển cảnh:** scene có reveal tối/sáng nhẹ; thẩm vấn trượt ngang tinh tế; board mở như vùng điều tra; suy luận lên nhẹ; cáo buộc/ending có nhịp chậm hơn. Không can thiệp điều hướng/game state.
- **Phản hồi thao tác:** hotspot selected/found, evidence mới, board string và feedback đúng/sai có animation riêng; reduced-motion vô hiệu hóa.
- **Audio:** dùng tài nguyên local vốn có (`music-noir.wav`, `ambience-rain.wav`, `ambience-room.wav`, `sfx-camera/paper/sting/thock/wrong.wav`). AudioEngine đã có explicit-init sau gesture, mute/volume và mix riêng theo scene, thẩm vấn, board, suy luận, cáo buộc, ending. Phase 14 nối scene mix với view state để chuyển vùng âm thanh nhất quán; không tải audio ngoài hoặc tự phát trước gesture.
- **Nhân vật:** chat header có thể mở summary nguyên văn từ hồ sơ, kèm nhãn “Không phải kết luận điều tra”; màu viền phân biệt hồ sơ từng người. Bubble vẫn render nguyên transcript canonical theo speaker/heading. Không viết thêm thoại, không giả lập lời khai mới/typing giả.
- **Vật chứng:** modal tách phần “Ghi chép hồ sơ” khỏi “Ý nghĩa của vật chứng” (ẩn đến khi người chơi mở), hiển thị trạng thái đã lưu và liên hệ đã được cấu hình trong board. Liên hệ chỉ lấy từ `boardConnections`, không thêm quan hệ mới.
- **Ending:** confession và reconstruction có nhịp xuất hiện nhẹ hơn; nội dung/tựa đề/outcome không đổi.

## Files changed in Phase 14

- `src/phase14.css` — atmosphere, phase transitions, cinematic evidence/ending details, reduced motion.
- `src/components/AtmosphereLayer.tsx` — ambient layer có thể tắt.
- `src/components/HeaderControls.tsx` — công tắc hiệu ứng không khí.
- `src/main.tsx` — gắn atmosphere layer, đồng bộ audio scene với state view.
- `src/components/InterrogationPanel.tsx` — mở hồ sơ nhân vật theo summary canon, class profile riêng.
- `src/components/EvidenceModal.tsx` — lớp đọc/ý nghĩa ẩn/liên hệ board đã xác nhận.
- `docs/PHASE14_ATMOSPHERE_NARRATIVE.md` — narrative audit và ghi nhận phase.

## Giới hạn

Không thêm nhạc/foley mới vì các asset local hiện có đã cung cấp soundtrack, mưa/phòng và SFX; không làm thay đổi playtest/save. Không chỉnh `assets/data.js`, dialogue, logic, gates, đáp án, ending hay số lượng dữ liệu. Automated checks không phải browser QA; theo yêu cầu phase này không chạy browser/usability testing.
