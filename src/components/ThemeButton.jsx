import Icon from './Icon.jsx';
import { useTheme } from './Theme.jsx';

const SUN = 'M12 7.5a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0-9M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M19 5l-1.4 1.4M6.4 17.6L5 19';
const MOON = 'M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z';

// Nút sáng/tối trên menu. Biểu tượng cho biết bấm vào sẽ sang chế độ nào.
export default function ThemeButton() {
  const { dark, byClock, toggle } = useTheme();
  const label = dark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối';
  const note = byClock ? 'Đang tự đổi theo giờ Việt Nam' : 'Đang theo lựa chọn của bạn, tự đổi lại vào mốc 6:00 hoặc 18:00 kế tiếp';
  return (
    <button className="theme-btn" aria-label={label} title={label + '. ' + note + '.'} onClick={toggle}>
      <Icon d={dark ? SUN : MOON} />
    </button>
  );
}
