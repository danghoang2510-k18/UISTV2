import { useEffect, useRef, useState } from 'react';
import ProductRow from './ProductRow.jsx';

const WAIT = 4500; // mỗi mặt đứng yên bao lâu (mili giây) rồi tự xoay

// Khối xoay 3 mặt EBook, LMS, RMS. Mặt nào quay ra trước thì phần mô tả tương ứng sáng lên.
export default function PrismRow({ product, flip, hidden }) {
  const { subs } = product;
  const [spin, setSpin] = useState({ n: 0, turn: 0 }); // n: số mặt đã xoay (cộng dồn), turn: số lượt, tăng để đếm giờ lại
  const [auto, setAuto] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [over, setOver] = useState(false); // đang rê chuột hoặc chọn bằng bàn phím
  const [seen, setSeen] = useState(false); // đang nằm trong màn hình
  const [away, setAway] = useState(false); // đang ở thẻ trình duyệt khác
  const box = useRef(null);
  const prism = useRef(null);
  const left = useRef(WAIT);
  const startX = useRef(null);

  const now = ((spin.n % 3) + 3) % 3;
  const paused = !auto || over || !seen || away;
  const move = (step) => setSpin((s) => ({ n: s.n + step, turn: s.turn + 1 }));
  const go = (k) => { const d = (k - now + 3) % 3; move(d === 2 ? -1 : d); }; // xoay theo chiều ngắn hơn

  // Sang lượt mới thì đếm lại từ đầu. Effect này phải đứng trước effect hẹn giờ bên dưới.
  useEffect(() => { left.current = WAIT; }, [spin.turn, auto]);
  useEffect(() => {
    if (paused) return;
    const from = performance.now();
    const timer = setTimeout(() => move(1), Math.max(0, left.current));
    return () => {
      clearTimeout(timer);
      left.current -= performance.now() - from; // tạm dừng thì nhớ thời gian còn lại
    };
  }, [paused, spin.turn]);

  useEffect(() => {
    const el = prism.current;
    const watch = new IntersectionObserver((es) => setSeen(es[0].isIntersecting), { threshold: 0.35 });
    watch.observe(box.current);
    const size = new ResizeObserver(() => { // độ sâu của khối phụ thuộc bề rộng
      el.style.setProperty('--z', (el.clientWidth / 2 / Math.tan(Math.PI / 3)).toFixed(1) + 'px');
    });
    size.observe(el);
    const tab = () => setAway(document.hidden);
    document.addEventListener('visibilitychange', tab);
    return () => {
      watch.disconnect();
      size.disconnect();
      document.removeEventListener('visibilitychange', tab);
    };
  }, []);

  const hold = {
    onPointerEnter: (e) => { if (e.pointerType === 'mouse') setOver(true); },
    onPointerLeave: () => setOver(false),
    onFocus: (e) => { if (e.target.matches(':focus-visible')) setOver(true); },
    onBlur: () => setOver(false)
  };

  const extra = (
    <div className="subs" {...hold}>
      {subs.map(([code, name, text], k) => (
        <button key={code} aria-pressed={k === now} onClick={() => go(k)}>
          <b>{code}, {name.toLowerCase().replace('e-learning', 'E-Learning')}</b><span>{text}</span>
        </button>
      ))}
    </div>
  );

  const stage = (
    <div className="bare" ref={box} {...hold}>
      <div
        className="prism-view"
        style={{ touchAction: 'pan-y' }}
        onPointerDown={(e) => { startX.current = e.clientX; e.preventDefault(); }}
        onPointerUp={(e) => {
          const dx = startX.current === null ? 0 : e.clientX - startX.current;
          startX.current = null;
          if (Math.abs(dx) > 40) move(dx < 0 ? 1 : -1);
        }}
      >
        <div className="prism" ref={prism} style={{ '--n': spin.n }}>
          {subs.map(([code, name, , img, alt], k) => (
            <figure className="face" key={code} style={{ '--k': k }}>
              <img src={img} alt={alt} loading="lazy" draggable={false} />
              <figcaption><b>{code}</b>, {name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className={'prism-nav run' + (paused ? ' hold' : '') + (auto ? '' : ' off')} style={{ '--wait': WAIT + 'ms' }}>
        {subs.map(([code], k) => (
          // key đổi theo lượt để vạch đếm giờ chạy lại từ đầu
          <button key={code} aria-pressed={k === now} onClick={() => go(k)}>{code}<i key={spin.turn + String(auto)} /></button>
        ))}
      </div>
      <button className="auto" onClick={() => setAuto(!auto)}>{auto ? 'Dừng tự xoay' : 'Bật tự xoay'}</button>
    </div>
  );

  return <ProductRow product={product} flip={flip} hidden={hidden} extra={extra} stage={stage} />;
}
