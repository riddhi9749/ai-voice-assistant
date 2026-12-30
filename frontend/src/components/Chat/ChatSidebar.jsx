import { MessageSquarePlus } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { cn } from '@/utils/cn';

export function ChatSidebar({ conversations, activeId, onNewChat, onSelect }) {
  return (
    <div className="flex h-full flex-col gap-5 p-4">
      <Button onClick={onNewChat} className="w-full shrink-0">
        <MessageSquarePlus size={20} aria-hidden="true" />
        New chat
      </Button>
      <nav aria-label="Chat history" className="-mx-1 min-h-0 flex-1 overflow-y-auto px-1">
        <h2 className="px-3 text-base font-medium text-gray-600 dark:text-gray-400">This session</h2>
        {conversations.length === 0 ? (
          <p className="mt-2 px-3 text-base leading-snug text-gray-600 dark:text-gray-400">
            Your chats will be listed here until you leave this page.
          </p>
        ) : (
          <ul className="mt-2 space-y-1">
            {conversations.map(({ id, title }) => {
              const active = id === activeId;
              return (
                <li key={id}>
                  <button
                    type="button"
                    aria-current={active ? 'true' : undefined}
                    onClick={() => onSelect(id)}
                    className={cn(
                      'block min-h-11 w-full truncate rounded-xl px-3 py-2 text-left leading-normal transition-colors',
                      active
                        ? 'bg-blue-600/10 font-medium text-blue-800 dark:text-blue-200'
                        : 'text-gray-700 hover:bg-gray-900/5 hover:text-gray-950 dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-white',
                    )}
                  >
                    {title}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </nav>
    </div>
  );
}
