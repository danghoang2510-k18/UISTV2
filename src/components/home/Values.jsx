import { useRef } from 'react';
import useTilt from '../../hooks/useTilt.js';

const VALUES = [
  {
    title: 'Sáng tạo',
    text: 'Đưa ra những ý tưởng đột phá và ứng dụng công nghệ mới nhất để mang lại giá trị tốt nhất cho khách hàng trên lộ trình chuyển đổi số.',
    icon: (
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="50" r="32" fill="#2fd6f5"/>
        <path d="M60 18a32 32 0 0 1 0 64z" fill="#12b5ee"/>
        <rect x="47" y="80" width="26" height="8" rx="4" fill="#0b1f4d"/>
        <rect x="50" y="91" width="20" height="8" rx="4" fill="#0b1f4d"/>
        <path d="M50 52l10 10 10-10M60 62v18" fill="none" stroke="#0b1f4d" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 50h10M98 50h10M24 16l7 7M96 16l-7 7" stroke="#0b5cff" strokeWidth="5" strokeLinecap="round"/>
      </svg>
    )
  },
  {
    title: 'Chuyên nghiệp',
    text: 'Các dự án được giám sát toàn diện bởi hệ thống phần mềm chuyên dụng, đảm bảo tối ưu hóa cả về nguồn lực, thời gian và chất lượng đầu ra.',
    icon: (
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <rect x="26" y="20" width="68" height="86" rx="8" fill="#0b5cff"/>
        <path d="M60 20h26a8 8 0 0 1 8 8v70a8 8 0 0 1-8 8H60z" fill="#0847cc"/>
        <rect x="34" y="32" width="52" height="66" rx="3" fill="#fff"/>
        <rect x="44" y="12" width="32" height="16" rx="6" fill="#2fd6f5"/>
        <path d="M41 48l4 4 7-8M41 65l4 4 7-8M41 82l4 4 7-8" fill="none" stroke="#19b5e8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M59 49h20M59 66h20M59 83h14" stroke="#b9c5de" strokeWidth="5" strokeLinecap="round"/>
      </svg>
    )
  },
  {
    title: 'Đào tạo liên tục',
    text: 'Cán bộ và chuyên gia kỹ thuật không ngừng nâng cao nghiệp vụ, tham gia các khóa huấn luyện tiêu chuẩn quốc tế uy tín.',
    icon: (
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <path d="M30 60v22c0 8 60 8 60 0V60L60 74z" fill="#0847cc"/>
        <path d="M60 24l52 24-52 24L8 48z" fill="#0b1f4d"/>
        <path d="M60 24l52 24-52 24z" fill="#1b3472"/>
        <path d="M60 48l42 8v24" fill="none" stroke="#2fd6f5" strokeWidth="4" strokeLinecap="round"/>
        <path d="M96 78h12l3 22H93z" fill="#0b5cff"/>
      </svg>
    )
  },
  {
    title: 'Nguồn nhân lực',
    text: 'Sở hữu đội ngũ quản lý điều hành xuất chúng và chuyên gia tận tâm, hiện đại hóa vận hành tại hàng loạt cơ quan phía Nam.',
    icon: (
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="28" cy="50" r="13" fill="#f3b48a"/>
        <path d="M8 100c0-24 8-34 20-34s20 10 20 34z" fill="#19b5e8"/>
        <circle cx="92" cy="50" r="13" fill="#f3b48a"/>
        <path d="M72 100c0-24 8-34 20-34s20 10 20 34z" fill="#7cc8ff"/>
        <circle cx="60" cy="38" r="16" fill="#ffd0a8"/>
        <path d="M34 106c0-34 10-48 26-48s26 14 26 48z" fill="#0b5cff"/>
        <path d="M53 58l7 10 7-10-7 40z" fill="#fff"/>
      </svg>
    )
  }
];

function ValueCard({ title, text, icon }) {
  const card = useRef(null);
  useTilt(card, card, 9);
  return (
    <article ref={card} data-tilt>
      {icon}
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

export default function Values() {
  return (
    <section className="about" id="ve-sttech">
      <div className="wrap">
        <div className="about-head">
          <h2>Khẳng định tầm vóc</h2>
          <p>
            STTech tập trung vào ứng dụng công nghệ thông tin hiện đại vào quản lý giáo dục và chính phủ số, phù hợp với
            chiến lược phát triển của Việt Nam.
          </p>
        </div>
        <div className="values">
          {VALUES.map((v) => <ValueCard key={v.title} {...v} />)}
        </div>
      </div>
    </section>
  );
}
