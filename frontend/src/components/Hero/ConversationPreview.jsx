import { AnimatePresence, motion } from 'framer-motion';
import { FileText, Volume2 } from 'lucide-react';
import { useState } from 'react';
import { Waveform } from '@/components/common/Waveform';
import { CONVERSATIONS } from '@/components/Hero/conversations';
import { cn } from '@/utils/cn';
import { LANGUAGES } from '@/utils/constants';
import { fadeUp, staggerContainer } from '@/utils/motion';

export function ConversationPreview() {
  const [language, setLanguage] = useState('hi');
  const conversation = CONVERSATIONS[language];

  return (
    <div className="glass rounded-4xl p-4 sm:p-5">
      <div role="group" aria-label="Example language" className="grid grid-cols-3 gap-1 rounded-2xl bg-gray-900/5 p-1 dark:bg-white/5">
        {LANGUAGES.map(({ code, nativeLabel }) => {
          const selected = code === language;
          return (
            <button
              key={code}
              type="button"
              lang={code}
              aria-pressed={selected}
              onClick={() => setLanguage(code)}
              className={cn(
                'relative min-h-11 rounded-xl px-2 font-semibold leading-none transition-colors',
                selected ? 'text-blue-800 dark:text-white' : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white',
              )}
            >
              {selected && (
                <motion.span
                  layoutId="conversation-language"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-xl bg-white shadow-sm dark:bg-gray-700"
                />
              )}
              <span className="relative">{nativeLabel}</span>
            </button>
          );
        })}
      </div>

      <div className="grid">
        <AnimatePresence initial={false}>
          <motion.div
            key={language}
            lang={language}
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
            className="col-start-1 row-start-1 flex min-h-[21rem] flex-col gap-3 pt-5"
          >
            <motion.p
              variants={fadeUp}
              className="ml-auto max-w-[85%] rounded-3xl rounded-br-lg bg-blue-700 px-5 py-3.5 leading-snug text-white dark:bg-blue-600"
            >
              {conversation.question}
            </motion.p>
            <motion.div
              variants={fadeUp}
              className="max-w-[92%] rounded-3xl rounded-bl-lg bg-white px-5 py-4 text-gray-800 shadow-sm dark:bg-gray-800 dark:text-gray-100"
            >
              <p className="leading-normal">{conversation.answer}</p>
              <p className="mt-3 flex items-center gap-2 text-base leading-snug text-emerald-800 dark:text-emerald-300">
                <FileText size={17} className="shrink-0" aria-hidden="true" />
                {conversation.source}
              </p>
            </motion.div>
            <motion.div
              variants={fadeUp}
              className="mt-auto flex items-center gap-3 rounded-2xl bg-emerald-700 px-4 py-3 font-medium text-white"
            >
              <Volume2 size={20} className="shrink-0" aria-hidden="true" />
              <span className="leading-none">{conversation.listen}</span>
              <Waveform className="ml-auto h-6" />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
