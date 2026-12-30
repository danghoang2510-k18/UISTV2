# Website STTech (React)

React 19, Vite, React Router, Three.js. Cần cài Node.js bản 20.19 trở lên.

```
npm install        cài thư viện, chỉ cần chạy lần đầu
npm run dev        mở web để vừa sửa vừa xem
npm run build      đóng gói ra thư mục dist để đưa lên mạng
npm run preview    xem thử bản đã đóng gói
```

Nếu PowerShell báo "running scripts is disabled", gõ `npm.cmd` thay cho `npm`.

## Muốn sửa gì thì vào đâu

| Muốn sửa | File |
|---|---|
| Nội dung sản phẩm, tin tức, tuyển dụng | `src/data/` |
| Màu sắc, giao diện | `src/styles/style.css`, màu nằm ở đầu file |
| Màu của giao diện tối | khối `:root[data-theme=dark]` ở đầu `src/styles/style.css` |
| Giờ đổi sáng/tối | `src/lib/theme.js` và đoạn `<script>` trong `index.html` |
| Menu | `src/components/Header.jsx` |
| Từng trang | `src/pages/` |
| Các phần của trang chủ | `src/components/home/` |
| Bản dùng thử của từng sản phẩm | `src/components/products/demos/` |
| Cảnh trường học 3D | `src/three/campus.js` |
| Ảnh | `public/images/` |

Thêm trang mới: tạo file trong `src/pages/`, thêm `<Route>` trong `src/App.jsx`, thêm một dòng vào `MENU` trong `Header.jsx`.

Số tin và số vị trí hiện ở trang chủ là `limit` trong `src/pages/HomePage.jsx`.
