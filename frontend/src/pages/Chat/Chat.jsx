import { Button } from '@/components/common/Button';
import { PageHeader } from '@/components/common/PageHeader';
import { RevealGroup, RevealItem } from '@/components/common/Reveal';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { PATHS } from '@/routes/paths';

const EXAMPLES = [
  {
    lang: 'en',
    language: 'English',
    questions: ['Which scholarships can I apply for after class 12?', 'What documents do I need for Ayushman Bharat?'],
  },
  {
    lang: 'hi',
    language: 'हिन्दी',
    questions: ['घर बनाने के लिए कौन सी योजना है?', 'मेरी माँ को पेंशन कैसे मिल सकती है?'],
  },
  {
    lang: 'bn',
    language: 'বাংলা',
    questions: ['কৃষকদের জন্য কী কী প্রকল্প আছে?', 'গ্যাস সংযোগের জন্য কীভাবে আবেদন করব?'],
  },
];

export default function Chat() {
  useDocumentTitle('Ask a question');

  return (
    <>
      <PageHeader
        title="Voice and text chat is opening soon"
        description="Until then, here are the kinds of questions you will be able to ask, in the language you prefer."
      >
        <Button to={PATHS.schemes}>Browse schemes</Button>
      </PageHeader>
      <section aria-label="Example questions" className="section">
        <RevealGroup as="ul" className="container grid gap-5 md:grid-cols-3">
          {EXAMPLES.map(({ lang, language, questions }) => (
            <RevealItem as="li" key={lang} lang={lang} className="surface rounded-4xl p-6 sm:p-7">
              <h2 className="text-2xl">{language}</h2>
              <ul className="mt-5 space-y-3">
                {questions.map((question) => (
                  <li
                    key={question}
                    className="rounded-2xl rounded-bl-md bg-blue-50 px-4 py-3 leading-snug text-blue-950 dark:bg-blue-950/60 dark:text-blue-100"
                  >
                    {question}
                  </li>
                ))}
              </ul>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>
    </>
  );
}
