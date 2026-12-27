import { ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Logo } from '@/components/common/Logo';
import { FOOTER_GROUPS } from '@/components/Footer/footerLinks';
import { APP_NAME } from '@/utils/constants';

const LINK_CLASSES =
  'inline-flex items-center gap-1.5 rounded py-1 text-gray-600 transition-colors hover:text-blue-800 dark:text-gray-400 dark:hover:text-white';

function FooterLink({ label, to, href }) {
  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={LINK_CLASSES}>
        {label}
        <ExternalLink size={15} aria-hidden="true" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }

  return (
    <Link to={to} className={LINK_CLASSES}>
      {label}
    </Link>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950">
      <div className="container py-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_2fr] lg:gap-16">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-gray-600 dark:text-gray-400">
              Government schemes explained in your language, by voice or text.
            </p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {FOOTER_GROUPS.map(({ title, links }) => (
              <div key={title}>
                <h2 className="text-lg">{title}</h2>
                <ul className="mt-3 space-y-1">
                  {links.map((link) => (
                    <li key={link.label}>
                      <FooterLink {...link} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-gray-200 pt-7 text-base text-gray-600 dark:border-gray-800 dark:text-gray-400 md:flex-row md:justify-between md:gap-10">
          <p className="shrink-0">
            &copy; {new Date().getFullYear()} {APP_NAME}
          </p>
          <p className="max-w-2xl md:text-right">
            {APP_NAME} is independent and is not a Government of India website. Always confirm details on the official
            portal before applying.
          </p>
        </div>
      </div>
    </footer>
  );
}
