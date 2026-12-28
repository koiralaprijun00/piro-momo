'use client';

import { useEffect, useRef, useState } from 'react';
import { Link } from '@/i18n/navigation';
import type { Riddle } from '@/app/data/gau-khane-katha/gau-khane-katha-type';
import { RIDDLES_PER_PAGE, riddlePagePath, uniqueRiddles } from '@/lib/riddlePaging';
import { FUNNY_RIDDLE_IDS } from '@/lib/riddleExtras';
import { shareOrCopy } from '@/lib/share';

const COPY = {
  en: {
    search: 'Search all riddles', placeholder: 'Try “river” or “clock”', random: 'Random riddle', funny: 'Funny riddles', clear: 'Clear',
    show: 'Show answer', loading: 'Loading riddles…', failed: 'The riddles did not load. Check your connection and try again.',
    none: (q: string) => `No riddle matches “${q}”. Try a shorter word.`,
    count: (n: number, shown: number) => (n > shown ? `Showing ${shown} of ${n} riddles` : n === 1 ? '1 riddle' : `${n} riddles`),
    more: 'Show more', open: 'See it in the list', copy: 'Copy', copied: 'Copied', share: 'Share', copyFailed: 'Could not copy',
  },
  np: {
    search: 'सबै गाउँखाने कथामा खोज्नुहोस्', placeholder: 'जस्तै “जुनकिरी” वा “छाया”', random: 'जुनसुकै एउटा', funny: '', clear: 'हटाउनुहोस्',
    show: 'उत्तर हेर्नुहोस्', loading: 'कथाहरू आउँदै छन्…', failed: 'कथाहरू खुलेनन्। इन्टरनेट जाँचेर फेरि प्रयास गर्नुहोस्।',
    none: (q: string) => `“${q}” सँग मिल्ने कथा भेटिएन। छोटो शब्द प्रयास गर्नुहोस्।`,
    count: (n: number, shown: number) => (n > shown ? `${digits(n)} मध्ये ${digits(shown)} कथा` : `${digits(n)} कथा`),
    more: 'थप देखाउनुहोस्', open: 'सूचीमा हेर्नुहोस्', copy: 'कपी', copied: 'कपी भयो', share: 'शेयर', copyFailed: 'कपी भएन',
  },
};

function digits(n: number) {
  return String(n).replace(/\d/g, (d) => '०१२३४५६७८९'[Number(d)]);
}

/** Someone may paste a whole page into the search box; don't print all of it back. */
const shorten = (text: string) => (text.trim().length > 40 ? `${text.trim().slice(0, 40)}…` : text.trim());

type Locale = keyof typeof COPY;
const STEP = 20;
const buttonClass = 'min-h-11 rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50';

