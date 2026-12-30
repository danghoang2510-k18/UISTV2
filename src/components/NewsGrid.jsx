import { useState } from 'react';
import { ARTICLES } from '../data/articles.js';
import Modal from './Modal.jsx';

const dayNumber = (a) => a.date.split('/').reverse().join(''); // 26/12/2026 thành 20261226 để so sánh

// limit: chỉ hiện từng này tin mới nhất (dùng ở trang chủ). Không truyền thì hiện tất cả.
export default function NewsGrid({ limit }) {
  const [reading, setReading] = useState(null);
  const list = limit
    ? [...ARTICLES].sort((a, b) => dayNumber(b) - dayNumber(a)).slice(0, limit)
    : ARTICLES;

  return (
    <>
      <div className={'news-grid' + (limit ? ' two' : '')}>
        {list.map((a) => (
          <button className="news-card" key={a.title} onClick={() => setReading(a)}>
            <img src={a.img} alt={a.alt} loading="lazy" />
            <span>
              <small>{a.tag}, {a.date}, {a.read}</small>
              <h3>{a.title}</h3>
              <p>{a.lead}</p>
              <u>Đọc chi tiết</u>
            </span>
          </button>
        ))}
      </div>
      {reading && (
        <Modal onClose={() => setReading(null)}>
          <img src={reading.img} alt={reading.alt} />
          <div className="dlg">
            <p className="note">{reading.tag}, {reading.date}. Bài viết minh họa.</p>
            <h2 id="dlg-title">{reading.title}</h2>
            <p><b>{reading.lead}</b></p>
            {reading.body.map((p) => <p key={p}>{p}</p>)}
            <div className="acts"><button className="btn small" onClick={() => setReading(null)}>Đóng bài viết</button></div>
          </div>
        </Modal>
      )}
    </>
  );
}
