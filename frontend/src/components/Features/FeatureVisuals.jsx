import { Check } from 'lucide-react';
import { Waveform } from '@/components/common/Waveform';
import { LANGUAGES } from '@/utils/constants';

export function ChatVisual() {
  return (
    <div aria-hidden="true" className="space-y-2.5 text-base leading-snug">
      <p className="ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-md bg-white/20 px-4 py-2.5">
        My daughter starts college in July. What can we apply for?
      </p>
      <p className="w-fit max-w-[90%] rounded-2xl rounded-bl-md bg-white px-4 py-2.5 text-gray-900">
        Tell me her course and your family&rsquo;s yearly income, and I&rsquo;ll narrow it down.
      </p>
    </div>
  );
}

export function VoiceVisual() {
  return <Waveform className="h-20 justify-center" barClassName="bg-gradient-to-b from-emerald-400 to-blue-600 !w-1.5" />;
}

const CHECKS = ['Age 18 to 40', 'Has a bank account', 'Does not pay income tax'];

export function EligibilityVisual() {
  return (
    <ul aria-hidden="true" className="space-y-2">
      {CHECKS.map((check) => (
        <li key={check} className="flex items-center gap-2.5 rounded-xl bg-gray-100 px-3.5 py-2.5 leading-none dark:bg-gray-800">
          <Check size={18} strokeWidth={3} className="shrink-0 text-emerald-700 dark:text-emerald-400" />
          {check}
        </li>
      ))}
    </ul>
  );
}

export function LanguageVisual() {
  return (
    <ul aria-hidden="true" className="grid grid-cols-3 gap-2.5">
      {LANGUAGES.map(({ code, nativeLabel }) => (
        <li
          key={code}
          lang={code}
          className="rounded-2xl bg-white/70 px-2 py-6 text-center text-xl font-semibold leading-none text-emerald-950 transition-transform duration-300 group-hover:-translate-y-1 dark:bg-white/10 dark:text-white sm:text-3xl"
        >
          {nativeLabel}
        </li>
      ))}
    </ul>
  );
}
