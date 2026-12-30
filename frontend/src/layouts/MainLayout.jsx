import { AnimatePresence, motion } from 'framer-motion';
import { Suspense } from 'react';
import { useLocation, useOutlet } from 'react-router-dom';
import { Footer } from '@/components/Footer/Footer';
import { Loading } from '@/components/Loading/Loading';
import { Navbar } from '@/components/Navbar/Navbar';
import { ScrollToTop } from '@/components/ScrollToTop/ScrollToTop';
import { PATHS } from '@/routes/paths';
import { pageTransition } from '@/utils/motion';

function resetScroll() {
  if (!window.location.hash) window.scrollTo({ top: 0, behavior: 'instant' });
}

export function MainLayout() {
  const { pathname } = useLocation();
  const outlet = useOutlet();
  const isFullScreen = pathname === PATHS.chat;

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only z-[60] rounded-xl bg-blue-700 px-4 py-2 font-medium text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="flex-1 overflow-x-clip outline-none">
        <AnimatePresence mode="wait" initial={false} onExitComplete={resetScroll}>
          <motion.div key={pathname} {...pageTransition}>
            <Suspense fallback={<Loading />}>{outlet}</Suspense>
          </motion.div>
        </AnimatePresence>
      </main>
      {!isFullScreen && (
        <>
          <Footer />
          <ScrollToTop />
        </>
      )}
    </div>
  );
}
