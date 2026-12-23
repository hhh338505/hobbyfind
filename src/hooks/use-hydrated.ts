'use client';

import { useEffect, useState } from 'react';

/** Returns true only after the client has mounted (safe for SSR/hydration-sensitive UI). */
export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  return hydrated;
}