import React, { useEffect } from 'react';

function Toast({ visible, message, type = 'info', onClose }) {
  useEffect(() => {
    if (!visible) return undefined;

    const timer = setTimeout(onClose, 2000);
    return () => clearTimeout(timer);
  }, [visible, onClose]);

  return (
    <div className={`toast ${visible ? 'show' : ''} ${type}`} role="status" aria-live="polite" aria-atomic="true">
      {message}
    </div>
  );
}

export default Toast;
