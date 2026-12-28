import { useEffect, useRef, useState } from 'react';
import { onSavedElsewhere, readSaved, writeSaved } from '@/lib/storage';

interface SavedGameOptions<T> {
  key: string;
  /** What to save. `lastPlayed` is added here. */
  value: Omit<T, 'lastPlayed'>;
  /** False while there is nothing worth saving yet (a visitor who has only opened the page). */
  hasProgress: boolean;
  /**
   * Puts saved progress on screen. Called once on load ('load'), and again whenever another
   * tab saves ('sync'). `saved` is null when nothing is saved.
   */
  restore: (saved: Partial<T> | null, reason: 'load' | 'sync') => void;
}

/**
 * Keeps one game's progress in localStorage. Every game uses this, so they all get the same
 * three guarantees:
 * - nothing is saved before the old progress has been read, so opening a page can't blank it;
 * - two open tabs share progress instead of overwriting each other;
 * - starting again is saved too, so the old game doesn't come back after a reload.
 */
export function useSavedGame<T extends { lastPlayed: string }>({ key, value, hasProgress, restore }: SavedGameOptions<T>) {
  const [ready, setReady] = useState(false);

  const latestRestore = useRef(restore);
  useEffect(() => {
    latestRestore.current = restore;
  });

  useEffect(() => {
    latestRestore.current(readSaved<T>(key), 'load');
    // Same update as the restored progress, so the first save already contains it.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReady(true);
    return onSavedElsewhere(key, () => latestRestore.current(readSaved<T>(key), 'sync'));
  }, [key]);

  const json = JSON.stringify(value);
  useEffect(() => {
    if (!ready || (!hasProgress && readSaved(key) === null)) return;
    writeSaved(key, { ...JSON.parse(json), lastPlayed: new Date().toISOString() });
  }, [ready, key, json, hasProgress]);
}
