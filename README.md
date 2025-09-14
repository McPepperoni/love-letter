# 💕 Bộ Sưu Tập Thư Tình

Một dự án Next.js static rendering đẹp đẽ để hiển thị thư tình với timestamp và điều hướng mượt mà.

## Tính Năng

- **Giao Diện Đẹp**: Thiết kế hiện đại, responsive với nền gradient và animation mượt mà
- **Điều Hướng Timeline**: Nhấn vào timestamp để cuộn đến thư cụ thể
- **Thẻ Thư**: Mỗi thư được hiển thị như một thẻ đẹp với màu sắc theo tâm trạng
- **Chế Độ Xem Modal**: Nhấn bất kỳ thư nào để đọc toàn bộ nội dung trong modal
- **Hỗ Trợ Dark Mode**: Chuyển đổi tự động giữa chế độ sáng/tối
- **Static Rendering**: Tối ưu hóa hiệu suất với Next.js static generation

## Cấu Trúc Dự Án

```
src/
├── app/
│   ├── globals.css          # Styles toàn cục với animations
│   ├── layout.tsx           # Layout gốc với metadata
│   └── page.tsx             # Component trang chính
├── components/
│   ├── LetterCard.tsx       # Component thẻ thư riêng lẻ
│   └── TimestampNav.tsx    # Component điều hướng timeline
└── data/
    └── letters.ts           # Cấu trúc dữ liệu thư tình
```

## Bắt Đầu

1. Cài đặt dependencies:

   ```bash
   npm install
   ```

2. Chạy development server:

   ```bash
   npm run dev
   ```

3. Mở [http://localhost:3000](http://localhost:3000) trong trình duyệt

## Tùy Chỉnh

### Thêm Thư Mới

Chỉnh sửa `src/data/letters.ts` để thêm thư tình mới:

```typescript
{
  id: "unique-id",
  date: "YYYY-MM-DD",
  timestamp: Date.now(), // Unix timestamp
  title: "Tiêu Đề Thư",
  content: "Nội dung thư tình đẹp đẽ của bạn...",
  mood: "romantic" // Tùy chọn: nostalgic, romantic, hopeful, intimate, adventurous, dreamy
}
```

### Styling

Dự án sử dụng Tailwind CSS với animations và gradients tùy chỉnh. Các tính năng styling chính:

- Nền gradient và text gradient
- Animations hover mượt mà
- Styling scrollbar tùy chỉnh
- Thiết kế responsive
- Hỗ trợ dark mode

## Công Nghệ Sử Dụng

- **Next.js 15** - React framework với static rendering
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **React Hooks** - State management và effects

## Triển Khai

Dự án này được tối ưu hóa cho triển khai static. Bạn có thể triển khai lên:

- Vercel (khuyến nghị)
- Netlify
- GitHub Pages
- Bất kỳ dịch vụ hosting static nào

```bash
npm run build
```

Các file đã build sẽ ở trong thư mục `out`, sẵn sàng để triển khai.

---

Được tạo ra với 💕 cho người đẹp nhất thế giới
