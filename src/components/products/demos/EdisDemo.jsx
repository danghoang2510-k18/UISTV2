import { useState } from 'react';

const TEXT = 'Biên bản họp hội đồng trường. Nội dung: thống nhất kế hoạch tuyển sinh, phân công giáo viên chủ nhiệm và rà soát hồ sơ học sinh. Hồ sơ lưu tại văn phòng nhà trường.';

// Tô sáng mọi chỗ có chứa từ khóa, không phân biệt hoa thường
function highlight(text, word) {
  if (!word) return text;
  const safe = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return text.split(new RegExp(`(${safe})`, 'gi')).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part));
}

export default function EdisDemo() {
  const [scanned, setScanned] = useState(55);
  const [word, setWord] = useState('hồ sơ');

  return (
    <>
      <h4>Thử số hóa một trang giấy</h4>
      <div className="doc" style={{ '--cut': 100 - scanned + '%' }}>
        <div className="paper">{TEXT}</div>
        <div className="digi">{highlight(TEXT, word.trim())}</div>
        <div className="bar" />
      </div>
      <label style={{ margin: '8px 0' }}>Kéo để quét<input type="range" min="0" max="100" value={scanned} onChange={(e) => setScanned(e.target.value)} /></label>
      <label style={{ margin: 0 }}>Tìm toàn văn<input value={word} onChange={(e) => setWord(e.target.value)} /></label>
    </>
  );
}
