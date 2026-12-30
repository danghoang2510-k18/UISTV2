import { useEffect } from 'react';

// Nghiêng một phần tử theo vị trí chuột. area: vùng theo dõi chuột, target: phần tử bị nghiêng.
export default function useTilt(area, target, degrees) {
  useEffect(() => {
    const zone = area.current;
    const el = target.current;
    const mouseOk = matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches;
    if (!zone || !el || !mouseOk) return;

    const move = (e) => {
      const r = zone.getBoundingClientRect();
      el.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * degrees * 2 + 'deg');
      el.style.setProperty('--rx', (0.5 - (e.clientY - r.top) / r.height) * degrees * 2 + 'deg');
    };
    const leave = () => {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    };
    zone.addEventListener('pointermove', move);
    zone.addEventListener('pointerleave', leave);
    return () => {
      zone.removeEventListener('pointermove', move);
      zone.removeEventListener('pointerleave', leave);
    };
  }, [area, target, degrees]);
}
