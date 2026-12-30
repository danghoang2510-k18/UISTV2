import { useLayoutEffect, useRef } from 'react';

// Hộp thoại dùng chung. Đóng bằng nút bên trong, phím Esc hoặc bấm ra nền tối.
export default function Modal({ onClose, children }) {
  const dialog = useRef(null);

  useLayoutEffect(() => {
    const d = dialog.current;
    d.showModal();
    d.scrollTop = 0;
    return () => d.close(); // trình duyệt trả con trỏ bàn phím về nút đã mở hộp thoại
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="dlg-title"
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => { if (e.target === dialog.current) onClose(); }}
    >
      {children}
    </dialog>
  );
}
