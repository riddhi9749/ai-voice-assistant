import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { FloatingShapes } from '@/components/common/FloatingShapes';
import { ConversationPreview } from '@/components/Hero/ConversationPreview';
import { SearchBox } from '@/components/Hero/SearchBox';
import { PATHS } from '@/routes/paths';
import { EASE_OUT, fadeUp, staggerContainer } from '@/utils/motion';

export function Hero() {
  return (
    <section className="hero-backdrop relative isolate overflow-hidden pb-20 pt-32 sm:pt-40 lg:pb-28">
      <FloatingShapes />
      <div className="container grid items-center gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="min-w-0">
          <motion.h1 variants={fadeUp} className="text-display">
            Ask for the help you&rsquo;re{' '}
            <span className="bg-gradient-to-r from-blue-700 to-emerald-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-emerald-400">
              entitled to.
            </span>
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-6 max-w-xl text-xl leading-relaxed text-gray-600 dark:text-gray-300">
            Speak or type in English, Hindi or Bengali. Find government schemes that fit your life, check if you qualify,
            and get answers from official documents.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-9 max-w-2xl">
            <SearchBox />
          </motion.div>
          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-3">
            <Button to={PATHS.chat} size="lg">
              Ask a question
              <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Button>
            <Button to={PATHS.schemes} variant="secondary" size="lg">
              Browse schemes
            </Button>
          </motion.div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 36, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.25, ease: EASE_OUT }}
          className="mx-auto w-full min-w-0 max-w-lg lg:max-w-none"
        >
          <ConversationPreview />
        </motion.div>
      </div>
    </section>
  );
}
