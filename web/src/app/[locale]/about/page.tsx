import React from "react";
import { Link } from "@/i18n/navigation";

const AboutPage = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const np = (await params).locale === "np";
  return (
    <>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <header className="mb-12 text-left">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">{np ? 'नेपाली आँखाले देखेको नेपाल' : "Nepal Through Nepali Eyes"}</h1>
          <p className="text-xl text-gray-600">{np ? 'नेपालका कुरा खेल्दै सिकौँ।' : "Finally, games about Nepal that don't confuse \"momo\" with \"Momoss\"!"}</p>
        </header>

        <section className="prose prose-lg max-w-none text-left">
          <p>
            {np ? 'पिरोमोमोमा स्वागत छ। यहाँ चाडपर्व, इतिहास, भूगोल र गाउँखाने कथालाई खेलका रूपमा भेट्नुहुन्छ।' : "Welcome to Piromomo – where we celebrate Nepali heritage with fun, interactive games that let you learn more about Nepal's culture, history, geography, and traditions. Whether you're a Nepali abroad or someone curious about this beautiful country, Piromomo offers an engaging platform to explore Nepal's rich legacy and contemporary culture."}
          </p>
          <p>
            {np ? 'नेपालमै हुर्किनुभएको होस् वा नेपालबारे भर्खरै बुझ्दै हुनुहुन्छ, आफ्नै गतिमा खेल्न सक्नुहुन्छ।' : "Created by Nepalis, for everyone, our mission is to share our culture authentically, without the overused \"mystical Himalayan kingdom\" stereotypes. Yes, we have breathtaking mountains, but we also have a thriving modern society, a rich cultural history, and a food culture that will leave you craving more."}
          </p>

          <h2 id="nepali-games-online">{np ? 'आमाबुवासँगै खेल्न मिल्ने खेल' : "Games That Make Your Parents Proud (Finally)"}</h2>
          <p>
            {np ? 'सानोमा खेल्दा समय खेर फालिस् भन्नुहुन्थ्यो? यसपटक आमाबुवालाई पनि एउटा प्रश्न सोधेर हेर्नुहोस्।' : "Remember when Ama and Buwa said gaming was a waste of time? Well, with Piromomo, it's a different story! Our interactive games are designed not only to be fun but also to enrich your understanding of Nepal's fascinating culture, history, and people. Play games that teach you about Nepal's rich history, culture, and geography – all while enjoying yourself."}
          </p>
          <p>
            {np ? 'हाम्रो' : "Try"} <Link href="/spend">{np ? 'बिनोद चौधरीको पैसा खर्च गर्नुहोस्' : "Spend Binod Chaudhary's Money"}</Link> {np ? 'खेलमा काल्पनिक बजेटबाट चियादेखि घरसम्म किनेर हेर्न सक्नुहुन्छ।' : "– a one-of-a-kind game where you get to pretend you're Nepal's only billionaire. Buy a fleet of electric buses or invest in Nepal's growing hydropower sector. Get a feel for Nepal's economic challenges and opportunities in a fun way!"}
          </p>

          <div className="my-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-orange-100 p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-bold text-gray-800 mb-2">{np ? 'कुन चाडको कुरा हो?' : "Festival Quiz: For When Your Foreign Friends Ask \"What's Dashain?\""}</h3>
              <p className="text-gray-700">{np ? 'चाडबारे लामो व्याख्या गर्नुभन्दा साथीलाई एउटा सङ्केत दिनुहोस्। उहाँले चाड चिन्न सक्नुहुन्छ?' : "Instead of a long-winded explanation, send your friends our festival quiz to help them understand why we throw colored powder at each other and why goats get nervous around Dashain!"}</p>
              <Link href="/guess-festival" className="text-blue-600 hover:text-blue-800 font-medium">{np ? 'दशैँ र तिहार चिन्नुहोस् →' : "Discover Dashain and Tihar →"}</Link>
            </div>

            <div className="bg-orange-100 p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-bold text-gray-800 mb-2">{np ? 'नेपालका राजाहरू' : "Kings of Nepal: More Dramatic Than Your Favorite TV Serial"}</h3>
              <p className="text-gray-700">{np ? 'तस्बिर हेरेर शाह वंशका राजाहरूको नाम सम्झनुहोस्।' : "Explore Nepal's royal history without having to dig through dusty old history books. Test your knowledge of the Shah dynasty and its colorful monarchs who shaped the nation."}</p>
              <Link href="/kings-of-nepal" className="text-blue-600 hover:text-blue-800 font-medium">{np ? 'आफूलाई जाँच्नुहोस् →' : "Challenge Yourself →"}</Link>
            </div>
          </div>

          <h2 id="nepal-general-knowledge">{np ? 'नेपालबारे कति थाहा छ?' : "General Knowledge That Would Impress Even Your Know-It-All Uncle"}</h2>
          <p>
            {np ? 'हाम्रो' : "Our"} <Link href="/general-knowledge">{np ? 'नेपाल सामान्य ज्ञान क्विज' : "Nepal General Knowledge Quiz"}</Link> {np ? 'खेलेर घरपरिवारमा कसलाई कुन विषय बढी थाहा छ पत्ता लगाउनुहोस्।' : "is the perfect tool for you to become the most knowledgeable person in the room. Perfect for impressing your relatives with obscure facts about Nepal that no one else knows."}
          </p>
          <p>
            {np ? 'इतिहास, भूगोल, संस्कृति र खेलकुदमध्ये मनपर्ने विषयबाट सुरु गर्न सक्नुहुन्छ।' : "Whether you're preparing for exams or just want to impress your friends, our quiz covers everything from historical landmarks to modern-day trivia about Nepal."}
          </p>

          <h2 id="nepal-geography-games">{np ? 'नक्सा नघोकी जिल्ला चिन्नुहोस्' : "District Knowledge Without Memorizing the Map"}</h2>
          <p>
            {np ? 'नेपालका ७७ जिल्ला चिन्न' : "Get to know Nepal's districts with our"} <Link href="/name-districts">{np ? 'जिल्ला चिन्नुहोस्' : "Name Districts"}</Link> {np ? 'खेलमा जिल्लाको आकार हेरेर नाम अनुमान गर्नुहोस्।' : "game. It's an interactive way to familiarize yourself with Nepal's 77 districts, their locations, and unique features – no boring memorization required!"}
          </p>

          <div className="my-8 bg-orange-100 p-6 rounded-lg border border-blue-100">
            <h3 className="text-xl font-bold text-blue-800 mb-2">{np ? 'कसका लागि?' : "Perfect For:"}</h3>
            <p className="text-blue-700">
              {np ? 'विदेशमा बस्ने नेपाली, परीक्षा तयारी गर्ने विद्यार्थी र नेपालबारे थप जान्न चाहने सबैका लागि।' : "Nepalis abroad, students preparing for exams, and anyone wanting to brush up on their knowledge of Nepal's geography, history, and cultural heritage."}
            </p>
          </div>

          <h2 id="nepali-cultural-education">{np ? 'विदेशबाटै नेपालसँग जोडिनुहोस्' : "NRNs: Test If You're Still Nepali Enough"}</h2>
          <p>
            {np ? 'देशबाट टाढा हुँदा पनि नेपाली सम्झना ताजा राख्न सकिन्छ। हाम्रो' : "Whether you're a Nepali living abroad or just curious, Piromomo helps you reconnect with Nepal's heritage. Our"} <Link href="/first-of-nepal">{np ? 'नेपालका पहिलोहरू' : "Firsts of Nepal"}</Link> {np ? 'खण्डमा विभिन्न क्षेत्रमा पहिलो पाइला चाल्ने व्यक्तिहरू भेट्नुहुन्छ।' : "feature highlights pioneering Nepalis who achieved remarkable firsts, helping you stay connected with your roots and share this knowledge with others."}
          </p>

          <h2 id="nepali-life-experiences">{np ? 'नेपालमा के के गर्नुभयो?' : "Before You Die: The Ultimate Nepal Experiences"}</h2>
          <p>
            {np ? 'दशैँको भीडमा घर फर्कनुदेखि हिमालमा पदयात्रा गर्नुसम्मका अनुभव' : "From surviving a chaotic Dashain rush to trekking in the Himalayas, check off items from our"} <Link href="/life-checklist">{np ? 'नेपाली जीवन चेकलिस्ट' : "Nepal Life Checklist"}</Link> {np ? 'मा छान्नुहोस् र अब के गर्न बाँकी छ हेर्नुहोस्।' : "and see how many authentic Nepali experiences you've had. It's the definitive list of what every Nepali needs to experience at least once in their lifetime."}
          </p>

          <h2 id="mobile-friendly-nepal-games">{np ? 'मोबाइलमै खेल्नुहोस्' : "Mobile-Friendly For Load-Shedding Entertainment"}</h2>
          <p>
            {np ? 'फोनको ब्राउजरबाटै मनपर्ने खेल खोल्नुहोस्। छुट्टै एप डाउनलोड गर्नुपर्दैन।' : "Piromomo's games work smoothly on mobile devices, ensuring you can enjoy them anytime, whether during load-shedding or waiting for your tea. Our platform is built with accessibility in mind, so you can learn about Nepal no matter where you are or how much data you have."}
          </p>

          <h2 id="about-piromomo">{np ? 'हामीले पिरोमोमो किन बनायौँ?' : "Why We Created Piromomo"}</h2>
          <p>
            {np ? 'सगरमाथा र बुद्धको जन्मभूमिबाहेक पनि नेपालका अनेक कथा छन्। टोलका खेल, स्थानीय चाड र हजुरआमाका गाउँखाने कथाले पनि हाम्रो परिचय दिन्छन्।' : "We got tired of seeing Nepal reduced to just Mount Everest and Buddha's birthplace. Nepal is so much more than that! From our delicious momo dumplings to our lively jatras and festivals, Nepal is full of surprises. Our mission is to share this diversity through interactive games and quizzes that both educate and entertain."}
          </p>
          <p>
            {np ? 'यी अनुभवलाई नयाँ पुस्ता र संसारभरका खेलाडीसँग बाँड्न हामीले पिरोमोमो बनायौँ।' : "With Piromomo, we aim to preserve and promote Nepali culture in a way that's accessible to everyone—from Nepalis living abroad to foreigners who want to understand our heritage better."}
          </p>
        </section>

        <footer className="mt-12 pt-6 border-t border-gray-200 text-left text-gray-600">
        <p>{np ? 'पिरोमोमो नेपालीहरूको टोलीले बनाएको हो। हाम्रो उद्देश्य खेल्दै नेपालको संस्कृति र इतिहास बुझ्न सघाउनु हो।' : "Crafted with passion, humor, and a deep love for Nepal, Piromomo is created by Nepalis who wanted to make learning about our rich culture and history as engaging as a friendly debate over the best football team."}</p>
        <p className="mt-4 text-sm">
          <a className="text-blue-700 underline" href="https://www.instagram.com/kastopiromomo/">{np ? "सम्पर्क गर्नुहोस्" : "Contact Piromomo"}</a>{' · '}
          <Link href="/privacy" className="text-blue-700 underline">{np ? 'गोपनीयता नीति' : "Privacy policy"}</Link>
          {' · '}
          <Link href="/delete-account" className="text-blue-700 underline">{np ? 'खाता मेटाउनुहोस्' : "Delete your account"}</Link>
        </p>
        </footer>
      </div>
    </>
  );
};

export default AboutPage;
