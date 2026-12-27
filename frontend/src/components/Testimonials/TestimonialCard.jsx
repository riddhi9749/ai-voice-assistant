import { RevealItem } from '@/components/common/Reveal';

function getInitials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2);
}

export function TestimonialCard({ name, detail, quote, lang }) {
  return (
    <RevealItem as="li" className="mb-5 break-inside-avoid">
      <figure className="glass rounded-4xl p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7">
        <blockquote lang={lang} className="text-xl leading-relaxed text-gray-900 dark:text-gray-100">
          <p>{quote}</p>
        </blockquote>
        <figcaption className="mt-6 flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-blue-700 to-emerald-700 font-semibold leading-none text-white"
          >
            {getInitials(name)}
          </span>
          <span className="leading-snug">
            <span className="block font-semibold text-gray-900 dark:text-white">{name}</span>
            <span className="block text-base text-gray-600 dark:text-gray-400">{detail}</span>
          </span>
        </figcaption>
      </figure>
    </RevealItem>
  );
}
