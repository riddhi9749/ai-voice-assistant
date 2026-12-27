import { motion } from 'framer-motion';
import { Mic } from 'lucide-react';
import { cn } from '@/utils/cn';

export function MicButton({ active, onToggle }) {
  return (
    <motion.button
      type="button"
      aria-label="Voice search"
      aria-pressed={active}
      onClick={onToggle}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.92 }}
      className={cn(
        'relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-white transition-colors',
        active ? 'bg-emerald-600' : 'bg-emerald-700 hover:bg-emerald-800 dark:hover:bg-emerald-600',
      )}
    >
      {active && <span aria-hidden="true" className="absolute inset-0 animate-ring rounded-2xl bg-emerald-500" />}
      <Mic size={22} className="relative" aria-hidden="true" />
    </motion.button>
  );
}
