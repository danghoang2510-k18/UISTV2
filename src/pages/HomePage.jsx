import { Link } from 'react-router-dom';
import Hero from '../components/home/Hero.jsx';
import Facts from '../components/home/Facts.jsx';
import ProductFlow from '../components/home/ProductFlow.jsx';
import Ecosystem from '../components/home/Ecosystem.jsx';
import Values from '../components/home/Values.jsx';
import NewsGrid from '../components/NewsGrid.jsx';
import JobList from '../components/JobList.jsx';
import usePageTitle from '../hooks/usePageTitle.js';

export default function HomePage() {
  usePageTitle('Ngôi trường số STTech');
  return (
    <>
      <Hero />
      <Facts />
      <ProductFlow />
      <Ecosystem />
      <Values />
      <section className="news">
        <div className="wrap">
          <div className="head-row"><h2>Tin tức mới nhất</h2><Link className="btn ghost" to="/tin-tuc">Xem tất cả tin tức</Link></div>
          <NewsGrid limit={2} />
        </div>
      </section>
      <section className="jobs">
        <div className="wrap">
          <div className="head-row"><h2>Đang tuyển dụng</h2><Link className="btn ghost" to="/tuyen-dung">Xem tất cả vị trí</Link></div>
          <JobList limit={2} />
        </div>
      </section>
    </>
  );
}
