import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { GROUPS } from '../../data/products.js';
import useTilt from '../../hooks/useTilt.js';
import AmsDemo from './demos/AmsDemo.jsx';
import DmsDemo from './demos/DmsDemo.jsx';
import TmisDemo from './demos/TmisDemo.jsx';
import CbvcDemo from './demos/CbvcDemo.jsx';
import DtiDemo from './demos/DtiDemo.jsx';
import EdisDemo from './demos/EdisDemo.jsx';
import EmsDemo from './demos/EmsDemo.jsx';

// Bản dùng thử của từng sản phẩm, khóa là id trong data/products.js
const DEMOS = { ams: AmsDemo, dms: DmsDemo, tmis: TmisDemo, cbvc: CbvcDemo, dti: DtiDemo, edis: EdisDemo, ems: EmsDemo };

// Một hàng sản phẩm: chữ một bên, ảnh và bản dùng thử một bên.
// extra: phần thêm vào cột chữ, stage: nội dung thay cho ảnh và bản dùng thử (PrismRow dùng hai mục này)
export default function ProductRow({ product: p, flip, hidden, extra, stage }) {
  const area = useRef(null);
  const shot = useRef(null);
  useTilt(area, shot, 9);
  const Demo = DEMOS[p.id];

  return (
    <article className={'prod' + (flip ? ' flip' : '')} id={p.id} hidden={hidden}>
      <div className="wrap">
        <div className="prod-text">
          <p className="code">{p.code} <span>{GROUPS[p.group]}</span></p>
          <h3>{p.title}</h3>
          <p>{p.text}</p>
          {p.list && <ul className="ticks">{p.list.map((l) => <li key={l}>{l}</li>)}</ul>}
          {extra}
          {p.stats && <div className="stats">{p.stats.map(([n, label]) => <div key={label}><b>{n}</b><span>{label}</span></div>)}</div>}
          <Link className="btn" to={'/lien-he#' + p.id}>Tư vấn {p.pin ? 'học tập số' : p.code}</Link>
        </div>
        <div className={'stage' + (p.img ? ' duo' : '')} style={{ '--c': p.color }} ref={area}>
          {p.img && <div className="shot" data-tilt ref={shot}><img src={p.img} alt={p.alt} loading="lazy" /></div>}
          {stage || <div className={p.img ? 'demo' : 'bare'}><Demo /></div>}
        </div>
      </div>
    </article>
  );
}
