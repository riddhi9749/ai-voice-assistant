import { useId } from 'react';
import { cn } from '@/utils/cn';

export const fieldClasses =
  'block min-h-12 w-full rounded-2xl border bg-white px-4 text-gray-900 transition-colors placeholder:text-gray-500 dark:bg-gray-950/60 dark:text-white dark:placeholder:text-gray-400';

export function TextField({ label, error, hint, registration, children, ...props }) {
  const id = useId();
  const messageId = `${id}-message`;
  const message = error?.message || hint;

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-medium text-gray-900 dark:text-white">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={message ? messageId : undefined}
          className={cn(
            fieldClasses,
            error ? 'border-red-600 dark:border-red-400' : 'border-gray-300 hover:border-gray-400 dark:border-gray-700 dark:hover:border-gray-500',
            children && 'pr-12',
          )}
          {...registration}
          {...props}
        />
        {children}
      </div>
      {message && (
        <p
          id={messageId}
          role={error ? 'alert' : undefined}
          className={cn('mt-1.5 text-base leading-snug', error ? 'text-red-700 dark:text-red-300' : 'text-gray-600 dark:text-gray-400')}
        >
          {message}
        </p>
      )}
    </div>
  );
}
