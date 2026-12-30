import { useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

const saved = {}; // vị trí cuộn của từng lần mở trang, để nút Quay lại về đúng chỗ cũ

// React không tải lại trang khi chuyển mục nên phải tự lo việc cuộn:
// có phần #ma-muc thì cuộn tới mục đó, không có thì lên đầu trang.
export default function useScrollToPlace() {
  const { key, pathname, hash } = useLocation();
  const type = useNavigationType();
  const before = useRef(null);
  const place = key + pathname + hash;

  useLayoutEffect(() => {
    history.scrollRestoration = 'manual';
    const save = () => { saved[place] = scrollY; };
    addEventListener('scroll', save, { passive: true });
    return () => removeEventListener('scroll', save);
  }, [place]);

  useLayoutEffect(() => {
    const samePage = before.current === pathname;
    before.current = pathname;
    const behavior = samePage ? 'smooth' : 'instant';

    if (type === 'POP' && saved[place] !== undefined) {
      scrollTo({ top: saved[place], behavior: 'instant' });
      return;
    }
    if (!hash) {
      scrollTo({ top: 0, behavior });
      return;
    }
    let live = true;
    const jump = () => {
      const el = live && document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) el.scrollIntoView({ behavior });
      else if (live && !samePage) scrollTo({ top: 0, behavior });
    };
    jump();
    requestAnimationFrame(jump);
    document.fonts?.ready.then(jump); // phông chữ tải xong làm chiều cao đổi, cuộn lại cho đúng
    return () => { live = false; };
  }, [place, pathname, hash, type]);
}
