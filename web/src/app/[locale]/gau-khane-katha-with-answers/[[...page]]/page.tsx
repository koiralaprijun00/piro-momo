import { Fragment } from 'react';
import { RiddleMobileAd, RiddleSideAds } from '@/components/RiddleAds';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import ContentPage from '@/components/ContentPage';
import PageSeo from '@/components/PageSeo';
import { buildPageMetadata } from '@/lib/seo';
import { listRiddles, riddleOfTheDay, riddlePagePath, riddlesOnPage } from '@/lib/riddleList';
import { RIDDLE_EXPLANATIONS, TRADITIONAL_RIDDLES } from '@/lib/riddleExtras';
import RiddleTools, { RiddleActions } from '@/components/RiddleTools';
import type { SiteLocale } from '@/lib/site';

// Server-rendered list of riddles with tap-to-show answers. /gau-khane-katha-with-answers
// is page 1; /gau-khane-katha-with-answers/2, /3… hold the next 100 each.

type Params = Promise<{ locale: string; page?: string[] }>;

const toLocale = (value: string): SiteLocale => (value === 'np' ? 'np' : 'en');

const nepaliDigits = (n: number) => String(n).replace(/\d/g, (d) => '०१२३४५६७८९'[Number(d)]);

/** Page number from the URL, or null for anything invalid ("/1", "/abc", "/2/3"). */
function parsePage(segments?: string[]): number | null {
  if (!segments || segments.length === 0) return 1;
  if (segments.length > 1 || !/^[2-9]\d*$|^1\d+$/.test(segments[0])) return null;
  return Number(segments[0]);
}

const COPY = {
  en: {
    title: 'Riddles with Answers',
    intro: [
      'Here are English riddles with their answers, in the style of Nepali gau khane katha. Tap any riddle to see the answer, with the Nepali word in brackets.',
      'Want to test yourself first? Play the riddle game: you type the answer and get three tries before it is shown.',
    ],
    cta: 'Play the riddle game',
    show: 'Show answer',
    page: (n: number, of: number) => `Page ${n} of ${of}`,
    prev: '← Previous',
    next: 'Next →',
    pagination: 'Riddle pages',
    daily: 'Riddle of the day',
    dailyNote: 'A new riddle every day at midnight in Nepal.',
    why: 'Why:',
    nepaliLink: 'Looking for Nepali riddles? See the Nepali gau khane katha list.',
  },
  np: {
    title: 'गाउँखाने कथा उत्तरसहित',
    intro: [
      'यहाँ हजारभन्दा बढी नेपाली गाउँखाने कथा उत्तरसहित छन्। उत्तर हेर्न कुनै पनि कथामा थिच्नुहोस्; कोष्ठमा अंग्रेजी अर्थ पनि छ।',
      'पहिले आफैं जाँच्न चाहनुहुन्छ? गाउँखाने कथा खेल खेल्नुहोस्: उत्तर टाइप गर्नुहोस्, उत्तर देखाउनुअघि तीन मौका पाइन्छ।',
    ],
    cta: 'गाउँखाने कथा खेल्नुहोस्',
    show: 'उत्तर हेर्नुहोस्',
    page: (n: number, of: number) => `पृष्ठ ${nepaliDigits(n)} / ${nepaliDigits(of)}`,
    prev: '← अघिल्लो',
    next: 'अर्को →',
    pagination: 'कथाका पृष्ठहरू',
    daily: 'आजको गाउँखाने कथा',
    dailyNote: 'हरेक दिन नेपाली समयअनुसार मध्यरातमा नयाँ कथा आउँछ।',
    why: '',
    nepaliLink: '',
  },
} as const;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale: localeParam, page: segments } = await params;
  const locale = toLocale(localeParam);
  const page = parsePage(segments);
  const data = page === null ? null : riddlesOnPage(locale, page);
  if (!data || page === null) return { alternates: null, robots: { index: false } };
  const first = data.start + 1;
  const last = data.start + data.riddles.length;
  const sample = data.riddles[0].question;
  const clue = sample.length > 80 ? sample.slice(0, 80).replace(/\s+\S*$/, '') + '…' : sample;
  const description = locale === 'np'
    ? `गाउँखाने कथा ${nepaliDigits(first)}–${nepaliDigits(last)} उत्तरसहित। पहिलो प्रश्न — ${clue}`
    : `Riddles ${first}–${last} with answers. Try the first clue before revealing the answer — ${clue}`;
  const suffix = page > 1 ? (locale === 'np' ? ` – पृष्ठ ${nepaliDigits(page)}` : ` – Page ${page}`) : '';
  return buildPageMetadata('/gau-khane-katha-with-answers', locale, {
    urlPath: riddlePagePath(page),
    titleSuffix: suffix,
    description: page > 1 ? description : undefined,
    // The English and Nepali lists are different riddles, so only page 1 pairs up.
    hreflang: page === 1,
  });
}

