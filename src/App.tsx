
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

import BrandLogo from "./components/BrandLogo";
import Reveal from "./components/Reveal";
import LanguageSwitcher from "./components/LanguageSwitcher";
import { useLanguage } from "./context/LanguageContext";
import { useTheme } from "./context/ThemeContext";

const translations = {
  en: {
    nav: ["Home", "Features", "About Us", "Contact"],
    login: "Login",
    start: "Get Started",
    badge: "Empowering Indian Agriculture",
    description:
      "A smarter agricultural marketplace connecting farmers directly with buyers through transparent pricing, market insights and intelligent recommendations.",
    explore: "Explore Platform",
    discover: "Discover Features",
    stats: [
      ["Direct", "Buyer Connection"],
      ["Smart", "Market Insights"],
      ["Fair", "Price Discovery"],
    ],
    marketplace: "Agriculture Marketplace",
    farmMarket: "Farm to Market",
    farmers: "Farmers",
    buyers: "Buyers",
    listProduce: "List your produce",
    discoverProducts: "Discover products",
    vision: "Our Vision",
    visionText: "Fair Trade. Better Future.",
    featureLabel: "What We Offer",
    featureTitle: "Everything Agriculture Needs",
    featureDescription:
      "Technology-driven solutions to make agricultural trading simpler, smarter and more transparent.",
    features: [
      {
        title: "Live Market Prices",
        description:
          "Access market prices and compare rates before selling your crops.",
        icon: "📊",
      },
      {
        title: "Direct Buyer Connection",
        description:
          "Connect directly with buyers and bulk purchasers.",
        icon: "🤝",
      },
      {
        title: "AI Demand Forecasting",
        description:
          "Understand market demand using historical and market data.",
        icon: "🤖",
      },
      {
        title: "Smart Logistics",
        description:
          "Find suitable transportation and improve delivery planning.",
        icon: "🚚",
      },
    ],
    mission: "Our Mission",
    missionTitle: "Better Opportunities for Every Farmer.",
    missionDescription:
      "KrushiBazar aims to reduce dependence on intermediaries, improve price transparency and help farmers discover suitable buyers and better market opportunities.",
    contact: "Connecting Farmers. Empowering Agriculture.",
    footer: "All rights reserved.",
  },

  mr: {
    nav: ["मुख्यपृष्ठ", "वैशिष्ट्ये", "आमच्याबद्दल", "संपर्क"],
    login: "लॉगिन",
    start: "सुरू करा",
    badge: "भारतीय शेतीला सक्षम बनवत आहोत",
    description:
      "पारदर्शक दर, बाजारपेठेची माहिती आणि स्मार्ट शिफारसींद्वारे शेतकरी आणि खरेदीदारांना जोडणारे आधुनिक व्यासपीठ.",
    explore: "प्लॅटफॉर्म पहा",
    discover: "वैशिष्ट्ये पहा",
    stats: [
      ["थेट", "खरेदीदार संपर्क"],
      ["स्मार्ट", "बाजार माहिती"],
      ["योग्य", "भाव शोध"],
    ],
    marketplace: "कृषी बाजारपेठ",
    farmMarket: "शेतापासून बाजारपेठेपर्यंत",
    farmers: "शेतकरी",
    buyers: "खरेदीदार",
    listProduce: "शेतमाल नोंदवा",
    discoverProducts: "उत्पादने शोधा",
    vision: "आमचे ध्येय",
    visionText: "योग्य व्यापार. उज्ज्वल भविष्य.",
    featureLabel: "आमची वैशिष्ट्ये",
    featureTitle: "शेतीसाठी आवश्यक सुविधा",
    featureDescription:
      "शेतीमधील व्यवहार अधिक सोपे, स्मार्ट आणि पारदर्शक बनवण्यासाठी तंत्रज्ञानाधारित उपाय.",
    features: [
      {
        title: "थेट बाजारभाव",
        description:
          "शेतमाल विकण्यापूर्वी बाजारभाव पाहा आणि तुलना करा.",
        icon: "📊",
      },
      {
        title: "थेट खरेदीदार संपर्क",
        description:
          "खरेदीदार आणि मोठ्या व्यापाऱ्यांशी थेट संपर्क साधा.",
        icon: "🤝",
      },
      {
        title: "AI मागणी अंदाज",
        description:
          "बाजारातील माहिती आणि मागील आकडेवारीवरून मागणी समजून घ्या.",
        icon: "🤖",
      },
      {
        title: "स्मार्ट वाहतूक",
        description:
          "योग्य वाहतूक पर्याय शोधा आणि वितरणाचे नियोजन करा.",
        icon: "🚚",
      },
    ],
    mission: "आमचे ध्येय",
    missionTitle: "प्रत्येक शेतकऱ्यासाठी उत्तम संधी.",
    missionDescription:
      "मध्यस्थांवरील अवलंबित्व कमी करणे, बाजारभावात पारदर्शकता आणणे आणि शेतकऱ्यांना योग्य खरेदीदार व चांगल्या बाजारपेठेच्या संधी उपलब्ध करून देणे हे KrushiBazar चे ध्येय आहे.",
    contact: "शेतकऱ्यांना जोडणारे. शेतीला सक्षम बनवणारे.",
    footer: "सर्व हक्क राखीव.",
  },

  hi: {
    nav: ["होम", "विशेषताएँ", "हमारे बारे में", "संपर्क"],
    login: "लॉगिन",
    start: "शुरू करें",
    badge: "भारतीय कृषि को सशक्त बनाना",
    description:
      "पारदर्शी कीमतों, बाजार की जानकारी और स्मार्ट सुझावों के माध्यम से किसानों और खरीदारों को सीधे जोड़ने वाला आधुनिक कृषि मंच।",
    explore: "प्लेटफॉर्म देखें",
    discover: "विशेषताएँ देखें",
    stats: [
      ["सीधा", "खरीदार संपर्क"],
      ["स्मार्ट", "बाजार जानकारी"],
      ["उचित", "मूल्य खोज"],
    ],
    marketplace: "कृषि बाजार",
    farmMarket: "खेत से बाजार तक",
    farmers: "किसान",
    buyers: "खरीदार",
    listProduce: "अपनी उपज दर्ज करें",
    discoverProducts: "उत्पाद खोजें",
    vision: "हमारा दृष्टिकोण",
    visionText: "उचित व्यापार। बेहतर भविष्य।",
    featureLabel: "हमारी सुविधाएँ",
    featureTitle: "कृषि के लिए आवश्यक सुविधाएँ",
    featureDescription:
      "कृषि व्यापार को सरल, स्मार्ट और अधिक पारदर्शी बनाने के लिए तकनीक आधारित समाधान।",
    features: [
      {
        title: "लाइव बाजार भाव",
        description:
          "फसल बेचने से पहले बाजार भाव देखें और कीमतों की तुलना करें।",
        icon: "📊",
      },
      {
        title: "सीधा खरीदार संपर्क",
        description:
          "खरीदारों और बड़े व्यापारियों से सीधे जुड़ें।",
        icon: "🤝",
      },
      {
        title: "AI मांग पूर्वानुमान",
        description:
          "बाजार और पुराने आंकड़ों के आधार पर मांग को समझें।",
        icon: "🤖",
      },
      {
        title: "स्मार्ट लॉजिस्टिक्स",
        description:
          "उपयुक्त परिवहन खोजें और डिलीवरी की बेहतर योजना बनाएं।",
        icon: "🚚",
      },
    ],
    mission: "हमारा मिशन",
    missionTitle: "हर किसान के लिए बेहतर अवसर।",
    missionDescription:
      "KrushiBazar का उद्देश्य बिचौलियों पर निर्भरता कम करना, कीमतों में पारदर्शिता बढ़ाना और किसानों को सही खरीदार तथा बेहतर बाजार अवसर खोजने में मदद करना है।",
    contact: "किसानों को जोड़ना। कृषि को सशक्त बनाना।",
    footer: "सर्वाधिकार सुरक्षित।",
  },
};

