import { CTA } from '@/components/CTA/CTA';
import { FAQ } from '@/components/FAQ/FAQ';
import { Features } from '@/components/Features/Features';
import { Hero } from '@/components/Hero/Hero';
import { Stats } from '@/components/Stats/Stats';
import { Testimonials } from '@/components/Testimonials/Testimonials';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useHashScroll } from '@/hooks/useHashScroll';

export default function Home() {
  useDocumentTitle('AI voice assistant for government schemes');
  useHashScroll();

  return (
    <>
      <Hero />
      <Stats />
      <Features />
      <Testimonials />
      <FAQ />
      <CTA />
    </>
  );
}
