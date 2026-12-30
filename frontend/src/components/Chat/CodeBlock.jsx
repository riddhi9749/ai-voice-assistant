import { CopyButton } from '@/components/common/CopyButton';

export function CodeBlock({ node }) {
  const code = node.children[0];
  const className = code?.properties?.className?.[0] ?? '';
  const language = className.replace('language-', '') || 'text';
  const text = (code?.children?.[0]?.value ?? '').replace(/\n$/, '');

  return (
    <div className="overflow-hidden rounded-2xl bg-gray-900 text-gray-100 ring-1 ring-gray-800 dark:bg-black/50">
      <div className="flex items-center justify-between border-b border-white/10 py-1 pl-4 pr-1.5 text-sm text-gray-300">
        <span>{language}</span>
        <CopyButton
          text={text}
          label="code"
          className="inline-flex min-h-9 items-center gap-1.5 rounded-xl px-2.5 font-medium transition-colors hover:bg-white/10 hover:text-white"
        />
      </div>
      <pre tabIndex={0} className="overflow-x-auto p-4 text-[0.9375rem] leading-relaxed">
        <code>{text}</code>
      </pre>
    </div>
  );
}
