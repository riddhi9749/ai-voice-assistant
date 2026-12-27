import { PageHeader } from '@/components/common/PageHeader';
import { RevealGroup, RevealItem } from '@/components/common/Reveal';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { SCHEMES } from '@/pages/Schemes/schemesData';
import { MYSCHEME_URL } from '@/utils/constants';

export default function Schemes() {
  useDocumentTitle('Schemes');

  return (
    <>
      <PageHeader
        title="Schemes many families start with"
        description="A short introduction to six widely used central government schemes."
      />
      <section aria-label="Scheme list" className="section">
        <div className="container">
          <RevealGroup as="ul" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SCHEMES.map(({ area, name, summary, icon: Icon }) => (
              <RevealItem as="li" key={name} className="surface flex flex-col rounded-4xl p-6 sm:p-7">
                <p className="flex items-center gap-2 font-medium leading-none text-emerald-800 dark:text-emerald-300">
                  <Icon size={20} aria-hidden="true" />
                  {area}
                </p>
                <h2 className="mt-5 text-2xl leading-tight tracking-tight">{name}</h2>
                <p className="mt-3 text-gray-600 dark:text-gray-400">{summary}</p>
              </RevealItem>
            ))}
          </RevealGroup>
          <p className="mt-10 max-w-prose text-gray-600 dark:text-gray-400">
            Rules and amounts can change. Check the current details on{' '}
            <a href={MYSCHEME_URL} target="_blank" rel="noreferrer" className="link">
              myScheme, the government&rsquo;s scheme portal
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
