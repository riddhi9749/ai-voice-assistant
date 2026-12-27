import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useId } from 'react';
import { EASE_OUT } from '@/utils/motion';

export function FAQItem({ question, answer, open, onToggle }) {
  const id = useId();
  const buttonId = `${id}-button`;
  const panelId = `${id}-panel`;

  return (
    <li className="surface rounded-3xl transition-colors hover:border-blue-300 dark:hover:border-blue-700">
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={open ? panelId : undefined}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 rounded-3xl px-5 py-5 text-left text-lg font-semibold leading-snug sm:px-7 sm:text-xl"
        >
          {question}
          <motion.span
            aria-hidden="true"
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.25 }}
            className="shrink-0 text-blue-700 dark:text-blue-300"
          >
            <Plus size={24} />
          </motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: EASE_OUT }}
            className="overflow-hidden"
          >
            <p className="max-w-prose px-5 pb-6 text-gray-600 dark:text-gray-400 sm:px-7">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}
