import { useEffect } from 'react';

// Đổi chữ trên thẻ trình duyệt theo từng trang
export default function usePageTitle(title) {
  useEffect(() => { document.title = title; }, [title]);
}
