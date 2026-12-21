// src/hooks/useCooldown.js
// A simple countdown used by "Resend email" buttons so people can't spam them.
//
//   const cooldown = useCooldown(60);
//   cooldown.start();        // begins a 60 second countdown
//   cooldown.active          // true while counting down
//   cooldown.remaining       // seconds left (60, 59, 58, ...)

import { useCallback, useEffect, useState } from 'react';

export function useCooldown(seconds = 60) {
  const [remaining, setRemaining] = useState(0);

  useEffect(() => {
    if (remaining <= 0) return undefined;
    const timer = setTimeout(() => setRemaining((value) => value - 1), 1000);
    return () => clearTimeout(timer);
  }, [remaining]);

  const start = useCallback(() => setRemaining(seconds), [seconds]);

  return { remaining, active: remaining > 0, start };
}