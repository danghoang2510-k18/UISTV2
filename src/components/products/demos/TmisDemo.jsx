import { useState } from 'react';

const STANDARDS = ['Phẩm chất nhà giáo', 'Chuyên môn, nghiệp vụ', 'Môi trường giáo dục', 'Nhà trường, gia đình, xã hội', 'Ngoại ngữ và CNTT'];
const LEVELS = ['Chưa đạt', 'Đạt', 'Khá', 'Tốt'];

export default function TmisDemo() {
  const [marks, setMarks] = useState([3, 2, 2, 3, 1]);
  const average = marks.reduce((a, b) => a + b) / marks.length;
  const result = Math.min(...marks) === 0 ? 0 : Math.min(3, Math.floor(average + 0.4));

  return (
    <>
      <h4>Thử tự đánh giá giáo viên</h4>
      {STANDARDS.map((s, i) => (
        <div className="lv" key={s}>
          {s}
          <div role="group" aria-label={s}>
            {LEVELS.map((l, k) => (
              <button key={l} aria-pressed={marks[i] === k} onClick={() => setMarks(marks.map((m, j) => (j === i ? k : m)))}>{l}</button>
            ))}
          </div>
        </div>
      ))}
      <div className={'out ' + (result ? 'good' : 'bad')} role="status"><b>Xếp loại: {LEVELS[result]}</b>Cách tính rút gọn để minh họa.</div>
    </>
  );
}
