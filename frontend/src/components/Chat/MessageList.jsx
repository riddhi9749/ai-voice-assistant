import { motion } from 'framer-motion';
import { AssistantMessage } from '@/components/Chat/AssistantMessage';
import { UserMessage } from '@/components/Chat/UserMessage';
import { EASE_OUT } from '@/utils/motion';

const STATUS_TEXT = {
  pending: 'Writing an answer',
  done: 'Answer ready',
};

export function MessageList({ turns, onRegenerate, onTypingComplete }) {
  return (
    <>
      <h1 className="sr-only">Chat</h1>
      <p role="status" className="sr-only">
        {STATUS_TEXT[turns.at(-1).status]}
      </p>
      <ol className="space-y-8 py-6">
        {turns.map((turn, index) => (
          <motion.li
            key={turn.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
            className="space-y-6"
          >
            <UserMessage question={turn.question} askedAt={turn.askedAt} />
            <AssistantMessage
              turn={turn}
              isLast={index === turns.length - 1}
              onRegenerate={onRegenerate}
              onTypingComplete={onTypingComplete}
            />
          </motion.li>
        ))}
      </ol>
    </>
  );
}
