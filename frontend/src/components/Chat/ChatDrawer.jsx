import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { EASE_OUT } from '@/utils/motion';

export function ChatDrawer({ id, open, onClose, children }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const previousFocus = document.activeElement;
    closeButtonRef.current?.focus();
    const closeOnEscape = (event) => event.key === 'Escape' && onClose();
    const desktop = window.matchMedia('(min-width: 1024px)');
    const closeOnDesktop = (event) => event.matches && onClose();

    window.addEventListener('keydown', closeOnEscape);
    desktop.addEventListener('change', closeOnDesktop);
    return () => {
      window.removeEventListener('keydown', closeOnEscape);
      desktop.removeEventListener('change', closeOnDesktop);
      previousFocus?.focus({ preventScroll: true });
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="absolute inset-0 z-30 lg:hidden">
          <motion.div
            aria-hidden="true"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-gray-950/50"
          />
          <motion.div
            id={id}
            role="dialog"
            aria-modal="true"
            aria-label="Your chats"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.28, ease: EASE_OUT }}
            className="absolute inset-y-0 left-0 flex w-80 max-w-[85%] flex-col bg-white pt-20 dark:bg-gray-900"
          >
            <button
              ref={closeButtonRef}
              type="button"
              aria-label="Close chat history"
              onClick={onClose}
              className="ml-auto mr-4 mt-2 grid h-11 w-11 place-items-center rounded-2xl text-gray-900 transition-colors hover:bg-gray-900/5 dark:text-white dark:hover:bg-white/10"
            >
              <X size={22} aria-hidden="true" />
            </button>
            <div className="min-h-0 flex-1">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
