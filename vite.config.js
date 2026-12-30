import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Đường dẫn tương đối: đặt web ở tên miền riêng hay trong thư mục con (GitHub Pages) đều chạy
  base: './',
  build: { chunkSizeWarningLimit: 600 } // Three.js nặng khoảng 520 kB, đã tách riêng, chỉ trang chủ mới tải
});
