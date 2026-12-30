import { Link } from 'react-router-dom';

export default function Brand() {
  return (
    <Link className="brand" to="/">
      <img src="images/logo-sttech.png" alt="" width="337" height="409" />STTech
    </Link>
  );
}
