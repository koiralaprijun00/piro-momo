'use client';

import { useState, useSyncExternalStore } from 'react';
import { GAME_ANALYTICS_KEY } from '@/lib/gameAnalytics';

function subscribe(refresh: () => void) {
  window.addEventListener('storage', refresh);
  window.addEventListener('game-preference', refresh);
  return () => {
    window.removeEventListener('storage', refresh);
    window.removeEventListener('game-preference', refresh);
  };
}

function readPreference() {
  try {
    return localStorage.getItem(GAME_ANALYTICS_KEY) === 'yes';
  } catch {
    return false;
  }
}

export default function GameAnalyticsPreference({ nepali }: { nepali: boolean }) {
  const enabled = useSyncExternalStore(subscribe, readPreference, () => false);
  const [blocked, setBlocked] = useState(false);

  if (blocked) return <p>{nepali ? 'ब्राउजरले यो विकल्प सुरक्षित गर्न सकेन।' : 'Your browser could not save this preference.'}</p>;

  return (
    <label className="flex items-start gap-3">
      <input type="checkbox" className="mt-1 h-5 w-5 shrink-0" checked={enabled}
        onChange={({ target }) => {
          try {
            localStorage.setItem(GAME_ANALYTICS_KEY, target.checked ? 'yes' : 'no');
            window.dispatchEvent(new Event('game-preference'));
          } catch {
            setBlocked(true);
          }
        }}
      />
      {nepali ? 'यस ब्राउजरबाट खेल गतिविधिको विवरण पठाउन अनुमति दिन्छु।' : 'Allow optional gameplay events from this browser.'}
    </label>
  );
}
