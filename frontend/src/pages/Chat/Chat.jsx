import { ArrowDown } from 'lucide-react';
import { useCallback, useState } from 'react';
import { ChatDrawer } from '@/components/Chat/ChatDrawer';
import { ChatInput } from '@/components/Chat/ChatInput';
import { ChatSidebar } from '@/components/Chat/ChatSidebar';
import { ChatToolbar } from '@/components/Chat/ChatToolbar';
import { ChatWelcome } from '@/components/Chat/ChatWelcome';
import { MessageList } from '@/components/Chat/MessageList';
import { useAutoScroll } from '@/hooks/useAutoScroll';
import { useChat } from '@/hooks/useChat';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { MYSCHEME_URL } from '@/utils/constants';

const DRAWER_ID = 'chat-drawer';

export default function Chat() {
  useDocumentTitle('Ask a question');
  const chat = useChat();
  const { conversations, activeId, turns, isPending } = chat;
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { containerRef, contentRef, isFollowing, handleScroll, scrollToBottom } = useAutoScroll(
    `${activeId}:${turns.length}`,
    turns.length > 0,
  );
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const startNewChat = () => {
    chat.startNewChat();
    closeDrawer();
  };

  const selectConversation = (id) => {
    chat.selectConversation(id);
    closeDrawer();
  };

  const sidebar = (
    <ChatSidebar
      conversations={conversations}
      activeId={activeId}
      onNewChat={startNewChat}
      onSelect={selectConversation}
    />
  );

  return (
    <div className="relative flex h-[100dvh] min-h-[26rem] overflow-hidden">
      <aside className="mt-20 hidden w-72 shrink-0 rounded-tr-3xl border-r border-t border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 lg:block">
        {sidebar}
      </aside>
      <ChatDrawer id={DRAWER_ID} open={drawerOpen} onClose={closeDrawer}>
        {sidebar}
      </ChatDrawer>

      <section aria-label="Conversation" className="flex min-w-0 flex-1 flex-col pt-20">
        <ChatToolbar
          key={activeId}
          drawerId={DRAWER_ID}
          drawerOpen={drawerOpen}
          canClear={turns.length > 0}
          onOpenDrawer={() => setDrawerOpen(true)}
          onClear={chat.clearChat}
        />
        <div className="relative min-h-0 flex-1">
          <div ref={containerRef} onScroll={handleScroll} className="h-full overflow-y-auto overscroll-contain">
            <div ref={contentRef} className="mx-auto min-h-full max-w-3xl px-4 sm:px-6">
              {turns.length === 0 ? (
                <ChatWelcome onSelect={chat.sendMessage} />
              ) : (
                <MessageList
                  key={activeId}
                  turns={turns}
                  onRegenerate={chat.regenerate}
                  onTypingComplete={chat.completeTyping}
                />
              )}
            </div>
          </div>
          {!isFollowing && turns.length > 0 && (
            <button
              type="button"
              aria-label="Go to the latest message"
              onClick={scrollToBottom}
              className="surface absolute bottom-3 left-1/2 grid h-11 w-11 -translate-x-1/2 place-items-center rounded-2xl text-gray-900 shadow-lift transition-colors hover:border-gray-400 dark:text-white dark:hover:border-gray-500"
            >
              <ArrowDown size={20} aria-hidden="true" />
            </button>
          )}
        </div>
        <div className="mx-auto w-full max-w-3xl shrink-0 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 sm:px-6">
          <ChatInput focusKey={activeId} isPending={isPending} onSend={chat.sendMessage} />
          <p className="mt-2 text-center text-base leading-snug text-gray-600 dark:text-gray-400">
            Answers can be wrong. Check details on{' '}
            <a href={MYSCHEME_URL} target="_blank" rel="noopener noreferrer" className="link">
              myScheme
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
