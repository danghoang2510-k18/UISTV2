import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const ToastContext = createContext(() => {});

// Dùng trong component bất kỳ: const toast = useToast(); toast('Đã sao chép.');
export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }) {
  const [message, setMessage] = useState(null);
  const toast = useCallback((text) => setMessage({ text }), []);

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(null), 3500);
    return () => clearTimeout(timer);
  }, [message]);

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div className="toast" role="status" hidden={!message}>{message?.text}</div>
    </ToastContext.Provider>
  );
}
