"use client";

/**
 * @pcstyle/hooks
 * Common React hooks for PCSTYLE applications
 */

// Storage
export { useLocalStorage } from "./useLocalStorage";

// Media and Responsiveness
export { useMediaQuery, useBreakpoint, breakpoints } from "./useMediaQuery";

// Clipboard
export { useCopyToClipboard } from "./useCopyToClipboard";

// Accessibility
export { useReducedMotion } from "./useReducedMotion";

// Performance
export { usePerformanceMode } from "./usePerformanceMode";

// Utilities
export { useDebounce } from "./useDebounce";
export { useThrottle } from "./useThrottle";

// Keyboard
export { useKeyboardShortcut } from "./useKeyboardShortcut";
