import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { getLenis } from '../../lib/lenisInstance';

/**
 * Full-size media viewer on the native <dialog> element, which gives a focus
 * trap, Esc-to-close, an inert background page and focus restoration for free.
 * Open/close fades are CSS (opacity/transform only, see .lightbox).
 *
 * Content mounts on first open (nothing loads until it's wanted) and stays
 * mounted so the closing fade isn't cut off; videos are paused on close.
 */
export default function MediaLightbox({ open, onClose, label, children }) {
  const ref = useRef(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setMounted(true);
      dialog.showModal();
      getLenis()?.stop();
      document.documentElement.classList.add('is-modal-open');
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = ref.current;
    const handleClose = () => {
      dialog.querySelectorAll('video').forEach((v) => v.pause());
      getLenis()?.start();
      document.documentElement.classList.remove('is-modal-open');
      onClose();
    };
    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={label}
      data-lenis-prevent
      // Click on the padded area around the media (the "backdrop") closes.
      onClick={(e) => e.target === e.currentTarget && ref.current.close()}
    >
      <div className="lightbox__inner">
        <button
          type="button"
          onClick={() => ref.current.close()}
          aria-label="Close"
          className="absolute -top-12 right-0 grid size-10 place-items-center rounded-full border border-ink-600 bg-ink-900 text-fog-50"
        >
          <X aria-hidden="true" className="size-5" />
        </button>
        {mounted && children}
      </div>
    </dialog>
  );
}
