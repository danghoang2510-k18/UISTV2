export const ARROW_LEFT = 'M15 5l-7 7 7 7';
export const ARROW_RIGHT = 'M9 5l7 7-7 7';
export const ARROW_GO = 'M5 12h14M13 6l6 6-6 6';

// Biểu tượng nét vẽ. Kích thước và màu lấy theo CSS của nơi dùng, trừ khi truyền size.
export default function Icon({ d, size }) {
  const own = size && { width: size, height: size, fill: 'none', stroke: 'currentColor', strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' };
  return <svg viewBox="0 0 24 24" aria-hidden="true" {...own}><path d={d} /></svg>;
}
