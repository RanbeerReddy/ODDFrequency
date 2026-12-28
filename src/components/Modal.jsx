import { useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

export default function Modal({ onClose, label, labelledBy, sheet = false, children }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return createPortal(
    <dialog ref={ref}
      aria-modal="true"
      className={sheet ? 'mobile-sheet-backdrop' : 'modal-backdrop'}
      aria-label={label} aria-labelledby={labelledBy}
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
      <div className={sheet ? 'mobile-sheet-drawer' : 'modal-content'}>
        {!sheet && (
          <button className="modal-close-btn" onClick={onClose} aria-label="Close details">
            &times;
          </button>
        )}
        {children}
      </div>
    </dialog>,
    document.body
  );
}
