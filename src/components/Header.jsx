import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import Brand from './Brand.jsx';
import ThemeButton from './ThemeButton.jsx';

// Thêm trang mới: tạo file trong pages, thêm <Route> trong App.jsx rồi thêm một dòng vào đây
const MENU = [
  { to: '/', label: 'Trang chủ' },
  { to: '/san-pham', label: 'Sản phẩm' },
  { to: '/tin-tuc', label: 'Tin tức' },
  { to: '/tuyen-dung', label: 'Tuyển dụng' },
  { to: '/chinh-sach', label: 'Chính sách' },
  { to: '/lien-he', label: 'Liên hệ', button: true }
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="top">
      <Brand />
      <ThemeButton />
      <button className="menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        {open ? 'Đóng' : 'Menu'}
      </button>
      <nav id="menu" className={open ? 'open' : ''} aria-label="Điều hướng chính">
        {MENU.map((m) => (
          // NavLink tự gắn aria-current="page" khi đang ở trang đó
          <NavLink key={m.to} to={m.to} end className={m.button ? 'btn small' : ''} onClick={() => setOpen(false)}>
            {m.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
