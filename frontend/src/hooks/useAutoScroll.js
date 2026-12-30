import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

const BOTTOM_THRESHOLD = 48;

export function useAutoScroll(resetKey, enabled) {
  const containerRef = useRef(null);
  const contentRef = useRef(null);
  const isFollowingRef = useRef(enabled);
  const lastScrollTopRef = useRef(0);
  const [isFollowing, setIsFollowing] = useState(enabled);

  const setFollowing = useCallback((following) => {
    isFollowingRef.current = following;
    setIsFollowing(following);
  }, []);

  const scrollToBottom = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    setFollowing(true);
    container.scrollTop = container.scrollHeight;
  }, [setFollowing]);

  const handleScroll = useCallback(() => {
    const { scrollTop, scrollHeight, clientHeight } = containerRef.current;
    const distance = scrollHeight - scrollTop - clientHeight;
    const movedUp = scrollTop < lastScrollTopRef.current;
    lastScrollTopRef.current = scrollTop;
    if (distance <= 1 || (!movedUp && distance < BOTTOM_THRESHOLD)) setFollowing(true);
    else if (movedUp) setFollowing(false);
  }, [setFollowing]);

  useLayoutEffect(() => {
    if (enabled) {
      scrollToBottom();
      return;
    }
    isFollowingRef.current = false;
    containerRef.current.scrollTop = 0;
  }, [resetKey, enabled, scrollToBottom]);

  useEffect(() => {
    const container = containerRef.current;
    const observer = new ResizeObserver(() => {
      if (isFollowingRef.current) container.scrollTop = container.scrollHeight;
    });
    observer.observe(contentRef.current);
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return { containerRef, contentRef, isFollowing, handleScroll, scrollToBottom };
}
