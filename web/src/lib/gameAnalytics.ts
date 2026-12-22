import { useMemo, useRef } from 'react';
import { useLocale } from 'next-intl';

export const GAME_ANALYTICS_KEY = 'piromomo.gameAnalytics';

type Game = 'spend' | 'general-knowledge' | 'guess-the-word';
type Event = 'game_start' | 'game_complete' | 'receipt_view';

export function useGameAnalytics(game: Game) {
  const locale = useLocale();

  const round = useRef<{ started: number; mode: string } | null>(null);

  return useMemo(() => {

    function send(event: Event, score?: number) {
      if (!round.current || process.env.NODE_ENV !== 'production') return;
      try {
        if (localStorage.getItem(GAME_ANALYTICS_KEY) !== 'yes') return;
        const analytics = window as Window & {
          gtag?: (command: string, name: string, params: Record<string, string | number>) => void;
        };
        analytics.gtag?.('event', event, {
          game_id: game,
          locale,
          mode: round.current.mode,
          ...(score === undefined ? {} : { score }),
          ...(event === 'game_start' ? {} : { elapsed_seconds: Math.round((performance.now() - round.current.started) / 1000) }),
        });
      } catch {
        // Storage or tracking can be blocked independently of gameplay.
      }
    }

    return {
      start(mode: string) {
        if (round.current) return;
        round.current = { started: performance.now(), mode };
        send('game_start');
      },
      complete(score: number) {
        send('game_complete', score);
        round.current = null;
      },
      reset() {
        round.current = null;
      },
      viewReceipt() {
        send('receipt_view');
      },
    };
  }, [game, locale]);
}
