"use client";

import { useState, useEffect } from "react";

interface PerformanceInfo {
  /** Whether the device is considered low-performance */
  isLowPerformance: boolean;
  /** Number of logical CPU cores (0 if unknown) */
  cpuCores: number;
  /** Device memory in GB (0 if unknown) */
  deviceMemory: number;
  /** Whether user prefers reduced motion */
  prefersReducedMotion: boolean;
}

/**
 * Hook for detecting device performance capabilities
 * Useful for conditionally enabling heavy animations or effects
 */
export function usePerformanceMode(): PerformanceInfo {
  const [info, setInfo] = useState<PerformanceInfo>({
    isLowPerformance: false,
    cpuCores: 0,
    deviceMemory: 0,
    prefersReducedMotion: false,
  });

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const cpuCores = navigator.hardwareConcurrency || 0;

    // deviceMemory is non-standard, primarily Chrome/Edge
    const deviceMemory =
      (navigator as Navigator & { deviceMemory?: number }).deviceMemory || 0;

    // Determine if low performance
    const isLowPerformance =
      prefersReducedMotion ||
      (cpuCores > 0 && cpuCores <= 4) ||
      (deviceMemory > 0 && deviceMemory <= 4);

    setInfo({
      isLowPerformance,
      cpuCores,
      deviceMemory,
      prefersReducedMotion,
    });
  }, []);

  return info;
}
