import { useRef, useState } from 'react';
import useTilt from '../../hooks/useTilt.js';

// Mỗi ý bên trái ứng với một lớp dữ liệu bên phải
const LAYERS = [
  {
    title: 'Tuyển sinh trực tuyến và quản trị nhà trường tập trung',
    text: 'Số hóa toàn bộ quy trình tiếp nhận hồ sơ đầu cấp, phân tuyến địa bàn minh bạch và đồng bộ dữ liệu liên thông tức thời giữa Phòng GD&ĐT và các trường.',
    place: 'Trường học',
    apps: ['AMS', 'EMS', 'LMS']
  },
  {
    title: 'Văn bằng điện tử tích hợp mã QR xác thực tức thì',
    text: 'Cấp phát, lưu trữ và tra cứu văn bằng chứng chỉ trên trình duyệt web và điện thoại với chữ ký số chuyên dùng của Ban Cơ yếu Chính phủ, loại bỏ hoàn toàn rủi ro giả mạo.',
    place: 'Phòng GD&ĐT',
    apps: ['DMS', 'TMIS', 'CBVC']
  },
  {
    title: 'Theo dõi và chấm điểm chỉ số Chuyển đổi số trực quan',
    text: 'Biểu đồ tiến độ theo thời gian thực giúp lãnh đạo Sở, Phòng và Hiệu trưởng nắm bắt mức độ hoàn thành từng tiêu chí chuyển đổi số chỉ trong một ánh nhìn.',
    place: 'Sở GD&ĐT',
    apps: ['DTI', 'EDIS', 'RMS']
  }
];

// Các gói dữ liệu bay giữa ba lớp
const DOTS = [
  { '--x': '22%', '--y': '70%', '--d': '0s' },
  { '--x': '50%', '--y': '46%', '--d': '.9s' },
  { '--x': '78%', '--y': '76%', '--d': '1.7s' }
];

export default function Ecosystem() {
  const [layer, setLayer] = useState(0);
  const [gap, setGap] = useState(120);
  const stage = useRef(null);
  const stack = useRef(null);
  useTilt(stage, stack, 10);

  return (
    <section className="eco" id="he-sinh-thai">
      <div className="wrap eco-grid">
        <div className="eco-text">
          <h2>Hệ sinh thái phần mềm vận hành liền mạch</h2>
          <p className="lead">Giao diện hiện đại trên máy tính, máy tính bảng và điện thoại, giúp Sở/Phòng GD&amp;ĐT và nhà trường làm việc mọi lúc, mọi nơi.</p>
          <div className="eco-list">
            {LAYERS.map((l, i) => (
              <button key={l.place} aria-pressed={i === layer} onClick={() => setLayer(i)}><b>{l.title}</b><span>{l.text}</span></button>
            ))}
          </div>
        </div>
        <div className="eco-stage" ref={stage}>
          <div className="stack" ref={stack} style={{ '--gap': gap + 'px' }} aria-hidden="true">
            {LAYERS.map((l, i) => (
              <div key={l.place} className={'plane' + (i === layer ? ' on' : '')} style={{ '--i': i }} onClick={() => setLayer(i)}>
                <b>{l.place}</b>{l.apps.map((a) => <i key={a}>{a}</i>)}
              </div>
            ))}
            {DOTS.map((d) => <s key={d['--d']} style={d} />)}
          </div>
          <label className="range">
            Kéo để tách các lớp dữ liệu
            <input type="range" min="20" max="190" value={gap} onChange={(e) => setGap(e.target.value)} />
          </label>
        </div>
      </div>
    </section>
  );
}
