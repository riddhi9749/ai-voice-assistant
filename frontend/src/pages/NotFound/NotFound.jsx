import { Button } from '@/components/common/Button';
import { FloatingShapes } from '@/components/common/FloatingShapes';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { PATHS } from '@/routes/paths';

export default function NotFound() {
  useDocumentTitle('Page not found');

  return (
    <section className="hero-backdrop relative isolate grid min-h-[85svh] place-items-center overflow-hidden py-32 text-center">
      <FloatingShapes />
      <div className="container">
        <p className="bg-gradient-to-r from-blue-700 to-emerald-600 bg-clip-text text-8xl font-bold leading-none tracking-tighter text-transparent dark:from-blue-400 dark:to-emerald-400 sm:text-9xl">
          404
        </p>
        <h1 className="mt-5 text-title">We can&rsquo;t find that page</h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-gray-600 dark:text-gray-300">
          The link may be old or mistyped. The home page is a good place to start again.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button to={PATHS.home}>Go to home page</Button>
          <Button to={PATHS.schemes} variant="secondary">
            Browse schemes
          </Button>
        </div>
      </div>
    </section>
  );
}
