# Kỳ Đạo — Học viện & Trắc nghiệm Cờ Vua (Dự án chuẩn MindX JSA)

Website học tập và trắc nghiệm Cờ Vua xây dựng bằng **HTML5, CSS3 (CSS Grid 8×8), Bootstrap 5.3, JavaScript ES6 thuần, Public API 0-Key và LocalStorage**, bám sát lộ trình khóa **MindX Web Developer Advance (JSA)**.

## Tính năng chính
- **Đăng nhập (`login.html`) & Đăng ký (`signup.html`)**: Xác thực đầy đủ bằng Bootstrap 5 Validation, băm mật khẩu cục bộ, lưu tài khoản & phiên đăng nhập bằng `localStorage` / `sessionStorage`. Kèm tài khoản thử nhanh (`demo@kydao.vn` / `123456`).
- **Trắc nghiệm 20 câu hỏi theo 4 chuyên mục**:
  - **Thế cờ & Chiến thuật (6 câu)**: Hiển thị trực tiếp bàn cờ SVG 8×8 từ chuỗi FEN chuẩn (Chiếu hết Học giả, Chiếu hết hàng cuối, Royal Fork, Chiếu hết nghẹt, Opera Game 1858, Fool's Mate).
  - **Khai cuộc (5 câu)**: Khai cuộc Ý, Phòng thủ Sicilia, Ruy Lopez, Gambit Hậu, Phòng thủ Pháp.
  - **Năm ra đời & Lịch sử (5 câu)**: Chaturanga (~550–600 SCN), Shatranj & "Shah Mat", Cách mạng quân Hậu cuối thế kỷ XV, Wilhelm Steinitz (1886), FIDE (20/07/1924).
  - **Sự thật thú vị (4 câu)**: Số Shannon ($10^{120}$), Ván đấu 269 nước (1989), Bàn cờ gập thế kỷ XII, Deep Blue vs. Kasparov (1997).
- **Thư viện 6 Khai cuộc + Trang chi tiết (`detail.html?id=...`)**: Tìm kiếm/lọc realtime (`.filter()` + `.includes()`), đọc tham số bằng `URLSearchParams`, xem mô phỏng từng nước đi, lưu yêu thích và sổ tay ghi chú vào `localStorage`.
- **Góc Đại kiện tướng Thế giới**: Gọi trực tiếp **Chess.com Public API** (0-Key) bằng `fetch()` + `async/await` + `try/catch` kèm Loading Skeleton và dữ liệu dự phòng.
- **Responsive toàn diện**: Tương thích mượt mà từ điện thoại (360px), máy tính bảng đến màn hình lớn.

## Triển khai trực tiếp lên Vercel
Dự án là web tĩnh thuần (không cần bước build), chạy online ngay lập tức:
1. **Cách 1 (Vercel Web / GitHub)**: Đẩy thư mục `ky-dao-chess-jsa` lên GitHub → Vào [vercel.com/new](https://vercel.com/new) → Import repo → Bấm **Deploy** (Framework Preset: `Other`, Build Command: để trống, Output Directory: `.`).
2. **Cách 2 (Vercel CLI)**:
   ```bash
   cd D:\Workspace\ky-dao-chess-jsa
   npx vercel --prod
   ```
