// pages/blog.js
// Locale-aware Link: '/spend' becomes '/en/spend' or '/np/spend' (no redirect).
import { Link } from '@/i18n/navigation';
import { TbArrowBigLeftLinesFilled } from "react-icons/tb";
import FAQSection from '@/components/FAQSection';

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const np = (await params).locale === "np";
  return (
    <>





<div className="min-h-screen flex justify-center px-4">
      <div className="max-w-3xl w-full py-12">
          <article className="bg-white rounded-3xl py-8">
            <header className="mb-12 border-b pb-6">

    <div className="flex justify-start mb-8">
  <Link
    href="/spend"

    className="group flex items-center text-gray-400 font-bold hover:text-gray-800 transition duration-200 hover:scale-105"
  >
    <TbArrowBigLeftLinesFilled className="mr-2 transition-colors duration-200 group-hover:text-gray-800" size={28} aria-hidden="true" />
    <span>{np ? 'पैसा खर्च गर्ने खेलमा फर्कनुहोस्' : "Return to Spend Binod's Money Game"}</span>
  </Link>
</div><h1 className="text-3xl md:text-4xl font-bold text-left bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-red-500 mb-4">
  {np ? 'नेपालका पहिलो अर्बपति बिनोद चौधरी कति धनी छन्?' : "How Rich is Binod Chaudhary? Nepal's First Billionaire"}
</h1>
            </header>

            <section className="mb-8 px-4 md:px-8">
  <h2 className="text-2xl md:text-3xl font-semibold text-gray-700 mb-6 pb-3 border-b-2">
    {np ? 'सन् २०२४ मा बिनोद चौधरीको अनुमानित सम्पत्ति' : "Binod Chaudhary's Net Worth in 2024"}
  </h2>
              <div>
                <p className="text-gray-700">
                  {np ? 'फोर्ब्सको सन् २०२४ को सूचीअनुसार उनको अनुमानित सम्पत्ति' : "According to Forbes' Billionaire List 2024, Binod Chaudhary had an estimated net worth of"}{' '}
                  <span className="font-semibold">{np ? '१ अर्ब ८० करोड अमेरिकी डलर' : "$1.8 billion"}</span> {np ? '(करिब' : "(approximately"}{' '}
                  <span className="font-semibold">{np ? '२ खर्ब ४० अर्ब रुपैयाँ' : "Rs. 240 billion"}</span>{np ? ') थियो। उनी विश्वको' : "), ranking"}{' '}
                  <span className="font-semibold">{np ? '१,७६४ औँ' : "1,764th"}</span> {np ? 'स्थानमा थिए' : "among the world's richest individuals"}{' '}
                  <a className="italic underline" href="https://controlpanelsd.nagariknetwork.com/news/forbes-releases-list-of-world-s-billionaires-2024-number-of-billionaires-reaches-2-781-nepal-s-binod-chuadhary-at-1764th-position">{np ? '(माइरिपब्लिका)' : '(MyRepublica)'}</a>{np ? '।' : "."}
                </p>
                <p className="text-gray-700 mt-4">
                  {np ? 'उनको सम्पत्तिको प्रमुख स्रोत' : "His wealth primarily comes from"}{' '}
                  <span className="font-semibold">{np ? 'सीजी कर्प ग्लोबल' : "CG Corp Global"}</span>{np ? ' हो। समूहको विवरणअनुसार यसले' : ", a multinational conglomerate operating across"}{' '}
                  <span className="font-semibold">{np ? '३२ देशमा' : "32 countries"}</span>{np ? ' आफ्ना' : ", with over"}{' '}
                  <span className="font-semibold">{np ? '२०२ कम्पनी' : "202 companies"}</span> {np ? 'र' : "and"}{' '}
                  <span className="font-semibold">{np ? '२६१ ब्रान्ड' : "261 brands"}</span> {np ? 'मार्फत विभिन्न क्षेत्रमा काम गरेको छ' : "spanning diverse industries"}{' '}
                  <span className="italic">{np ? '(सीजी कर्प ग्लोबल)' : "(CG Corp Global)"}</span>{np ? '।' : "."}
                </p>
              </div>
            </section>

            <section className="text-gray-800 font-medium mt-6 bg-gray-200 px-12 py-4 my-8 rounded-md">
              {np ? 'यति ठूलो बजेट कसरी खर्च गर्नुहुन्छ?' : "Want to spend Binod Chaudhary's money? Try the"}{" "}
            <Link href="/spend" className="text-blue-600 underline hover:text-blue-800 transition duration-200">
             {np ? 'बिनोद चौधरीको पैसा खर्च गर्ने खेल खेल्नुहोस्' : "Spend Binod's Money Game"}
            </Link>
            </section>

            <section className="mb-8">
              <h2 className="text-3xl font-semibold text-gray-700 mb-6 border-b pb-2">
                {np ? 'व्यापारमा सफलताको कथा' : "The Success Behind His Wealth"}
              </h2>
              <ol className="list-decimal list-inside space-y-4 text-gray-600">
                <li>
                  <span className="font-bold">{np ? 'वाईवाई चाउचाउ' : "Wai Wai Noodles – The Game Changer"}</span>
                  <p className="ml-6 mt-1">
                    {np ? 'नेपालमा लोकप्रिय वाईवाई अन्तर्राष्ट्रिय बजारमा पनि पुग्यो। चौधरी समूहको खाद्य व्यवसाय विस्तारमा यसको ठूलो भूमिका रह्यो।' : "Binod Chaudhary's biggest success story is Wai Wai noodles, Nepal's most famous instant noodle brand. The brand expanded globally, making it a household name in countries like India, Thailand, and the United States. Wai Wai's massive popularity significantly contributed to his billionaire status."}
                  </p>
                </li>
                <li>
                  <span className="font-bold">{np ? 'विभिन्न क्षेत्रमा लगानी' : "Diverse Business Empire"}</span>
                  <p className="ml-6 mt-1">
                    {np ? 'खाद्य उत्पादनबाहेक समूहले अरू क्षेत्रमा पनि लगानी गरेको छ।' : "Apart from Wai Wai, CG Corp Global operates in various sectors, including:"}
                  </p>
                  <ul className="list-disc list-inside ml-10 mt-1 space-y-1">
                    <li>
                      <span className="font-medium">{np ? 'आतिथ्य सेवा' : "Hospitality:"}</span> {np ? 'विभिन्न देशमा होटल र रिसोर्ट सञ्चालन।' : "Over 100 luxury hotels and resorts worldwide, including partnerships with Taj Hotels and Radisson."}
                    </li>
                    <li>
                      <span className="font-medium">{np ? 'बैंक तथा वित्त' : "Banking & Finance:"}</span> {np ? 'बैंकिङ र वित्तीय सेवामा लगानी।' : "Significant investments in Nepal's Nabil Bank and other financial institutions."}
                    </li>
                    <li>
                      <span className="font-medium">{np ? 'घरजग्गा र निर्माण' : "Real Estate & Construction:"}</span>{' '}
                      {np ? 'व्यावसायिक तथा आवासीय भवनको विकास।' : "Develops commercial and residential projects in Nepal, Dubai, and the Maldives."}
                    </li>
                    <li>
                      <span className="font-medium">{np ? 'ऊर्जा र पूर्वाधार' : "Energy & Infrastructure:"}</span>{' '}
                      {np ? 'नेपालमा जलविद्युत् आयोजनामा सहभागिता।' : "Involvement in hydropower projects in Nepal."}
                    </li>
                  </ul>
                </li>
                <li>
                  <span className="font-bold">{np ? 'नेपालबाहिर व्यापार विस्तार' : "Expanding Beyond Nepal"}</span>
                  <p className="ml-6 mt-1">
                    {np ? 'दक्षिण एसिया र अन्य बजारमा खाद्य उत्पादन र होटल व्यवसाय विस्तारले समूहको पहुँच बढायो।' : "Chaudhary's international business expansion played a crucial role in his growing wealth. His ability to invest strategically in global markets helped CG Corp establish itself as a leading business group."}
                  </p>
                </li>
              </ol>
            </section>

            <section className="mb-8">
              <h2 className="text-3xl font-semibold text-gray-700 mb-6 border-b pb-2">
                {np ? 'नेपालमा सामाजिक योगदान' : "Philanthropy & Contributions to Nepal"}
              </h2>
              <p className="text-gray-600 mb-4">
                {np ? 'चौधरी फाउन्डेसनमार्फत भएका केही काम यस्ता छन्।' : "Beyond business, Binod Chaudhary is deeply involved in philanthropy. Through the Chaudhary Foundation, he has contributed to various social causes, including:"}
              </p>
              <ul className="list-disc list-inside ml-6 space-y-2 text-gray-600">
                <li>
                  <span className="font-medium">{np ? 'भूकम्पपछिको पुनर्निर्माण' : "Post-earthquake reconstruction:"}</span> {np ? 'प्रभावित परिवारका लागि घर र विद्यालय पुनर्निर्माणमा सहयोग।' : "Built over 3,000 homes and 100 schools after the 2015 Nepal earthquake."}
                </li>
                <li>
                  <span className="font-medium">{np ? 'शिक्षा र स्वास्थ्य' : "Education & Healthcare:"}</span> {np ? 'विद्यालय र स्वास्थ्य सेवाका कार्यक्रमलाई सहयोग।' : "Supports several schools, hospitals, and skill-development programs in Nepal."}
                </li>
              </ul>
            </section>

            {/* New Section: How Long Would It Take to Spend Binod Chaudhary's Money? */}
            <section className="mb-8 px-6 md:px-12 py-8 rounded-xl shadow-md bg-gradient-to-r from-blue-200 to-red-200">
              <h2 className="text-3xl font-semibold text-gray-700 border-b pb-2">
                {np ? 'यति पैसा खर्च गर्न कति समय लाग्ला?' : "How Long Would It Take to Spend Binod Chaudhary's Money?"}
              </h2>
              <p className="text-gray-600 mb-4">
                {np ? 'सन् २०२४ को १ अर्ब ८० करोड डलरलाई आधार मानौँ। ब्याज र मूल्य परिवर्तनलाई छाडेर हिसाब गर्दा यी उदाहरण आउँछन्।' : "To put Binod Chaudhary's wealth into perspective, let's break it down:"}
              </p>
              <ul className="list-disc list-inside ml-6 space-y-2 text-gray-600">
                <li>
                  <span className="font-bold">{np ? 'दिनको १० लाख डलर' : "Spending $1 Million a Day:"}</span> {np ? 'हरेक दिन खर्च गर्दा १,८०० दिन अर्थात् झन्डै पाँच वर्ष लाग्छ।' : "If you spent $1 million every single day, it would take you almost 5 years to spend his $1.8 billion fortune."}
                </li>
                <li>
                  <span className="font-bold">{np ? 'दिनको १ लाख डलर' : "Spending $100,000 a Day:"}</span> {np ? 'यही गतिमा खर्च गर्दा झन्डै ४९ वर्ष लाग्छ।' : "At this rate, you would need 50 years to deplete his entire wealth."}
                </li>
                <li>
                  <span className="font-bold">{np ? 'घण्टाको १ लाख डलर' : "Spending $100,000 an Hour:"}</span> {np ? 'दिनरात लगातार खर्च गर्दा करिब दुई वर्ष लाग्छ।' : "Even at an extravagant $100,000 per hour, it would still take you around 2 years to spend it all."}
                </li>
              </ul>
              <p className="text-gray-600 mt-4">
                <span className="font-bold">{np ? 'बचतको हिसाब' : "Your Money vs Binod Chaudhary's Money:"}</span> {np ? 'वर्षको १० लाख रुपैयाँ पूरै बचत गर्दा २ खर्ब ४० अर्ब रुपैयाँ पुर्‍याउन २ लाख ४० हजार वर्ष लाग्छ।' : "If someone earning Rs. 1 million (10 lakh) per year saved every rupee without spending anything, it would take them 240,000 years to match Binod Chaudhary's net worth."}
              </p>
              <p className="text-gray-600">
                {np ? 'महिनाको एक करोड रुपैयाँ बचत गरे पनि दुई हजार वर्ष लाग्छ।' : "Even if you won Rs. 10 million (1 crore) in a lottery every month, it would still take 2,000 years to reach $1.8 billion. That's an unimaginably long time!"}
              </p>
            </section>

            <section className="mb-8">
              <p className="text-gray-600 mb-4">
                {np ? 'यस्तो रकम बुझ्न आफूले दिनहुँ किन्ने सामानको मूल्यसँग तुलना गरेर हेर्नुहोस्।' : "Binod Chaudhary's journey from a small family business in Nepal to becoming a global billionaire is an inspiration. His ability to innovate, expand, and invest in diverse industries has made him Nepal's richest and most influential businessman."}
              </p>
              <p className="text-gray-600">
                {np ? 'खेलमा दिइएको बजेट स्थिर छ। वास्तविक सम्पत्तिको अनुमान समयसँगै फेरिन्छ।' : "As Nepal's only billionaire, his success is a testament to Nepalese entrepreneurship on the global stage."}
              </p>
            </section>
           <FAQSection nepali={np} />
          </article>
        </div>
      </div>
    </>
  );
}
