# Hồ sơ Dữ liệu Thực tế & Kịch bản Điều phối — CBQL THPT Hà Nội (Ngày 1: Buổi 1 & Buổi 2)

> **Phạm vi:** Tài liệu tham khảo và kịch bản đứng lớp riêng của giảng viên (không phải ấn phẩm do Học viện Quản lý giáo dục ban hành). Thiết kế riêng cho đối tượng **Cán bộ quản lý THPT trên địa bàn TP. Hà Nội**, bao gồm nội dung cốt lõi **Buổi 1 & Buổi 2**, lồng ghép nhẹ nhàng mạch **AI tạo sinh (Ngày 3)** và **Trường học thông minh / Đề án 2026–2030 (Ngày 4)** để học viên thấy rõ bức tranh tổng thể mà không bị quá tải.

---

## 1. Bảng kiểm chứng số liệu & sự việc thực tế tại Hà Nội (2025–2026)

| Chủ đề | Dữ liệu / Sự việc đã kiểm chứng | Nguồn đối chiếu chính thống | Cách dùng trên lớp |
| --- | --- | --- | --- |
| **Quy mô hệ thống THPT Hà Nội** | **124 trường THPT công lập** (gồm chuyên, không chuyên, tự chủ) và khoảng **gần 90 trường THPT ngoài công lập** được giao chỉ tiêu tuyển sinh; khoảng **147.000 HS** tốt nghiệp THCS bước vào tuyển sinh/phân luồng lớp 10 mỗi năm. | Sở GD&ĐT Hà Nội, báo Nhân Dân, VnExpress, VietNamNet (2025–2026) | Slide 03: Tạo bối cảnh quy mô rất lớn của Thủ đô, nhấn mạnh áp lực dữ liệu và hạ tầng cao điểm. |
| **Học bạ số & CSDL ngành Hà Nội** | Từ HK II năm học 2024–2025 (CV 115/BGDĐT-GDTrH), Sở GD&ĐT Hà Nội tập huấn gần 6.000 CBQL/GV và đưa **100% trường THPT Hà Nội** triển khai học bạ số đồng bộ giữa `csdl.hanoi.edu.vn` và `csdl.moet.gov.vn`, gắn định danh dân cư theo chuẩn "Đúng – Đủ – Sạch – Sống". | Sở GD&ĐT Hà Nội (`hanoi.edu.vn`), Hà Nội Mới, SGGP (2025–2026) | Slide 06 (Buổi 1) & Slide 15 (Buổi 2): Case thực chiến về dữ liệu sạch và Ma trận RACI ký số học bạ. |
| **An toàn thông tin & Lừa đảo phụ huynh** | Công an TP. Hà Nội liên tục cảnh báo thủ đoạn giả danh nhà trường/Công an gọi điện cho phụ huynh (đọc đúng họ tên con, tên trường THPT, lớp) báo *"lỗi học bạ điện tử / thiếu hồ sơ thi tốt nghiệp THPT / con đang cấp cứu"* để lừa bấm link lạ hoặc chuyển tiền. | Công an TP. Hà Nội, VTV, Tuổi Trẻ, Thanh Niên, Tiền Phong | Slide 08 & 09 (Buổi 1): Đánh thẳng vào trách nhiệm bảo vệ dữ liệu cá nhân (Luật 91/2025/QH15 hiệu lực 01/01/2026) và quy hoạch 1 kênh phát ngôn chính thức. |
| **Tổ hợp môn lớp 10 (GDPT 2018)** | HS chọn **4/9 môn lựa chọn** cùng 8 môn/hoạt động bắt buộc; thực tế các trường THPT Hà Nội thiết kế **5–8 tổ hợp cố định** phù hợp đội ngũ giáo viên & cơ sở vật chất, chốt khi nhập học và chỉ xem xét chuyển vào cuối năm học. | Sở GD&ĐT Hà Nội, VnExpress, Thư viện Pháp luật (2025–2026) | Slide 10 (Lồng ghép nhẹ Ngày 3): Bài toán tư vấn phụ huynh & thử 1 câu lệnh R-C-T-I-F an toàn (ẩn danh). |
| **Giáo dục AI & Trường học thông minh** | Hà Nội triển khai phân tuyến tuyển sinh bằng bản đồ số GIS/AI, xác thực VNeID và đưa chuyên đề **Giáo dục AI** vào trường phổ thông (lộ trình khoảng **12 tiết/lớp/năm học** theo mô hình phân tầng); mục tiêu nâng hạng CĐS theo **QĐ 4725/QĐ-BGDĐT** hướng tới Mức 3. | Sở GD&ĐT Hà Nội (`hanoi.edu.vn`), Lao Động (2025–2026) | Slide 17 & 19 (Lồng ghép nhẹ Ngày 4): Kết nối sớm sang 4 trụ cột Trường học thông minh và "Mầm Đề án 1 trang 2026–2030". |

