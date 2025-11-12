# Tic-Tac-Toe Game - HCMUS 2025

# 23120262 - Tống Dương Thái Hòa

## 🚀 Demo Trực Tiếp

Trải nghiệm ứng dụng trực tiếp tại:
[**Calculator Sum**](https://wad-ia03-sum-calculator-23120262.vercel.app/)

---

## ✨ Tính năng

✅ **Tất cả yêu cầu bài tập đã được hoàn thành:**

1. ✅ Viết lại Board để sử dụng hai vòng lặp tạo các ô vuông thay vì hardcode
2. ✅ Hiển thị vị trí nước đi dưới dạng (hàng, cột) trong danh sách lịch sử
3. ✅ Hiển thị "You are at move #..." thay vì nút bấm cho nước đi hiện tại
4. ✅ Thêm nút bật/tắt để sắp xếp nước đi theo thứ tự tăng/giảm dần
5. ✅ Khi ai đó thắng, highlight các ô chiến thắng (màu xanh lá)
6. ✅ Hiển thị kết quả hòa khi không còn ô trống

## 🚀 Cài đặt và Chạy

### Yêu cầu
- Node.js 18+ 
- npm hoặc yarn

### Cài đặt dependencies

```bash
npm install
```

### Chạy development server

```bash
npm run dev
```

Ứng dụng sẽ chạy tại `http://localhost:5173`

### Build cho production

```bash
npm run build
```

### Preview bản build

```bash
npm run preview
```

## 📁 Cấu trúc dự án

```
src/
├── components/
│   ├── Board.jsx          # Component bàn cờ (Tailwind theme)
│   ├── Square.jsx         # Component ô vuông (Tailwind theme)
│   ├── Game.jsx           # Component game chính (Tailwind theme)
│   └── StarryGame.jsx     # Component game với starry theme
├── utils/
│   └── calculateWinner.js # Logic tính người thắng
├── styles/
│   └── starry.css        # CSS cho starry theme
├── App.jsx               # Component gốc với theme switcher
├── StarryApp.jsx         # Wrapper cho starry theme
├── index.css            # CSS global với Tailwind imports
└── main.jsx             # Entry point
```

## 🎨 Themes

### Modern Theme (Tailwind CSS v4)
- Giao diện sạch sẽ, hiện đại
- Gradient background
- Smooth transitions
- Responsive design

### Starry Theme
- Nền bầu trời sao động
- Hiệu ứng neon cho X và O
- Highlight các ô chiến thắng với hiệu ứng vàng
- Backdrop blur cho game board



## 🛠️ Tech Stack

- **React 19.2.0** - UI Framework
- **Tailwind CSS 4.1.17** - Utility-first CSS framework
- **Vite 7.2.2** - Build tool và dev server
- **@tailwindcss/vite** - Tailwind CSS v4 plugin cho Vite

## 📝 Ghi chú

- Component `Board` sử dụng nested loops để tạo grid 3x3 một cách linh hoạt
- Mọi nước đi đều được lưu vào history với thông tin vị trí (row, col)
- Có thể jump về bất kỳ nước đi nào trong lịch sử
- Danh sách lịch sử có thể sắp xếp theo thứ tự tăng dần hoặc giảm dần
- Khi có người thắng, các ô chiến thắng sẽ được highlight
- Game phát hiện trường hợp hòa khi tất cả ô đã được điền mà không có người thắng