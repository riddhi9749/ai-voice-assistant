import { Check, Copy, X } from 'lucide-react';
import { useCopy } from '@/hooks/useCopy';

const STATES = {
  idle: { icon: Copy, text: 'Copy' },
  copied: { icon: Check, text: 'Copied' },
  failed: { icon: X, text: 'Could not copy' },
};

export function CopyButton({ text, label, className }) {
  const { status, copy } = useCopy();
  const { icon: Icon, text: statusText } = STATES[status];

  return (
    <button type="button" onClick={() => copy(text)} className={className}>
      <Icon size={16} aria-hidden="true" />
      <span aria-live="polite">
        {statusText}
        {status === 'idle' && <span className="sr-only"> {label}</span>}
      </span>
    </button>
  );
}
