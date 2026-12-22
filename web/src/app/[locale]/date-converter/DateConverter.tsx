'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { useTranslations } from 'next-intl';
import {
  AD_MONTHS, BS_MONTHS, LAST_CONFIRMED_BS_YEAR, clampDate, convertDate, dayBounds, fullDate,
  kathmanduDate, monthBounds, nepaliDigits, numericDate, type CalendarDate,
} from './calendar';

const range = (first: number, last: number) => Array.from({ length: last - first + 1 }, (_, i) => first + i);

const COPY = {
  en: {
    today: "Today's Nepali date", inNepal: 'Date in Nepal right now', copy: 'Copy date', copied: 'Copied',
    copyFailed: 'Could not copy. Select the date and copy it by hand.', useToday: "Use today's date",
    provisional: 'This date is in a future Nepali year. Month lengths are fixed only when the official calendar is published, so it may move by a day.',
  },
  np: {
    today: 'आजको नेपाली मिति', inNepal: 'नेपालमा अहिलेको मिति', copy: 'मिति कपी गर्नुहोस्', copied: 'कपी भयो',
    copyFailed: 'कपी भएन। मिति छानेर आफैं कपी गर्नुहोस्।', useToday: 'आजको मिति राख्नुहोस्',
    provisional: 'यो मिति आगामी नेपाली वर्षको हो। आधिकारिक पात्रो प्रकाशित भएपछि मात्र महिनाका दिन पक्का हुन्छन्, त्यसैले एक दिन फरक पर्न सक्छ।',
  },
};

/** Re-checks the date every minute, so a page left open past midnight in Nepal stays right. */
const subscribeToClock = (notify: () => void) => {
  const timer = setInterval(notify, 60_000);
  document.addEventListener('visibilitychange', notify);
  return () => {
    clearInterval(timer);
    document.removeEventListener('visibilitychange', notify);
  };
};

export function TodayCard({ initialToday, np }: { initialToday: string; np: boolean }) {
  const key = useSyncExternalStore(subscribeToClock, () => numericDate(kathmanduDate(new Date())), () => initialToday);
  const [year, month, day] = key.split('-').map(Number);
  const today = convertDate({ year, month, day }, false);
  if (!today) return null;
  const t = COPY[np ? 'np' : 'en'];
  return (
    <section aria-labelledby="today-heading" className="mx-3 mb-4 rounded-lg bg-white/15 p-4 text-white sm:mx-4">
      <h2 id="today-heading" className="text-sm font-semibold">{t.today}</h2>
      <p className="mt-1 text-2xl font-bold sm:text-3xl">{fullDate(today.bs, true, np, today.ad)}</p>
      <p className="mt-1 text-white/90">{fullDate(today.ad, false, np, today.ad)}</p>
      <p className="mt-1 text-xs text-white/80">{t.inNepal}</p>
    </section>
  );
}

function Picker({ bs, date, onChange, np }: {
  bs: boolean; date: CalendarDate; onChange: (date: CalendarDate) => void; np: boolean;
}) {
  const t = useTranslations('Translations.dateConverter');
  const digits = (n: number) => (np ? nepaliDigits(n) : String(n));
  const months = monthBounds(date.year, bs);
  const days = dayBounds(date.year, date.month, bs);
  const names = (bs ? BS_MONTHS : AD_MONTHS)[np ? 'np' : 'en'];
  const fields = [
    { key: 'year', values: bs ? range(2000, 2090) : range(1943, 2034), label: digits },
    { key: 'month', values: range(months.first, months.last), label: (m: number) => `${digits(m)} ${names[m - 1]}` },
    { key: 'day', values: range(days.first, days.last), label: digits },
  ] as const;

  return (
    <div className={`grid grid-cols-[1.15fr_1.9fr_0.85fr] gap-1.5 rounded-xl border p-2 shadow-sm sm:grid-cols-3 sm:gap-4 sm:p-6 ${bs ? 'border-red-100' : 'border-blue-100'}`}>
      {fields.map(({ key, values, label }) => (
        <label key={key} className={`block text-sm font-medium ${bs ? 'text-red-800' : 'text-blue-800'}`}>
          {t(key)}
          {/* Native selects: phones show their own full-size picker. */}
          <select
            value={date[key]}
            onChange={(e) => onChange(clampDate({ ...date, [key]: Number(e.target.value) }, bs))}
            className="mt-2 block min-h-12 w-full rounded-lg border border-gray-300 bg-white px-1 text-base sm:px-3 text-gray-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
          >
            {values.map((value) => <option key={value} value={value}>{label(value)}</option>)}
          </select>
        </label>
      ))}
    </div>
  );
}

