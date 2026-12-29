import { Bookmark, ClipboardCheck, History } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { PageHeader } from '@/components/common/PageHeader';
import { RevealGroup, RevealItem } from '@/components/common/Reveal';
import { useAuth } from '@/hooks/useAuth';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { PATHS } from '@/routes/paths';

const PANELS = [
  { title: 'Saved schemes', empty: 'Schemes you save will be listed here.', icon: Bookmark },
  { title: 'Past questions', empty: 'Your conversations will be listed here.', icon: History },
  { title: 'Eligibility checks', empty: 'Results from your checks will be listed here.', icon: ClipboardCheck },
];

export default function Dashboard() {
  useDocumentTitle('Dashboard');
  const { user } = useAuth();

  return (
    <>
      <PageHeader title={`Welcome, ${user.name}`} description="Your saved schemes, past questions and eligibility results.">
        <Button to={PATHS.schemes}>Browse schemes</Button>
      </PageHeader>
      <section aria-label="Your activity" className="section">
        <RevealGroup className="container grid gap-5 md:grid-cols-3">
          {PANELS.map(({ title, empty, icon: Icon }) => (
            <RevealItem key={title} className="surface min-h-52 rounded-4xl p-6 sm:p-7">
              <Icon size={26} className="text-blue-700 dark:text-blue-300" aria-hidden="true" />
              <h2 className="mt-5 text-2xl tracking-tight">{title}</h2>
              <p className="mt-2 text-gray-600 dark:text-gray-400">{empty}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>
    </>
  );
}
