import { RefreshCw } from 'lucide-react';
import logo from '@/assets/logo.svg';
import { MarkdownMessage } from '@/components/Chat/MarkdownMessage';
import { TypingIndicator } from '@/components/Chat/TypingIndicator';
import { Button } from '@/components/common/Button';
import { CopyButton } from '@/components/common/CopyButton';
import { FormError } from '@/components/common/FormError';
import { useTypewriter } from '@/hooks/useTypewriter';
import { APP_NAME } from '@/utils/constants';
import { formatTime } from '@/utils/formatTime';

const ACTION_CLASSES =
  'inline-flex min-h-10 items-center gap-1.5 rounded-xl px-2.5 font-medium transition-colors hover:bg-gray-900/5 hover:text-gray-950 dark:hover:bg-white/10 dark:hover:text-white';

function Answer({ turn, onTypingComplete }) {
  const visibleText = useTypewriter(turn.answer, turn.isTyping, onTypingComplete);
  return <MarkdownMessage>{visibleText}</MarkdownMessage>;
}

export function AssistantMessage({ turn, isLast, onRegenerate, onTypingComplete }) {
  const isPending = turn.status === 'pending';
  const isFailed = turn.status === 'error';
  const hasAnswer = Boolean(turn.answer) && !isPending;

  return (
    <div className="flex gap-3 sm:gap-4">
      <img src={logo} alt={APP_NAME} width="32" height="32" className="h-8 w-8 shrink-0" />
      <div className="min-w-0 flex-1 space-y-3">
        {isPending && <TypingIndicator />}
        {hasAnswer && <Answer key={turn.answeredAt} turn={turn} onTypingComplete={onTypingComplete} />}
        {isFailed && (
          <div className="space-y-3">
            <FormError message={turn.error} />
            {isLast && (
              <Button variant="secondary" onClick={onRegenerate}>
                <RefreshCw size={18} aria-hidden="true" />
                Try again
              </Button>
            )}
          </div>
        )}
        {hasAnswer && !turn.isTyping && (
          <div className="-ml-2.5 flex flex-wrap items-center gap-x-1 text-base leading-none text-gray-600 dark:text-gray-400">
            <CopyButton text={turn.answer} label="answer" className={ACTION_CLASSES} />
            {isLast && !isFailed && (
              <button type="button" onClick={onRegenerate} className={ACTION_CLASSES}>
                <RefreshCw size={16} aria-hidden="true" />
                Regenerate
              </button>
            )}
            <time dateTime={new Date(turn.answeredAt).toISOString()} className="px-2.5">
              {formatTime(turn.answeredAt)}
            </time>
          </div>
        )}
      </div>
    </div>
  );
}
