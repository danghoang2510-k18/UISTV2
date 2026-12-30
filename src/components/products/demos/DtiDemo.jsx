import { useState } from 'react';

const NAMES = ['Quản trị số', 'Dạy và học số', 'Hạ tầng', 'Dữ liệu', 'Nhân lực', 'An toàn thông tin'];

// Đỉnh thứ i của hình lục giác bán kính r
function point(i, r) {
  const a = -Math.PI / 2 + (i * Math.PI) / 3;
  return (Math.cos(a) * r).toFixed(1) + ',' + (Math.sin(a) * r).toFixed(1);
}
const hexagon = (r) => NAMES.map((_, i) => point(i, r)).join(' ');

export default function DtiDemo() {
  const [marks, setMarks] = useState([94, 88, 62, 71, 55, 66]);
  const average = Math.round(marks.reduce((a, b) => a + b) / marks.length);

  return (
    <div className="dti">
      <div>
        <svg viewBox="-130 -130 260 260" role="img" aria-label={`Biểu đồ điểm sáu tiêu chí, trung bình ${average}`}>
          {[120, 90, 60].map((r) => <polygon key={r} points={hexagon(r)} fill="none" stroke="#5a71ad" strokeWidth="1.5" />)}
          <polygon points={marks.map((m, i) => point(i, 38 + m * 0.82)).join(' ')} fill="#2fd6f5" fillOpacity=".85" stroke="#2fd6f5" strokeWidth="3" strokeLinejoin="round" />
          <circle r="38" fill="#0b1f4d" />
          <text textAnchor="middle" y="11" fill="#fff" fontSize="32" fontWeight="800">{average}</text>
        </svg>
      </div>
      <div>
        <h4 style={{ fontSize: 20, margin: '0 0 12px' }}>Kéo để chấm thử sáu tiêu chí</h4>
        {NAMES.map((n, i) => (
          <label key={n}>
            {n}<output>{marks[i]}</output>
            <input type="range" min="0" max="100" value={marks[i]} onChange={(e) => setMarks(marks.map((m, k) => (k === i ? +e.target.value : m)))} />
          </label>
        ))}
        <p className="note">Tên tiêu chí và điểm là ví dụ.</p>
      </div>
    </div>
  );
}