/** Copy and share one riddle. The answer stays out of the text, so friends can guess. */
export function RiddleActions({ question, path, locale }: { question: string; path: string; locale: Locale }) {
  const t = COPY[locale];
  const [status, setStatus] = useState('');
  const url = () => `${window.location.origin}/${locale}${path}`;

  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(''), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${question}\n${url()}`);
      setStatus(t.copied);
    } catch {
      setStatus(t.copyFailed);
    }
  };
  const share = async () => {
    const result = await shareOrCopy({ title: 'Piromomo', text: question, url: url() }, `${question}\n${url()}`);
    if (result === 'copied') setStatus(t.copied);
    if (result === 'failed') setStatus(t.copyFailed);
  };

  return (
    <div className="mt-3 flex flex-wrap items-center gap-2">
      <button type="button" onClick={copy} className={buttonClass}>{t.copy}</button>
      <button type="button" onClick={share} className={buttonClass}>{t.share}</button>
      <span role="status" className="text-sm text-gray-600">{status}</span>
    </div>
  );
}

export default function RiddleTools({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const all = useRef<Riddle[] | null>(null);
  const [state, setState] = useState<'idle' | 'loading' | 'failed'>('idle');
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Riddle[] | null>(null);
  const [shown, setShown] = useState(STEP);

  // A shared link ends in the riddle's id. Open it, so the reader lands on that riddle.
  useEffect(() => {
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ block: 'center' });
  }, []);

  // The full list is large, so it is fetched only when someone uses these tools.
  const load = async () => {
    if (all.current) return all.current;
    setState('loading');
    try {
      const list = locale === 'np'
        ? (await import('@/app/data/gau-khane-katha/gaukhanedata-np')).nepaliRiddles
        : (await import('@/app/data/gau-khane-katha/gaukhanedata-en')).englishRiddles;
      all.current = uniqueRiddles(list);
      setState('idle');
      return all.current;
    } catch {
      setState('failed');
      return null;
    }
  };

  const latestQuery = useRef('');
  const search = async (value: string) => {
    setQuery(value);
    latestQuery.current = value;
    const words = value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) return setResults(null);
    const list = await load();
    if (!list || latestQuery.current !== value) return;
    setShown(STEP);
    setResults(list.filter((r) => {
      const text = `${r.question} ${r.answer} ${r.answerEn ?? ''} ${r.answerNp ?? ''}`.toLowerCase();
      return words.every((word) => text.includes(word));
    }));
  };
  const pick = async (choose: (list: Riddle[]) => Riddle[]) => {
    setQuery('');
    latestQuery.current = '';
    const list = await load();
    if (!list) return;
    setShown(STEP);
    setResults(choose(list));
  };
  const clear = () => {
    setQuery('');
    latestQuery.current = '';
    setResults(null);
  };
  const pathOf = (riddle: Riddle) => {
    const page = Math.floor((all.current ?? []).indexOf(riddle) / RIDDLES_PER_PAGE) + 1;
    return `${riddlePagePath(page)}#${riddle.id}`;
  };

  return (
    <section aria-label={t.search} className="mb-8 rounded-xl border border-gray-200 bg-gray-50 p-4 sm:p-5">
      <label className="block font-semibold text-gray-900">
        {t.search}
        <input
          type="search"
          value={query}
          onChange={(e) => search(e.target.value)}
          placeholder={t.placeholder}
          className="mt-2 block min-h-12 w-full rounded-lg border border-gray-300 bg-white px-4 text-base font-normal focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
        />
      </label>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={() => pick((list) => [list[Math.floor(Math.random() * list.length)]])} className={buttonClass}>{t.random}</button>
        {locale === 'en' && (
          <button type="button" onClick={() => pick((list) => list.filter((r) => FUNNY_RIDDLE_IDS.includes(r.id)))} className={buttonClass}>{t.funny}</button>
        )}
        {results && <button type="button" onClick={clear} className={buttonClass}>{t.clear}</button>}
      </div>
      <p role="status" className="mt-3 text-sm text-gray-600 empty:hidden">
        {state === 'loading' ? t.loading : state === 'failed' ? t.failed
          : results && (results.length ? t.count(results.length, Math.min(shown, results.length)) : t.none(shorten(query)))}
      </p>
      {results && results.length > 0 && (
        <>
          <ul className="mt-3 space-y-3">
            {results.slice(0, shown).map((riddle) => {
              const translation = locale === 'np' ? riddle.answerEn : riddle.answerNp;
              return (
                <li key={riddle.id} className="rounded-xl border border-gray-200 bg-white p-4">
                  <details>
                    <summary className="cursor-pointer list-none">
                      <span className="text-gray-900">{riddle.question}</span>
                      <span className="ml-2 text-sm text-blue-600 underline">{t.show}</span>
                    </summary>
                    <p className="mt-3 rounded-lg bg-green-50 px-3 py-2 font-medium text-green-800">
                      {riddle.answer}{translation ? ` (${translation})` : ''}
                    </p>
                    <RiddleActions question={riddle.question} path={pathOf(riddle)} locale={locale} />
                    <Link href={pathOf(riddle)} className="mt-2 inline-block py-2 text-sm text-blue-700 underline">{t.open}</Link>
                  </details>
                </li>
              );
            })}
          </ul>
          {results.length > shown && (
            <button type="button" onClick={() => setShown(shown + STEP)} className={`${buttonClass} mt-3`}>{t.more}</button>
          )}
        </>
      )}
    </section>
  );
}
