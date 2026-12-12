
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  MessageSquare,
  Clock,
  CheckCircle2,
  XCircle,
  Search,
  Package,
  MapPin,
} from "lucide-react";

import BrandLogo from "../components/BrandLogo";
import LanguageSwitcher from "../components/LanguageSwitcher";
import { useLanguage } from "../context/LanguageContext";

type Status = "Pending" | "Accepted" | "Rejected";

interface Enquiry {
  id: string;
  farmer: string;
  product: string;
  quantity: string;
  price: number;
  location: string;
  date: string;
  status: Status;
}

const demoEnquiries: Enquiry[] = [
  {
    id: "KB-ENQ-2001",
    farmer: "Rahul Patil",
    product: "Fresh Wheat",
    quantity: "20 Quintal",
    price: 2400,
    location: "Nashik, Maharashtra",
    date: "12 Dec 2026",
    status: "Pending",
  },
  {
    id: "KB-ENQ-2002",
    farmer: "Suresh Jadhav",
    product: "Red Onion",
    quantity: "15 Quintal",
    price: 1800,
    location: "Pune, Maharashtra",
    date: "11 Dec 2026",
    status: "Accepted",
  },
  {
    id: "KB-ENQ-2003",
    farmer: "Amit Shinde",
    product: "Fresh Tomato",
    quantity: "10 Quintal",
    price: 1200,
    location: "Ahmednagar, Maharashtra",
    date: "10 Dec 2026",
    status: "Rejected",
  },
];

const translations = {
  en: {
    title: "My Enquiries",
    subtitle: "Track your purchase requests sent to farmers.",
    back: "Buyer Dashboard",
    total: "Total Enquiries",
    pending: "Pending",
    accepted: "Accepted",
    rejected: "Rejected",
    search: "Search product or farmer...",
    all: "All",
    farmer: "Farmer",
    quantity: "Quantity",
    price: "Offered Price",
    location: "Location",
    date: "Submitted",
    empty: "No enquiries found.",
    demo: "These are demonstration enquiries. Backend integration will be added later.",
    pendingStatus: "Pending",
    acceptedStatus: "Accepted",
    rejectedStatus: "Rejected",
  },
  mr: {
    title: "माझ्या चौकश्या",
    subtitle: "शेतकऱ्यांना पाठवलेल्या खरेदी विनंत्यांचा मागोवा घ्या.",
    back: "खरेदीदार डॅशबोर्ड",
    total: "एकूण चौकश्या",
    pending: "प्रलंबित",
    accepted: "स्वीकारलेल्या",
    rejected: "नाकारलेल्या",
    search: "उत्पादन किंवा शेतकरी शोधा...",
    all: "सर्व",
    farmer: "शेतकरी",
    quantity: "प्रमाण",
    price: "प्रस्तावित किंमत",
    location: "ठिकाण",
    date: "दिनांक",
    empty: "कोणत्याही चौकश्या सापडल्या नाहीत.",
    demo: "या नमुना चौकश्या आहेत. बॅकएंड जोडणी नंतर केली जाईल.",
    pendingStatus: "प्रलंबित",
    acceptedStatus: "स्वीकारले",
    rejectedStatus: "नाकारले",
  },
  hi: {
    title: "मेरी पूछताछ",
    subtitle: "किसानों को भेजे गए खरीद अनुरोधों को ट्रैक करें।",
    back: "खरीदार डैशबोर्ड",
    total: "कुल पूछताछ",
    pending: "लंबित",
    accepted: "स्वीकृत",
    rejected: "अस्वीकृत",
    search: "उत्पाद या किसान खोजें...",
    all: "सभी",
    farmer: "किसान",
    quantity: "मात्रा",
    price: "प्रस्तावित कीमत",
    location: "स्थान",
    date: "तारीख",
    empty: "कोई पूछताछ नहीं मिली।",
    demo: "ये नमूना पूछताछ हैं। बैकएंड बाद में जोड़ा जाएगा।",
    pendingStatus: "लंबित",
    acceptedStatus: "स्वीकृत",
    rejectedStatus: "अस्वीकृत",
  },
};

const statusStyle: Record<Status, string> = {
  Pending:
    "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800",
  Accepted:
    "bg-green-50 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-800",
  Rejected:
    "bg-red-50 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800",
};

