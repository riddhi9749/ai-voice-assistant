import { RevealGroup } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { FeatureCard } from '@/components/Features/FeatureCard';
import { FEATURES } from '@/components/Features/featuresData';

export function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="section">
      <div className="container">
        <SectionHeading
          id="features-title"
          title="From “is there a scheme for this?” to knowing what to do next"
          description="Everything works by voice or text, on the phone you already have."
        />
        <RevealGroup as="ul" className="mt-12 grid gap-4 sm:gap-5 lg:grid-cols-6">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
