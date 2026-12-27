import { useState } from 'react';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { FAQItem } from '@/components/FAQ/FAQItem';
import { FAQS } from '@/components/FAQ/faqData';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" aria-labelledby="faq-title" className="section">
      <div className="container grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <SectionHeading
          id="faq-title"
          title="Questions people ask first"
          description="What the assistant can do, what it can’t, and what to keep private."
          className="lg:sticky lg:top-32 lg:self-start"
        />
        <Reveal as="ul" className="space-y-3">
          {FAQS.map(({ question, answer }, index) => (
            <FAQItem
              key={question}
              question={question}
              answer={answer}
              open={openIndex === index}
              onToggle={() => setOpenIndex((current) => (current === index ? null : index))}
            />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
