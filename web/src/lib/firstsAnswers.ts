import type { SiteLocale } from './site';

/** Questions people search for, answered at the top of /first-of-nepal. `item` is a key in messages/first-of-nepal-*.json. */
export const FIRSTS_ANSWERS: Record<SiteLocale, { title: string; source: string; items: { question: string; answer: string; item: string }[] }> = {
  en: {
    title: 'Common questions', source: 'Source',
    items: [
      { item: 'nepaliPilots', question: 'Who was the first pilot of Nepal?', answer: 'Records name three people, not one. B. K. Shrestha, R. C. Upadhyaya and K. K. Shrestha were the first Nepali pilots hired by Royal Nepal Airlines, in 1960. We have not found a reliable source that says which of them qualified first.' },
      { item: 'rakshyaRana', question: 'Who was the first woman pilot of Nepal?', answer: 'Rakshya Rana is widely known as the first. She earned a US commercial licence in 1988. Sony Rana was the first woman licensed in Nepal itself, on 29 March 1991, so some sources name her.' },
      { item: 'padamSundarMalla', question: 'Who was the first engineer of Nepal?', answer: 'Padma Sundar Malla was the first electrical engineer. He earned his degree in the United States in 1922. Kul Ratna Tuladhar became the first chief engineer of the Public Works Department in 1951.' },
      { item: 'bhimsenThapa', question: 'Who was the first prime minister of Nepal?', answer: 'Bhimsen Thapa, who governed from 1806 to 1837 as Mukhtiyar. Mathabar Singh Thapa was the first to use the title of prime minister, in 1845. B. P. Koirala was the first elected prime minister, in 1959.' },
    ],
  },
  np: {
    title: 'धेरै सोधिने प्रश्न', source: 'स्रोत',
    items: [
      { item: 'nepaliPilots', question: 'नेपालको पहिलो पाइलट को हुन्?', answer: 'अभिलेखमा एक जना होइन, तीन जनाको नाम छ। बी. के. श्रेष्ठ, आर. सी. उपाध्याय र के. के. श्रेष्ठ सन् १९६० मा शाही नेपाल वायुसेवा निगमले नियुक्त गरेका पहिलो नेपाली पाइलट हुन्। तीमध्ये पहिले को पाइलट बने भन्ने भरपर्दो स्रोत हामीले भेटेका छैनौं।' },
      { item: 'rakshyaRana', question: 'नेपालकी पहिलो महिला पाइलट को हुन्?', answer: 'रक्षा राणा पहिलोका रूपमा चिनिन्छिन्। उनले सन् १९८८ मा अमेरिकाबाट व्यावसायिक इजाजतपत्र लिइन्। नेपालमै इजाजतपत्र पाउने पहिलो महिला भने सोनी राणा हुन् (सन् १९९१ मार्च २९), त्यसैले कतिपय स्रोतले उनको नाम लिन्छन्।' },
      { item: 'padamSundarMalla', question: 'नेपालको पहिलो इन्जिनियर को हुन्?', answer: 'पद्मसुन्दर मल्ल पहिलो विद्युत इन्जिनियर हुन्। उनले सन् १९२२ मा अमेरिकाबाट उपाधि लिए। कुलरत्न तुलाधर सन् १९५१ मा सार्वजनिक निर्माण विभागका पहिलो प्रमुख इन्जिनियर बने।' },
      { item: 'bhimsenThapa', question: 'नेपालको पहिलो प्रधानमन्त्री को हुन्?', answer: 'भीमसेन थापा, जसले सन् १८०६ देखि १८३७ सम्म मुख्तियारका रूपमा शासन चलाए। प्रधानमन्त्री पदवी पहिलो पटक सन् १८४५ मा माथवरसिंह थापाले लिए। पहिलो निर्वाचित प्रधानमन्त्री बीपी कोइराला हुन् (सन् १९५९)।' },
    ],
  },
};
