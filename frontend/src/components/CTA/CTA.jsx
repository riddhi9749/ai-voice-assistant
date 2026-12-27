import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Reveal } from '@/components/common/Reveal';
import { Waveform } from '@/components/common/Waveform';
import { PATHS } from '@/routes/paths';

export function CTA() {
  return (
    <section aria-labelledby="cta-title" className="pb-20 sm:pb-24 lg:pb-32">
      <div className="container">
        <Reveal className="relative isolate overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-blue-800 via-blue-700 to-emerald-700 px-6 py-14 sm:px-12 sm:py-20 lg:px-16">
          <Waveform className="absolute -right-6 bottom-0 top-0 -z-10 my-auto h-64 gap-3 opacity-20" barClassName="bg-white !w-3" />
          <h2 id="cta-title" className="max-w-2xl text-title text-white">
            Start with one question about your family
          </h2>
          <p className="mt-4 max-w-xl text-lg text-blue-50">
            Create an account to keep your saved schemes and past answers in one place.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button to={PATHS.register} variant="accent" size="lg">
              Create an account
              <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Button>
            <Button to={PATHS.chat} variant="outline" size="lg">
              Ask a question
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
