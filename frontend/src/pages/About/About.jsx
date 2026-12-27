import { Button } from '@/components/common/Button';
import { PageHeader } from '@/components/common/PageHeader';
import { RevealGroup, RevealItem } from '@/components/common/Reveal';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { PATHS } from '@/routes/paths';

const PRINCIPLES = [
  {
    title: 'Speak the way you speak',
    body: 'Scheme rules are often written in formal English. You should be able to ask in Hindi, Bengali or English, out loud if that is easier, and hear a plain answer back.',
  },
  {
    title: 'Show where it came from',
    body: 'An answer about money or benefits is only useful if you can check it. Each reply points to the official document it was drawn from.',
  },
  {
    title: 'Be clear about limits',
    body: 'We explain rules and help you prepare. We do not approve applications, and we never ask for your Aadhaar number, bank details or an OTP.',
  },
];

export default function About() {
  useDocumentTitle('About');

  return (
    <>
      <PageHeader
        title="Finding help should not depend on knowing where to look"
        description="India runs a wide range of schemes for farmers, students, families and older people. SchemeSathi helps you find the ones meant for you and understand what they ask for."
      >
        <Button to={PATHS.chat}>Ask a question</Button>
        <Button to={PATHS.schemes} variant="secondary">
          Browse schemes
        </Button>
      </PageHeader>
      <section aria-label="How we work" className="section">
        <RevealGroup className="container divide-y divide-gray-200 dark:divide-gray-800">
          {PRINCIPLES.map(({ title, body }) => (
            <RevealItem key={title} className="grid gap-3 py-9 first:pt-0 last:pb-0 md:grid-cols-[1fr_1.6fr] md:gap-12">
              <h2 className="text-2xl tracking-tight sm:text-3xl">{title}</h2>
              <p className="max-w-prose text-lg text-gray-600 dark:text-gray-400">{body}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>
    </>
  );
}
