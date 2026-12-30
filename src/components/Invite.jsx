import { Link } from 'react-router-dom';

export default function Invite() {
  return (
    <section className="invite">
      <div className="wrap">
        <h2>Sẵn sàng số hóa quy trình tại đơn vị của bạn?</h2>
        <p>Đặt lịch trình diễn (Demo) trực tiếp cùng đội ngũ chuyên gia STTech, nhận tư vấn lộ trình triển khai và dự toán phù hợp ngân sách.</p>
        <Link className="btn ghost" to="/lien-he">Đăng ký tư vấn và demo</Link>
      </div>
    </section>
  );
}
