import { motion } from 'framer-motion';
import { SUGGESTIONS } from '@/components/Chat/suggestions';
import { fadeUp, staggerContainer } from '@/utils/motion';

export function ChatWelcome({ onSelect }) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="flex min-h-full flex-col justify-center py-8"
    >
      <motion.h1 variants={fadeUp} className="text-title">
        What do you need help with?
      </motion.h1>
      <motion.p variants={fadeUp} className="mt-4 max-w-xl text-lg text-gray-600 dark:text-gray-400">
        Ask about government schemes in English, Hindi or Bengali.
      </motion.p>
      <ul aria-label="Example questions" className="mt-8 grid gap-3 sm:grid-cols-2">
        {SUGGESTIONS.map(({ lang, question }) => (
          <motion.li key={question} variants={fadeUp}>
            <button
              type="button"
              lang={lang}
              onClick={() => onSelect(question)}
              className="surface h-full w-full rounded-2xl px-4 py-3.5 text-left leading-snug text-gray-800 transition-colors hover:border-blue-600 hover:text-blue-800 dark:text-gray-200 dark:hover:border-blue-400 dark:hover:text-white"
            >
              {question}
            </button>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}
