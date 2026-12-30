import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { PRODUCTS, findProduct } from '../data/products.js';
import { useToast } from '../components/Toast.jsx';
import usePageTitle from '../hooks/usePageTitle.js';
import { isVietnamesePhone } from '../lib/phone.js';

const ADDRESS = 'Khu Công nghệ phần mềm ĐHQG TP.HCM, P. Linh Trung, TP. Thủ Đức, TP. Hồ Chí Minh';
const EMPTY = { name: '', phone: '', org: '', product: '', note: '' };

// Trả về các ô bị sai kèm câu báo lỗi, ví dụ { phone: 'Số chưa đúng...' }
function check(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Vui lòng nhập họ và tên (tối thiểu 2 ký tự).';
  if (!isVietnamesePhone(v.phone)) e.phone = 'Số chưa đúng. Di động có đầu 03, 05, 07, 08, 09 (hoặc +84 thay số 0) và đủ 10 số.';
  if (v.org.trim().length < 2) e.org = 'Vui lòng nhập tên đơn vị hoặc trường học.';
  return e;
}

function ContactForm() {
  const { hash } = useLocation();
  const asked = findProduct(hash.slice(1))?.id || ''; // đi từ nút “Tư vấn AMS” sang thì chọn sẵn AMS
  const form = useRef(null);
  const [values, setValues] = useState({ ...EMPTY, product: asked });
  const [errors, setErrors] = useState({});
  const [sentBy, setSentBy] = useState('');

  useEffect(() => { if (asked) setValues((v) => ({ ...v, product: asked })); }, [asked]);

  // Nối một ô nhập với state: giá trị, cập nhật khi gõ, báo lỗi
  const field = (name) => ({
    name,
    value: values[name],
    onChange: (e) => setValues({ ...values, [name]: e.target.value }),
    'aria-invalid': !!errors[name]
  });

  function submit(e) {
    e.preventDefault();
    const bad = check(values);
    setErrors(bad);
    const first = Object.keys(bad)[0];
    setSentBy(first ? '' : values.name.trim());
    if (first) form.current.elements[first].focus();
    else setValues(EMPTY);
  }

  return (
    <form id="contact-form" ref={form} noValidate onSubmit={submit}>
      <h3>Gửi yêu cầu tư vấn hoặc demo</h3>
      <p className="note">Bản mô phỏng: biểu mẫu chỉ kiểm tra dữ liệu, không gửi thông tin.</p>
      <label>Họ và tên<input {...field('name')} autoComplete="name" placeholder="Nguyễn Văn A" />{errors.name && <em>{errors.name}</em>}</label>
      <label>Số điện thoại<input {...field('phone')} type="tel" autoComplete="tel" placeholder="0912 345 678" />{errors.phone && <em>{errors.phone}</em>}</label>
      <label>Đơn vị, trường học hoặc Phòng GD<input {...field('org')} autoComplete="organization" placeholder="Phòng GD&ĐT TP. Thủ Đức" />{errors.org && <em>{errors.org}</em>}</label>
      <label>
        Sản phẩm quan tâm
        <select {...field('product')}>
          <option value="">Chọn sản phẩm</option>
          {PRODUCTS.map((p) => <option key={p.id} value={p.id}>{p.code}, {p.name}</option>)}
          <option value="all">Tư vấn tổng thể hệ sinh thái</option>
        </select>
      </label>
      <label className="full">Nội dung nhu cầu<textarea {...field('note')} rows="3" placeholder="Quy mô đơn vị hoặc thời gian thuận tiện để STTech trình diễn demo" /></label>
      <button className="btn full">Kiểm tra yêu cầu</button>
      <p className="done full" role="status" hidden={!sentBy}>
        {sentBy && `Cảm ơn ${sentBy}. Thông tin hợp lệ. Đây là bản mô phỏng nên chưa gửi hoặc lưu lại.`}
      </p>
    </form>
  );
}

export default function ContactPage() {
  usePageTitle('Liên hệ STTech');
  const toast = useToast();

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(ADDRESS);
      toast('Đã sao chép địa chỉ.');
    } catch {
      toast('Trình duyệt không cho sao chép. Bạn bôi đen địa chỉ để chép.');
    }
  }

  return (
    <section className="contact">
      <div className="wrap contact-grid">
        <div>
          <h1>Sẵn sàng số hóa quy trình tại đơn vị của bạn?</h1>
          <p className="lead">Đặt lịch trình diễn (Demo) trực tiếp cùng đội ngũ chuyên gia STTech, nhận tư vấn lộ trình triển khai và dự toán phù hợp ngân sách.</p>
          <dl>
            <dt>Hotline</dt><dd><a href="tel:+842873006868">028 7300 6868</a></dd>
            <dt>Email</dt><dd><a href="mailto:contact@sttech.vn">contact@sttech.vn</a></dd>
            <dt>Zalo OA</dt><dd>STTech Hỗ trợ Giáo dục</dd>
            <dt>Văn phòng chính</dt><dd><span>{ADDRESS}</span><button className="link" id="copy" onClick={copyAddress}>Sao chép địa chỉ</button></dd>
          </dl>
          <p>Thuận tiện kết nối với Sở/Phòng GD&amp;ĐT khu vực TP.HCM và các tỉnh phía Nam.</p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
