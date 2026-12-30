import { useLayoutEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { GROUPS, PRODUCTS, findProduct } from '../data/products.js';
import ProductRow from '../components/products/ProductRow.jsx';
import PrismRow from '../components/products/PrismRow.jsx';
import usePageTitle from '../hooks/usePageTitle.js';

const FILTERS = [['all', 'Tất cả sản phẩm'], ...Object.entries(GROUPS)];

export default function ProductsPage() {
  usePageTitle('Sản phẩm STTech');
  const { hash, key } = useLocation();
  const [group, setGroup] = useState('all');

  // Mở thẳng tới một sản phẩm qua địa chỉ, ví dụ /san-pham#dms, thì bỏ bộ lọc để sản phẩm đó chắc chắn hiện ra
  useLayoutEffect(() => { if (findProduct(hash.slice(1))) setGroup('all'); }, [hash, key]);

  return (
    <section className="products">
      <div className="wrap intro">
        <h1>Phần mềm chuyên biệt cho Giáo dục</h1>
        <p>10+ sản phẩm phần mềm được xây dựng chuyên sâu cho nhu cầu thực tế của các cơ quan nhà nước, trường học và đơn vị giáo dục tại Việt Nam. Mỗi sản phẩm bên dưới có một bản mô phỏng nhỏ để bạn thử ngay.</p>
        <div className="filters" role="group" aria-label="Lọc theo nhóm nghiệp vụ">
          {FILTERS.map(([id, label]) => <button key={id} aria-pressed={id === group} onClick={() => setGroup(id)}>{label}</button>)}
        </div>
        <p className="note">Số liệu và kết quả trong các bản mô phỏng là dữ liệu mẫu.</p>
      </div>
      <div>
        {PRODUCTS.map((p, i) => {
          const Row = p.subs ? PrismRow : ProductRow; // sản phẩm có mục con (EBook, LMS, RMS) dùng khối xoay 3 mặt
          return <Row key={p.id} product={p} flip={i % 2 === 1} hidden={group !== 'all' && p.group !== group} />;
        })}
      </div>
    </section>
  );
}
