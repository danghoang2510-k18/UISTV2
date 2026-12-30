import { createContext, useContext, useEffect, useLayoutEffect, useState } from 'react';
import { loadChoice, nextSwitch, saveChoice, themeByClock } from '../lib/theme.js';

const ThemeContext = createContext({ dark: false, byClock: true, toggle: () => {} });

// Dùng trong component bất kỳ: const { dark, toggle } = useTheme();
export const useTheme = () => useContext(ThemeContext);

export function ThemeProvider({ children }) {
  const [now, setNow] = useState(() => Date.now());
  const [choice, setChoice] = useState(loadChoice);

  const byClock = !(choice && now < choice.until); // không bấm tay, hoặc lựa chọn bấm tay đã hết hạn
  const theme = byClock ? themeByClock(now) : choice.theme;

  // Xem lại đồng hồ mỗi 20 giây, và ngay khi quay lại thẻ này (máy vừa mở lên từ chế độ ngủ chẳng hạn)
  useEffect(() => {
    const look = () => setNow(Date.now());
    const timer = setInterval(look, 20000);
    document.addEventListener('visibilitychange', look);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', look);
    };
  }, []);

  // CSS đổi màu theo thuộc tính này, xem đầu file style.css
  useLayoutEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);

  function toggle() {
    const time = Date.now();
    const wanted = theme === 'dark' ? 'light' : 'dark';
    // Bấm về đúng trạng thái theo giờ thì bỏ lựa chọn, để đồng hồ lo tiếp
    const next = wanted === themeByClock(time) ? null : { theme: wanted, until: nextSwitch(time) };
    setNow(time);
    setChoice(next);
    saveChoice(next);
  }

  return <ThemeContext.Provider value={{ dark: theme === 'dark', byClock, toggle }}>{children}</ThemeContext.Provider>;
}
