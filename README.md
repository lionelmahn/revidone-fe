# ReviDone Frontend

Giao diện web của ReviDone, hệ thống quản lý công việc cho doanh nghiệp công nghệ, tích hợp AI hỗ trợ đánh giá Pull Request.

API nằm ở repo [revidone-be](https://github.com/lionelmahn/revidone-be).

## Công nghệ

Next.js, React, TypeScript, Tailwind CSS.

## Cách chạy

Cần có Node.js 24 và chạy [revidone-be](https://github.com/lionelmahn/revidone-be) trước.

```powershell
git clone https://github.com/lionelmahn/revidone-fe.git
cd revidone-fe
npm ci
Copy-Item .env.example .env.local
npm run dev
```

Mở http://localhost:3000. Cả ba dòng API, Database, Redis báo "Hoạt động" là đúng.

## Lệnh thường dùng

| Lệnh | Công dụng |
|---|---|
| `npm run dev` | Chạy và tự tải lại khi sửa code |
| `npm run lint` | Kiểm tra lỗi code |
| `npm run build` | Đóng gói |

## Cấu trúc

| Thư mục | Nội dung |
|---|---|
| `src/app` | Các trang |
| `src/components` | Thành phần giao diện dùng lại |
| `src/lib` | Gọi API và hàm dùng chung |
