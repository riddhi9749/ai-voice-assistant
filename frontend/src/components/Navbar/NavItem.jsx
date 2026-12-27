import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/utils/cn';

export function NavItem({ to, className, activeClassName, children, ...props }) {
  const { pathname, hash } = useLocation();
  const active = to === `${pathname}${hash}`;

  return (
    <Link to={to} aria-current={active ? 'page' : undefined} className={cn(className, active && activeClassName)} {...props}>
      {children}
    </Link>
  );
}
