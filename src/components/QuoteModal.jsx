import { useEffect } from 'react';
import { X } from 'lucide-react';
import QuoteForm from './QuoteForm.jsx';

export default function QuoteModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="quote-title">
        <button type="button" className="modal-close" aria-label="Close" onClick={onClose}>
          <X size={22} />
        </button>
        <h2 id="quote-title">
          Get a <span>Quote</span>
        </h2>
        <p className="modal-sub">Tell us what you need and we’ll get back to you as soon as we can.</p>
        <QuoteForm onDone={onClose} />
      </div>
    </div>
  );
}
