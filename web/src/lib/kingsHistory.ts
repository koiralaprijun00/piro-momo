import type { SiteLocale } from './site';

/**
 * Direct answers, earlier dynasties and timeline for /kings-of-nepal/about.
 * Checked against the pages in KINGS_SOURCES on 22 December 2026.
 */
interface KingsHistory {
  answersTitle: string;
  answers: [question: string, answer: string][];
  quizTitle: string;
  quizText: string;
  quizButton: string;
  beforeTitle: string;
  beforeIntro: string;
  before: [name: string, period: string, text: string][];
  timelineTitle: string;
  timeline: [year: string, event: string][];
  sourcesTitle: string;
}

export const KINGS_HISTORY: Record<SiteLocale, KingsHistory> = {
  en: {
    answersTitle: 'Quick answers',
    answers: [
      ['Who was the first king of Nepal?', 'Prithvi Narayan Shah was the first king of unified Nepal. He became king of Gorkha in 1743, took Kathmandu in September 1768 and ruled until his death on 11 January 1775. Kings of other dynasties ruled the Kathmandu Valley long before him.'],
      ['Who was the second king of Nepal?', "Pratap Singh Shah, the eldest son of Prithvi Narayan Shah. He became king in January 1775 at about 23 and died of smallpox on 17 November 1777. His two-year-old son, Rana Bahadur Shah, followed him."],
      ['How many Shah kings ruled Nepal?', 'Twelve, from 1768 to 2008. Gyanendra was king twice: as a three-year-old from November 1950 to January 1951, and again from 2001 to 2008.'],
      ['Who was the last king of Nepal?', 'Gyanendra Shah. The monarchy was abolished on 28 May 2008 (15 Jestha 2065 BS) and Nepal became a republic.'],
      ['Which king ruled the longest?', 'Tribhuvan. He was king from December 1911 to March 1955, about 43 years, apart from two months of exile. Dipendra had the shortest reign: three days in June 2001, while he was in a coma.'],
    ],
    quizTitle: 'Can you name all 12?', quizText: 'Type the kings from memory and see how many you get.', quizButton: 'Play the Kings of Nepal quiz',
    beforeTitle: 'Kings before the Shah dynasty',
    beforeIntro: 'The twelve kings above ruled the unified country. Before 1768 the land was split into many kingdoms, and most of what we know about early kings concerns the Kathmandu Valley.',
    before: [
      ['Kirat kings', 'Dates uncertain', 'Tradition names Yalambar as the first Kirat king. He is known from chronicles and legend, so his dates cannot be confirmed.'],
      ['Licchavi kings', 'About 400 to 879 AD', 'The Licchavis left stone inscriptions and coins. Manadeva, who ruled from 464 to 505 AD, is one of the best documented early kings.'],
      ['Malla kings', '1201 to 1769 AD', 'The Mallas ruled the valley, later as the separate kingdoms of Kathmandu, Patan and Bhaktapur. Prithvi Narayan Shah defeated Jaya Prakash Malla, the last Malla king of Kathmandu.'],
      ['Shah kings of Gorkha', '1559 to 1768 AD', 'The Shah family ruled the hill kingdom of Gorkha for two centuries before unification.'],
    ],
    timelineTitle: 'Timeline of the Shah kingdom',
    timeline: [
      ['1743', 'Prithvi Narayan Shah becomes king of Gorkha.'],
      ['1768', 'Gorkha takes Kathmandu, and the unified Kingdom of Nepal begins.'],
      ['1814–1816', 'Nepal fights the East India Company. The Treaty of Sugauli sets new borders.'],
      ['1846', 'Jung Bahadur Rana takes power after the Kot massacre. The kings become figureheads.'],
      ['1951', 'Rana rule ends after 104 years, and power returns to King Tribhuvan.'],
      ['1960', 'King Mahendra dismisses the elected government and later sets up the Panchayat system.'],
      ['1990', 'After mass protests, King Birendra accepts multi-party democracy and a new constitution.'],
      ['2001', 'King Birendra and his family are killed in the royal massacre. Gyanendra becomes king.'],
      ['2008', 'The monarchy is abolished and Nepal becomes a republic.'],
    ],
    sourcesTitle: 'Sources',
  },
  np: {
    answersTitle: 'छोटो उत्तर',
    answers: [
      ['नेपालका पहिलो राजा को हुन्?', 'एकीकृत नेपालका पहिलो राजा पृथ्वीनारायण शाह हुन्। उनी सन् १७४३ मा गोरखाका राजा भए, सन् १७६८ सेप्टेम्बरमा काठमाडौं जिते र सन् १७७५ जनवरी ११ मा निधन हुँदासम्म राज गरे। उनीभन्दा धेरै अघि काठमाडौं उपत्यकामा अन्य वंशका राजाले राज गरेका थिए।'],
      ['नेपालका दोस्रो राजा को हुन्?', 'पृथ्वीनारायण शाहका जेठा छोरा प्रतापसिंह शाह। उनी सन् १७७५ जनवरीमा करिब २३ वर्षको उमेरमा राजा भए र सन् १७७७ नोभेम्बर १७ मा बिफरले बिते। त्यसपछि उनका दुई वर्षका छोरा रणबहादुर शाह राजा भए।'],
      ['शाह वंशका कति राजा भए?', 'सन् १७६८ देखि २००८ सम्म १२ जना। ज्ञानेन्द्र दुई पटक राजा भए: पहिले तीन वर्षको उमेरमा सन् १९५० नोभेम्बरदेखि १९५१ जनवरीसम्म, र फेरि २००१ देखि २००८ सम्म।'],
      ['नेपालका अन्तिम राजा को हुन्?', 'ज्ञानेन्द्र शाह। वि.सं. २०६५ जेठ १५ (सन् २००८ मे २८) मा राजतन्त्र अन्त्य भई नेपाल गणतन्त्र बन्यो।'],
      ['सबैभन्दा लामो समय कसले राज गरे?', 'त्रिभुवनले। दुई महिनाको निर्वासनबाहेक उनी सन् १९११ डिसेम्बरदेखि १९५५ मार्चसम्म, करिब ४३ वर्ष राजा रहे। सबैभन्दा छोटो शासन दीपेन्द्रको हो: सन् २००१ जुनमा कोमामा रहँदा तीन दिन।'],
    ],
    quizTitle: 'सबै १२ जनाको नाम भन्न सक्नुहुन्छ?', quizText: 'सम्झेर नाम लेख्नुहोस् र कति मिल्छ हेर्नुहोस्।', quizButton: 'नेपालका राजाहरू क्विज खेल्नुहोस्',
    beforeTitle: 'शाह वंशभन्दा अघिका राजाहरू',
    beforeIntro: 'माथिका १२ राजाले एकीकृत नेपालमा राज गरे। सन् १७६८ अघि यो भूमि धेरै राज्यमा बाँडिएको थियो। सुरुका राजाबारे धेरैजसो जानकारी काठमाडौं उपत्यकाको छ।',
    before: [
      ['किरात राजाहरू', 'समय अनिश्चित', 'परम्पराअनुसार यलम्बर पहिलो किरात राजा हुन्। उनको कथा वंशावली र किंवदन्तीमा आधारित भएकाले शासनकाल पक्का गर्न सकिँदैन।'],
      ['लिच्छवि राजाहरू', 'करिब सन् ४०० देखि ८७९', 'लिच्छविहरूले शिलालेख र मुद्रा छोडेका छन्। सन् ४६४ देखि ५०५ सम्म राज गरेका मानदेव सुरुका राजामध्ये राम्रोसँग अभिलेख भेटिएका राजा हुन्।'],
      ['मल्ल राजाहरू', 'सन् १२०१ देखि १७६९', 'मल्लहरूले उपत्यकामा राज गरे, पछि काठमाडौं, पाटन र भक्तपुर अलग राज्य बने। पृथ्वीनारायण शाहले काठमाडौंका अन्तिम मल्ल राजा जयप्रकाश मल्ललाई हराए।'],
      ['गोरखाका शाह राजाहरू', 'सन् १५५९ देखि १७६८', 'एकीकरणअघि शाह परिवारले दुई शताब्दी गोरखा राज्यमा राज गर्‍यो।'],
    ],
    timelineTitle: 'शाहकालको समयरेखा',
    timeline: [
      ['१७४३', 'पृथ्वीनारायण शाह गोरखाका राजा भए।'],
      ['१७६८', 'गोरखाले काठमाडौं जित्यो र एकीकृत नेपाल अधिराज्य सुरु भयो।'],
      ['१८१४–१८१६', 'नेपालले इस्ट इन्डिया कम्पनीसँग युद्ध लड्यो। सुगौली सन्धिले नयाँ सिमाना तोक्यो।'],
      ['१८४६', 'कोतपर्वपछि जङ्गबहादुर राणाले सत्ता लिए। राजा नाम मात्रका भए।'],
      ['१९५१', '१०४ वर्षे राणा शासन अन्त्य भयो र शक्ति राजा त्रिभुवनमा फर्कियो।'],
      ['१९६०', 'राजा महेन्द्रले निर्वाचित सरकार हटाए र पछि पञ्चायत व्यवस्था ल्याए।'],
      ['१९९०', 'जनआन्दोलनपछि राजा वीरेन्द्रले बहुदलीय प्रजातन्त्र र नयाँ संविधान स्वीकारे।'],
      ['२००१', 'दरबार हत्याकाण्डमा राजा वीरेन्द्र र उनको परिवार मारिए। ज्ञानेन्द्र राजा भए।'],
      ['२००८', 'राजतन्त्र अन्त्य भयो र नेपाल गणतन्त्र बन्यो।'],
    ],
    sourcesTitle: 'स्रोत',
  },
};

export const KINGS_SOURCES = [
  'Prithvi Narayan Shah', 'Pratap Singh Shah', 'Shah dynasty', 'Licchavis of Nepal', 'Manadeva', 'Yalambar',
  'Malla dynasty (Nepal)', 'Rana dynasty', 'Mahendra of Nepal', 'Birendra of Nepal', 'Gyanendra of Nepal',
];
