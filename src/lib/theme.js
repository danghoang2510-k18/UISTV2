// Giao diện sáng/tối theo giờ Việt Nam: sáng từ 6:00, tối từ 18:00.
// Đổi hai số này thì đổi luôn trong đoạn <script> ở index.html.
export const DAY_START = 6;
export const NIGHT_START = 18;

const VN = 7 * 3600 * 1000; // Việt Nam luôn là UTC+7, nên khách ở nước nào cũng thấy theo giờ Việt Nam
const KEY = 'sttech-theme';
const vnClock = (now) => new Date(now + VN); // đọc bằng các hàm getUTC... sẽ ra giờ Việt Nam

export function themeByClock(now = Date.now()) {
  const hour = vnClock(now).getUTCHours();
  return hour >= DAY_START && hour < NIGHT_START ? 'light' : 'dark';
}

// Thời điểm đổi sáng/tối kế tiếp
export function nextSwitch(now = Date.now()) {
  const d = vnClock(now);
  const hour = d.getUTCHours();
  const next = hour < DAY_START ? DAY_START : hour < NIGHT_START ? NIGHT_START : 24 + DAY_START;
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), next) - VN;
}

// Lựa chọn bấm tay: { theme, until }, hết hạn ở lần đổi sáng/tối kế tiếp.
// Trình duyệt chặn lưu trữ thì bỏ qua, web vẫn chạy theo giờ.
export function loadChoice() {
  try {
    const choice = JSON.parse(localStorage.getItem(KEY));
    return choice?.until > Date.now() ? choice : null;
  } catch {
    return null;
  }
}

export function saveChoice(choice) {
  try {
    if (choice) localStorage.setItem(KEY, JSON.stringify(choice));
    else localStorage.removeItem(KEY);
  } catch { /* không lưu được cũng không sao */ }
}
