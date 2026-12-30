import { useState } from 'react';

const two = (n) => String(n).padStart(2, '0');
const iso = (d) => `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;

export default function CbvcDemo() {
  const now = new Date();
  const [date, setDate] = useState(() => iso(new Date(now.getFullYear() - 3, now.getMonth() + 1, 15)));
  const [term, setTerm] = useState(36);

  let kind = '';
  let result = 'Chọn ngày nâng bậc gần nhất.';
  if (date) {
    const [y, m, d] = date.split('-').map(Number);
    const due = new Date(y, m - 1 + term, d);
    const days = Math.round((due - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
    kind = days <= 60 ? 'bad' : 'good';
    result = (
      <>
        Đến hạn ngày<b>{due.toLocaleDateString('vi-VN')}</b>
        {days < 0 ? `Đã quá hạn ${-days} ngày` : days <= 60 ? `Sắp đến hạn, còn ${days} ngày` : `Còn ${days} ngày`}
      </>
    );
  }

  return (
    <>
      <h4>Thử cảnh báo nâng bậc lương</h4>
      <label>Ngày nâng bậc gần nhất<input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label>
      <label>
        Thời gian giữ bậc
        <select value={term} onChange={(e) => setTerm(+e.target.value)}><option value={36}>36 tháng</option><option value={24}>24 tháng</option></select>
      </label>
      <div className={'out ' + kind} role="status">{result}</div>
    </>
  );
}
