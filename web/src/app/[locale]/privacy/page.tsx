import GameAnalyticsPreference from '@/components/GameAnalyticsPreference';
import type { ReactNode } from 'react';
import { Link } from '@/i18n/navigation';
import ContentPage from '@/components/ContentPage';
import PageSeo from '@/components/PageSeo';
import { pageMetadata } from '@/lib/seo';

/**
 * Privacy policy for piromomo.com and the Piro Momo Android app.
 * Google Play links to this page, so keep it in step with what the code does:
 * if you add a new kind of data (analytics, ads in the app, a new form), add it here.
 */

export const generateMetadata = pageMetadata('/privacy');

const LAST_UPDATED = '22 December 2026';

const INTRO = {
  en: [
    'Piromomo makes free games and quizzes about Nepal, on piromomo.com and in the Piro Momo Android app. This page explains what information we collect, why, and how you can delete it.',
    `Last updated: ${LAST_UPDATED}.`,
  ],
  np: [
    'पिरोमोमोले piromomo.com र Piro Momo एन्ड्रोइड एपमा नेपालबारे निःशुल्क खेल र क्विज बनाउँछ। हामी कुन जानकारी किन राख्छौं र तपाईं त्यसलाई कसरी मेटाउन सक्नुहुन्छ भन्ने यो पृष्ठमा छ।',
    `अन्तिम अद्यावधिक: ${LAST_UPDATED}।`,
  ],
};

const TITLE = { en: 'Privacy Policy', np: 'गोपनीयता नीति' };

const SECTIONS: { heading: string; body: ReactNode }[] = [
  {
    heading: 'Playing without an account',
    body: (
      <p>
        You can play every game without signing up. Your scores, streaks and answers are then saved only on your own
        device (in your browser&apos;s storage, or in the app&apos;s storage on your phone). See below for voluntary submissions and optional gameplay events.
      </p>
    ),
  },
  {
    heading: 'If you create an account',
    body: (
      <>
        <p>
          Accounts are optional and are used to save your progress in the cloud. Sign-in is handled by Google Firebase
          Authentication. We receive your email address, and if you sign in with Google or Facebook, your name and
          profile photo from that account. We send a verification email to email accounts.
        </p>
        <p>
          Your game progress (scores, best streaks, badges and when you last played) is stored in Google Cloud
          Firestore, linked to your account, so it can follow you between devices.
        </p>
      </>
    ),
  },
  {
    heading: 'Things you send us',
    body: (
      <p>
        If you send feedback, submit a riddle or a &ldquo;Yo Ki Tyo&rdquo; question, or vote in &ldquo;Yo Ki
        Tyo&rdquo;, we store what you wrote (and the email address or name you choose to add) together with your IP
        address. The IP address is only used to stop spam and to count one vote per visitor. This data is stored in
        MongoDB Atlas.
      </p>
    ),
  },
  {
    heading: 'Advertising and cookies on the website',
    body: (
      <p>
        The website shows ads from Google AdSense. Google uses cookies to show and measure these ads, and in some
        regions to personalise them. You can manage this in your browser or at{' '}
        <a className="text-blue-700 underline" href="https://adssettings.google.com" rel="noopener noreferrer" target="_blank">
          Google Ad Settings
        </a>
        . See{' '}
        <a
          className="text-blue-700 underline"
          href="https://policies.google.com/technologies/partner-sites"
          rel="noopener noreferrer"
          target="_blank"
        >
          how Google uses information from sites that use its services
        </a>
        . The Android app shows no ads and does not use analytics.
      </p>
    ),
  },
  {
    heading: 'Hosting and logs',
    body: (
      <p>
        The website is hosted by Vercel, which keeps short-lived technical logs (such as IP address and browser type)
        to run and protect the service.
      </p>
    ),
  },
  {
    heading: 'Who we share data with',
    body: (
      <p>
        We do not sell your data. It is only processed by the services named above (Google Firebase and Cloud
        Firestore, Google Analytics and AdSense on the website, MongoDB Atlas and Vercel) to run Piromomo. All connections use
        HTTPS.
      </p>
    ),
  },
  {
    heading: 'Children',
    body: (
      <p>
        Piromomo is made for a general audience and is not directed at children under 13. We do not knowingly collect
        personal information from children under 13. If you believe a child has created an account, contact us and we
        will delete it.
      </p>
    ),
  },
  {
    heading: 'Deleting your account and data',
    body: (
      <>
        <p>
          You can delete your account at any time. In the Android app, open Profile and tap &ldquo;Delete
          account&rdquo;. On the website, use the{' '}
          <Link className="text-blue-700 underline" href="/delete-account">
            delete account page
          </Link>
          . This permanently deletes your account and the progress saved in the cloud. Progress saved only on your
          device stays there until you clear the app&apos;s data or your browser storage.
        </p>
        <p>
          To delete something you sent us (feedback or a submission), contact us and tell us what to remove.
        </p>
      </>
    ),
  },
  {
    heading: 'Contact',
    body: (
      <p>
        Use the feedback button on the Piromomo homepage, or message us on{' '}
        <a className="text-blue-700 underline" href="https://www.instagram.com/kastopiromomo/" rel="noopener noreferrer" target="_blank">
          Instagram
        </a>{' '}
        or{' '}
        <a className="text-blue-700 underline" href="https://x.com/kastopiromomo" rel="noopener noreferrer" target="_blank">
          X
        </a>
        .
      </p>
    ),
  },
  {
    heading: 'Changes',
    body: <p>If this policy changes, we will update this page and the date at the top.</p>,
  },
];

