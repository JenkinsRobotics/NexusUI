// A small preference kept on the device (which view, whether a panel is open). Never app data.
import { useState } from 'react';

export function useStored<T extends string>(key: string, allowed: readonly T[], initial: T): [T, (value: T) => void] {
  const [value, setValue] = useState<T>(() => {
    try { const saved = localStorage.getItem(key) as T | null; return saved !== null && allowed.includes(saved) ? saved : initial; } catch { return initial; }
  });
  return [value, next => { setValue(next); try { localStorage.setItem(key, next); } catch { /* a device preference only */ } }];
}