export default async function RiddlesWithAnswersPage({ params }: { params: Params }) {
  const { locale: localeParam, page: segments } = await params;
  const locale = toLocale(localeParam);
  const page = parsePage(segments);
  const data = page === null ? null : riddlesOnPage(locale, page);
  if (!data || page === null) notFound();

  const showsTraditional = locale === 'en' && page === 1;
  const nepaliById = showsTraditional ? new Map(listRiddles('np').map((r) => [r.id, r])) : null;
  const traditional = nepaliById ? TRADITIONAL_RIDDLES.map((r) => ({ ...r, nepali: nepaliById.get(r.id) })) : [];
  const showAds = locale === 'en' && page === 1;
  const mobileSlot = process.env.RIDDLE_MOBILE_AD_SLOT?.trim() ?? '3422316083';
  const t = COPY[locale];
  const daily = page === 1 ? riddleOfTheDay(locale) : null;
  const number = (i: number) => (locale === 'np' ? nepaliDigits(i) : String(i));

  return (
    <div className="relative mx-auto max-w-[1320px]">
      {showAds && <RiddleSideAds />}
      <ContentPage
        title={page > 1 ? `${t.title} – ${t.page(page, data.pages)}` : t.title}
        intro={page === 1 ? [...t.intro] : []}
        cta={{ href: '/gau-khane-katha', label: t.cta }}
      >
        {daily && (
          <section aria-labelledby="daily-riddle" className="mb-6 rounded-xl border border-blue-200 bg-blue-50 p-4 sm:p-5">
            <h2 id="daily-riddle" className="font-bold text-blue-900">{t.daily}</h2>
            <details className="mt-2">
              <summary className="cursor-pointer list-none text-lg text-gray-900">
                {daily.riddle.question} <span className="ml-1 text-sm text-blue-700 underline">{t.show}</span>
              </summary>
              <p className="mt-3 font-medium text-green-800">
                {daily.riddle.answer}
                {locale === 'np' ? daily.riddle.answerEn && ` (${daily.riddle.answerEn})` : daily.riddle.answerNp && ` (${daily.riddle.answerNp})`}
              </p>
              <RiddleActions question={daily.riddle.question} path={`${riddlePagePath(daily.page)}#${daily.riddle.id}`} locale={locale} />
            </details>
            <p className="mt-2 text-sm text-gray-600">{t.dailyNote}</p>
          </section>
        )}
        <RiddleTools locale={locale} />
        <p className="text-sm text-gray-500 mb-4">{t.page(page, data.pages)}</p>
        <ol className="space-y-3 list-none">
          {data.riddles.map((riddle, i) => {
            const translation = locale === 'np' ? riddle.answerEn : riddle.answerNp;
            return (
              <Fragment key={riddle.id}>
                <li id={riddle.id} className="scroll-mt-24 rounded-xl border border-gray-200 bg-white p-4 shadow-sm target:border-blue-500 target:ring-2 target:ring-blue-200">
                  <details>
                    <summary className="cursor-pointer list-none">
                      <span className="mr-2 font-semibold text-blue-700">{number(data.start + i + 1)}.</span>
                      <span className="text-gray-900">{riddle.question}</span>
                      <span className="ml-2 text-sm text-blue-600 underline">{t.show}</span>
                    </summary>
                    <p className="mt-3 rounded-lg bg-green-50 px-3 py-2 font-medium text-green-800">
                      {riddle.answer}
                      {translation ? <span className="font-normal text-green-700"> ({translation})</span> : null}
                    </p>
                    {locale === 'en' && RIDDLE_EXPLANATIONS[riddle.id] && (
                      <p className="mt-2 px-3 text-gray-700">{t.why} {RIDDLE_EXPLANATIONS[riddle.id]}</p>
                    )}
                    <RiddleActions question={riddle.question} path={`${riddlePagePath(page)}#${riddle.id}`} locale={locale} />
                  </details>
                </li>
                {showAds && i === 9 && mobileSlot && /^\d+$/.test(mobileSlot) && (
                  <li role="presentation" className="hidden min-[340px]:block xl:hidden">
                    <RiddleMobileAd slot={mobileSlot} />
                  </li>
                )}
              </Fragment>
            );
          })}
        </ol>

        <nav aria-label={t.pagination} className="mt-8 flex flex-wrap items-center gap-2">
          {page > 1 && (
            <Link href={riddlePagePath(page - 1)} className="rounded-full border px-3 py-1 text-sm hover:bg-gray-50">
              {t.prev}
            </Link>
          )}
          {Array.from({ length: data.pages }, (_, i) => i + 1).map((n) =>
            n === page ? (
              <span key={n} aria-current="page" className="rounded-full bg-blue-600 px-3 py-1 text-sm text-white">
                {number(n)}
              </span>
            ) : (
              <Link key={n} href={riddlePagePath(n)} className="rounded-full border px-3 py-1 text-sm hover:bg-gray-50">
                {number(n)}
              </Link>
            )
          )}
          {page < data.pages && (
            <Link href={riddlePagePath(page + 1)} className="rounded-full border px-3 py-1 text-sm hover:bg-gray-50">
              {t.next}
            </Link>
          )}
        </nav>

        {showsTraditional && (
          <section aria-labelledby="traditional" className="mt-10">
            <h2 id="traditional" className="mb-2 text-2xl font-bold text-gray-900">Gau khane katha in English</h2>
            <p className="mb-4 text-gray-600">Ten traditional Nepali riddles, with the original wording and an English translation.</p>
            <ul className="space-y-3">
              {traditional.map(({ id, question, answer, nepali }) => (
                <li key={id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                  <details>
                    <summary className="cursor-pointer list-none">
                      <span className="block text-gray-900">{question}</span>
                      <span lang="ne" className="mt-1 block text-gray-600">{nepali?.question}</span>
                      <span className="text-sm text-blue-600 underline">{t.show}</span>
                    </summary>
                    <p className="mt-3 rounded-lg bg-green-50 px-3 py-2 font-medium text-green-800">
                      {answer} <span lang="ne" className="font-normal text-green-700">({nepali?.answer})</span>
                    </p>
                  </details>
                </li>
              ))}
            </ul>
          </section>
        )}

        {locale === 'en' && page === 1 && (
          <p className="mt-6 text-sm text-gray-600">
            <Link href={riddlePagePath(1)} locale="np" className="text-blue-700 underline">
              {t.nepaliLink}
            </Link>
          </p>
        )}
      </ContentPage>
      <PageSeo path="/gau-khane-katha-with-answers" locale={locale} isGame={false} pageNumber={page > 1 ? page : undefined} />
    </div>
  );
}
