import { cn } from '@/utils/cn';

const SHAPES = [
  { label: 'अ', lang: 'hi', className: 'left-[1.5%] top-[14%] h-14 w-14 text-2xl text-blue-700 dark:text-blue-300', tilt: '-10deg', delay: '0s' },
  { label: 'অ', lang: 'bn', className: 'right-[4%] top-[17%] h-14 w-14 text-2xl text-emerald-700 dark:text-emerald-300', tilt: '12deg', delay: '-3s' },
  { label: 'A', lang: 'en', className: 'bottom-[9%] left-[46%] h-12 w-12 text-2xl text-blue-700 dark:text-blue-300', tilt: '8deg', delay: '-6s' },
];

export function FloatingShapes() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-24 bottom-0 h-72 w-72 animate-drift rounded-full bg-gradient-to-br from-blue-400/30 to-blue-600/5 blur-2xl" />
      <div className="absolute -right-20 bottom-24 h-80 w-80 animate-drift rounded-full bg-gradient-to-br from-emerald-400/30 to-emerald-600/5 blur-2xl [animation-delay:-4s]" />
      {SHAPES.map(({ label, lang, className, tilt, delay }) => (
        <span
          key={lang}
          lang={lang}
          style={{ '--tilt': tilt, animationDelay: delay }}
          className={cn(
            'glass absolute hidden animate-drift place-items-center rounded-2xl font-semibold leading-none xl:grid',
            className,
          )}
        >
          {label}
        </span>
      ))}
    </div>
  );
}
