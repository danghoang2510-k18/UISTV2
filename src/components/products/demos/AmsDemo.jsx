import { useState } from 'react';

const AREAS = ['Khu phố 1', 'Khu phố 2', 'Khu phố 3', 'Khu phố 4'];
const SCHOOLS = {
  'Mầm non': ['Hoa Sen', 'Hoa Mai', 'Hoa Sen', 'Hướng Dương'],
  'Lớp 1': ['Tiểu học A', 'Tiểu học B', 'Tiểu học A', 'Tiểu học C'],
  'Lớp 6': ['THCS A', 'THCS A', 'THCS B', 'THCS B'],
  'Lớp 10': ['THPT A', 'THPT B', 'THPT B', 'THPT A']
};

export default function AmsDemo() {
  const [area, setArea] = useState(0);
  const [grade, setGrade] = useState('Mầm non');
  const left = 12 + ((area * 17 + grade.length * 5) % 60);

  return (
    <>
      <h4>Thử phân tuyến</h4>
      <label>
        Nơi cư trú
        <select value={area} onChange={(e) => setArea(+e.target.value)}>{AREAS.map((a, i) => <option key={a} value={i}>{a}</option>)}</select>
      </label>
      <label>
        Bậc học
        <select value={grade} onChange={(e) => setGrade(e.target.value)}>{Object.keys(SCHOOLS).map((g) => <option key={g}>{g}</option>)}</select>
      </label>
      <div className="out" role="status">Hồ sơ được phân về<b>Trường {SCHOOLS[grade][area]}</b>Còn {left} chỉ tiêu, đúng tuyến</div>
    </>
  );
}
