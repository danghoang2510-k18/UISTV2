import { Link } from 'react-router-dom';
import usePageTitle from '../hooks/usePageTitle.js';

export default function NotFoundPage() {
  usePageTitle('Không tìm thấy trang | STTech');
  return (
    <section className="policy">
      <div className="wrap">
        <h1>Không tìm thấy trang này</h1>
        <p className="lead">Địa chỉ có thể bị gõ sai, hoặc trang đã được đổi chỗ. Bạn về trang chủ hoặc xem danh sách sản phẩm nhé.</p>
        <div className="acts" style={{ marginTop: 28 }}>
          <Link className="btn" to="/">Về trang chủ</Link>
          <Link className="btn ghost" to="/san-pham">Xem sản phẩm</Link>
        </div>
      </div>
    </section>
  );
}
