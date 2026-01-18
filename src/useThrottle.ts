"use client";

import { useRef, useCallback } from "react";

/**
 * Hook for throttling a callback function
 * @param callback - The function to throttle
 * @param delay - Minimum delay between calls in milliseconds
 */
export function useThrottle<T extends (...args: Parameters<T>) => ReturnType<T>>(
  callback: T,
  delay: number
): T {
  const lastCall = useRef<number>(0);
  const lastResult = useRef<ReturnType<T> | undefined>(undefined);

  const throttledCallback = useCallback(
    (...args: Parameters<T>): ReturnType<T> => {
      const now = Date.now();

      if (now - lastCall.current >= delay) {
        lastCall.current = now;
        lastResult.current = callback(...args);
      }

      return lastResult.current as ReturnType<T>;
    },
    [callback, delay]
  ) as T;

  return throttledCallback;
}
