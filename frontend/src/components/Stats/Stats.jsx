import { Reveal } from '@/components/common/Reveal';
import { StatItem } from '@/components/Stats/StatItem';
import { STATS } from '@/components/Stats/statsData';

export function Stats() {
  return (
    <section aria-label="Key numbers" className="border-y border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900/40">
      <Reveal className="container py-8 sm:py-10">
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat) => (
            <StatItem key={stat.label} {...stat} />
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
