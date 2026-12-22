import type { Metadata } from 'next';
import { HTML_LANG, LOCALES, SITE_URL, type SiteLocale } from './site';

/**
 * Search titles and descriptions for every public page, in English and Nepali.
 * Each page gets its own title, description and canonical URL, so Google can tell
 * the games apart (identical titles made it treat pages as duplicates).
 *
 * Titles are shown as "<title> | Piromomo" (added in buildPageMetadata).
 * Keep titles under ~60 characters and descriptions under ~160.
 */
type Copy = { title: string; description: string };
type PageSeo = Record<SiteLocale, Copy>;

export const PAGE_SEO: Record<string, PageSeo> = {
  '': {
    en: {
      title: 'Fun Nepali Games, Quizzes & Riddles',
      description:
        'Play free Nepali games online: guess festivals and temples, solve gau khane katha riddles, name the kings and 77 districts of Nepal, and more.',
    },
    np: {
      title: 'रमाइला नेपाली खेल, क्विज र गाउँखाने कथा',
      description:
        'निःशुल्क नेपाली खेलहरू खेल्नुहोस्: चाडपर्व र मन्दिर चिन्नुहोस्, गाउँखाने कथा सुल्झाउनुहोस्, नेपालका राजा र ७७ जिल्लाको नाम भन्नुहोस्।',
    },
  },
  '/guess-festival': {
    en: {
      title: 'Guess the Festival – Nepali Festival Quiz',
      description:
        'How well do you know Dashain, Tihar, Holi and other Nepali festivals? Read the clues, pick the festival and build your streak.',
    },
    np: {
      title: 'चाडपर्व अनुमान गर्नुहोस् – नेपाली चाडपर्व क्विज',
      description:
        'दशैं, तिहार, होली र अन्य नेपाली चाडपर्व कत्तिको चिन्नुहुन्छ? संकेत पढ्नुहोस्, सही चाड छान्नुहोस् र आफ्नो स्ट्रिक बढाउनुहोस्।',
    },
  },
  '/gau-khane-katha': {
    en: {
      title: 'Gau Khane Katha – Nepali Riddles Game',
      description:
        'Solve classic Nepali riddles (gau khane katha) online. Three tries per riddle, score points and keep your streak going.',
    },
    np: {
      title: 'गाउँखाने कथा – नेपाली पहेली खेल',
      description:
        'पुराना र रमाइला नेपाली गाउँखाने कथा अनलाइन सुल्झाउनुहोस्। हरेक कथामा तीन मौका, अंक जोड्नुहोस् र स्ट्रिक बचाउनुहोस्।',
    },
  },
  '/general-knowledge': {
    en: {
      title: 'Nepal General Knowledge Quiz (GK)',
      description:
        'Test your general knowledge about Nepal: history, geography, culture, sports and more. Pick a category and beat your high score.',
    },
    np: {
      title: 'नेपाल सामान्य ज्ञान क्विज',
      description:
        'नेपालको इतिहास, भूगोल, संस्कृति, खेलकुद र अन्य विषयमा आफ्नो सामान्य ज्ञान जाँच्नुहोस्। विषय छान्नुहोस् र उच्च अंक बनाउनुहोस्।',
    },
  },
  '/kings-of-nepal': {
    en: {
      title: 'Kings of Nepal Quiz – Name Every King',
      description:
        'Can you name all the kings of Nepal from the Shah dynasty? Type their names from memory and see how many you get.',
    },
    np: {
      title: 'नेपालका राजाहरू क्विज – सबै राजाको नाम भन्नुहोस्',
      description:
        'शाह वंशका नेपालका सबै राजाहरूको नाम सम्झन सक्नुहुन्छ? सम्झेर टाइप गर्नुहोस् र कतिवटा मिल्छ हेर्नुहोस्।',
    },
  },
  '/kings-of-nepal/about': {
    en: {
      title: 'List of Kings of Nepal (Shah Dynasty, 1768–2008)',
      description:
        'Who were the first and second kings of Nepal? See all 12 Shah kings in order, with reign dates in AD and BS, family ties and a timeline.',
    },
    np: {
      title: 'नेपालका राजाहरूको सूची (शाह वंश, वि.सं. १८२५–२०६५)',
      description:
        'नेपालका पहिलो र दोस्रो राजा को हुन्? शाह वंशका १२ राजा क्रमैसँग, वि.सं. र ई.सं. शासनकाल, नाता र समयरेखासहित।',
    },
  },
  '/name-districts': {
    en: {
      title: 'Name the 77 Districts of Nepal – Map Quiz',
      description:
        'Guess every district of Nepal from its shape. A 20-minute geography challenge covering all 77 districts.',
    },
    np: {
      title: 'नेपालका ७७ जिल्ला चिन्नुहोस् – नक्सा क्विज',
      description:
        'आकार हेरेर नेपालका सबै जिल्ला चिन्नुहोस्। ७७ वटै जिल्ला समेट्ने २० मिनेटको भूगोल चुनौती।',
    },
  },
  '/mandir-chineu': {
    en: {
      title: 'Guess the Temple – Nepal Temples Quiz',
      description:
        'Identify famous temples and sacred sites of Nepal from photos, from Pashupatinath to Pathibhara. Filter by province.',
    },
    np: {
      title: 'मन्दिर चिन्नुहोस् – नेपालका मन्दिर क्विज',
      description:
        'पशुपतिनाथदेखि पाथीभरासम्म, तस्बिर हेरेर नेपालका प्रसिद्ध मन्दिर र तीर्थस्थल चिन्नुहोस्। प्रदेश अनुसार छान्न सकिन्छ।',
    },
  },
  '/chineu-ta': {
    en: {
      title: 'Nepal Logo Quiz – Guess the Brand',
      description:
        'How many Nepali brand logos can you recognise? Guess blurred logos in five minutes, with three tries each.',
    },
    np: {
      title: 'लोगो चिन्नुहोस् – नेपाली ब्रान्ड क्विज',
      description:
        'कति वटा नेपाली ब्रान्डका लोगो चिन्नुहुन्छ? धमिलो लोगो पाँच मिनेटभित्र चिन्नुहोस्, हरेकमा तीन मौका।',
    },
  },
  '/yo-ki-tyo': {
    en: {
      title: 'Yo Ki Tyo – Nepali Would You Rather',
      description:
        'Pick between two very Nepali situations and see how your choice compares with everyone else’s votes.',
    },
    np: {
      title: 'यो कि त्यो – के छान्नुहुन्छ?',
      description:
        'दुई नेपाली परिस्थितिमध्ये एउटा छान्नुहोस् र अरूले के छाने त्यससँग आफ्नो छनौट तुलना गर्नुहोस्।',
    },
  },
  '/guess-the-word': {
    en: {
      title: 'Guess the Word – Nepali Vocabulary Game',
      description:
        'Practise Nepali words against the clock. See a word, recall its meaning and track which words you know.',
    },
    np: {
      title: 'शब्द चिन्नुहोस् – नेपाली शब्दभण्डार खेल',
      description:
        'समयसँग होड गर्दै नेपाली शब्द अभ्यास गर्नुहोस्। शब्द हेर्नुहोस्, अर्थ सम्झनुहोस् र कुन शब्द आउँछ हेर्नुहोस्।',
    },
  },
  '/first-of-nepal': {
    en: {
      title: 'Firsts of Nepal – First Pilot, Engineer, PM & More',
      description:
        'Who was the first pilot of Nepal? The first engineer, prime minister, president or woman on Everest? Short answers with dates and sources, plus a quiz.',
    },
    np: {
      title: 'नेपालका पहिलोहरू – पहिलो पाइलट, इन्जिनियर र अन्य',
      description:
        'नेपालको पहिलो पाइलट, इन्जिनियर, प्रधानमन्त्री र राष्ट्रपति को हुन्? मिति र स्रोतसहित छोटो उत्तर हेर्नुहोस् र क्विज खेल्नुहोस्।',
    },
  },
  '/life-checklist': {
    en: {
      title: 'Nepali Life Checklist – Are You a Real Nepali?',
      description:
        'From momos to Dashain chaos: tick off the very Nepali things you have done and share your score with friends.',
    },
    np: {
      title: 'नेपाली जीवन चेकलिस्ट – के तपाईं सक्कली नेपाली हो?',
      description:
        'मोमोदेखि दशैंको भीडसम्म: तपाईंले गरेका नेपाली कुराहरूमा चिनो लगाउनुहोस् र साथीहरूसँग स्कोर शेयर गर्नुहोस्।',
    },
  },
  '/spend': {
    en: {
      title: "Spend Binod Chaudhary's Money",
      description:
        "Nepal's only billionaire has money to spare. Buy momos, buses and buildings and see how fast you can spend it all.",
    },
    np: {
      title: 'बिनोद चौधरीको पैसा खर्च गर्नुहोस्',
      description:
        'नेपालका एक मात्र अर्बपतिको पैसा तपाईंको हातमा। मोमो, बस र भवन किन्नुहोस् र कति छिटो सकिन्छ हेर्नुहोस्।',
    },
  },
  '/gau-khane-katha-with-answers': {
    en: {
      title: 'Riddles with Answers – Gau Khane Katha List',
      description:
        'Hundreds of riddles in English with answers, plus the Nepali word for each answer. Tap a riddle to reveal its answer.',
    },
    np: {
      title: 'गाउँखाने कथा उत्तरसहित – पूरा सूची',
      description:
        'हजारभन्दा बढी नेपाली गाउँखाने कथा उत्तरसहित, अंग्रेजी अर्थ पनि। उत्तर हेर्न कथामा थिच्नुहोस्।',
    },
  },
  '/nepal-gk-questions': {
    en: {
      title: 'Nepal GK Questions and Answers (MCQ)',
      description:
        'More than 250 Nepal general knowledge questions with answers, by topic: geography, history, politics, culture, sports, science and more.',
    },
    np: {
      title: 'नेपाल सामान्य ज्ञान प्रश्नोत्तर (MCQ)',
      description:
        'नेपालसम्बन्धी २५० भन्दा बढी सामान्य ज्ञान प्रश्न उत्तरसहित, विषय अनुसार: भूगोल, इतिहास, राजनीति, संस्कृति, खेलकुद, विज्ञान र अन्य।',
    },
  },
  '/districts-of-nepal': {
    en: {
      title: 'List of 77 Districts of Nepal by Province',
      description:
        'Names of all 77 districts of Nepal by province, with headquarters, Nepali names and map outlines. See the largest and smallest districts too.',
    },
    np: {
      title: 'नेपालका ७७ जिल्लाको नाम र सदरमुकाम',
      description:
        'नेपालका ७७ जिल्लाको नाम प्रदेश र वर्णक्रमअनुसार, सदरमुकाम, अंग्रेजी नाम र नक्सासहित। सबैभन्दा ठूलो र सानो जिल्ला पनि हेर्नुहोस्।',
    },
  },
  '/date-converter': {
    en: {
      title: 'Nepali Date Converter – BS to AD & AD to BS',
      description:
        "Convert Nepali dates to English dates and English to Nepali instantly. Check today's Nepali date and convert between BS and AD for free.",
    },
    np: {
      title: 'नेपाली मिति रूपान्तरण – वि.सं. र ई.सं.',
      description:
        'आजको नेपाली मिति हेर्नुहोस् र विक्रम सम्वत् तथा अंग्रेजी मितिबीच दुवैतर्फ तुरुन्तै, निःशुल्क रूपान्तरण गर्नुहोस्।',
    },
  },
  '/privacy': {
    en: {
      title: 'Privacy Policy',
      description:
        'What Piromomo and the Piro Momo Android app collect, why, who processes it, and how to delete your account and data.',
    },
    np: {
      title: 'गोपनीयता नीति',
      description:
        'पिरोमोमो वेबसाइट र एन्ड्रोइड एपले कुन जानकारी किन राख्छ, र खाता तथा डाटा कसरी मेटाउने।',
    },
  },
  '/delete-account': {
    en: {
      title: 'Delete Your Account',
      description:
        'How to permanently delete your Piromomo account and the game progress saved for it, on the website or in the Android app.',
    },
    np: {
      title: 'खाता मेटाउनुहोस्',
      description: 'वेबसाइट वा एन्ड्रोइड एपबाट आफ्नो पिरोमोमो खाता र सुरक्षित प्रगति स्थायी रूपमा कसरी मेटाउने।',
    },
  },
  '/about': {
    en: {
      title: 'About Piromomo',
      description:
        "Piromomo makes Nepal's culture, history and geography fun with free games and quizzes for Nepalis everywhere.",
    },
    np: {
      title: 'पिरोमोमोको बारेमा',
      description:
        'पिरोमोमोले निःशुल्क खेल र क्विजमार्फत नेपालको संस्कृति, इतिहास र भूगोललाई रमाइलो बनाउँछ।',
    },
  },
  '/about-binod': {
    en: {
      title: "Who Is Binod Chaudhary? Nepal's Billionaire",
      description:
        "The story of Binod Chaudhary, Nepal's first billionaire: the Chaudhary Group, Wai Wai noodles and his net worth.",
    },
    np: {
      title: 'बिनोद चौधरी को हुन्? नेपालका अर्बपति',
      description:
        'नेपालका पहिलो अर्बपति बिनोद चौधरीको कथा: चौधरी ग्रुप, वाइवाइ चाउचाउ र उनको सम्पत्ति।',
    },
  },
};

