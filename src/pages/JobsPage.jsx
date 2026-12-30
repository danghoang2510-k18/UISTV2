import JobList from '../components/JobList.jsx';
import usePageTitle from '../hooks/usePageTitle.js';

export default function JobsPage() {
  usePageTitle('Tuyển dụng STTech');
  return (
    <section className="jobs">
      <div className="wrap">
        <h1>Tuyển dụng</h1>
        <p className="lead">Cơ hội nghề nghiệp tại STTech, làm việc tại ITP ĐHQG TP.HCM, Thủ Đức.</p>
        <JobList />
      </div>
    </section>
  );
}
