'use client';

import { useLocale, useTranslations } from 'next-intl';
import { KING_REIGNS } from '@/lib/kings';
import { KINGS_HISTORY, KINGS_SOURCES } from '@/lib/kingsHistory';
import SourceLinks from '@/components/SourceLinks';
import Image from 'next/image';
import AdSenseGoogle from '@/components/AdSenseGoogle';
import { BiArrowBack } from "react-icons/bi";
// Locale-aware Link: '/spend' becomes '/en/spend' or '/np/spend' (no redirect).
import { Link } from '@/i18n/navigation';


export default function KingsOfNepalBlog() {
  const isNepali = useLocale() === 'np';
  const history = KINGS_HISTORY[isNepali ? 'np' : 'en'];
  const toLatin = (bs: string) => bs.replace(/[०-९]/g, (d) => String('०१२३४५६७८९'.indexOf(d)));
  
  // Get all kings IDs in chronological order
  const kingsIds = [
    'prithvi_narayan_shah',
    'pratap_singh_shah',
    'rana_bahadur_shah',
    'girvan_yuddha_bikram_shah',
    'rajendra_bikram_shah',
    'surendra_bikram_shah',
    'prithvi_bir_bikram_shah',
    'tribhuvan_bir_bikram_shah',
    'mahendra_bir_bikram_shah',
    'birendra_bir_bikram_shah',
    'dipendra_bir_bikram_shah',
    'gyanendra_bir_bikram_shah'
  ];

  // Directly try/catch all translation calls to avoid errors
  let mainTranslations = {} as any;
  let kingTranslations = {} as any;
  
  try {
    const mainT = useTranslations('Translations');
    mainTranslations = {
      kingTitle: mainT('kingTitle'),
      kingSubHeading: mainT('kingofNepalSubHeading')
    };
  } catch (error) {
    console.warn('Error loading main translations');
    mainTranslations = {
      kingTitle: 'Kings of Nepal',
      kingSubHeading: 'Learn about the historical kings who ruled Nepal throughout its rich history.'
    };
  }
  
  try {
    const t = useTranslations('kingsofnepal');
    
    // Pre-load all king translations to prevent errors
    kingTranslations = kingsIds.reduce((acc, kingId) => {
      try {
        acc[kingId] = {
          title: t(`${kingId}.title`),
          reignYears: t(`${kingId}.reign_years`),
          description: t(`${kingId}.description`),
          image: t(`${kingId}.image`)
        };
      } catch (error) {
        console.warn(`Error loading translations for king: ${kingId}`);
        acc[kingId] = {
          title: `King ${kingId.replace(/_/g, ' ')}`,
          reignYears: 'Reign period not available',
          description: 'Description not available.',
          image: '/placeholder.jpg'
        };
      }
      return acc;
    }, {} as Record<string, any>);
  } catch (error) {
    console.warn('Error loading king translations');
    // Create fallback translations
    kingTranslations = kingsIds.reduce((acc, kingId, index) => {
      acc[kingId] = {
        title: `King ${kingId.replace(/_/g, ' ')}`,
        reignYears: 'Reign period not available',
        description: 'Description not available.',
        image: '/placeholder.jpg'
      };
      return acc;
    }, {} as Record<string, any>);
  }

  return (
    <div className="min-h-screen w-full">
      {/* Main layout with sidebars */}
      <div className="flex justify-center">
        {/* Left sidebar ad - hidden on mobile */}
        <div className="hidden lg:block w-[160px] sticky top-24 self-start h-[600px] ml-4">
          <div className="w-[160px] h-[600px]">
            <AdSenseGoogle
              adSlot="6865219846"
              adFormat="vertical"
              style={{ width: '160px', height: '400px' }}
            />
          </div>
        </div>
        
        {/* Main content */}
        <div className="min-w-0 flex-1 px-4 py-8">
          
          <div className="max-w-5xl mx-auto">
          <div className="inline-block">
          <Link
  href="/kings-of-nepal"
  className="flex items-center mb-4 text-sm bg-gradient-to-r from-blue-500 to-red-500 text-white px-4 py-2 rounded-full hover:bg-gradient-to-r hover:from-blue-600 hover:to-red-600 hover:scale-105 transition-all duration-200 origin-right"
>
  <BiArrowBack />
</Link>
</div>

            {/* Hero Section */}
            <div className="mb-12">
              <h1 className="inline text-4xl md:text-5xl font-bold text-left bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-red-500 mb-6">
                {mainTranslations.kingTitle}
              </h1>
              <div className="bg-white  mt-4 max-w-3xl mb-8">
                <p className="text-lg text-gray-700 leading-relaxed">
                  {mainTranslations.kingSubHeading}
                </p>
              </div>
            </div>
            
            <section aria-labelledby="quick-answers" className="mb-14">
              <h2 id="quick-answers" className="mb-4 text-2xl font-bold text-gray-900">{history.answersTitle}</h2>
              <dl className="grid gap-4 md:grid-cols-2">
                {history.answers.map(([question, answer]) => (
                  <div key={question} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                    <dt className="font-semibold text-gray-900">{question}</dt>
                    <dd className="mt-2 leading-relaxed text-gray-700">{answer}</dd>
                  </div>
                ))}
                <div className="rounded-xl bg-gradient-to-br from-blue-600 to-red-500 p-4 text-white shadow-md">
                  <dt className="font-semibold">{history.quizTitle}</dt>
                  <dd className="mt-2">
                    <p>{history.quizText}</p>
                    <Link href="/kings-of-nepal" className="mt-3 inline-block rounded-full bg-white px-5 py-3 font-semibold text-blue-700 hover:bg-blue-50">
                      {history.quizButton} →
                    </Link>
                  </dd>
                </div>
              </dl>
            </section>

            {/* Summary table: all 12 kings with exact reign dates (lib/kings.ts) */}
            <section aria-labelledby="kings-table" className="mb-14">
              <h2 id="kings-table" className="text-2xl font-bold text-gray-900 mb-3">
                {isNepali ? 'शाह वंशका १२ राजा (वि.सं. १८२५–२०६५)' : 'All 12 Shah kings of Nepal (1768–2008)'}
              </h2>
              <div className="overflow-x-auto rounded-xl border border-gray-200">
                <table className="min-w-full text-left text-sm">
                  <thead className="bg-gray-50 text-gray-600">
                    <tr>
                      <th scope="col" className="px-3 py-2 font-semibold">#</th>
                      <th scope="col" className="px-3 py-2 font-semibold">{isNepali ? 'राजा' : 'King'}</th>
                      <th scope="col" className="px-3 py-2 font-semibold">{isNepali ? 'शासनकाल (वि.सं.)' : 'Reign (AD)'}</th>
                      <th scope="col" className="px-3 py-2 font-semibold">{isNepali ? 'शासनकाल (ई.सं.)' : 'Reign (BS)'}</th>
                      <th scope="col" className="px-3 py-2 font-semibold">{isNepali ? 'नाता' : 'Family'}</th>
                      <th scope="col" className="px-3 py-2 font-semibold">{isNepali ? 'टिप्पणी' : 'Note'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 bg-white">
                    {KING_REIGNS.map((reign, index) => {
                      const ad = `${reign.startAd} – ${reign.endAd}`;
                      const years = reign.startBs === reign.endBs ? reign.startBs : `${reign.startBs}–${reign.endBs}`;
                      const bs = isNepali ? `वि.सं. ${years}` : `${toLatin(years)} BS`;
                      return (
                        <tr key={reign.id}>
                          <td className="px-3 py-2 text-gray-500">{isNepali ? '०१२३४५६७८९'.split('').reduce((s, d, i) => s.replaceAll(String(i), d), String(index + 1)) : index + 1}</td>
                          <th scope="row" className="px-3 py-2 font-medium">
                            <a href={`#${reign.id}`} className="text-blue-700 hover:underline">
                              {kingTranslations[reign.id]?.title}
                            </a>
                          </th>
                          <td className="px-3 py-2 text-gray-700 whitespace-nowrap">{isNepali ? bs : ad}</td>
                          <td className="px-3 py-2 text-gray-700 whitespace-nowrap">{isNepali ? ad : bs}</td>
                          <td className="px-3 py-2 text-gray-700">{isNepali ? reign.family.np : reign.family.en}</td>
                          <td className="px-3 py-2 text-gray-600">{reign.note ? (isNepali ? reign.note.np : reign.note.en) : ''}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-xs text-gray-500">
                {isNepali
                  ? 'ई.सं. मितिहरू: विकिपिडिया, १६ नोभेम्बर २०२६ मा हेरिएको। वि.सं. वर्ष ती मितिबाट निकालिएका।'
                  : 'AD dates: Wikipedia, checked 16 November 2026. BS years are worked out from those dates.'}
              </p>
            </section>

            <section aria-labelledby="timeline" className="mb-14">
              <h2 id="timeline" className="mb-4 text-2xl font-bold text-gray-900">{history.timelineTitle}</h2>
              <ol className="space-y-4 border-l-2 border-blue-200 pl-5">
                {history.timeline.map(([year, event]) => (
                  <li key={year}>
                    <p className="font-semibold text-blue-700">{year}</p>
                    <p className="text-gray-700">{event}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* Kings List */}
            <div className="space-y-16">
              {kingsIds.map((kingId, index) => (
                <div 
                  key={kingId}
                  id={kingId}
                  className="scroll-mt-20"
                >
                  {/* King number indicator */}
                  <div className="flex items-center mb-4">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-600 text-white font-bold text-lg">
                      {index + 1}
                    </div>
                    <div className="h-0.5 flex-grow ml-4 bg-gradient-to-r from-blue-500 to-transparent"></div>
                  </div>
                  
                  {/* King Card - without stark border */}
                  <div className="bg-white  rounded-lg shadow-md overflow-hidden">
                    <div className="md:flex">
                      {/* Text Content - Left Side */}
                      <div className="p-6 md:w-1/2">
                        <h2 className="text-2xl font-bold text-gray-900  mb-3">
                          {kingTranslations[kingId]?.title}
                        </h2>
                        
                        <div className="mb-4">
                          <span className="inline-block bg-blue-100  text-blue-800  text-sm font-medium px-3 py-1 rounded-full">
                            {kingTranslations[kingId]?.reignYears}
                          </span>
                        </div>
                        
                        <div className="prose prose-blue max-w-none ">
                          <p className="text-gray-700 leading-relaxed">
                            {kingTranslations[kingId]?.description}
                          </p>
                        </div>
                      </div>
                      
                      {/* Image - Right Side */}
                      <div className="md:w-1/2 relative">
                        <div className="relative h-80 md:h-full">
                          <Image 
                            src={kingTranslations[kingId]?.image || '/placeholder.jpg'}
                            alt={kingTranslations[kingId]?.title || `King ${index+1}`}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 50vw"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <section aria-labelledby="before-shah" className="mt-16">
              <h2 id="before-shah" className="mb-2 text-2xl font-bold text-gray-900">{history.beforeTitle}</h2>
              <p className="mb-4 max-w-3xl leading-relaxed text-gray-700">{history.beforeIntro}</p>
              <div className="mb-8 grid gap-4 md:grid-cols-2">
                {history.before.map(([name, period, text]) => (
                  <div key={name} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                    <h3 className="font-semibold text-gray-900">{name}</h3>
                    <p className="text-sm text-blue-700">{period}</p>
                    <p className="mt-2 leading-relaxed text-gray-700">{text}</p>
                  </div>
                ))}
              </div>
              <SourceLinks title={history.sourcesTitle} pages={KINGS_SOURCES} />
            </section>
          </div>
        </div>
        
        {/* Right sidebar ad - hidden on mobile */}
        <div className="hidden lg:block w-[160px] sticky top-24 self-start h-[600px] mr-4">
          <div className="w-[160px] h-[600px]">
            <AdSenseGoogle 
              adSlot="9978468343"
              adFormat="vertical"
              style={{ width: '160px', height: '400px' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}