export default function DateConverter({ initialToday, np }: { initialToday: CalendarDate; np: boolean }) {
  const t = useTranslations('Translations.dateConverter');
  const copy = COPY[np ? 'np' : 'en'];
  const [bs, setBs] = useState(false); // which calendar the visitor is typing in
  const [date, setDate] = useState(initialToday);
  const [copyState, setCopyState] = useState<{ value: string; ok: boolean } | null>(null);

  useEffect(() => {
    if (!copyState) return;
    const timer = setTimeout(() => setCopyState(null), 3000);
    return () => clearTimeout(timer);
  }, [copyState]);

  const result = convertDate(date, bs);
  const output = result && (bs ? result.ad : result.bs);
  const value = output ? numericDate(output) : '';
  const copyStatus = copyState?.value === value ? copyState : null;

  // Switching direction keeps the same day, shown in the other calendar.
  const switchTo = (next: boolean) => {
    if (next === bs || !result) return;
    setBs(next);
    setDate(next ? result.bs : result.ad);
  };

  const useToday = () => {
    const today = convertDate(kathmanduDate(new Date()), false);
    if (today) setDate(bs ? today.bs : today.ad);
  };

  const copyResult = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopyState({ value, ok: true });
    } catch {
      setCopyState({ value, ok: false });
    }
  };

  return (
    <div className="rounded-lg bg-white p-4 sm:p-6 md:p-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-lg bg-gray-100 p-1 shadow-inner">
          {[false, true].map((tab) => (
            <button
              key={String(tab)}
              type="button"
              onClick={() => switchTo(tab)}
              aria-pressed={bs === tab}
              className={`min-h-11 rounded-md px-3 py-2 text-sm font-bold transition-all duration-200 sm:px-4 ${
                bs !== tab ? 'text-gray-600 hover:bg-gray-200'
                  : tab ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-md'
                    : 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md'
              }`}
            >
              {t(tab ? 'toEnglish' : 'toNepali')}
            </button>
          ))}
        </div>
        <button type="button" onClick={useToday} className="min-h-11 text-sm font-semibold text-blue-700 underline">
          {copy.useToday}
        </button>
      </div>

      <Picker bs={bs} date={date} onChange={setDate} np={np} />

      {result && output && (
        <div className={`mt-6 rounded-lg border p-4 shadow-md ${bs ? 'border-red-200 bg-red-50' : 'border-blue-200 bg-blue-50'}`}>
          <div aria-live="polite">
            <h2 className="text-base text-gray-700">{t('convertedDate')} ({bs ? 'AD' : 'BS'}):</h2>
            <p className="text-2xl font-bold text-gray-900 sm:text-3xl">{fullDate(output, !bs, np, result.ad)}</p>
            <p className="mt-1 text-lg text-gray-600">{value}</p>
          </div>
          {result.bs.year > LAST_CONFIRMED_BS_YEAR && <p className="mt-2 text-sm text-amber-800">{copy.provisional}</p>}
          <button
            type="button"
            onClick={copyResult}
            className={`mt-4 min-h-12 w-full rounded-xl px-6 font-medium text-white transition sm:w-auto ${bs ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-600 hover:bg-blue-700'}`}
          >
            {copyStatus?.ok ? `✓ ${copy.copied}` : copy.copy}
          </button>
          <p role="status" className="mt-2 text-sm text-red-700 empty:hidden">{copyStatus && !copyStatus.ok ? copy.copyFailed : ''}</p>
        </div>
      )}
    </div>
  );
}
