import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { GROUPS, PRODUCTS } from '../../data/products.js';
import Icon, { ARROW_GO, ARROW_LEFT, ARROW_RIGHT } from '../Icon.jsx';

const N = PRODUCTS.length;
const mod = (i) => ((i % N) + N) % N;
const shortest = (d) => (d > N / 2 ? d - N : d); // đi đường ngắn hơn khi quay vòng
const GAP = 0.73; // khoảng cách thẻ kế bên, tính theo bề rộng thẻ

// Vị trí các thẻ đổi 60 lần mỗi giây nên được ghi thẳng vào style qua ref.
// State của React chỉ giữ số thứ tự thẻ đang ở giữa.
function useCoverflow() {
  const flow = useRef(null);
  const track = useRef(null);
  const cards = useRef([]);
  const m = useRef({ pos: 0, goal: 0, raf: 0, drag: null, moved: false }).current;
  const [now, setNow] = useState(0);

  const draw = useCallback(() => {
    const w = cards.current[0].offsetWidth;
    cards.current.forEach((card, i) => {
      const d = shortest(mod(i - m.pos)); // cách thẻ giữa bao xa, âm là bên trái
      const a = Math.abs(d);
      const side = d < 0 ? -1 : 1;
      const near = Math.min(a, 1);
      const far = Math.max(0, a - 1);
      const x = side * (near * GAP + far * 0.34) * w;
      card.style.transform = `translateX(${x.toFixed(1)}px) translateZ(${(-near * 150 - far * 170).toFixed(1)}px) rotateY(${(-side * near * 16).toFixed(2)}deg)`;
      card.style.zIndex = 100 - Math.round(a * 10);
      card.style.opacity = Math.max(0, Math.min(1, (2.7 - a) * 2)).toFixed(2);
      card.style.visibility = a > 2.7 ? 'hidden' : '';
    });
    setNow(mod(Math.round(m.pos)));
  }, [m]);

  const run = useCallback(() => {
    if (m.raf) return;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const step = () => {
      m.raf = 0;
      m.pos += calm ? m.goal - m.pos : (m.goal - m.pos) * 0.14;
      if (Math.abs(m.goal - m.pos) < 0.002) m.pos = m.goal;
      draw();
      if (m.pos !== m.goal) m.raf = requestAnimationFrame(step);
    };
    m.raf = requestAnimationFrame(step);
  }, [m, draw]);

  const by = (n) => { m.goal = Math.round(m.goal) + n; run(); };
  const to = (i) => by(shortest(mod(i - Math.round(m.goal))));

  // useLayoutEffect: khi rời trang thì dừng hẳn trước lúc các thẻ bị gỡ
  useLayoutEffect(() => {
    const box = flow.current;
    let idle;
    // Touchpad lướt ngang. Phải tự gắn vì sự kiện wheel của React không chặn được thao tác Quay lại của trình duyệt.
    const wheel = (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; // lướt dọc vẫn cuộn trang
      e.preventDefault();
      m.pos = m.goal = m.pos + e.deltaX / 420;
      draw();
      clearTimeout(idle);
      idle = setTimeout(() => { m.goal = Math.round(m.pos); run(); }, 110);
    };
    box.addEventListener('wheel', wheel, { passive: false });
    const size = new ResizeObserver(draw);
    size.observe(box);
    draw();
    return () => {
      box.removeEventListener('wheel', wheel);
      size.disconnect();
      clearTimeout(idle);
      cancelAnimationFrame(m.raf);
      m.raf = 0;
    };
  }, [m, draw, run]);

  // Kéo bằng chuột hoặc ngón tay
  function drop() {
    if (!m.drag) return;
    if (m.moved) { m.goal = Math.round(m.pos - m.drag.v * 0.45); run(); } // vung nhanh thì đi thêm
    m.drag = null;
    track.current.classList.remove('drag');
  }
  const dragEvents = {
    onDragStart: (e) => e.preventDefault(),
    onPointerDown: (e) => {
      if (e.button) return;
      m.drag = { x: e.clientX, pos: m.pos, last: e.clientX, t: e.timeStamp, v: 0 };
      m.moved = false;
    },
    onPointerMove: (e) => {
      const d = m.drag;
      if (!d) return;
      const dx = e.clientX - d.x;
      if (!m.moved && Math.abs(dx) > 6) {
        m.moved = true;
        track.current.setPointerCapture(e.pointerId);
        track.current.classList.add('drag');
      }
      if (!m.moved) return;
      d.v = (e.clientX - d.last) / Math.max(1, e.timeStamp - d.t);
      d.last = e.clientX;
      d.t = e.timeStamp;
      m.pos = m.goal = d.pos - dx / (cards.current[0].offsetWidth * GAP);
      draw();
    },
    onPointerUp: drop,
    onPointerCancel: drop,
    // Vừa kéo xong thì không tính là bấm vào thẻ
    onClickCapture: (e) => {
      if (!m.moved) return;
      m.moved = false;
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return { flow, track, cards, now, by, to, dragEvents };
}

export default function ProductFlow() {
  const { flow, track, cards, now, by, to, dragEvents } = useCoverflow();

  function keys(e) {
    if (e.key === 'ArrowRight') by(1);
    else if (e.key === 'ArrowLeft') by(-1);
    else return;
    e.preventDefault();
  }

  return (
    <section className="overview">
      <div className="wrap">
        <h2>Giải pháp số cho Giáo dục và Chính quyền</h2>
        <p className="lead">10+ sản phẩm phần mềm được xây dựng chuyên sâu cho nhu cầu thực tế của các cơ quan nhà nước, trường học và đơn vị giáo dục tại Việt Nam.</p>
      </div>
      <div className="flow" ref={flow} role="group" aria-roledescription="băng chuyền" aria-label="Danh sách sản phẩm" onKeyDown={keys}>
        <div className="flow-track" ref={track} {...dragEvents}>
          {PRODUCTS.map((p, i) => (
            <Link
              key={p.id}
              ref={(el) => { cards.current[i] = el; }}
              className={'fcard' + (i === now ? ' on' : '')}
              to={'/san-pham#' + p.id}
              draggable={false}
              tabIndex={i === now ? 0 : -1}
              aria-hidden={i !== now}
              onClick={(e) => { if (i !== now) { e.preventDefault(); to(i); } }}
            >
              <span className="fcard-top"><small>{p.tag || GROUPS[p.group]}</small><Icon d={p.icon} /></span>
              <h3>{p.code} – {p.name}</h3>
              <p>{p.short}</p>
              <span className="fcard-foot">Xem và dùng thử<Icon d={ARROW_GO} /></span>
            </Link>
          ))}
        </div>
        <div className="flow-nav">
          <button aria-label="Sản phẩm trước" onClick={() => by(-1)}><Icon d={ARROW_LEFT} /></button>
          <div className="flow-dots">
            <span id="flow-dots">
              {PRODUCTS.map((p, i) => <button key={p.id} aria-label={p.name} aria-current={i === now || undefined} onClick={() => to(i)} />)}
            </span>
            <b id="flow-count" role="status">{now + 1} / {N}</b>
          </div>
          <button aria-label="Sản phẩm sau" onClick={() => by(1)}><Icon d={ARROW_RIGHT} /></button>
        </div>
        <p>Kéo ngang hoặc bấm thẻ hai bên để chuyển sản phẩm</p>
      </div>
    </section>
  );
}
