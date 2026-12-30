import { memo } from 'react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { CodeBlock } from '@/components/Chat/CodeBlock';

const PLUGINS = [remarkGfm];
const DISALLOWED_ELEMENTS = ['img'];

const COMPONENTS = {
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link">
      {children}
    </a>
  ),
  pre: CodeBlock,
  table: ({ children }) => (
    <div tabIndex={0} role="region" aria-label="Table" className="overflow-x-auto">
      <table>{children}</table>
    </div>
  ),
};

export const MarkdownMessage = memo(function MarkdownMessage({ children }) {
  return (
    <div className="markdown">
      <Markdown remarkPlugins={PLUGINS} components={COMPONENTS} disallowedElements={DISALLOWED_ELEMENTS}>
        {children}
      </Markdown>
    </div>
  );
});