export default function MyEnquiries() {
  const { language } = useLanguage();
  const t = translations[language];

  const [enquiries] = useState<Enquiry[]>(demoEnquiries);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Status | "All">("All");

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();

    return enquiries.filter((item) => {
      const matchesSearch =
        item.product.toLowerCase().includes(term) ||
        item.farmer.toLowerCase().includes(term) ||
        item.id.toLowerCase().includes(term) ||
        item.location.toLowerCase().includes(term);

      const matchesFilter =
        filter === "All" || item.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [enquiries, search, filter]);

  const stats = [
    {
      label: t.total,
      value: enquiries.length,
      icon: MessageSquare,
      color: "text-green-700 dark:text-green-300",
      bg: "bg-green-50 dark:bg-green-900/30",
    },
    {
      label: t.pending,
      value: enquiries.filter((e) => e.status === "Pending").length,
      icon: Clock,
      color: "text-amber-700 dark:text-amber-300",
      bg: "bg-amber-50 dark:bg-amber-900/30",
    },
    {
      label: t.accepted,
      value: enquiries.filter((e) => e.status === "Accepted").length,
      icon: CheckCircle2,
      color: "text-emerald-700 dark:text-emerald-300",
      bg: "bg-emerald-50 dark:bg-emerald-900/30",
    },
    {
      label: t.rejected,
      value: enquiries.filter((e) => e.status === "Rejected").length,
      icon: XCircle,
      color: "text-red-700 dark:text-red-300",
      bg: "bg-red-50 dark:bg-red-900/30",
    },
  ];

  const getStatusLabel = (status: Status) => {
    switch (status) {
      case "Pending":
        return t.pendingStatus;
      case "Accepted":
        return t.acceptedStatus;
      case "Rejected":
        return t.rejectedStatus;
      default:
        return status;
    }
  };

  return (
    <div className="my-enquiries-page min-h-screen bg-[#f5f8f5] text-slate-800 transition-colors duration-300 dark:bg-[#101a16] dark:text-slate-100">

      <style>{`
        .dark .my-enquiries-page header {
          background: rgba(16, 26, 22, 0.95);
          border-color: #263d31;
        }

        .dark .my-enquiries-page .stat-card,
        .dark .my-enquiries-page .enquiries-card {
          background: #192720;
          border-color: #2b4034;
        }

        .dark .my-enquiries-page .enquiry-item {
          border-color: #385143;
        }

        .dark .my-enquiries-page .enquiry-item:hover {
          border-color: #367653;
        }

        .dark .my-enquiries-page .main-text {
          color: #f1f5f2;
        }

        .dark .my-enquiries-page .muted-text {
          color: #a1b3a7;
        }

        .dark .my-enquiries-page input,
        .dark .my-enquiries-page select {
          background: #14221a;
          color: #f1f5f2;
          border-color: #385143;
        }

        .dark .my-enquiries-page input::placeholder {
          color: #84988a;
        }

        .dark .my-enquiries-page select option {
          background: #192720;
          color: #f1f5f2;
        }

        .dark .my-enquiries-page .back-button {
          color: #a7f3d0;
          border-color: #385143;
        }

        .dark .my-enquiries-page .back-button:hover {
          background: #263d31;
        }

        .dark .my-enquiries-page .info-box {
          background: #20382a;
        }

        .dark .my-enquiries-page .info-title {
          color: #a7f3d0;
        }

        .dark .my-enquiries-page .price-box {
          background: rgba(120, 83, 20, 0.18);
        }

        .dark .my-enquiries-page .price-title {
          color: #fcd995;
        }

        .dark .my-enquiries-page .empty-icon {
          background: #20382a;
        }

        .dark .my-enquiries-page .empty-title {
          color: #f1f5f2;
        }
      `}</style>

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-green-100 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-4">
          <BrandLogo />

          <div className="flex items-center gap-3">
            <LanguageSwitcher />

            <Link
              to="/buyer"
              className="back-button rounded-xl border border-green-200 px-3 py-2 text-sm font-semibold text-green-800 transition hover:bg-green-50"
            >
              <span className="flex items-center gap-2">
                <ArrowLeft size={16} />
                <span className="hidden sm:inline">{t.back}</span>
              </span>
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-8">

        {/* Page Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm font-bold uppercase tracking-widest text-green-700 dark:text-green-400">
            KrushiBazar Marketplace
          </p>

          <h1 className="main-text mt-2 text-3xl font-extrabold text-slate-900 dark:text-white md:text-4xl">
            {t.title}
          </h1>

          <p className="muted-text mt-2 text-slate-500">
            {t.subtitle}
          </p>
        </motion.div>

        {/* Statistics */}
        <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="stat-card rounded-2xl border border-green-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <p className="muted-text text-sm font-medium text-slate-500">
                    {stat.label}
                  </p>

                  <div className={`rounded-xl p-2 ${stat.bg}`}>
                    <Icon size={21} className={stat.color} />
                  </div>
                </div>

                <p className="main-text mt-3 text-3xl font-extrabold text-green-950">
                  {stat.value}
                </p>
              </motion.div>
            );
          })}
        </section>

        {/* Enquiries Section */}
        <section className="enquiries-card mt-8 rounded-2xl border border-green-100 bg-white p-5 shadow-sm md:p-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h2 className="main-text text-xl font-bold text-slate-900">
                {t.title}
              </h2>

              <p className="muted-text mt-1 text-sm text-slate-500">
                {t.subtitle}
              </p>
            </div>

            {/* Search and Filter */}
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t.search}
                  className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100 sm:w-64"
                />
              </div>

              <select
                value={filter}
                onChange={(e) =>
                  setFilter(e.target.value as Status | "All")
                }
                className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
              >
                <option value="All">{t.all}</option>
                <option value="Pending">{t.pending}</option>
                <option value="Accepted">{t.accepted}</option>
                <option value="Rejected">{t.rejected}</option>
              </select>
            </div>
          </div>

          {/* Enquiry Cards */}
          <div className="mt-6 space-y-4">
            {filtered.map((item, index) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="enquiry-item rounded-2xl border border-slate-200 p-5 transition hover:border-green-200 hover:shadow-md"
              >
                <div className="flex flex-col justify-between gap-4 md:flex-row">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="main-text text-lg font-bold text-slate-900">
                        {item.product}
                      </h3>

                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-bold ${statusStyle[item.status]}`}
                      >
                        {getStatusLabel(item.status)}
                      </span>
                    </div>

                    <p className="muted-text mt-2 text-xs font-semibold text-slate-400">
                      {item.id} · {item.date}
                    </p>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      <div className="info-box rounded-xl bg-green-50 p-3">
                        <p className="muted-text text-xs text-slate-500">
                          {t.farmer}
                        </p>

                        <p className="info-title mt-1 font-bold text-green-900">
                          {item.farmer}
                        </p>
                      </div>

                      <div className="info-box rounded-xl bg-green-50 p-3">
                        <p className="muted-text text-xs text-slate-500">
                          {t.quantity}
                        </p>

                        <p className="info-title mt-1 font-bold text-green-900">
                          {item.quantity}
                        </p>
                      </div>

                      <div className="price-box rounded-xl bg-amber-50 p-3">
                        <p className="muted-text text-xs text-slate-500">
                          {t.price}
                        </p>

                        <p className="price-title mt-1 font-bold text-amber-800">
                          ₹{item.price.toLocaleString("en-IN")} / Quintal
                        </p>
                      </div>

                      <div className="info-box rounded-xl bg-green-50 p-3">
                        <p className="muted-text text-xs text-slate-500">
                          {t.location}
                        </p>

                        <p className="info-title mt-1 flex items-center gap-1 font-bold text-green-900">
                          <MapPin size={14} className="shrink-0" />
                          {item.location}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex h-fit items-center gap-2 self-start rounded-xl bg-slate-50 px-3 py-2 text-sm text-slate-500 dark:bg-[#20382a] dark:text-slate-300">
                    <Package size={17} />
                    <span>{item.id}</span>
                  </div>
                </div>
              </motion.article>
            ))}

            {/* Empty State */}
            {filtered.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-16 text-center"
              >
                <div className="empty-icon mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50">
                  <Search size={28} className="text-green-700 dark:text-green-300" />
                </div>

                <h3 className="empty-title main-text mt-4 text-lg font-bold text-slate-800">
                  {t.empty}
                </h3>

                <p className="muted-text mt-2 text-sm text-slate-400">
                  Try changing your search or filter.
                </p>
              </motion.div>
            )}
          </div>
        </section>

        {/* Demo Notice */}
        <p className="muted-text mt-5 text-center text-xs text-slate-400">
          {t.demo}
        </p>
      </main>
    </div>
  );
}
