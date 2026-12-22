import AdSenseGoogle from '@/components/AdSenseGoogle';
import { JsonLd } from '@/components/PageSeo';
import { Link } from '@/i18n/navigation';
import { getTranslations } from 'next-intl/server';
import DateConverter, { TodayCard } from './DateConverter';
import {
  BS_MONTHS, LAST_CONFIRMED_BS_YEAR, convertDate, dayBounds, fullDate, kathmanduDate, nepaliDigits, numericDate, shortDate,
  type CalendarDate,
} from './calendar';

// Rendered per request: the page shows today's date.
export const dynamic = 'force-dynamic';

const COPY = {
  en: {
    howTitle: 'How to convert a date',
    how: [
      ['BS to AD (Nepali to English)', 'Choose “Nepali to English”, then pick the Nepali year, month and day. The English date and weekday appear straight away.'],
      ['AD to BS (English to Nepali)', 'Choose “English to Nepali”, then pick the English year, month and day. The Nepali date and weekday appear straight away.'],
      ['Copy the result', 'Press “Copy date” to copy the converted date as year-month-day, ready to paste into a form or message.'],
    ],
    monthsTitle: (y: string) => `Nepali months and English dates in ${y} BS`,
    monthsIntro: 'Nepali months start in the middle of an English month. These are the exact dates for this Nepali year; they can shift by a day in other years.',
    monthsHead: ['#', 'Nepali month', 'English dates', 'Days'],
    examplesTitle: 'Examples',
    examplesHead: ['Example', 'Nepali date (BS)', 'English date (AD)'],
    examples: ['New Year 2082 BS', 'New Year 2083 BS', 'Birthday in 2050 BS', '1 January 2000 AD', 'Constitution Day 2072 BS'],
    faqTitle: 'Questions about Nepali dates',
    faq: [
      ['How many years ahead is the Nepali calendar?', 'Bikram Sambat (BS) is 57 years ahead of AD from the Nepali New Year in mid-April to the end of December, and 56 years ahead from January to mid-April. For example, April 14, 2026 was the first day of 2083 BS.'],
      ['Can I just add 56 years and 8 months?', 'That gives a rough answer only. Nepali months have 29 to 32 days and the lengths change from year to year, so an exact date needs a calendar table. This converter uses one.'],
      ['Which dates can I convert?', 'Nepali dates from 1 Baisakh 2000 to the end of Chaitra 2090 BS, which is April 14, 1943 to April 13, 2034 AD.'],
      ['How accurate is it?', 'We checked every date in the range converts both ways to the same day, and compared the month lengths with a second published table. The two agree for 2000 to 2083 BS, except that dates in Jestha 2062 differ by one day. From 2084 BS the official calendar is not yet fixed, so treat those dates as provisional.'],
      ['Can I use the result on official documents?', 'Check it against your citizenship certificate, passport or birth certificate first. The date printed on your document is the one that counts.'],
    ],
    moreTitle: 'More about the Nepali year',
    more: [['/guess-festival', 'Guess Nepali festivals from Dashain to Holi'], ['/kings-of-nepal/about', 'Kings of Nepal with reign dates in BS and AD'], ['/nepal-gk-questions', 'Nepal general knowledge questions']],
  },
  np: {
    howTitle: 'मिति कसरी रूपान्तरण गर्ने',
    how: [
      ['वि.सं. बाट ई.सं. (नेपालीबाट अंग्रेजी)', '“नेपालीबाट अंग्रेजी” छानेर नेपाली वर्ष, महिना र दिन राख्नुहोस्। अंग्रेजी मिति र बार तुरुन्तै देखिन्छ।'],
      ['ई.सं. बाट वि.सं. (अंग्रेजीबाट नेपाली)', '“अंग्रेजीबाट नेपाली” छानेर अंग्रेजी वर्ष, महिना र दिन राख्नुहोस्। नेपाली मिति र बार तुरुन्तै देखिन्छ।'],
      ['मिति कपी गर्ने', '“मिति कपी गर्नुहोस्” थिचेपछि मिति वर्ष-महिना-दिन क्रममा कपी हुन्छ। फारम वा सन्देशमा टाँस्न सकिन्छ।'],
    ],
    monthsTitle: (y: string) => `वि.सं. ${y} का नेपाली महिना र अंग्रेजी मिति`,
    monthsIntro: 'नेपाली महिना अंग्रेजी महिनाको बीचतिर सुरु हुन्छ। यी यसै वर्षका ठ्याक्कै मिति हुन्; अरू वर्षमा एक दिन तलमाथि हुन सक्छ।',
    monthsHead: ['#', 'नेपाली महिना', 'अंग्रेजी मिति', 'दिन'],
    examplesTitle: 'उदाहरण',
    examplesHead: ['उदाहरण', 'नेपाली मिति (वि.सं.)', 'अंग्रेजी मिति (ई.सं.)'],
    examples: ['नयाँ वर्ष २०८२', 'नयाँ वर्ष २०८३', 'वि.सं. २०५० को जन्मदिन', 'सन् २००० जनवरी १', 'संविधान दिवस २०७२'],
    faqTitle: 'नेपाली मितिबारे प्रश्नहरू',
    faq: [
      ['नेपाली पात्रो अंग्रेजीभन्दा कति वर्ष अगाडि छ?', 'वैशाखदेखि डिसेम्बरको अन्त्यसम्म विक्रम सम्वत् ५७ वर्ष अगाडि हुन्छ, र जनवरीदेखि चैतको अन्त्यसम्म ५६ वर्ष। जस्तै, सन् २०२६ अप्रिल १४ मा वि.सं. २०८३ सुरु भयो।'],
      ['५६ वर्ष ८ महिना जोडे पुग्छ?', 'त्यसले अन्दाजी मिति मात्र दिन्छ। नेपाली महिना २९ देखि ३२ दिनसम्मका हुन्छन् र हरेक वर्ष फरक पर्छन्। ठ्याक्कै मितिका लागि पात्रोको तालिका चाहिन्छ, यहाँ त्यही प्रयोग भएको छ।'],
      ['कुन मितिसम्म रूपान्तरण गर्न सकिन्छ?', 'वि.सं. २००० वैशाख १ देखि २०९० चैतको अन्त्यसम्म, अर्थात् सन् १९४३ अप्रिल १४ देखि २०३४ अप्रिल १३ सम्म।'],
      ['यो कत्तिको सही छ?', 'सबै मिति दुवैतर्फ रूपान्तरण गर्दा उही दिन आउँछ भनेर जाँचिएको छ, र महिनाका दिन अर्को प्रकाशित तालिकासँग दाँजिएको छ। वि.सं. २००० देखि २०८३ सम्म दुवै मिल्छन्, २०६२ जेठका मितिमा मात्र एक दिनको फरक छ। २०८४ देखिको आधिकारिक पात्रो तय नभएकाले ती मिति अस्थायी हुन्।'],
      ['सरकारी कागजातमा प्रयोग गर्न मिल्छ?', 'पहिले नागरिकता, राहदानी वा जन्मदर्ताको मितिसँग भिडाउनुहोस्। कागजातमा लेखिएको मिति नै मान्य हुन्छ।'],
    ],
    moreTitle: 'नेपाली वर्षबारे थप',
    more: [['/guess-festival', 'दशैंदेखि होलीसम्मका चाडपर्व चिन्नुहोस्'], ['/kings-of-nepal/about', 'नेपालका राजा र उनीहरूको शासनकाल'], ['/nepal-gk-questions', 'नेपाल सामान्य ज्ञान प्रश्नोत्तर']],
  },
};

