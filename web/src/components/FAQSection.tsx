import Script from "next/script";

const english = [
  {
    question: "What is Binod Chaudhary’s net worth?",
    answer: "As of 2024, Binod Chaudhary has a net worth of $1.8 billion."
  },
  {
    question: "How did he get rich?",
    answer: "His wealth primarily comes from Wai Wai noodles and investments in hospitality, banking, and real estate."
  },
  {
    question: "Does the game track his current wealth?",
    answer: "The game uses a fixed simulated budget of NPR 237.5 billion. His estimated net worth changes over time."
  },
  {
    question: "What businesses does CG Corp Global own?",
    answer: "CG Corp operates in food & beverages, hospitality, banking, real estate, and energy across 30 countries."
  },
  {
    question: "Is Binod Chaudhary involved in philanthropy?",
    answer: "Yes, he has donated millions for education, healthcare, and disaster relief in Nepal."
  }
];

const nepaliQuestions = [
  { question: 'सन् २०२४ मा बिनोद चौधरीको सम्पत्ति कति थियो?', answer: 'फोर्ब्सले १ अर्ब ८० करोड अमेरिकी डलर अनुमान गरेको थियो।' },
  { question: 'उनको आम्दानीको स्रोत के हो?', answer: 'वाईवाई चाउचाउसँगै होटल, बैंक तथा वित्त क्षेत्रमा उनको लगानी छ।' },
  { question: 'खेलको बजेट कसरी तय भएको हो?', answer: 'खेलमा २ खर्ब ३७ अर्ब ५० करोड रुपैयाँको काल्पनिक बजेट छ। सम्पत्तिको बजार मूल्य फेरिँदा खेलको बजेट फेरिँदैन।' },
  { question: 'सीजी कर्पले कहाँ काम गर्छ?', answer: 'समूहले नेपाल र विदेशमा खाद्य उत्पादन, होटल र वित्तीय सेवामा काम गर्छ।' },
  { question: 'सामाजिक क्षेत्रमा उनको योगदान के छ?', answer: 'चौधरी फाउन्डेसनले शिक्षा, स्वास्थ्य र विपद्पछिको पुनर्निर्माणमा सहयोग गरेको छ।' },
];

export default function FAQSection({ nepali = false }: { nepali?: boolean }) {
  const faqs = nepali ? nepaliQuestions : english;
  return (
    <>
      {/* JSON-LD Structured Data for SEO */}
      <Script type="application/ld+json" id="faq-schema">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": faqs.map(({ question, answer }) => ({
            "@type": "Question",
            "name": question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": answer
            }
          }))
        })}
      </Script>

      {/* Visible FAQ Section */}
      <section className="mb-8 px-4 md:px-8">
        <h2 className="text-3xl font-semibold text-gray-700 mb-6 border-b pb-2">
          {nepali ? 'बारम्बार सोधिने प्रश्नहरू' : 'Frequently Asked Questions (FAQs)'}
        </h2>
        <div className="space-y-4 text-gray-700">
          {faqs.map(({ question, answer }, index) => (
            <div key={index} className="border-b pb-4">
              <p className="font-bold">{question}</p>
              <p className="text-gray-600 mt-1">{answer}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
