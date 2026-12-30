import { PanelLeft, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { cn } from '@/utils/cn';

const CONFIRM_TIMEOUT = 4000;

const BUTTON_CLASSES =
  'inline-flex min-h-11 items-center gap-2 rounded-xl px-3 font-medium leading-none text-gray-700 transition-colors hover:bg-gray-900/5 hover:text-gray-950 dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-white';

export function ChatToolbar({ drawerId, drawerOpen, canClear, onOpenDrawer, onClear }) {
  const [isConfirming, setIsConfirming] = useState(false);

  useEffect(() => {
    if (!isConfirming) return undefined;
    const timer = setTimeout(() => setIsConfirming(false), CONFIRM_TIMEOUT);
    return () => clearTimeout(timer);
  }, [isConfirming]);

  const handleClear = () => {
    if (isConfirming) onClear();
    setIsConfirming(!isConfirming);
  };

  return (
    <div className="flex min-h-11 shrink-0 items-center justify-between px-3 sm:px-5">
      <button
        type="button"
        aria-expanded={drawerOpen}
        aria-controls={drawerId}
        onClick={onOpenDrawer}
        className={cn(BUTTON_CLASSES, 'lg:hidden')}
      >
        <PanelLeft size={20} aria-hidden="true" />
        Chats
      </button>
      {canClear && (
        <button
          type="button"
          onClick={handleClear}
          onBlur={() => setIsConfirming(false)}
          className={cn(
            BUTTON_CLASSES,
            'ml-auto',
            isConfirming && 'bg-red-50 !text-red-800 hover:bg-red-100 dark:bg-red-950/60 dark:!text-red-200',
          )}
        >
          <Trash2 size={18} aria-hidden="true" />
          <span aria-live="polite">{isConfirming ? 'Press again to clear' : 'Clear chat'}</span>
        </button>
      )}
    </div>
  );
}
