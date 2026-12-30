import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS, findProduct, shortName } from '../../data/products.js';
import { useTheme } from '../Theme.jsx';
import Icon, { ARROW_LEFT, ARROW_RIGHT } from '../Icon.jsx';

// Thứ tự từ trái sang phải quanh khuôn viên
const ORDER = ['ams', 'dms', 'cbvc', 'tmis', 'dti', 'edis', 'lms', 'ems'];
const beside = (id, step) => findProduct(ORDER[(ORDER.indexOf(id) + step + ORDER.length) % ORDER.length]);

// Thẻ thông tin của công trình đang xem. step: đi tới từ bên phải (1), bên trái (-1) hay bấm trực tiếp (0)
function ProductCard({ product, step, focusOn, onStep, onHome }) {
  const touch = useRef(null);
  const prev = beside(product.id, -1);
  const next = beside(product.id, 1);
  const img = product.img || product.subs?.[0][3];

  function touchEnd(e) {
    const dx = e.changedTouches[0].clientX - touch.current.x;
    const dy = e.changedTouches[0].clientY - touch.current.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) onStep(dx < 0 ? 1 : -1);
  }

  return (
    <div
      className="hero-prod"
      style={{ '--from': step * 40 + 'px', '--turn': step ? '0deg' : '-50deg' }}
      onTouchStart={(e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
      onTouchEnd={touchEnd}
    >
      {img && <img src={img} alt="" />}
      <p className="where">{product.place}</p>
      <h2>{product.code}, {product.name}</h2>
      <p>{product.short}</p>
      <div className="acts">
        <Link className="btn small" to={'/san-pham#' + product.id}>Thử {shortName(product)}</Link>
        <button className="btn small ghost" onClick={onHome}>Về toàn cảnh</button>
      </div>
      <div className="step">
        <button autoFocus={focusOn === -1} aria-label={'Sản phẩm trước: ' + prev.name} onClick={() => onStep(-1, true)}>
          <Icon d={ARROW_LEFT} size={20} />{shortName(prev)}
        </button>
        <span>{ORDER.indexOf(product.id) + 1} / {ORDER.length}</span>
        <button autoFocus={focusOn === 1} aria-label={'Sản phẩm sau: ' + next.name} onClick={() => onStep(1, true)}>
          {shortName(next)}<Icon d={ARROW_RIGHT} size={20} />
        </button>
      </div>
    </div>
  );
}

export default function Hero() {
  const hero = useRef(null);
  const host = useRef(null);
  const pins = useRef({});
  const campus = useRef(null); // cảnh 3D, xem three/campus.js
  const [view, setView] = useState(null); // { id, step, focusOn }, null là đang ở toàn cảnh
  const { dark: night, toggle: toggleTheme } = useTheme(); // trang tối thì khuôn viên cũng lên đèn
  const [flat, setFlat] = useState(false); // máy không hỗ trợ 3D
  const latest = useRef(null);
  latest.current = { view, night };

  const pick = useCallback((id) => setView({ id, step: 0 }), []);
  const goHome = useCallback(() => setView(null), []);
  const goStep = useCallback((step, byButton) => {
    setView((v) => v && { id: beside(v.id, step).id, step, focusOn: byButton ? step : 0 });
  }, []);

  // Dựng cảnh 3D một lần khi vào trang chủ. import() giúp các trang khác không phải tải Three.js.
  useEffect(() => {
    let left = false;
    import('../../three/campus.js').then(({ createCampus }) => {
      if (left) return;
      campus.current = createCampus({ hero: hero.current, host: host.current, pinOf: { ...pins.current }, onPick: pick, onStep: goStep });
      if (!campus.current) { setFlat(true); return; }
      // Người xem có thể đã bấm trước khi cảnh 3D tải xong
      if (latest.current.view) campus.current.focus(latest.current.view.id);
      campus.current.night(latest.current.night);
    }).catch(() => { if (!left) setFlat(true); });
    return () => {
      left = true;
      campus.current?.destroy();
      campus.current = null;
    };
  }, [pick, goStep]);

  // React đổi state, cảnh 3D chạy theo
  useEffect(() => {
    if (view) campus.current?.focus(view.id);
    else campus.current?.home();
  }, [view]);
  useEffect(() => { campus.current?.night(night); }, [night]);

  useEffect(() => {
    if (!view) return;
    const key = (e) => {
      const busy = document.querySelector('dialog[open]') || /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName);
      if (busy || hero.current.getBoundingClientRect().bottom < 200) return;
      if (e.key === 'Escape') goHome();
      if (e.key === 'ArrowRight') goStep(1);
      if (e.key === 'ArrowLeft') goStep(-1);
    };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, [view, goHome, goStep]);

  return (
    <section className={'hero' + (night ? ' night' : '') + (flat ? ' flat' : '')} ref={hero}>
      <div className="scene" ref={host} aria-hidden="true" />
      <div className="pins" role="group" aria-label="Chọn một công trình để xem sản phẩm">
        {PRODUCTS.map((p) => (
          // Vị trí của nhãn do cảnh 3D tính lại ở từng khung hình
          <button key={p.id} className="pin" ref={(el) => { pins.current[p.id] = el; }} aria-label={shortName(p) + ', ' + p.name} onClick={() => pick(p.id)}>
            <b>{shortName(p)}</b><span>{p.name}</span>
          </button>
        ))}
      </div>
      <div className="hero-side">
        {!view && (
          <div className="hero-copy">
            <h1>Chuyển đổi công nghệ, kiến tạo tương lai</h1>
            <p>STTech tự hào mang đến các giải pháp phần mềm lõi cho Giáo dục, chính quyền số và hệ thống doanh nghiệp Việt.</p>
            <div className="acts">
              <Link className="btn" to="/san-pham">Xem sản phẩm</Link>
              <Link className="btn ghost" to="/lien-he">Tư vấn miễn phí</Link>
            </div>
          </div>
        )}
        <div aria-live="polite">
          {view && <ProductCard key={view.id} product={findProduct(view.id)} step={view.step} focusOn={view.focusOn} onStep={goStep} onHome={goHome} />}
        </div>
      </div>
      <div className="hero-tools">
        <span id="hint">{view ? 'Lướt ngang để qua sản phẩm bên cạnh' : 'Kéo để xoay, bấm vào công trình để khám phá'}</span>
        <button className="btn small ghost" onClick={toggleTheme}>
          {night ? 'Trở lại ban ngày' : 'Bật đèn buổi tối'}
        </button>
      </div>
    </section>
  );
}
