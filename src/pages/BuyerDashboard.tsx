
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
  X,
  Send,
} from "lucide-react";

import BrandLogo from "../components/BrandLogo";
import LanguageSwitcher from "../components/LanguageSwitcher";
import { useLanguage } from "../context/LanguageContext";
import { useEnquiries } from "../context/EnquiryContext";

const translations = {
  en: {
    dashboard: "Buyer Dashboard",
    welcome: "Welcome back!",
    subtitle: "Discover fresh agricultural products directly from farmers.",
    overview: "Overview",
    products: "Available Products",
    enquiries: "My Enquiries",
    saved: "Saved Items",
    profile: "My Profile",
    search: "Search products or farmers...",
    all: "All Products",
    vegetables: "Vegetables",
    fruits: "Fruits",
    grains: "Grains",
    view: "Send Enquiry",
    quantity: "Available quantity",
    price: "Price per quintal",
    logout: "Logout",
    explore: "Explore Marketplace",
    available: "Products Available",
    farmers: "Registered Farmers",
    active: "My Enquiries",
    categories: "Categories",
    noResults: "No products found. Try another search.",
    direct: "Direct from Farmer",
    formTitle: "Send Product Enquiry",
    buyerName: "Your Name",
    buyerEmail: "Your Email",
    requiredQuantity: "Required Quantity (Quintal)",
    message: "Message to Farmer",
    messagePlaceholder: "Write your requirements...",
    submit: "Submit Enquiry",
    cancel: "Cancel",
    success: "Your enquiry has been submitted successfully!",
    nameRequired: "Please enter your name.",
    emailRequired: "Please enter a valid email.",
    quantityRequired: "Please enter a valid quantity.",
  },
  mr: {
    dashboard: "खरेदीदार डॅशबोर्ड",
    welcome: "पुन्हा स्वागत आहे!",
    subtitle: "शेतकऱ्यांकडून थेट ताजी कृषी उत्पादने शोधा.",
    overview: "आढावा",
    products: "उपलब्ध उत्पादने",
    enquiries: "माझ्या चौकश्या",
    saved: "जतन केलेल्या वस्तू",
    profile: "माझे प्रोफाइल",
    search: "उत्पादने किंवा शेतकरी शोधा...",
    all: "सर्व उत्पादने",
    vegetables: "भाज्या",
    fruits: "फळे",
    grains: "धान्य",
    view: "चौकशी पाठवा",
    quantity: "उपलब्ध प्रमाण",
    price: "प्रति क्विंटल किंमत",
    logout: "बाहेर पडा",
    explore: "बाजारपेठ पहा",
    available: "उपलब्ध उत्पादने",
    farmers: "नोंदणीकृत शेतकरी",
    active: "माझ्या चौकश्या",
    categories: "वर्ग",
    noResults: "उत्पादने सापडली नाहीत.",
    direct: "थेट शेतकऱ्यांकडून",
    formTitle: "उत्पादनाची चौकशी पाठवा",
    buyerName: "तुमचे नाव",
    buyerEmail: "तुमचा ईमेल",
    requiredQuantity: "आवश्यक प्रमाण (क्विंटल)",
    message: "शेतकऱ्यासाठी संदेश",
    messagePlaceholder: "तुमची गरज लिहा...",
    submit: "चौकशी पाठवा",
    cancel: "रद्द करा",
    success: "तुमची चौकशी यशस्वीरित्या पाठवली!",
    nameRequired: "कृपया नाव लिहा.",
    emailRequired: "योग्य ईमेल लिहा.",
    quantityRequired: "योग्य प्रमाण लिहा.",
  },
  hi: {
    dashboard: "खरीदार डैशबोर्ड",
    welcome: "वापसी पर स्वागत है!",
    subtitle: "किसानों से सीधे ताज़ा कृषि उत्पाद खोजें।",
    overview: "अवलोकन",
    products: "उपलब्ध उत्पाद",
    enquiries: "मेरी पूछताछ",
    saved: "सहेजे गए आइटम",
    profile: "मेरी प्रोफाइल",
    search: "उत्पाद या किसान खोजें...",
    all: "सभी उत्पाद",
    vegetables: "सब्ज़ियाँ",
    fruits: "फल",
    grains: "अनाज",
    view: "पूछताछ भेजें",
    quantity: "उपलब्ध मात्रा",
    price: "प्रति क्विंटल कीमत",
    logout: "लॉग आउट",
    explore: "बाज़ार देखें",
    available: "उपलब्ध उत्पाद",
    farmers: "पंजीकृत किसान",
    active: "मेरी पूछताछ",
    categories: "श्रेणियाँ",
    noResults: "कोई उत्पाद नहीं मिला।",
    direct: "सीधे किसान से",
    formTitle: "उत्पाद की पूछताछ भेजें",
    buyerName: "आपका नाम",
    buyerEmail: "आपका ईमेल",
    requiredQuantity: "आवश्यक मात्रा (क्विंटल)",
    message: "किसान के लिए संदेश",
    messagePlaceholder: "अपनी आवश्यकता लिखें...",
    submit: "पूछताछ भेजें",
    cancel: "रद्द करें",
    success: "आपकी पूछताछ सफलतापूर्वक भेज दी गई!",
    nameRequired: "कृपया अपना नाम लिखें।",
    emailRequired: "सही ईमेल लिखें।",
    quantityRequired: "सही मात्रा लिखें।",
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
  const { addEnquiry, enquiries } = useEnquiries();
  const t = translations[language];

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category>("All");
  const [savedItems, setSavedItems] = useState<number[]>([]);
  const [selectedProduct, setSelectedProduct] =
    useState<(typeof demoProducts)[number] | null>(null);

  const [buyerName, setBuyerName] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");
  const [requiredQuantity, setRequiredQuantity] = useState("");
  const [message, setMessage] = useState("");
  const [formError, setFormError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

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

  const openEnquiryForm = (product: (typeof demoProducts)[number]) => {
    setSelectedProduct(product);
    setFormError("");
    setSuccessMessage("");
  };

  const closeEnquiryForm = () => {
    setSelectedProduct(null);
    setFormError("");
  };

  const submitEnquiry = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!selectedProduct) return;

    if (!buyerName.trim()) {
      setFormError(t.nameRequired);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(buyerEmail)) {
      setFormError(t.emailRequired);
      return;
    }

    const quantity = Number(requiredQuantity);

    if (!Number.isFinite(quantity) || quantity <= 0) {
      setFormError(t.quantityRequired);
      return;
    }

    addEnquiry({
      productId: selectedProduct.id,
      productName: selectedProduct.name,
      farmerName: selectedProduct.farmer,
      farmerLocation: selectedProduct.location,
      price: selectedProduct.price,
      quantity: `${quantity} Quintal`,
      buyerName: buyerName.trim(),
      buyerEmail: buyerEmail.trim(),
      message: message.trim(),
    });

    setSelectedProduct(null);
    setBuyerName("");
    setBuyerEmail("");
    setRequiredQuantity("");
    setMessage("");
    setFormError("");
    setSuccessMessage(t.success);

    window.setTimeout(() => setSuccessMessage(""), 4000);
  };

  const categories: { label: string; value: Category }[] = [
    { label: t.all, value: "All" },
    { label: t.vegetables, value: "Vegetables" },
    { label: t.fruits, value: "Fruits" },
    { label: t.grains, value: "Grains" },
  ];

  return (
    <div className="buyer-dashboard min-h-screen bg-[#f5f8f4] text-slate-800 transition-colors duration-300">
      <style>{`
        .dark .buyer-dashboard {
          background-color: #0b1711 !important;
          color: #e2e8f0 !important;
        }

        .dark .buyer-dashboard [class~="bg-white"],
        .dark .buyer-dashboard [class*="bg-white/"] {
          background-color: #17251d !important;
        }

        .dark .buyer-dashboard [class~="bg-[#f5f8f4]"] {
          background-color: #0b1711 !important;
        }

        .dark .buyer-dashboard [class*="text-slate-"] {
          color: #cbd5e1 !important;
        }

        .dark .buyer-dashboard [class~="text-green-950"],
        .dark .buyer-dashboard [class~="text-slate-900"],
        .dark .buyer-dashboard [class~="text-slate-800"] {
          color: #f1f5f9 !important;
        }

        .dark .buyer-dashboard [class~="border-green-100"],
        .dark .buyer-dashboard [class~="border-slate-100"],
        .dark .buyer-dashboard [class~="border-slate-200"] {
          border-color: #334b3b !important;
        }

        .dark .buyer-dashboard input,
        .dark .buyer-dashboard textarea {
          background-color: #17251d !important;
          color: #f1f5f9 !important;
          border-color: #405b48 !important;
        }

        .dark .buyer-dashboard input::placeholder,
        .dark .buyer-dashboard textarea::placeholder {
          color: #94a3b8 !important;
        }

        .dark .buyer-dashboard [class~="bg-green-50"],
        .dark .buyer-dashboard [class~="bg-green-100"] {
          background-color: #203c2a !important;
        }

        .dark .buyer-dashboard [class~="text-green-700"],
        .dark .buyer-dashboard [class~="text-green-800"] {
          color: #86efac !important;
        }

        .dark .buyer-dashboard [class~="border-dashed"] {
          border-color: #405b48 !important;
        }

        .dark .buyer-dashboard [class~="hover:bg-green-50"]:hover {
          background-color: #203c2a !important;
        }

        .dark .buyer-dashboard [class~="hover:bg-slate-50"]:hover {
          background-color: #26392c !important;
        }
      `}</style>

      {/* Desktop Sidebar */}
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
            onClick={() =>
              document.getElementById("marketplace")?.scrollIntoView({
                behavior: "smooth",
              })
            }
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-slate-600 transition hover:bg-green-50 hover:text-green-800"
          >
            <ShoppingBag size={19} />
            {t.products}
          </button>

          <button
            onClick={() => navigate("/my-enquiries")}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-slate-600 transition hover:bg-green-50 hover:text-green-800"
          >
            <MessageSquare size={19} />
            {t.enquiries} ({enquiries.length})
          </button>

          <button
            onClick={() =>
              document.getElementById("marketplace")?.scrollIntoView({
                behavior: "smooth",
              })
            }
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-slate-600 transition hover:bg-green-50 hover:text-green-800"
          >
            <Heart size={19} />
            {t.saved} ({savedItems.length})
          </button>

          <button
            onClick={() => navigate("/buyer-profile")}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-slate-600 transition hover:bg-green-50 hover:text-green-800"
          >
            <User size={19} />
            {t.profile}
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

      {/* Main Content */}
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

            <button
              type="button"
              onClick={() => navigate("/buyer-profile")}
              title={t.profile}
              aria-label={t.profile}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-green-100 bg-green-100 text-green-800 transition hover:bg-green-200"
            >
              <User size={20} />
            </button>
          </div>
        </header>

        <div className="space-y-8 p-5 md:p-8">
          {/* Welcome Banner */}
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
                onClick={() =>
                  document.getElementById("marketplace")?.scrollIntoView({
                    behavior: "smooth",
                  })
                }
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

          {/* Statistics */}
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {[
              { label: t.available, value: "04", icon: Package },
              { label: t.farmers, value: "120+", icon: User },
              {
                label: t.active,
                value: String(enquiries.length).padStart(2, "0"),
                icon: MessageSquare,
              },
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

          {/* Marketplace */}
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

            {/* Categories */}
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

            {/* Products */}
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
                          fill={
                            savedItems.includes(product.id)
                              ? "currentColor"
                              : "none"
                          }
                          className={
                            savedItems.includes(product.id)
                              ? "text-red-500"
                              : ""
                          }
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
                        onClick={() => openEnquiryForm(product)}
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

      {/* Success Message */}
      {successMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-[60] max-w-sm rounded-xl bg-green-800 px-5 py-4 font-semibold text-white shadow-xl"
        >
          {successMessage}
        </div>
      )}

      {/* Enquiry Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                closeEnquiryForm();
              }
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="enquiry-title"
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              className="my-auto w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl md:p-8"
            >
              <div className="mb-6 flex items-start justify-between">
                <div>
                  <p className="text-sm font-semibold text-green-700">
                    {selectedProduct.name}
                  </p>

                  <h2
                    id="enquiry-title"
                    className="mt-1 text-2xl font-bold text-green-950"
                  >
                    {t.formTitle}
                  </h2>

                  <p className="mt-2 text-sm text-slate-500">
                    Farmer: {selectedProduct.farmer} · ₹
                    {selectedProduct.price.toLocaleString("en-IN")}/Quintal
                  </p>
                </div>

                <button
                  type="button"
                  onClick={closeEnquiryForm}
                  aria-label="Close enquiry form"
                  className="rounded-full bg-slate-100 p-2 text-slate-600 hover:bg-slate-200"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={submitEnquiry} className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                    {t.buyerName}
                  </label>

                  <input
                    value={buyerName}
                    onChange={(event) => setBuyerName(event.target.value)}
                    placeholder={t.buyerName}
                    autoComplete="name"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                    {t.buyerEmail}
                  </label>

                  <input
                    type="email"
                    value={buyerEmail}
                    onChange={(event) => setBuyerEmail(event.target.value)}
                    placeholder="example@email.com"
                    autoComplete="email"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                    {t.requiredQuantity}
                  </label>

                  <input
                    type="number"
                    min="0.1"
                    step="0.1"
                    value={requiredQuantity}
                    onChange={(event) =>
                      setRequiredQuantity(event.target.value)
                    }
                    placeholder="e.g. 10"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                    {t.message}
                  </label>

                  <textarea
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder={t.messagePlaceholder}
                    rows={3}
                    className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-sm font-medium text-red-600">
                    {formError}
                  </p>
                )}

                <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={closeEnquiryForm}
                    className="flex-1 rounded-xl border border-slate-200 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    {t.cancel}
                  </button>

                  <button
                    type="submit"
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-800 py-3 font-semibold text-white transition hover:bg-green-700"
                  >
                    <Send size={17} />
                    {t.submit}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
