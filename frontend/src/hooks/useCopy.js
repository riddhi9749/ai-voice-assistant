import { useCallback, useEffect, useRef, useState } from 'react';

const RESET_DELAY = 2000;

export function useCopy() {
  const [status, setStatus] = useState('idle');
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const copy = useCallback(async (text) => {
    clearTimeout(timerRef.current);
    try {
      await navigator.clipboard.writeText(text);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
    timerRef.current = setTimeout(() => setStatus('idle'), RESET_DELAY);
  }, []);

  return { status, copy };
}
