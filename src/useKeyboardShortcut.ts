"use client";

import { useEffect, useCallback, useRef } from "react";

type KeyModifiers = {
  ctrl?: boolean;
  alt?: boolean;
  shift?: boolean;
  meta?: boolean;
};

type KeyboardShortcutOptions = {
  /** Key to listen for (e.g., "k", "Enter", "Escape") */
  key: string;
  /** Modifier keys required */
  modifiers?: KeyModifiers;
  /** Callback when shortcut is triggered */
  onTrigger: () => void;
  /** Whether the shortcut is enabled (default: true) */
  enabled?: boolean;
  /** Prevent default browser behavior (default: true) */
  preventDefault?: boolean;
};

/**
 * Hook for declarative keyboard shortcut handling
 */
export function useKeyboardShortcut({
  key,
  modifiers = {},
  onTrigger,
  enabled = true,
  preventDefault = true,
}: KeyboardShortcutOptions): void {
  const callbackRef = useRef(onTrigger);

  // Keep callback ref updated
  useEffect(() => {
    callbackRef.current = onTrigger;
  }, [onTrigger]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      // Check if we're in an input/textarea
      const target = event.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return;
      }

      const keyMatches =
        event.key.toLowerCase() === key.toLowerCase() ||
        event.code.toLowerCase() === key.toLowerCase();

      const modifiersMatch =
        (modifiers.ctrl === undefined || event.ctrlKey === modifiers.ctrl) &&
        (modifiers.alt === undefined || event.altKey === modifiers.alt) &&
        (modifiers.shift === undefined || event.shiftKey === modifiers.shift) &&
        (modifiers.meta === undefined || event.metaKey === modifiers.meta);

      if (keyMatches && modifiersMatch) {
        if (preventDefault) {
          event.preventDefault();
        }
        callbackRef.current();
      }
    },
    [key, modifiers, preventDefault]
  );

  useEffect(() => {
    if (!enabled || typeof window === "undefined") {
      return;
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [enabled, handleKeyDown]);
}
