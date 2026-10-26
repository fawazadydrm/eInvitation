"use client";

import { useEffect, useState } from "react";

export interface CountdownValue {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  /** True once the target instant has passed. */
  isPast: boolean;
}

const ZERO: CountdownValue = {
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
  isPast: false,
};

function diff(target: number): CountdownValue {
  const delta = target - Date.now();
  if (delta <= 0) return { ...ZERO, isPast: true };

  const totalSeconds = Math.floor(delta / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    isPast: false,
  };
}

/**
 * Live countdown to an ISO date string (timezone-aware).
 * Updates once per second and cleans its interval on unmount.
 */
export function useCountdown(targetIso: string): CountdownValue {
  const target = new Date(targetIso).getTime();
  const [value, setValue] = useState<CountdownValue>(ZERO);

  useEffect(() => {
    // Set immediately so there is no one-second blank on first paint.
    setValue(diff(target));
    const id = window.setInterval(() => setValue(diff(target)), 1000);
    return () => window.clearInterval(id);
  }, [target]);

  return value;
}
