import { RevealItem } from '@/components/common/Reveal';
import { cn } from '@/utils/cn';

const TONES = {
  plain: {
    card: 'surface hover:border-blue-300 dark:hover:border-blue-700',
    icon: 'text-blue-700 dark:text-blue-300',
    title: '',
    text: 'text-gray-600 dark:text-gray-400',
  },
  blue: {
    card: 'bg-gradient-to-br from-blue-700 to-blue-900 text-white',
    icon: 'text-white',
    title: 'text-white',
    text: 'text-blue-100',
  },
  emerald: {
    card: 'bg-gradient-to-br from-emerald-100 to-emerald-200 dark:from-emerald-900 dark:to-emerald-950',
    icon: 'text-emerald-800 dark:text-emerald-300',
    title: 'text-emerald-950 dark:text-white',
    text: 'text-emerald-900 dark:text-emerald-100',
  },
};

export function FeatureCard({ title, description, icon: Icon, visual: Visual, tone, span }) {
  const styles = TONES[tone];

  return (
    <RevealItem as="li" className={cn('h-full', span)}>
      <article
        className={cn(
          'group flex h-full flex-col justify-between gap-8 rounded-4xl p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-8',
          styles.card,
        )}
      >
        <div>
          <h3 className={cn('flex items-center gap-3 text-2xl leading-tight tracking-tight', styles.title)}>
            <Icon size={26} className={cn('shrink-0', styles.icon)} aria-hidden="true" />
            {title}
          </h3>
          <p className={cn('mt-3 max-w-md', styles.text)}>{description}</p>
        </div>
        {Visual && <Visual />}
      </article>
    </RevealItem>
  );
}
