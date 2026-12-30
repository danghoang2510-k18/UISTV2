import Icon from '../Icon.jsx';

const FACTS = [
  { text: '5000+ Trường học', icon: 'M12 7V3h4v2.5h-4M4 21V11l8-4 8 4v10M2 21h20M10 21v-5h4v5M7.5 14v.01M16.5 14v.01' },
  { text: '20.000 học sinh và giáo viên', icon: 'M12 4L2 9l10 5 10-5zM6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5M22 9v6' },
  { text: 'UBND 23 khu vực các tỉnh thành miền Nam', icon: 'M12 3l9 5v2H3V8zM6 10v8M10 10v8M14 10v8M18 10v8M4 18h16M3 21h18' },
  { text: 'Sở Nội Vụ', icon: 'M3 5h18v14H3zM8.5 8.5a2 2 0 1 0 0 4a2 2 0 1 0 0-4M5.5 16c.6-1.8 5.4-1.8 6 0M15 10h3M15 14h3' },
  { text: 'Phòng VH-XH', icon: 'M12 12.5C8.5 10.3 7 8.5 7 6.5A2.6 2.6 0 0 1 12 5.2A2.6 2.6 0 0 1 17 6.5C17 8.5 15.5 10.3 12 12.5zM3 15h4l3 2h3.5a1.5 1.5 0 0 1 0 3H10M15 18.5l4-2.2a1.4 1.4 0 0 1 1.4 2.5L14 22H9l-2-1H3' }
];

// Dải chữ chạy: danh sách được lặp 4 lần cho đủ dài, chạy hết nửa dải thì quay về đầu nên nhìn liền mạch.
// Trình đọc màn hình chỉ đọc lần đầu, các lần lặp được ẩn đi.
const COPIES = [0, 1, 2, 3];

export default function Facts() {
  return (
    <section className="facts" aria-label="Đơn vị đồng hành">
      <p>Đồng hành cùng</p>
      <div className="facts-view">
        <div className="facts-track">
          {COPIES.map((n) => (
            <ul key={n} aria-hidden={n > 0}>
              {FACTS.map((f) => <li key={f.text}><span><Icon d={f.icon} /></span>{f.text}</li>)}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
