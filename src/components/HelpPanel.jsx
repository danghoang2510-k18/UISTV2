import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { shortName } from '../data/products.js';
import { searchProduct } from '../lib/searchProduct.js';

const HELLO = { text: 'Bạn cần tư vấn về phần mềm nào? Thử gõ “tuyển sinh” hoặc “văn bằng”.' };

export default function HelpPanel() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([HELLO]);
  const button = useRef(null);
  const input = useRef(null);
  const log = useRef(null);

  useEffect(() => { if (open) input.current.focus(); }, [open]);
  useEffect(() => { log.current.scrollTop = log.current.scrollHeight; }, [messages]);

  function ask(e) {
    e.preventDefault();
    const q = question.trim();
    if (!q) return;
    const product = searchProduct(q);
    const answer = product
      ? { text: product.code + ': ' + product.short, product }
      : { text: 'Chưa tìm thấy sản phẩm phù hợp. Bạn gọi Hotline 028 7300 6868 để được tư vấn.' };
    setMessages([...messages, { text: q, mine: true }, answer]);
    setQuestion('');
  }

  return (
    <>
      <button className="help-btn" ref={button} aria-expanded={open} aria-controls="help" onClick={() => setOpen(!open)}>Hỗ trợ</button>
      <aside className="help" id="help" hidden={!open} aria-label="Hỗ trợ nhanh">
        <div className="help-head">
          <b>Tra cứu sản phẩm</b>
          <button className="link" onClick={() => { setOpen(false); button.current.focus(); }}>Đóng</button>
        </div>
        <div id="help-log" role="log" ref={log}>
          {messages.map((m, i) => (
            <p key={i} className={m.mine ? 'me' : ''}>
              {m.text}
              {m.product && <Link to={'/san-pham#' + m.product.id}> Xem {shortName(m.product)}</Link>}
            </p>
          ))}
        </div>
        <form id="help-form" onSubmit={ask}>
          <input ref={input} value={question} onChange={(e) => setQuestion(e.target.value)} aria-label="Câu hỏi" placeholder="Nhập từ khóa" />
          <button className="btn small">Tra cứu</button>
        </form>
        <p>Hotline <a href="tel:+842873006868">028 7300 6868</a>, Zalo OA “STTech Hỗ trợ Giáo dục”.</p>
      </aside>
    </>
  );
}
