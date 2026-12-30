import { motion } from 'framer-motion';

const DOTS = [0, 1, 2];

export function TypingIndicator() {
  return (
    <div className="flex h-8 items-center gap-1.5">
      {DOTS.map((dot) => (
        <motion.span
          key={dot}
          aria-hidden="true"
          animate={{ y: [0, -6, 0], opacity: [0.45, 1, 0.45] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: dot * 0.15, ease: 'easeInOut' }}
          className="h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400"
        />
      ))}
      <span className="sr-only">Writing an answer</span>
    </div>
  );
}
