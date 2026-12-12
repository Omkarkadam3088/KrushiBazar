
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Search,
  LayoutDashboard,
  ShoppingBag,
  Heart,
  MessageSquare,
  User,
  LogOut,
  MapPin,
  Filter,
  ArrowUpRight,
  Leaf,
  Package,
} from "lucide-react";

import BrandLogo from "../components/BrandLogo";
import LanguageSwitcher from "../components/LanguageSwitcher";
import { useLanguage } from "../context/LanguageContext";

const translations = {
  en: {
    dashboard: "Buyer Dashboard",
    welcome: "Welcome back!",
    subtitle: "Discover fresh agricultural products directly from farmers.",
    overview: "Overview",
    products: "Available Products",
    enquiries: "My Enquiries",
    saved: "Saved Items",
    search: "Search products or farmers...",
    all: "All Products",
    vegetables: "Vegetables",
    fruits: "Fruits",
    grains: "Grains",
    location: "Location",
    view: "View Details",
    quantity: "Available quantity",
    price: "Price per quintal",
    logout: "Logout",
    explore: "Explore Marketplace",
    available: "Products Available",
    farmers: "Registered Farmers",
    active: "Active Enquiries",
    categories: "Categories",
    noResults: "No products found. Try another search.",
    direct: "Direct from Farmer",
  },
  mr: {
    dashboard: "खरेदीदार डॅशबोर्ड",
    welcome: "पुन्हा स्वागत आहे!",
    subtitle: "शेतकऱ्यांकडून थेट ताजी कृषी उत्पादने शोधा.",
    overview: "आढावा",
    products: "उपलब्ध उत्पादने",
    enquiries: "माझ्या चौकश्या",
    saved: "जतन केलेल्या वस्तू",
    search: "उत्पादने किंवा शेतकरी शोधा...",
    all: "सर्व उत्पादने",
    vegetables: "भाज्या",
    fruits: "फळे",
    grains: "धान्य",
    location: "ठिकाण",
    view: "तपशील पहा",
    quantity: "उपलब्ध प्रमाण",
    price: "प्रति क्विंटल किंमत",
    logout: "बाहेर पडा",
    explore: "बाजारपेठ पहा",
    available: "उपलब्ध उत्पादने",
    farmers: "नोंदणीकृत शेतकरी",
    active: "सक्रिय चौकश्या",
    categories: "वर्ग",
    noResults: "उत्पादने सापडली नाहीत. दुसरे शोधा.",
    direct: "थेट शेतकऱ्यांकडून",
  },
  hi: {
    dashboard: "खरीदार डैशबोर्ड",
    welcome: "वापसी पर स्वागत है!",
    subtitle: "किसानों से सीधे ताज़ा कृषि उत्पाद खोजें।",
    overview: "अवलोकन",
    products: "उपलब्ध उत्पाद",
    enquiries: "मेरी पूछताछ",
    saved: "सहेजे गए आइटम",
    search: "उत्पाद या किसान खोजें...",
    all: "सभी उत्पाद",
    vegetables: "सब्ज़ियाँ",
    fruits: "फल",
    grains: "अनाज",
    location: "स्थान",
    view: "विवरण देखें",
    quantity: "उपलब्ध मात्रा",
    price: "प्रति क्विंटल कीमत",
    logout: "लॉग आउट",
    explore: "बाज़ार देखें",
    available: "उपलब्ध उत्पाद",
    farmers: "पंजीकृत किसान",
    active: "सक्रिय पूछताछ",
    categories: "श्रेणियाँ",
    noResults: "कोई उत्पाद नहीं मिला। दूसरी खोज करें।",
    direct: "सीधे किसान से",
  },
};

