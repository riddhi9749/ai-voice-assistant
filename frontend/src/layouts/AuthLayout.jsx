import { FloatingShapes } from '@/components/common/FloatingShapes';

export function AuthLayout({ title, description, footer, children }) {
  return (
    <section className="hero-backdrop relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden pb-20 pt-32">
      <FloatingShapes />
      <div className="container">
        <div className="glass mx-auto w-full max-w-md rounded-4xl p-6 sm:p-9">
          <h1 className="text-3xl tracking-tight">{title}</h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">{description}</p>
          <div className="mt-8">{children}</div>
          <p className="mt-6 text-center text-gray-600 dark:text-gray-400">{footer}</p>
        </div>
      </div>
    </section>
  );
}
