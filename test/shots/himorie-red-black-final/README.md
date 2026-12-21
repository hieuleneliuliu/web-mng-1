# Screenshot QA — HIMORIE Red & Black (chưa chụp trong sandbox)

**Trạng thái:** chưa có screenshot thật. Sandbox agent không có trình duyệt được cài sẵn
và tải chrome-headless-shell bị chặn mạng (`ECONNRESET` tới `googlechromelabs.github.io`).
Không dùng ảnh minh họa/giả lập thay cho screenshot chụp từ trình duyệt thật.

## Danh sách cần chụp (desktop 1366×768 và mobile 390×844)

1. `01-landing.png` — nền nhà thuốc đêm, wordmark HIMORIE, credit CRE/xer0n., nút điều tra.
2. `02-desk-workspace.png` — bàn điều tra/sidebar với thẻ vụ án, mục tiêu, kho vật chứng gom nhóm.
3. `03-scene-wide.png` — hiện trường toàn cảnh với hotspot kín đáo trên ảnh.
4. `04-evidence-inspector.png` — inspector sau khi chọn hotspot (zoom + ảnh cận cảnh).
5. `05-evidence-modal.png` — modal vật chứng ảnh lớn, mã EV, nguồn gốc.
6. `06-suspects.png` — danh sách bốn nghi phạm với chân dung.
7. `07-interrogation.png` — spotlight thẩm vấn + biên bản hội thoại.
8. `08-deduction.png` — bảng suy luận bàn ghim, dây đỏ, chip chứng cứ.
9. `09-accusation.png` — báo cáo kết luận với bằng chứng quyết định và 3 nhóm lựa chọn.
10. `10-ending.png` — kết thúc với lời thú tội và credit HIMORIE × CRE.
11. `11-mobile-landing.png` — landing mobile 390×844 (không tràn ngang).
12. `12-mobile-scene.png` — hiện trường mobile, hotspot dễ chạm, inspector dạng khối dưới.

## Cách chụp khi có trình duyệt

```bash
python3 -m http.server 8000 --bind 0.0.0.0
# Mở http://localhost:8000 bằng Chrome/Edge ở 1366x768, chụp các màn hình trên.
# Mobile: dùng device toolbar 390x844. Đặt file vào thư mục này theo tên ở trên.
```

Kiểm thử logic (full playthrough, nhánh sai, buộc tội sai, restart, cách ly save)
đã chạy đạt bằng jsdom — xem `docs/REDESIGN.md`. Ảnh chụp ở đây phục vụ kiểm tra thị giác.
