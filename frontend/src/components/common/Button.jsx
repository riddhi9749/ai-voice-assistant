import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { cn } from '@/utils/cn';

const MotionLink = motion.create(Link);

const VARIANTS = {
  primary: 'bg-blue-700 text-white shadow-lift hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500',
  accent: 'bg-white text-blue-800 hover:bg-emerald-50',
  secondary:
    'border border-gray-300 bg-white/70 text-gray-900 hover:border-gray-400 hover:bg-white dark:border-gray-700 dark:bg-gray-900/70 dark:text-white dark:hover:border-gray-500 dark:hover:bg-gray-900',
  outline: 'border border-white/50 text-white hover:border-white hover:bg-white/10',
};

const SIZES = {
  md: 'min-h-11 px-5 text-base',
  lg: 'min-h-[3.25rem] px-6 text-lg',
};

const MOTION_PROPS = {
  whileHover: { y: -2 },
  whileTap: { scale: 0.97 },
  transition: { type: 'spring', stiffness: 420, damping: 26 },
};

export function Button({ to, variant = 'primary', size = 'md', className, type = 'button', children, ...props }) {
  const classes = cn(
    'group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl font-semibold leading-none transition-colors duration-200 disabled:pointer-events-none disabled:opacity-60',
    VARIANTS[variant],
    SIZES[size],
    className,
  );

  if (to) {
    return (
      <MotionLink to={to} className={classes} {...MOTION_PROPS} {...props}>
        {children}
      </MotionLink>
    );
  }

  return (
    <motion.button type={type} className={classes} {...MOTION_PROPS} {...props}>
      {children}
    </motion.button>
  );
}
