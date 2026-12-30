import { useEffect, useState } from 'react';

// Hình giống mã QR, chỉ để minh họa
const CELLS = [];
for (let y = 0; y < 21; y++) {
  for (let x = 0; x < 21; x++) {
    const eye = (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
    if (!eye && (x * 5 + y * 3 + x * y) % 7 < 3) CELLS.push([x, y]);
  }
}
const EYES = [[0, 0], [14, 0], [0, 14]];

export default function DmsDemo() {
  const [scan, setScan] = useState(null); // { ok, done, turn }

  useEffect(() => {
    if (!scan || scan.done) return;
    const timer = setTimeout(() => setScan({ ...scan, done: true }), 1500);
    return () => clearTimeout(timer);
  }, [scan]);

  const start = (ok) => setScan({ ok, done: false, turn: (scan?.turn || 0) + 1 });

  let result = 'Chọn một bản để quét.';
  if (scan && !scan.done) result = 'Đang đối chiếu chữ ký số...';
  else if (scan?.ok) result = <><b>Văn bằng hợp lệ</b>Chữ ký số khớp với dữ liệu gốc.</>;
  else if (scan) result = <><b>Không khớp dữ liệu gốc</b>Nội dung đã bị thay đổi sau khi ký.</>;

  return (
    <>
      <h4>Thử xác thực văn bằng</h4>
      <div className={'qr' + (scan ? ' go' : '')}>
        <svg viewBox="0 0 21 21" fill="#0b1f4d" aria-hidden="true">
          {CELLS.map(([x, y]) => <rect key={x + ',' + y} x={x} y={y} width="1.02" height="1.02" />)}
          {EYES.map(([x, y]) => <path key={x + ',' + y} fillRule="evenodd" d={`M${x} ${y}h7v7h-7zm1 1v5h5v-5zm1 1h3v3h-3z`} />)}
        </svg>
        <i key={scan?.turn} />
      </div>
      <div className="pair">
        <button onClick={() => start(true)}>Quét bản gốc</button>
        <button onClick={() => start(false)}>Quét bản bị sửa</button>
      </div>
      <div className={'out' + (scan?.done ? (scan.ok ? ' good' : ' bad') : '')} role="status">{result}</div>
    </>
  );
}
