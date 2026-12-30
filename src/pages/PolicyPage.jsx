import usePageTitle from '../hooks/usePageTitle.js';

const POLICIES = [
  ['Bảo vệ dữ liệu cá nhân theo Nghị định 13/2023/NĐ-CP', 'STTech cam kết bảo vệ thông tin cá nhân của học sinh, phụ huynh, giáo viên và cán bộ theo quy định hiện hành. Bản mẫu này không gửi dữ liệu biểu mẫu đến máy chủ.'],
  ['Mã hóa và hạ tầng lưu trữ tại Việt Nam', 'Chính sách minh họa mô tả dữ liệu truyền qua TLS 1.3, lưu trữ tại trung tâm dữ liệu ở Việt Nam và sao lưu dự phòng hằng ngày.'],
  ['Quyền sở hữu và khai thác dữ liệu của đơn vị', 'Sở/Phòng GD&ĐT và nhà trường giữ quyền sở hữu dữ liệu nghiệp vụ của đơn vị. STTech không chia sẻ hoặc khai thác dữ liệu khách hàng cho mục đích thương mại khác.'],
  ['Cam kết chất lượng dịch vụ (SLA)', 'Thông tin minh họa: mục tiêu độ ổn định hệ thống tối thiểu 99.5% trong năm học cùng kênh hỗ trợ qua Hotline và Zalo OA trong các đợt cao điểm.']
];

export default function PolicyPage() {
  usePageTitle('Chính sách STTech');
  return (
    <section className="policy">
      <div className="wrap policy-grid">
        <div>
          <h1>Chính sách và điều khoản</h1>
          <p className="lead">Cam kết bảo mật dữ liệu giáo dục, an toàn thông tin và quy định sử dụng hệ sinh thái phần mềm STTech.</p>
        </div>
        <div>
          {POLICIES.map(([title, text], i) => (
            <details key={title} open={i === 0}><summary>{title}</summary><p>{text}</p></details>
          ))}
        </div>
      </div>
    </section>
  );
}