const sectionLinks = ["#home", "#features", "#about", "#contact"];

function App() {
  const { language } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const t = translations[language];

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="min-h-screen overflow-hidden bg-[#f8faf7] text-[#183b2a] dark:bg-[#101c16] dark:text-gray-100">
      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-green-100 bg-white/90 backdrop-blur-xl dark:border-green-900 dark:bg-[#14251c]/95">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#home" aria-label="KrushiBazar home">
            <BrandLogo />
          </a>

          <div className="hidden items-center gap-8 text-sm font-semibold md:flex">
            {t.nav.map((item, index) => (
              <a
                key={item}
                href={sectionLinks[index]}
                className="transition-colors hover:text-green-600 dark:hover:text-green-400"
              >
                {item}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <LanguageSwitcher />

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle colour theme"
              className="rounded-lg border border-green-200 px-3 py-2 font-semibold text-green-800 transition hover:bg-green-50 dark:border-green-700 dark:text-green-300 dark:hover:bg-green-900"
            >
              {theme === "light" ? "🌙 Dark" : "☀️ Light"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/login")}
              className="rounded-lg px-4 py-2 font-semibold text-green-800 transition hover:bg-green-50 dark:text-green-300 dark:hover:bg-green-900"
            >
              {t.login}
            </button>

            <a
              href="#features"
              className="kb-button rounded-lg bg-green-800 px-5 py-3 font-semibold text-white shadow-md hover:bg-green-900"
            >
              {t.start}
            </a>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle colour theme"
              className="rounded-lg border border-green-200 px-3 py-2 dark:border-green-700"
            >
              {theme === "light" ? "🌙" : "☀️"}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="rounded-lg border border-green-200 px-3 py-2 text-xl dark:border-green-700"
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-5 overflow-hidden border-t border-green-100 bg-white px-6 py-5 dark:border-green-900 dark:bg-[#14251c] md:hidden"
            >
              {t.nav.map((item, index) => (
                <a
                  key={item}
                  href={sectionLinks[index]}
                  onClick={closeMenu}
                  className="font-semibold hover:text-green-700 dark:hover:text-green-400"
                >
                  {item}
                </a>
              ))}

              <LanguageSwitcher />

              <button
                type="button"
                onClick={toggleTheme}
                className="rounded-lg border border-green-200 px-5 py-3 text-left font-semibold text-green-800 dark:border-green-700 dark:text-green-300"
              >
                {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
              </button>

              <button
                type="button"
                onClick={() => {
                  closeMenu();
                  navigate("/login");
                }}
                className="rounded-lg border border-green-200 px-5 py-3 text-center font-semibold text-green-800 dark:border-green-700 dark:text-green-300"
              >
                {t.login}
              </button>

              <a
                href="#features"
                onClick={closeMenu}
                className="rounded-lg bg-green-800 px-5 py-3 text-center font-semibold text-white"
              >
                {t.start}
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO SECTION */}
      <section
        id="home"
        className="kb-hero relative bg-[#f8faf7] px-6 py-20 dark:bg-[#101c16] md:py-28"
      >
        <div className="kb-orb kb-orb--green left-[-100px] top-20" />
        <div className="kb-orb kb-orb--gold right-[-80px] bottom-10" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-7 inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm font-semibold text-green-800 dark:border-green-800 dark:bg-green-950 dark:text-green-300"
            >
              🌱 {t.badge}
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.h1
                key={`heading-${language}`}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5 }}
                className="text-5xl font-extrabold leading-tight tracking-tight md:text-6xl"
              >
                {language === "en" ? (
                  <>
                    Connecting
                    <span className="kb-gold-text block text-green-700">
                      Farmers &
                    </span>
                    Markets Directly.
                  </>
                ) : (
                  language === "mr"
                    ? "शेतकरी आणि बाजारपेठ यांना थेट जोडणारे व्यासपीठ."
                    : "किसानों और बाजारों को सीधे जोड़ने वाला मंच।"
                )}
              </motion.h1>
            </AnimatePresence>

            <motion.p
              key={`description-${language}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-7 max-w-xl text-lg leading-8 text-gray-600 dark:text-gray-300"
            >
              {t.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-9 flex flex-wrap gap-4"
            >
              <a
                href="#features"
                className="kb-button rounded-xl bg-green-800 px-7 py-4 font-bold text-white shadow-lg hover:bg-green-900"
              >
                {t.explore} →
              </a>

              <a
                href="#features"
                className="rounded-xl border border-green-200 bg-white px-7 py-4 font-bold text-green-800 transition hover:bg-green-50 dark:border-green-700 dark:bg-[#1c3025] dark:text-green-300 dark:hover:bg-green-900"
              >
                {t.discover}
              </a>
            </motion.div>

            <Reveal>
              <div className="mt-12 flex flex-wrap gap-8 border-t border-green-100 pt-8 dark:border-green-900">
                {t.stats.map(([heading, description]) => (
                  <div key={description}>
                    <h3 className="text-2xl font-extrabold text-green-800 dark:text-green-400">
                      {heading}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      {description}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* MARKETPLACE ILLUSTRATION */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="relative flex min-h-[420px] items-center justify-center rounded-[2rem] bg-gradient-to-br from-green-100 via-emerald-50 to-yellow-100 p-8 dark:from-[#193d2a] dark:via-[#1a3024] dark:to-[#493b20]"
          >
            <div className="absolute left-8 top-8 h-24 w-24 rounded-full bg-yellow-300/40 blur-2xl" />
            <div className="absolute bottom-8 right-8 h-32 w-32 rounded-full bg-green-400/40 blur-2xl" />

            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative w-full max-w-md rounded-3xl border border-white/80 bg-white/90 p-7 shadow-2xl backdrop-blur dark:border-green-800 dark:bg-[#14251c]/95"
            >
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                    {t.marketplace}
                  </p>
                  <h2 className="mt-1 text-2xl font-extrabold">
                    {t.farmMarket}
                  </h2>
                </div>
                <BrandLogo compact />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.06, y: -4 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate("/farmer")}
                  className="kb-hover-card cursor-pointer rounded-2xl bg-green-50 p-5 text-left dark:bg-[#203d2b]"
                >
                  <span className="text-3xl">👨‍🌾</span>
                  <h3 className="mt-3 font-bold">{t.farmers}</h3>
                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                    {t.listProduce}
                  </p>
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.06, y: -4 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate("/buyer")}
                  className="kb-hover-card cursor-pointer rounded-2xl bg-yellow-50 p-5 text-left dark:bg-[#40351f]"
                >
                  <span className="text-3xl">🏪</span>
                  <h3 className="mt-3 font-bold">{t.buyers}</h3>
                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                    {t.discoverProducts}
                  </p>
                </motion.button>
              </div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="mt-5 rounded-2xl bg-green-800 p-5 text-white"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-green-100">{t.vision}</p>
                    <h3 className="mt-1 text-xl font-bold">
                      {t.visionText}
                    </h3>
                  </div>
                  <span className="text-4xl">🌱</span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section
        id="features"
        className="bg-white px-6 py-24 dark:bg-[#14251c]"
      >
        <div className="mx-auto max-w-7xl">
          <Reveal className="mx-auto mb-14 max-w-2xl text-center">
            <p className="font-bold uppercase tracking-widest text-green-700 dark:text-green-400">
              {t.featureLabel}
            </p>
            <h2 className="mt-4 text-4xl font-extrabold">
              {t.featureTitle}
            </h2>
            <p className="mt-5 leading-7 text-gray-500 dark:text-gray-400">
              {t.featureDescription}
            </p>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.features.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 0.1}>
                <motion.article
                  whileHover={{ y: -10, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="kb-hover-card h-full rounded-2xl border border-gray-100 bg-[#f9fbf8] p-7 shadow-sm dark:border-green-900 dark:bg-[#1b3024]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-4xl">{feature.icon}</span>
                    <span className="text-sm font-bold text-green-700 dark:text-green-400">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-7 text-xl font-bold">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-gray-500 dark:text-gray-400">
                    {feature.description}
                  </p>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT US SECTION */}
      <section
        className="bg-[#f8faf7] px-6 py-24 dark:bg-[#101c16]"
        id="about"
      >
        <Reveal className="mx-auto max-w-7xl">
          <div className="grid items-center gap-10 rounded-3xl bg-[#123d2c] p-9 text-white md:grid-cols-2 md:p-16">
            <div>
              <p className="font-bold uppercase tracking-widest text-yellow-400">
                {t.mission}
              </p>
              <h2 className="mt-5 text-4xl font-extrabold leading-tight">
                {t.missionTitle}
              </h2>
            </div>
            <p className="text-lg leading-8 text-green-100">
              {t.missionDescription}
            </p>
          </div>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer
        id="contact"
        className="border-t border-green-100 bg-white px-6 py-10 dark:border-green-900 dark:bg-[#14251c]"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 md:flex-row">
          <div>
            <BrandLogo />
            <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
              {t.contact}
            </p>
          </div>

          <p className="text-center text-sm text-gray-500 dark:text-gray-400">
            © {new Date().getFullYear()} KrushiBazar. {t.footer}
          </p>
        </div>
      </footer>
    </main>
  );
}

export default App;
