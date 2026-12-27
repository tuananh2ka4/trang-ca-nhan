# Trang cá nhân & Ứng dụng Quản lý Việc cần làm (To-Do App)

Dự án trang web cá nhân kết hợp ứng dụng quản lý danh sách công việc hằng ngày, được xây dựng trong khuôn khổ **Bài thực hành số 4: Cài đặt và sử dụng phần mềm GitHub**.

## Thông tin tác giả

- **Họ và tên:** Đinh Tuấn Anh
- **Mã số sinh viên:** `22A4802010002`
- **Lớp:** TT1Đ22 — Trường Đại học Công nghiệp Việt Trì
- **Tài khoản GitHub:** [@tuananh2ka4](https://github.com/tuananh2ka4)

## Trang web đã xuất bản (GitHub Pages)

- **Địa chỉ truy cập trực tiếp:** [https://tuananh2ka4.github.io/trang-ca-nhan/](https://tuananh2ka4.github.io/trang-ca-nhan/)
- **Mã nguồn dự án:** [https://github.com/tuananh2ka4/trang-ca-nhan](https://github.com/tuananh2ka4/trang-ca-nhan)
- **Bản phát hành đầu tiên:** [Release v1.0.0](https://github.com/tuananh2ka4/trang-ca-nhan/releases/tag/v1.0.0)

## Các tính năng chính

- Giới thiệu thông tin cá nhân sinh viên rõ ràng, trực quan.
- Thêm công việc mới, đánh dấu hoàn thành (nhấp vào nội dung công việc) và xóa từng công việc.
- Nút **Xóa việc đã xong** giúp dọn nhanh các đầu việc đã hoàn tất.
- Tự động thống kê tiến độ (`Hoàn thành X/Y việc`) và lưu trữ bền vững trên trình duyệt bằng `localStorage`.
- Hỗ trợ chuyển đổi **Chế độ nền tối / nền sáng (Dark Mode)** và ghi nhớ giao diện người dùng.
- Tự động kiểm tra cú pháp JavaScript, đóng gói/nén mã nguồn bằng `esbuild` và triển khai tự động qua **GitHub Actions**.

## Công nghệ sử dụng

- **Giao diện & xử lý phía trình duyệt:** HTML5, CSS3 (CSS Variables, Flexbox), Vanilla JavaScript (`localStorage` API).
- **Đóng gói & tối ưu hóa (Build Tool):** Node.js + [esbuild](https://esbuild.github.io/) (bundle & minify CSS/JS ra thư mục `dist/`).
- **CI/CD & Triển khai:** GitHub Actions (`.github/workflows/pages.yml`) & GitHub Pages.

## Cấu trúc thư mục

```text
trang-ca-nhan/
├── .github/workflows/
│   └── pages.yml        # Workflow tự động kiểm tra cú pháp, build và deploy GitHub Pages
├── src/
│   ├── index.html       # Cấu trúc trang cá nhân và biểu mẫu công việc
│   ├── style.css        # Định dạng giao diện sáng/tối
│   └── app.js           # Xử lý logic danh sách việc cần làm & localStorage
├── build.mjs            # Kịch bản đóng gói và nén mã nguồn bằng esbuild
├── package.json         # Khai báo script build và thư viện phát triển
└── LICENSE              # Giấy phép mã nguồn mở MIT
```

## Hướng dẫn cài đặt và chạy trên máy

Yêu cầu máy tính đã cài đặt **Git** và **Node.js (bản LTS)**.

1. **Sao chép (clone) kho mã nguồn về máy:**
   ```bash
   git clone https://github.com/tuananh2ka4/trang-ca-nhan.git
   cd trang-ca-nhan
   ```

2. **Cài đặt thư viện phụ thuộc:**
   ```bash
   npm install
   ```

3. **Đóng gói và nén mã nguồn ra thư mục `dist/`:**
   ```bash
   npm run build
   ```

4. **Chạy thử:** Mở tệp `dist/index.html` (hoặc `src/index.html`) bằng trình duyệt bất kỳ để trải nghiệm ứng dụng.

## Giấy phép (License)

Dự án được phân phối theo giấy phép **[MIT License](./LICENSE)**.