// Converted by the same code as the tool, so the examples can't disagree with it.
const EXAMPLES: [CalendarDate, boolean][] = [
  [{ year: 2082, month: 1, day: 1 }, true],
  [{ year: 2083, month: 1, day: 1 }, true],
  [{ year: 2050, month: 5, day: 15 }, true],
  [{ year: 2000, month: 1, day: 1 }, false],
  [{ year: 2072, month: 6, day: 3 }, true],
];

const cell = 'px-3 py-2';

function Table({ head, children }: { head: string[]; children: React.ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-gray-50 text-gray-600">
          <tr>{head.map((h) => <th key={h} scope="col" className={`${cell} font-semibold`}>{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-gray-100 bg-white text-gray-700">{children}</tbody>
      </table>
    </div>
  );
}

function SideAd({ slot, className }: { slot: string; className: string }) {
  return (
    <div className={`hidden lg:block w-[160px] sticky top-24 self-start h-[600px] ${className}`}>
      <div className="w-[160px] h-[600px]">
        <AdSenseGoogle adSlot={slot} adFormat="vertical" style={{ width: '160px', height: '400px' }} />
      </div>
    </div>
  );
}

export default async function DateConverterPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const np = localeParam === 'np';
  const locale = np ? 'np' : 'en';
  const t = await getTranslations({ locale, namespace: 'Translations.dateConverter' });
  const copy = COPY[locale];
  const today = kathmanduDate(new Date());
  const bsYear = convertDate(today, false)?.bs.year ?? LAST_CONFIRMED_BS_YEAR;
  const num = (n: number) => (np ? nepaliDigits(n) : String(n));

  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex flex-1 flex-col md:flex-row">
        <SideAd slot="6865219846" className="ml-4" />
        <main className="mx-auto w-full min-w-0 max-w-4xl flex-1 px-4 py-8">
          <div className="mb-10 rounded-xl bg-gradient-to-br from-blue-600 to-red-500 p-1 shadow-lg">
            <div className="mx-3 my-5 text-white sm:mx-4 sm:my-6">
              <h1 className="text-3xl font-bold md:text-4xl">{t('title')}</h1>
              <p className="mt-2 max-w-2xl text-white/90">{t('description')}</p>
            </div>
            <TodayCard initialToday={numericDate(today)} np={np} />
            <DateConverter initialToday={today} np={np} />
          </div>

          <section className="mb-10">
            <h2 className="mb-4 text-2xl font-bold text-gray-900">{copy.howTitle}</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {copy.how.map(([title, text]) => (
                <div key={title} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                  <h3 className="font-semibold text-gray-900">{title}</h3>
                  <p className="mt-2 text-gray-600">{text}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-10">
            <h2 className="mb-2 text-2xl font-bold text-gray-900">{copy.monthsTitle(num(bsYear))}</h2>
            <p className="mb-4 text-gray-600">{copy.monthsIntro}</p>
            <Table head={copy.monthsHead}>
              {BS_MONTHS[locale].map((name, i) => {
                const { last } = dayBounds(bsYear, i + 1, true);
                const start = convertDate({ year: bsYear, month: i + 1, day: 1 }, true);
                const end = convertDate({ year: bsYear, month: i + 1, day: last }, true);
                return (
                  <tr key={name}>
                    <td className={cell}>{num(i + 1)}</td>
                    <th scope="row" className={`${cell} font-medium text-gray-900`}>
                      {name} <span className="font-normal text-gray-500">({BS_MONTHS[np ? 'en' : 'np'][i]})</span>
                    </th>
                    <td className={cell}>{start && end && `${shortDate(start.ad, false, np)} – ${shortDate(end.ad, false, np)}`}</td>
                    <td className={cell}>{num(last)}</td>
                  </tr>
                );
              })}
            </Table>
          </section>

          <section className="mb-10">
            <h2 className="mb-4 text-2xl font-bold text-gray-900">{copy.examplesTitle}</h2>
            <Table head={copy.examplesHead}>
              {EXAMPLES.map(([date, bs], i) => {
                const result = convertDate(date, bs);
                return result && (
                  <tr key={copy.examples[i]}>
                    <th scope="row" className={`${cell} font-medium text-gray-900`}>{copy.examples[i]}</th>
                    <td className={cell}>{shortDate(result.bs, true, np)}</td>
                    <td className={cell}>{fullDate(result.ad, false, np, result.ad)}</td>
                  </tr>
                );
              })}
            </Table>
          </section>

          <section className="mb-10">
            <h2 className="mb-4 text-2xl font-bold text-gray-900">{copy.faqTitle}</h2>
            <dl className="space-y-5">
              {copy.faq.map(([question, answer]) => (
                <div key={question}>
                  <dt className="font-semibold text-gray-900">{question}</dt>
                  <dd className="mt-1 leading-relaxed text-gray-600">{answer}</dd>
                </div>
              ))}
            </dl>
            <JsonLd data={{
              '@context': 'https://schema.org', '@type': 'FAQPage',
              mainEntity: copy.faq.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
            }} />
          </section>

          <section>
            <h2 className="mb-3 text-xl font-bold text-gray-900">{copy.moreTitle}</h2>
            <ul className="space-y-1">
              {copy.more.map(([href, label]) => (
                <li key={href}><Link href={href} className="inline-block py-2 text-blue-700 underline">{label}</Link></li>
              ))}
            </ul>
          </section>
        </main>
        <SideAd slot="9978468343" className="mr-4" />
      </div>
    </div>
  );
}