const NEPALI_SECTIONS = [
  {
    heading: 'खाता नखोली खेल्दा',
    body: <p>सबै खेल खाता नखोली खेल्न सकिन्छ। यसरी खेल्दा तपाईंको अङ्क, लगातार सही उत्तरको सङ्ख्या र उत्तरहरू ब्राउजर वा मोबाइल एपमा सुरक्षित हुन्छन्। तपाईंले आफैँ पठाउने विवरण र ऐच्छिक खेल तथ्याङ्कबारे तल पढ्नुहोस्।</p>,
  },
  {
    heading: 'खाता खोल्दा',
    body: <p>आफ्नो प्रगति अर्को उपकरणमा पनि हेर्न खाता खोल्न सक्नुहुन्छ। लगइनका लागि Google Firebase Authentication प्रयोग हुन्छ। हामीले तपाईंको इमेल ठेगाना पाउँछौँ। Google वा Facebook बाट लगइन गर्दा त्यहाँको नाम र प्रोफाइल तस्बिर पनि पाउँछौँ। इमेलबाट खाता खोल्दा प्रमाणीकरण सन्देश पठाउँछौँ। अङ्क, उत्कृष्ट लगातार सही उत्तरको सङ्ख्या, ब्याज र पछिल्लो पटक खेलेको समय तपाईंको खातासँग जोडेर Google Cloud Firestore मा राखिन्छ।</p>,
  },
  {
    heading: 'तपाईंले पठाउने सामग्री',
    body: <p>सुझाव, गाउँखाने कथा वा ‘यो कि त्यो’ को प्रश्न पठाउँदा वा मत दिँदा तपाईंको सामग्री, तपाईंले खुलाउनुभएको नाम वा इमेल र आईपी ठेगाना MongoDB Atlas मा राखिन्छ। आईपी ठेगाना अनावश्यक सन्देश रोक्न र एक व्यक्तिको एक मत गन्न मात्र प्रयोग गरिन्छ।</p>,
  },
  {
    heading: 'वेबसाइटका विज्ञापन र कुकी',
    body: <p>वेबसाइटमा Google AdSense का विज्ञापन देखिन्छन्। Google ले विज्ञापन देखाउन, प्रभाव मापन गर्न र केही क्षेत्रमा रुचिअनुसार विज्ञापन देखाउन कुकी प्रयोग गर्छ। ब्राउजर वा <a className="underline" href="https://adssettings.google.com">विज्ञापन सेटिङ</a> बाट विकल्प बदल्न सक्नुहुन्छ। <a className="underline" href="https://policies.google.com/technologies/partner-sites">Google ले जानकारी कसरी प्रयोग गर्छ</a> भन्ने पनि पढ्नुहोस्। एन्ड्रोइड एपमा विज्ञापन र एनालिटिक्स छैनन्।</p>,
  },
  {
    heading: 'होस्टिङ र प्राविधिक अभिलेख',
    body: <p>वेबसाइट Vercel मा चल्छ। सेवा सञ्चालन र सुरक्षाका लागि Vercel ले आईपी ठेगाना र ब्राउजरको प्रकारजस्ता विवरण केही समय राख्छ।</p>,
  },
  {
    heading: 'जानकारी कसले प्रशोधन गर्छ',
    body: <p>हामी तपाईंको जानकारी बेच्दैनौँ। पिरोमोमो चलाउन Google Firebase, Cloud Firestore, AdSense, Google Analytics, MongoDB Atlas र Vercel ले सम्बन्धित विवरण प्रशोधन गर्छन्। सबै जडानमा HTTPS प्रयोग हुन्छ।</p>,
  },
  {
    heading: 'बालबालिका',
    body: <p>पिरोमोमो सामान्य दर्शकका लागि हो। यो १३ वर्षमुनिका बालबालिकालाई लक्षित गरी बनाइएको होइन। हामी जानाजानी उनीहरूको व्यक्तिगत जानकारी सङ्कलन गर्दैनौँ। कुनै बालबालिकाले खाता खोलेको थाहा भए हामीलाई खबर गर्नुहोस्। हामी खाता मेटाउँछौँ।</p>,
  },
  {
    heading: 'खाता र विवरण मेटाउने तरिका',
    body: <p>एन्ड्रोइड एपमा प्रोफाइल खोलेर ‘खाता मेटाउनुहोस्’ थिच्नुहोस् वा वेबसाइटको <Link className="underline" href="/delete-account">खाता मेटाउने पृष्ठ</Link> खोल्नुहोस्। यसले खाता र क्लाउडमा रहेको प्रगति स्थायी रूपमा मेटाउँछ। उपकरणमा मात्र रहेको प्रगति हटाउन एप वा ब्राउजरको भण्डारण खाली गर्नुपर्छ। पठाएको सुझाव वा सामग्री हटाउन के मेटाउने हो खुलाएर हामीलाई सम्पर्क गर्नुहोस्।</p>,
  },
  {
    heading: 'सम्पर्क',
    body: <p>गृहपृष्ठबाट सुझाव पठाउनुहोस् वा हामीलाई <a className="underline" href="https://www.instagram.com/kastopiromomo/">इन्स्टाग्राम</a> वा <a className="underline" href="https://x.com/kastopiromomo">एक्स</a> मा सन्देश पठाउनुहोस्।</p>,
  },
  {
    heading: 'नीतिमा परिवर्तन',
    body: <p>नीति फेरिएमा यो पृष्ठ र माथिको मिति अद्यावधिक गर्छौँ।</p>,
  },
];

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale = localeParam === 'np' ? 'np' : 'en';

  return (
    <>
    <ContentPage title={TITLE[locale]} intro={INTRO[locale]}>
      <div className="space-y-4">
        <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="mb-2 text-xl font-bold text-gray-900">{locale === 'np' ? 'वेबसाइटको प्रयोग र खेल तथ्याङ्क' : 'Website analytics and gameplay'}</h2>
          <p className="mb-3 text-gray-700">
            {locale === 'np'
              ? 'वेबसाइटको प्रयोग र गति मापन गर्न Google Analytics र Vercel प्रयोग गर्छौँ। अनुमति दिएमा खेल सुरु र पूरा भएको समय, खेलेको अवधि, खेलको नाम, भाषा, मोड, अङ्क र खर्चको रसिद खोलेको विवरण Google Analytics मा पठाउँछौँ। यसमा तपाईंले टाइप गरेका उत्तर पठाइँदैनन्। यो विकल्प यस ब्राउजरमा मात्र लागू हुन्छ। जुनसुकै बेला तलको चिनो हटाउन सक्नुहुन्छ।'
              : 'We use Google Analytics and Vercel to measure website usage and speed. With your permission, we also send Google Analytics game starts, completions, receipt views, game name, language, mode, elapsed time and scores. These optional events exclude typed answers. This setting applies only to gameplay events in this browser. Uncheck it at any time to stop sharing them.'}
          </p>
          <GameAnalyticsPreference nepali={locale === 'np'} />
        </section>
        {(locale === 'np' ? NEPALI_SECTIONS : SECTIONS).map((section) => (
          <section key={section.heading} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="mb-2 text-xl font-bold text-gray-900">{section.heading}</h2>
            <div className="space-y-3 leading-relaxed text-gray-700">{section.body}</div>
          </section>
        ))}
      </div>
    </ContentPage>
    <PageSeo path="/privacy" locale={locale} isGame={false} />
    </>
  );
}
