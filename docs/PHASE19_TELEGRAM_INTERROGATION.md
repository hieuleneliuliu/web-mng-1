# Phase 19 — Trải nghiệm chat thẩm vấn kiểu Telegram Web

## Tóm tắt

Đã thay bố cục cũ của phòng thẩm vấn bằng một ứng dụng nhắn tin nội bộ mang tính chất hồ sơ điều tra: danh sách bốn cuộc trò chuyện, panel hội thoại có header, history cuộn riêng và composer dính đáy panel. Chỉ học cách tổ chức danh sách/search/history/composer từ Telegram Web K; palette và visual language vẫn là noir charcoal/burgundy/ivory của TÁCH TRÀ CUỐI CÙNG. Không dùng logo, màu nhận diện Telegram hay mã nguồn của Telegram.

Nguồn UI tham khảo: `https://web.telegram.org/k/#@zakadeep_bot`. Đã xem repository tham khảo `https://github.com/morethanwords/tweb`; README xác nhận đây là Telegram Web K, source GPLv3. Dùng các pattern giao diện ở mức ý tưởng (conversation list, search, separated history, chat header/composer, responsive navigation); **không sao chép mã nguồn hoặc thêm thư viện**. Giới hạn license của upstream là lý do không port bất kỳ component/code nào.

## Bố cục mới

### Desktop (1440/1280)

- Sidebar trái 300px: bốn nghi phạm, ảnh chân dung Phase 18.2, tên/role, preview lời nhắn cuối hoặc role khi chưa có history, số phần hội thoại đang chờ hoặc tiến độ chủ đề, ô lọc tên/role; conversation đang mở có highlight riêng. Không thêm “online”, read receipt hay unread giả.
- Conversation ở phần diện tích còn lại: header ảnh/tên/role/tiến độ, nút hồ sơ và nút question picker; message history cuộn độc lập; composer nằm cố định ở đáy grid.
- Bubble của người chơi căn phải, tone burgundy-charcoal; bubble nghi phạm căn trái với avatar. Tin biên bản có neutral/dashed style. Tin liên tiếp vẫn giữ từng bubble theo ranh giới entry nguồn; không cắt văn bản bằng dấu câu. Evidence confrontation có thẻ đính kèm thumbnail/tên rồi prompt hiện có.
- Composer là question picker, không phải input tự do giả vờ hiểu ngôn ngữ. Dấu `+` mở attachment picker; nút gợi ý/mũi tên mở danh sách câu hỏi; Enter kích hoạt button khi keyboard focus. Câu hỏi và đối chất chỉ gửi một chủ đề/lượt.
- Panel hồ sơ phải được người chơi mở; ảnh lớn, tên, role, summary hiện có và số chủ đề đã hỏi. Summary không bổ sung suy luận ẩn.

### Tablet/mobile (≤780px)

- Màn đầu là danh sách bốn nghi phạm có search; chọn người sẽ chuyển panel thành conversation; nút mũi tên quay về danh sách. Không thu nhỏ bố cục hai cột thành hai cột hẹp.
- Header chat gọn, history tự cuộn, composer dính cuối panel; panel hồ sơ trượt từ đáy trên mobile.
- Kiểm tra ở 768px chuyển sang conversation/list mode phù hợp, không ép sidebar + chat cạnh nhau.

## Dữ liệu chat và nguyên tắc 1 câu hỏi — 1 phản hồi

- Nguồn chân lý vẫn là `data.suspects[].topics[].responses` và `resolveTopicAttempt`; không chỉnh `assets/data.js`, không viết lại nội dung game.
- `completeTopic` xử lý chủ đề duy nhất, lập tức ghi câu `w:'you'` vào `state.transcripts[suspectId]` và xếp các entry trả lời gốc (suspect/narrator) vào `state.chatQueues[suspectId]`. UI hiện câu hỏi trước; sau nhịp typing ngắn 170ms, `advanceChat(suspectId)` chỉ lấy **một entry tiếp theo** khỏi queue. Phần hội thoại còn lại chỉ hiện khi người chơi bấm “Hỏi tiếp”. Mỗi lần nhấn không tự chạy phần tiếp.
- Nếu queue chưa hết, picker/composer bị chặn; phải hỏi tiếp hết queue của topic trước để không ghi đè hoặc làm mất câu trả lời. `lock` đồng bộ ngăn double click tạo topic thứ hai trong lúc xử lý.
- Cả 20 topic gốc vẫn giữ nguyên; topic thường nằm ở Hỏi chuyện. Confrontation chỉ mở từ topic có `requiresEvidence`, và picker yêu cầu evidence đó đã thu thập. Chủ đề còn khóa vẫn hiện ở picker dưới dạng khóa kèm `lockedHint`, không chạy `completeTopic`, không lộ reply.
- History có id ổn định theo suspect/index/text và lưu trong save gốc; queue cũng persist trong chính state/save hiện có. Chuyển nghi phạm không xóa queue/history; response timer hoàn tất về đúng suspect id; reload không gửi lại message hay tự phát queue tiếp.
- Evidence message gắn `attachmentId` của vật chứng yêu cầu để render thumbnail/name; response được lấy nguyên topic `responses`. Không tạo lời khai mới. Các event/logging/action gameplay hiện hữu vẫn do `createGameplay` quản lý.
- Không thay `SAVE_NAMESPACE='tach-tra-cuoi-cung-v1'`, không thay `tach-tra-playtest-v1`.

