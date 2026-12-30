import { PRODUCTS } from '../data/products.js';

// Tìm sản phẩm khớp nhất với câu người dùng gõ, dựa vào mục keys trong data/products.js.
// Trả về null nếu không có sản phẩm nào đủ khớp.
export function searchProduct(question) {
  const words = question.toLowerCase().split(/[\s,.?!]+/).filter(Boolean);
  let best = null;
  let top = 0;
  PRODUCTS.forEach((p) => {
    const keys = p.keys.split(' ');
    let score = 0;
    words.forEach((w, i) => {
      if (keys.includes(w)) score += w === p.id ? 5 : 1;
      if (i && p.keys.includes(words[i - 1] + ' ' + w)) score += 2; // khớp cả cụm hai chữ
    });
    if (score > top) { top = score; best = p; }
  });
  return top > 1 ? best : null;
}
