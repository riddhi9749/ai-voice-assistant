import { useCountUp } from '@/hooks/useCountUp';

export function StatItem({ target, suffix, label }) {
  const { ref, value } = useCountUp(target);

  return (
    <div ref={ref} className="flex flex-col-reverse gap-2 px-2 py-6 text-center sm:px-6">
      <dt className="text-lg leading-snug text-gray-600 dark:text-gray-400">{label}</dt>
      <dd className="text-5xl font-bold leading-none tracking-tighter text-blue-800 tabular-nums dark:text-blue-300 sm:text-6xl">
        <span aria-hidden="true">
          {value}
          <span className="text-emerald-600 dark:text-emerald-400">{suffix}</span>
        </span>
        <span className="sr-only">{`${target}${suffix}`}</span>
      </dd>
    </div>
  );
}
