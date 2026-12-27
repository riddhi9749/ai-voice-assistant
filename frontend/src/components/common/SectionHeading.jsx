import { Reveal } from '@/components/common/Reveal';
import { cn } from '@/utils/cn';

export function SectionHeading({ id, title, description, className }) {
  return (
    <Reveal className={cn('max-w-2xl', className)}>
      <h2 id={id} className="text-title">
        {title}
      </h2>
      {description && <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">{description}</p>}
    </Reveal>
  );
}
