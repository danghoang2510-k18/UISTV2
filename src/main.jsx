import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App.jsx';
import './styles/style.css';

// HashRouter: địa chỉ có dạng .../#/san-pham. Nhờ vậy đưa lên GitHub Pages rồi bấm F5 ở trang con vẫn không bị lỗi 404.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>
);
