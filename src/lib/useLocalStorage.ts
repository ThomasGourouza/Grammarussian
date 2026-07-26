import { useCallback, useEffect, useState } from 'react';

/**
 * A useState-like hook that persists to localStorage under a namespaced key.
 * SSR-safe and resilient to malformed stored JSON.
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T,
): [T, (value: T | ((prev: T) => T)) => void] {
  const storageKey = `grammarussian:${key}`;

  const readValue = useCallback((): T => {
    if (typeof window === 'undefined') return initialValue;
    try {
      const item = window.localStorage.getItem(storageKey);
      return item != null ? (JSON.parse(item) as T) : initialValue;
    } catch {
      return initialValue;
    }
    // initialValue is intentionally excluded — we only want the key to matter.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey]);

  const [stored, setStored] = useState<T>(readValue);

  const setValue = useCallback(
    (value: T | ((prev: T) => T)) => {
      setStored((prev) => {
        const next = value instanceof Function ? value(prev) : value;
        try {
          window.localStorage.setItem(storageKey, JSON.stringify(next));
        } catch {
          /* storage full or unavailable — keep in-memory value */
        }
        return next;
      });
    },
    [storageKey],
  );

  // Keep multiple tabs / instances in sync.
  useEffect(() => {
    function onStorage(e: StorageEvent) {
      if (e.key === storageKey && e.newValue != null) {
        try {
          setStored(JSON.parse(e.newValue) as T);
        } catch {
          /* ignore */
        }
      }
    }
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [storageKey]);

  return [stored, setValue];
}
