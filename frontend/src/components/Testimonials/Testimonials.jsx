import { RevealGroup } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { TestimonialCard } from '@/components/Testimonials/TestimonialCard';
import { TESTIMONIALS } from '@/components/Testimonials/testimonialsData';

export function Testimonials() {
  return (
    <section
      aria-labelledby="testimonials-title"
      className="section bg-gradient-to-b from-blue-100/70 via-emerald-50 to-gray-50 dark:from-blue-950/50 dark:via-emerald-950/30 dark:to-gray-950"
    >
      <div className="container">
        <SectionHeading id="testimonials-title" title="Heard in fields, hostels and front rooms" />
        <RevealGroup as="ul" className="mt-12 gap-5 sm:columns-2 lg:columns-3">
          {TESTIMONIALS.map((testimonial) => (
            <TestimonialCard key={testimonial.name} {...testimonial} />
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
