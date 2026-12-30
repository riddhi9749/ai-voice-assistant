import { useReducedMotion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';

const STEP_INTERVAL = 40;
const MAX_STEPS = 150;

export function useTypewriter(text, enabled, onComplete) {
  const reduceMotion = useReducedMotion();
  const words = useMemo(() => text.match(/\s*\S+/g) ?? [], [text]);
  const [visibleCount, setVisibleCount] = useState(0);
  const isRunning = enabled && !reduceMotion && visibleCount < words.length;

  useEffect(() => {
    if (!enabled) return undefined;
    if (!isRunning) {
      onComplete();
      return undefined;
    }
    const wordsPerStep = Math.max(1, Math.ceil(words.length / MAX_STEPS));
    const timer = setInterval(() => setVisibleCount((count) => count + wordsPerStep), STEP_INTERVAL);
    return () => clearInterval(timer);
  }, [enabled, isRunning, onComplete, words]);

  return isRunning ? words.slice(0, visibleCount).join('') : text;
}
