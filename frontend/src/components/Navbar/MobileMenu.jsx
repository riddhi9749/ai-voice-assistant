import { motion } from 'framer-motion';
import { Button } from '@/components/common/Button';
import { NAV_LINKS } from '@/components/Navbar/navLinks';
import { NavItem } from '@/components/Navbar/NavItem';
import { useAuth } from '@/hooks/useAuth';
import { PATHS } from '@/routes/paths';
import { EASE_OUT, fadeUp, staggerContainer } from '@/utils/motion';

export function MobileMenu({ id, onNavigate }) {
  const { status, logout } = useAuth();
  const isGuest = status === 'guest';

  const handleLogout = () => {
    onNavigate();
    logout();
  };

  return (
    <motion.nav
      id={id}
      aria-label="Mobile"
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.32, ease: EASE_OUT }}
      className="overflow-hidden lg:hidden"
    >
      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="px-3 pb-4 pt-2">
        <ul>
          {NAV_LINKS.map(({ label, to }) => (
            <motion.li key={to} variants={fadeUp}>
              <NavItem
                to={to}
                onClick={onNavigate}
                className="block rounded-2xl px-4 py-3 text-xl font-medium text-gray-900 transition-colors hover:bg-gray-900/5 dark:text-white dark:hover:bg-white/10"
                activeClassName="bg-blue-600/10 text-blue-800 dark:text-blue-200"
              >
                {label}
              </NavItem>
            </motion.li>
          ))}
        </ul>
        <motion.div variants={fadeUp} className="mt-3 grid grid-cols-2 gap-3">
          <Button to={isGuest ? PATHS.login : PATHS.dashboard} variant="secondary" onClick={onNavigate}>
            {isGuest ? 'Log in' : 'Dashboard'}
          </Button>
          <Button to={PATHS.chat} onClick={onNavigate}>
            Ask a question
          </Button>
          {!isGuest && (
            <Button variant="secondary" onClick={handleLogout} className="col-span-2">
              Log out
            </Button>
          )}
        </motion.div>
      </motion.div>
    </motion.nav>
  );
}
