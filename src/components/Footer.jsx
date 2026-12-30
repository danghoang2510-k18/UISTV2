import { Link } from 'react-router-dom';
import Brand from './Brand.jsx';

export default function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <div>
          <Brand />
          <p><b>Công ty Cổ phần Đầu tư Công nghệ ST</b></p>
          <p>Chuyên phát triển hệ sinh thái phần mềm quản lý giáo dục, nhân sự và chuyển đổi số cho Sở/Phòng GD&amp;ĐT, trường học và cơ quan Nhà nước trên toàn quốc.</p>
          <p>Đạt chuẩn Thông tư Bộ GD&amp;ĐT và An toàn dữ liệu.</p>
        </div>
        <nav aria-label="Điều hướng cuối trang">
          <Link to="/san-pham">Sản phẩm</Link>
          <Link to="/#he-sinh-thai">Hệ sinh thái</Link>
          <Link to="/#ve-sttech">Về STTech</Link>
          <Link to="/tin-tuc">Hoạt động và tin tức</Link>
          <Link to="/tuyen-dung">Tuyển dụng</Link>
          <Link to="/chinh-sach">Chính sách và điều khoản</Link>
          <Link to="/lien-he">Liên hệ</Link>
        </nav>
        <p className="copy">© 2026 Công ty Cổ phần Đầu tư Công nghệ ST (STTech). Bảo lưu mọi quyền.</p>
      </div>
    </footer>
  );
}