---

## 2. Nhịp điều phối 2 buổi (Mỗi buổi 210 phút gồm 15 phút giải lao)

### Buổi 1 (Sáng · 08:00–11:30 · Slide 01–11)
1. **08:00–08:25 (25'):** Mở màn (S01–S04) — Quy mô THPT Hà Nội & 3 "nỗi đau" thực tế của Hiệu trưởng/Phó HT.
2. **08:25–09:20 (55'):** Kiến thức cốt lõi gắn Case Hà Nội (S05–S09) — Chuẩn năng lực số (TT 18/2026 vs TT 02/2025), QĐ 4725, Học bạ số (`csdl.hanoi.edu.vn`), Big Data 5V và Cảnh báo lừa đảo phụ huynh của Công an TP. Hà Nội.
3. **09:20–09:35 (15'):** Giải lao.
4. **09:35–09:50 (15'):** Lồng ghép nhẹ Ngày 3 (S10) — Demo 1 câu lệnh R-C-T-I-F ẩn danh soạn bộ Hỏi–Đáp tư vấn 5–8 tổ hợp môn lớp 10 (cho học viên thấy AI dễ dùng, không hề đáng sợ).
5. **09:50–11:05 (75'):** Thực hành nhóm theo vai trò (S11) — Tự đánh giá 3 tiêu chí yếu nhất theo QĐ 4725 + Thiết kế quy chế "1 kênh chính – 1 đầu mối – 1 khung giờ" chống lừa đảo giả mạo.
6. **11:05–11:30 (25'):** Chia sẻ nhanh 2 trường đại diện (1 công lập nội thành + 1 ngoại thành/ngoài công lập) & chốt sản phẩm P1.

### Buổi 2 (Chiều · 13:30–17:00 · Slide 12–20)
1. **13:30–13:55 (25'):** Khởi động (S12–S13) — Kể lại 1 sáng kiến số từng bị "nguội" ở trường THPT và gọi tên 4 rào cản thật.
2. **13:55–14:50 (55'):** Quản trị thay đổi & RACI (S14–S16) — ADKAR/Kotter cho tình huống ký số Học bạ điện tử; Ma trận RACI (quy tắc 1 chữ A, không đẩy A cho CNTT); Văn hóa số tôn trọng giờ nghỉ của giáo viên.
3. **14:50–15:05 (15'):** Giải lao.
4. **15:05–15:20 (15'):** Lồng ghép nhẹ Ngày 4 (S17) — Góc nhìn Trường THPT Thông minh Mức 3 & lộ trình Giáo dục AI 12 tiết/lớp/năm học (4 trụ cột cân bằng).
5. **15:20–16:35 (75'):** Thực hành (S18–S19) — Lập Ma trận RACI ký số học bạ/tổ hợp môn + Đóng vai đối thoại 3 phút với giáo viên lớn tuổi + Phác thảo "Mầm Đề án 1 trang 2026–2030".
6. **16:35–17:00 (25'):** Tổng kết Ngày 1 (S20) — Chốt 3 việc làm ngay trong tuần sau và kết nối mượt sang Ngày 2.

---

## 3. Lưu ý pháp lý quan trọng khi đứng lớp
- **Bảo vệ dữ liệu cá nhân:** Nhắc rõ **Nghị định 13/2023/NĐ-CP** đã được thay thế từ ngày **01/01/2026** theo **Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15** và **Nghị định 356/2025/NĐ-CP**.
- **Khung năng lực số:** Phân biệt rõ **Thông tư 02/2025/TT-BGDĐT** (cho học sinh) và **Thông tư 18/2026/TT-BGDĐT** (cho giáo viên và CBQL, hiệu lực từ 12/05/2026).
- **Tuyệt đối không dùng tên thật học sinh/giáo viên** khi chiếu ví dụ hoặc demo AI trên lớp.
