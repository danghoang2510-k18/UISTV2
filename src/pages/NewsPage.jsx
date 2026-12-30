import NewsGrid from '../components/NewsGrid.jsx';
import usePageTitle from '../hooks/usePageTitle.js';

export default function NewsPage() {
  usePageTitle('Tin tức STTech');
  return (
    <section className="news">
      <div className="wrap">
        <h1>Tin tức và văn bản mới</h1>
        <p className="lead">Cập nhật văn bản pháp lý mới, thông báo vận hành và tin tức triển khai thực tế của STTech.</p>
        <NewsGrid />
      </div>
    </section>
  );
}
