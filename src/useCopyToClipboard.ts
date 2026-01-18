"use client";

import { useState, useCallback } from "react";

interface CopyToClipboardResult {
  /** Whether the last copy operation was successful */
  copied: boolean;
  /** Error message if copy failed */
  error: string | null;
  /** Function to copy text to clipboard */
  copy: (text: string) => Promise<boolean>;
  /** Reset the copied state */
  reset: () => void;
}

/**
 * Hook for copying text to clipboard with modern Clipboard API
 * @param resetDelay - Auto-reset copied state after this many ms (default: 2000)
 */
export function useCopyToClipboard(
  resetDelay: number = 2000
): CopyToClipboardResult {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reset = useCallback(() => {
    setCopied(false);
    setError(null);
  }, []);

  const copy = useCallback(
    async (text: string): Promise<boolean> => {
      if (!navigator?.clipboard) {
        setError("Clipboard API not supported");
        setCopied(false);
        return false;
      }

      try {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setError(null);

        if (resetDelay > 0) {
          setTimeout(reset, resetDelay);
        }

        return true;
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Failed to copy to clipboard";
        setError(message);
        setCopied(false);
        return false;
      }
    },
    [resetDelay, reset]
  );

  return { copied, error, copy, reset };
}
