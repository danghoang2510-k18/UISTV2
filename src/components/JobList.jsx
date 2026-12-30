import { useState } from 'react';
import { JOBS } from '../data/jobs.js';
import { isVietnamesePhone } from '../lib/phone.js';
import Modal from './Modal.jsx';
import { useToast } from './Toast.jsx';

function ApplyForm({ job, onClose }) {
  const toast = useToast();
  const [error, setError] = useState('');

  function submit(e) {
    e.preventDefault();
    const { name, phone, email } = e.target.elements;
    let message = '';
    if (name.value.trim().length < 2) message = 'Vui lòng nhập họ và tên.';
    else if (!isVietnamesePhone(phone.value)) message = 'Số điện thoại chưa đúng, ví dụ đúng: 0912 345 678.';
    else if (!email.value || !email.checkValidity()) message = 'Email chưa đúng.';
    setError(message);
    if (message) return;
    onClose();
    toast('Hồ sơ hợp lệ. Đây là bản mô phỏng nên chưa gửi đi.');
  }

  return (
    <form className="dlg" noValidate onSubmit={submit}>
      <h2 id="dlg-title">Ứng tuyển {job.title}</h2>
      <p className="note">Bản mô phỏng: biểu mẫu chỉ kiểm tra dữ liệu, không gửi thông tin.</p>
      <label>Họ và tên<input name="name" autoComplete="name" /></label>
      <label>Số điện thoại<input name="phone" type="tel" autoComplete="tel" placeholder="0912 345 678" /></label>
      <label>Email<input name="email" type="email" autoComplete="email" placeholder="ban@example.com" /></label>
      <em role="alert" hidden={!error}>{error}</em>
      <div className="acts">
        <button className="btn small">Kiểm tra hồ sơ</button>
        <button type="button" className="btn small ghost" onClick={onClose}>Đóng</button>
      </div>
    </form>
  );
}

// limit: chỉ hiện từng này vị trí đầu (dùng ở trang chủ). Không truyền thì hiện tất cả.
export default function JobList({ limit }) {
  const [applying, setApplying] = useState(null);
  const close = () => setApplying(null);

  return (
    <>
      <div id="job-list">
        {JOBS.slice(0, limit).map((job) => (
          <article className="job" key={job.title}>
            <div><h3>{job.title}</h3><p>{job.text}</p></div>
            <div><b>{job.salary}</b>Toàn thời gian, ITP ĐHQG TP.HCM, Thủ Đức</div>
            <button className="btn ghost" onClick={() => setApplying(job)}>Ứng tuyển</button>
          </article>
        ))}
      </div>
      {applying && <Modal onClose={close}><ApplyForm job={applying} onClose={close} /></Modal>}
    </>
  );
}
