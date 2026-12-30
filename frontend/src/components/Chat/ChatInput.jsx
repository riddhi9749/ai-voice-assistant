import { ArrowUp } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { Button } from '@/components/common/Button';

const MAX_LENGTH = 4000;
const MAX_HEIGHT = 200;

export function ChatInput({ focusKey, isPending, onSend }) {
  const { register, handleSubmit, control, reset } = useForm({ defaultValues: { message: '' } });
  const message = useWatch({ control, name: 'message' });
  const inputRef = useRef(null);
  const { ref: registerRef, ...field } = register('message', { maxLength: MAX_LENGTH });
  const canSend = Boolean(message.trim()) && !isPending;

  useEffect(() => {
    if (window.matchMedia('(pointer: fine)').matches) inputRef.current?.focus({ preventScroll: true });
  }, [focusKey]);

  useLayoutEffect(() => {
    const input = inputRef.current;
    input.style.height = 'auto';
    input.style.height = `${Math.min(input.scrollHeight, MAX_HEIGHT)}px`;
  }, [message]);

  const submit = handleSubmit((values) => {
    const text = values.message.trim();
    if (!text || isPending) return;
    onSend(text);
    reset();
  });

  const submitOnEnter = (event) => {
    if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    submit();
  };

  return (
    <form
      onSubmit={submit}
      className="surface flex items-end gap-2 rounded-3xl p-2 shadow-lift transition-shadow focus-within:ring-2 focus-within:ring-blue-600 dark:focus-within:ring-emerald-400"
    >
      <textarea
        {...field}
        ref={(element) => {
          registerRef(element);
          inputRef.current = element;
        }}
        rows={1}
        maxLength={MAX_LENGTH}
        aria-label="Your question"
        placeholder="Ask about a scheme"
        enterKeyHint="send"
        onKeyDown={submitOnEnter}
        className="min-h-12 min-w-0 flex-1 resize-none bg-transparent px-3 py-2.5 text-lg leading-7 text-gray-900 outline-none placeholder:text-gray-600 focus-visible:outline-none dark:text-white dark:placeholder:text-gray-400"
      />
      <Button type="submit" aria-label="Send" disabled={!canSend} className="h-12 w-12 shrink-0 !px-0">
        <ArrowUp size={22} aria-hidden="true" />
      </Button>
    </form>
  );
}