## Thành phần / file

- `src/components/InterrogationPanel.tsx`: ứng dụng chat responsive, search/list, active thread, bubble history, question/attachment picker, follow-up, profile drawer.
- `src/game/gameplay.ts`: giữ resolver/flags/grants/confrontation logic; thêm queue response theo entry và `advanceChat` một entry/lần.
- `src/game/state.ts`: bổ sung optional persisted `chatQueues`; old save được normalize với default `{}`, giữ namespace và các field cũ.
- `src/game/selectors.ts`: adapter từ state/transcripts/topic/evidence canon sang message view; không duplicate dialogue data.
- `src/design/phase19-telegram-chat.css`: responsive sidebar/chat/mobile, focus, bubbles, composer, attachment picker, profile drawer, reduced motion.
- `test/game-domain.test.mjs`: regression mới cho sequencing từng entry, lock/dedup, reload/resume queue.

## Keyboard / accessibility

- Các cuộc trò chuyện, search, picker, attach/send/follow-up đều là native input/button; active chat có `aria-current`; question states/lock và attachment có label; history dùng polite live region.
- Profile drawer có `role=dialog`, `aria-modal`, initial focus, Tab containment (close control là vùng focus duy nhất), Escape/click close và trả focus về trigger. Search và picker được duyệt bằng Tab/Enter.
- Không auto-scroll khi người dùng đã cuộn xa khỏi đáy; đổi suspect cuộn đúng conversation riêng đến cuối. Reduced motion tắt animation/transitions.

## Browser QA thực hiện

Vite thật + Chromium/Playwright; test ở viewport 1440, 1280, 768, 390; additional viewport 390×844. Screenshots đã được chụp và mở xem:

- Danh sách desktop/mobile: `docs/phase19-qa/suspect-list-desktop.png`, `suspect-list-mobile.png`.
- Chat từng người: `chat-mai.png`, `chat-linh.png`, `chat-bao.png`, `chat-tuan.png`; một câu hỏi/đúng một reply đầu: `one-question-one-answer.png`; question picker `question-picker-desktop.png`.
- Attachment picker `attachment-picker.png`; đối chất bằng attachment `evidence-confrontation.png`; trạng thái chưa đủ chứng cứ/khóa `attachment-empty.png`.
- Hồ sơ drawer desktop/mobile `profile-drawer.png`, `mobile-profile-drawer.png`.
- Chat mobile 390×844 `mobile-chat-390x844.png`; `chat-empty-768.png` là viewport tablet evidence.

Kết quả hành vi:

1. Bốn row cuộc trò chuyện đúng tên/danh tính; chọn Mai, Linh, Bảo, Tuấn lần lượt cho đúng thread; mỗi lần gửi topic đầu tiên cho ra đúng một player question + một entry trả lời đầu tiên, không sang nhầm suspect. No console/page errors.
2. Topic Mai được đi liên tiếp; UI hiển thị prompt hỏi tiếp cho các entry thực còn trong queue; sau reload count/message/queue giữ nguyên, không tự gửi thêm. Test domain cũng khôi phục queue từ cùng save namespace rồi lần lượt advance từng entry.
3. Gửi câu hỏi nhanh liên tiếp/double-click không duplicate; selector/store khóa topic đã dùng; câu hỏi thứ hai sau khi queue cạn tạo topic mới đúng một lần.
4. Topic có nhiều reply source giữ nguyên segmentation gốc; một lần “Hỏi tiếp” chỉ đưa một entry kế tiếp. Không cắt paragraph.
5. Search “Tuấn” lọc đúng còn một conversation; topic bị khóa hiện nhãn “CHƯA MỞ”, click không tạo message và đưa đúng `lockedHint`.
6. Attachment picker khi có evidence đã thu thập chỉ đưa các confrontation phù hợp (QA thấy 5 option đủ điều kiện của Bảo); chọn một item gắn đúng thumbnail/tên/mốc hỏi và reply từ nguồn. Khi không có evidence, picker hiện mục bị khóa thay vì cho gửi evidence giả.
7. Chuyển qua suspect khác rồi quay lại giữ history độc lập; reload không duplicate. Không fake online status/read receipts.
8. 1440/1280/768/390: `documentElement.scrollWidth` trùng viewport; 4 conversation row; không broken portrait. 390px chat mode có Back, 390×844 composer nằm bên trong chat panel sau khi panel được scroll vào view. Resize mode khớp breakpoint list-first ≤780.
9. Keyboard Enter mở picker/chọn topic; test drawer focus vào nút close, Tab không thoát, Escape đóng và trả focus về đúng trigger.

## Test và giới hạn

- `npx tsc --noEmit`: đạt.
- `npm run build`: đạt.
- `npm test`: 30/30 domain/QA + 1/1 React store đạt.
- `git diff --check`: đạt.

Chưa thử screen reader thực, bàn phím thiết bị thật, network chậm/offline, hoặc thực hiện một lượt trọn vẹn gồm đủ mọi topic/confrontation trên production. Screenshot/bằng chứng là Chromium mô phỏng viewport. Các topic còn khóa được kiểm bằng domain/view và browser picker, không giả mạo tiến trình full game.

Không commit, push, deploy. Không thêm dependency. `assets/data.js` không sửa trong Phase 19; các thay đổi đã có sẵn từ lịch sử workspace trước phase này không bị hoàn nguyên.