const demoProducts = [
  {
    id: 1,
    name: "Fresh Wheat",
    category: "Grains",
    quantity: "120 Quintal",
    price: 2400,
    location: "Nashik, Maharashtra",
    image:
      "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=700",
    farmer: "Rahul Patil",
  },
  {
    id: 2,
    name: "Red Onion",
    category: "Vegetables",
    quantity: "80 Quintal",
    price: 1800,
    location: "Pune, Maharashtra",
    image:
      "https://images.unsplash.com/photo-1508747703725-719777637510?w=700",
    farmer: "Suresh Jadhav",
  },
  {
    id: 3,
    name: "Fresh Tomatoes",
    category: "Vegetables",
    quantity: "50 Quintal",
    price: 1200,
    location: "Ahmednagar, Maharashtra",
    image:
      "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=700",
    farmer: "Amit Shinde",
  },
  {
    id: 4,
    name: "Fresh Grapes",
    category: "Fruits",
    quantity: "35 Quintal",
    price: 3500,
    location: "Sangli, Maharashtra",
    image:
      "https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=700",
    farmer: "Vijay Deshmukh",
  },
];

type Category = "All" | "Vegetables" | "Fruits" | "Grains";

export default function BuyerDashboard() {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const t = translations[language];

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category>("All");
  const [savedItems, setSavedItems] = useState<number[]>([]);

  const filteredProducts = useMemo(() => {
    return demoProducts.filter((product) => {
      const matchesCategory =
        category === "All" || product.category === category;

      const searchText = search.toLowerCase();
      const matchesSearch =
        product.name.toLowerCase().includes(searchText) ||
        product.farmer.toLowerCase().includes(searchText) ||
        product.location.toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;
    });
  }, [search, category]);

  const toggleSaved = (id: number) => {
    setSavedItems((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const categories: { label: string; value: Category }[] = [
    { label: t.all, value: "All" },
    { label: t.vegetables, value: "Vegetables" },
    { label: t.fruits, value: "Fruits" },
    { label: t.grains, value: "Grains" },
  ];

  return (
    <div className="min-h-screen bg-[#f5f8f4] text-slate-800">
      <aside className="fixed left-0 top-0 z-30 hidden h-screen w-64 flex-col border-r border-green-100 bg-white p-6 lg:flex">
        <BrandLogo />

        <p className="mb-3 mt-10 text-xs font-bold uppercase tracking-wider text-slate-400">
          {t.overview}
        </p>

        <nav className="space-y-2">
          <button className="flex w-full items-center gap-3 rounded-xl bg-green-50 px-4 py-3 text-left font-semibold text-green-800">
            <LayoutDashboard size={19} />
            {t.dashboard}
          </button>

          <button
            onClick={() => document.getElementById("marketplace")?.scrollIntoView({ behavior: "smooth" })}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-slate-600 transition hover:bg-green-50 hover:text-green-800"
          >
            <ShoppingBag size={19} />
            {t.products}
          </button>

          <button
            onClick={() => alert("Enquiries feature will be connected in the next step.")}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-slate-600 transition hover:bg-green-50 hover:text-green-800"
          >
            <MessageSquare size={19} />
            {t.enquiries}
          </button>

          <button
            onClick={() => document.getElementById("marketplace")?.scrollIntoView({ behavior: "smooth" })}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-slate-600 transition hover:bg-green-50 hover:text-green-800"
          >
            <Heart size={19} />
            {t.saved} ({savedItems.length})
          </button>
        </nav>

        <div className="mt-auto space-y-3">
          <button
            onClick={() => navigate("/")}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-slate-600 transition hover:bg-red-50 hover:text-red-600"
          >
            <LogOut size={19} />
            {t.logout}
          </button>
        </div>
      </aside>

      <main className="min-h-screen lg:ml-64">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-green-100 bg-white/90 px-5 py-4 backdrop-blur-xl md:px-8">
          <div>
            <p className="text-sm text-slate-500">{t.dashboard}</p>
            <h1 className="text-lg font-bold text-green-950 md:text-xl">
              KrushiBazar
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <div className="hidden h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-800 sm:flex">
              <User size={20} />
            </div>
          </div>
        </header>

        <div className="space-y-8 p-5 md:p-8">
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-green-950 via-green-800 to-green-700 p-7 text-white shadow-xl md:p-10"
          >
            <div className="relative z-10 max-w-2xl">
              <p className="mb-3 text-sm font-semibold text-green-200">
                {t.explore}
              </p>
              <h2 className="text-3xl font-bold md:text-4xl">
                {t.welcome}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-green-100 md:text-base">
                {t.subtitle}
              </p>
              <button
                onClick={() => document.getElementById("marketplace")?.scrollIntoView({ behavior: "smooth" })}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-green-900 transition hover:bg-green-100"
              >
                {t.explore}
                <ArrowUpRight size={18} />
              </button>
            </div>
            <Leaf
              size={190}
              className="absolute -right-8 -top-8 text-white/10"
            />
          </motion.section>

          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {[
              { label: t.available, value: "04", icon: Package },
              { label: t.farmers, value: "120+", icon: User },
              { label: t.active, value: "08", icon: MessageSquare },
            ].map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.12 }}
                  className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-500">{stat.label}</p>
                      <h3 className="mt-2 text-3xl font-bold text-green-950">
                        {stat.value}
                      </h3>
                    </div>
                    <div className="rounded-xl bg-green-50 p-3 text-green-700">
                      <Icon size={23} />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </section>

          <section id="marketplace" className="scroll-mt-24">
            <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-semibold text-green-700">
                  {t.categories}
                </p>
                <h2 className="mt-1 text-2xl font-bold text-green-950">
                  {t.products}
                </h2>
              </div>

              <div className="relative w-full md:max-w-sm">
                <Search
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder={t.search}
                  className="w-full rounded-xl border border-green-100 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
                />
              </div>
            </div>

            <div className="mb-6 flex flex-wrap gap-2">
              {categories.map((item) => (
                <button
                  key={item.value}
                  onClick={() => setCategory(item.value)}
                  className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                    category === item.value
                      ? "bg-green-800 text-white shadow-md"
                      : "border border-green-100 bg-white text-slate-600 hover:border-green-500 hover:text-green-800"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <span className="ml-auto hidden items-center gap-2 text-sm text-slate-500 md:flex">
                <Filter size={16} />
                {filteredProducts.length} products
              </span>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-green-200 bg-white p-12 text-center text-slate-500">
                {t.noResults}
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product, index) => (
                  <motion.article
                    key={product.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    className="group overflow-hidden rounded-2xl border border-green-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="relative h-48 overflow-hidden bg-green-50">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-green-800">
                        {t.direct}
                      </span>
                      <button
                        onClick={() => toggleSaved(product.id)}
                        aria-label="Save product"
                        className="absolute right-3 top-3 rounded-full bg-white p-2.5 text-slate-500 shadow transition hover:text-red-500"
                      >
                        <Heart
                          size={18}
                          fill={savedItems.includes(product.id) ? "currentColor" : "none"}
                          className={savedItems.includes(product.id) ? "text-red-500" : ""}
                        />
                      </button>
                    </div>

                    <div className="p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-green-700">
                            {product.category}
                          </p>
                          <h3 className="mt-1 text-xl font-bold text-slate-900">
                            {product.name}
                          </h3>
                        </div>
                        <p className="whitespace-nowrap text-lg font-bold text-green-800">
                          ₹{product.price.toLocaleString("en-IN")}
                        </p>
                      </div>

                      <p className="mt-1 text-xs text-slate-400">
                        {t.price}
                      </p>

                      <div className="mt-5 space-y-3 border-t border-slate-100 pt-4 text-sm text-slate-600">
                        <div className="flex items-center justify-between">
                          <span>{t.quantity}</span>
                          <span className="font-semibold text-slate-800">
                            {product.quantity}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin size={16} className="text-green-700" />
                          {product.location}
                        </div>
                        <p className="text-xs text-slate-500">
                          Farmer: {product.farmer}
                        </p>
                      </div>

                      <button
                        onClick={() =>
                          alert("Product enquiry will be enabled in the next step.")
                        }
                        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-green-800 py-3 font-semibold text-white transition hover:bg-green-700"
                      >
                        {t.view}
                        <ArrowUpRight size={17} />
                      </button>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
