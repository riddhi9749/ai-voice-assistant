import { Link } from 'react-router-dom';
import logo from '@/assets/logo.svg';
import { PATHS } from '@/routes/paths';
import { APP_NAME } from '@/utils/constants';

export function Logo({ onClick }) {
  return (
    <Link to={PATHS.home} onClick={onClick} className="flex items-center gap-2.5 rounded-xl">
      <img src={logo} alt="" width="38" height="38" />
      <span className="text-xl font-bold leading-none tracking-tight text-gray-900 dark:text-white">{APP_NAME}</span>
    </Link>
  );
}
