import { cn } from '@/utils/cn';

const BARS = [38, 62, 90, 54, 76, 100, 68, 44, 82, 58, 94, 70, 40, 64, 86, 50];

export function Waveform({ className, barClassName = 'bg-white', count = BARS.length }) {
  return (
    <div aria-hidden="true" className={cn('flex items-center gap-1', className)}>
      {BARS.slice(0, count).map((height, index) => (
        <span
          key={index}
          style={{ height: `${height}%`, animationDelay: `${index * -0.13}s` }}
          className={cn('w-1 animate-wave rounded-full', barClassName)}
        />
      ))}
    </div>
  );
}