const SHARE_CARDS: Record<string, string> = {
  '': 'home',
  '/gau-khane-katha-with-answers': 'riddle-answers',
  '/kings-of-nepal/about': 'kings-history',
  '/privacy': 'home',
  '/delete-account': 'home',
  '/about': 'home',
};

function isLocale(value: string): value is SiteLocale {
  return (LOCALES as readonly string[]).includes(value);
}

/** Canonical + hreflang links for one page: each language version points to itself and lists the other. */
export function alternatesFor(path: string, locale: SiteLocale): Metadata['alternates'] {
  return {
    canonical: `/${locale}${path}`,
    languages: {
      ...Object.fromEntries(LOCALES.map((l) => [HTML_LANG[l], `/${l}${path}`])),
      'x-default': `/en${path}`,
    },
  };
}

interface PageMetadataOptions {
  /** URL path when it differs from the copy key, e.g. '/gau-khane-katha-with-answers/2'. */
  urlPath?: string;
  /** Added to the title, e.g. ' – Page 2'. */
  titleSuffix?: string;
  description?: string;
  /** Set false when the other language has no matching page (e.g. page 5 of a list). */
  hreflang?: boolean;
}

/** Builds the metadata for a public page. Used by each route's layout.tsx. */
export function buildPageMetadata(path: string, localeParam: string, options: PageMetadataOptions = {}): Metadata {
  const locale: SiteLocale = isLocale(localeParam) ? localeParam : 'en';
  const base = PAGE_SEO[path]?.[locale] ?? PAGE_SEO[''][locale];
  const copy = { description: options.description ?? base.description, title: `${base.title}${options.titleSuffix ?? ''}` };
  const urlPath = options.urlPath ?? path;
  const card = SHARE_CARDS[path] ?? path.slice(1);
  const image = {
    url: `${SITE_URL}/share/${card}.png`,
    width: 1200,
    height: 630,
    alt: card === 'home' ? PAGE_SEO[''][locale].title : base.title,
  };
  return {
    // `absolute` so nested layouts can't drop the brand suffix.
    title: { absolute: `${copy.title} | Piromomo` },
    description: copy.description,
    robots: { 'max-image-preview': 'large' },
    alternates:
      options.hreflang === false ? { canonical: `/${locale}${urlPath}` } : alternatesFor(urlPath, locale),
    openGraph: {
      title: copy.title,
      description: copy.description,
      url: `/${locale}${urlPath}`,
      siteName: 'Piromomo',
      locale: locale === 'np' ? 'ne_NP' : 'en_US',
      type: 'website',
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: copy.title,
      description: copy.description,
      images: [image.url],
    },
  };
}

/** For a route's layout.tsx: `export const generateMetadata = pageMetadata('/spend');` */
export function pageMetadata(path: string) {
  return async ({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> => {
    const { locale } = await params;
    return buildPageMetadata(path, locale);
  };
}

/** Account pages (profile, sign-in) shouldn't appear in search results. */
export const PRIVATE_PAGE_METADATA: Metadata = {
  robots: { index: false, follow: false },
};
