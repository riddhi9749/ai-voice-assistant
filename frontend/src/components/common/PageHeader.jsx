export function PageHeader({ title, description, children }) {
  return (
    <header className="relative isolate pt-36 sm:pt-44">
      <div
        aria-hidden="true"
        className="hero-backdrop absolute inset-x-0 top-0 -z-10 h-[30rem] [mask-image:linear-gradient(black_35%,transparent)]"
      />
      <div className="container">
        <h1 className="max-w-3xl text-title">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-gray-600 dark:text-gray-300">{description}</p>
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </header>
  );
}
