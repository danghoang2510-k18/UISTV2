import { useState } from 'react';

const APPS = ['AMS', 'DMS', 'TMIS', 'CBVC', 'DTI', 'EDIS', 'LMS', 'EBook'];

export default function EmsDemo() {
  const [on, setOn] = useState(false);
  return (
    <>
      <div className="sso">
        {APPS.map((a, i) => <div key={a} className={on ? 'lit' : ''} style={{ transitionDelay: i * 90 + 'ms' }}>{a}</div>)}
      </div>
      <button className="btn" onClick={() => setOn(!on)}>{on ? 'Đăng xuất' : 'Đăng nhập một lần'}</button>
      <span role="status" style={{ display: 'block', marginTop: 14, fontWeight: 500 }}>
        {on ? 'Đã vào cả 8 hệ thống chỉ với một lần đăng nhập' : '8 hệ thống đang khóa'}
      </span>
    </>
  );
}
