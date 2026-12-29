import { AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/common/Button';
import { Logo } from '@/components/common/Logo';
import { MobileMenu } from '@/components/Navbar/MobileMenu';
import { NAV_LINKS } from '@/components/Navbar/navLinks';
import { NavItem } from '@/components/Navbar/NavItem';
import { ThemeToggle } from '@/components/Navbar/ThemeToggle';
import { useAuth } from '@/hooks/useAuth';
import { useScrolled } from '@/hooks/useScrolled';
import { PATHS } from '@/routes/paths';
import { cn } from '@/utils/cn';

const MENU_ID = 'mobile-menu';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const scrolled = useScrolled();
  const { status, logout } = useAuth();
  const isGuest = status === 'guest';
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    const desktop = window.matchMedia('(min-width: 1024px)');
    const closeOnDesktop = (event) => event.matches && setMenuOpen(false);

    window.addEventListener('keydown', closeOnEscape);
    desktop.addEventListener('change', closeOnDesktop);
    return () => {
      window.removeEventListener('keydown', closeOnEscape);
      desktop.removeEventListener('change', closeOnDesktop);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 h-0">
      <div className="container pt-3">
        <div
          className={cn(
            'rounded-3xl border transition-[background-color,border-color,box-shadow] duration-300',
            scrolled || menuOpen
              ? 'border-white/70 bg-white/85 shadow-glass backdrop-blur-xl dark:border-white/10 dark:bg-gray-900/85 dark:shadow-glass-dark'
              : 'border-transparent',
          )}
        >
          <div className="flex h-16 items-center justify-between gap-4 pl-3 pr-2.5 sm:pl-4">
            <Logo onClick={closeMenu} />

            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {NAV_LINKS.map(({ label, to }) => (
                  <li key={to}>
                    <NavItem
                      to={to}
                      className="block rounded-xl px-4 py-2 font-medium text-gray-700 transition-colors hover:bg-gray-900/5 hover:text-gray-950 dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-white"
                      activeClassName="text-blue-800 dark:text-blue-300"
                    >
                      {label}
                    </NavItem>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-1.5">
              <ThemeToggle />
              <NavItem
                to={isGuest ? PATHS.login : PATHS.dashboard}
                className="hidden rounded-xl px-4 py-2 font-medium text-gray-700 transition-colors hover:bg-gray-900/5 hover:text-gray-950 dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-white lg:block"
                activeClassName="text-blue-800 dark:text-blue-300"
              >
                {isGuest ? 'Log in' : 'Dashboard'}
              </NavItem>
              {!isGuest && (
                <button
                  type="button"
                  onClick={logout}
                  className="hidden rounded-xl px-4 py-2 font-medium text-gray-700 transition-colors hover:bg-gray-900/5 hover:text-gray-950 dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-white lg:block"
                >
                  Log out
                </button>
              )}
              <Button to={PATHS.chat} className="hidden lg:inline-flex">
                Ask a question
              </Button>
              <button
                ref={menuButtonRef}
                type="button"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
                aria-controls={MENU_ID}
                onClick={() => setMenuOpen((open) => !open)}
                className="grid h-11 w-11 place-items-center rounded-2xl text-gray-900 transition-colors hover:bg-gray-900/5 dark:text-white dark:hover:bg-white/10 lg:hidden"
              >
                {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
              </button>
            </div>
          </div>
          <AnimatePresence>{menuOpen && <MobileMenu id={MENU_ID} onNavigate={closeMenu} />}</AnimatePresence>
        </div>
      </div>
    </header>
  );
}
