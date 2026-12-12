
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import BrandLogo from "../components/BrandLogo";

type EnquiryStatus = "Pending" | "Accepted" | "Rejected";

interface Enquiry {
  id: string;
  buyer: string;
  location: string;
  product: string;
  quantity: number;
  unit: string;
  offeredPrice: number;
  message: string;
  date: string;
  status: EnquiryStatus;
}

const initialEnquiries: Enquiry[] = [
  {
    id: "KB-ENQ-1001",
    buyer: "Green Valley Traders",
    location: "Nashik, Maharashtra",
    product: "Fresh Wheat",
    quantity: 50,
    unit: "Quintal",
    offeredPrice: 2450,
    message: "We need good-quality wheat for our wholesale business.",
    date: "12 Dec 2026",
    status: "Pending",
  },
  {
    id: "KB-ENQ-1002",
    buyer: "Maharashtra Agro Foods",
    location: "Pune, Maharashtra",
    product: "Red Onion",
    quantity: 30,
    unit: "Quintal",
    offeredPrice: 1900,
    message: "Interested in purchasing fresh red onions in bulk.",
    date: "11 Dec 2026",
    status: "Pending",
  },
  {
    id: "KB-ENQ-1003",
    buyer: "FreshMart Wholesale",
    location: "Mumbai, Maharashtra",
    product: "Fresh Tomato",
    quantity: 20,
    unit: "Quintal",
    offeredPrice: 1300,
    message: "Please confirm availability and quality details.",
    date: "10 Dec 2026",
    status: "Accepted",
  },
  {
    id: "KB-ENQ-1004",
    buyer: "Shree Ganesh Traders",
    location: "Jalgaon, Maharashtra",
    product: "Soybean",
    quantity: 40,
    unit: "Quintal",
    offeredPrice: 4500,
    message: "Looking for a regular soybean supplier.",
    date: "09 Dec 2026",
    status: "Pending",
  },
  {
    id: "KB-ENQ-1005",
    buyer: "City Fresh Market",
    location: "Aurangabad, Maharashtra",
    product: "Potato",
    quantity: 25,
    unit: "Quintal",
    offeredPrice: 1550,
    message: "We require potatoes for our retail supply chain.",
    date: "08 Dec 2026",
    status: "Rejected",
  },
];

const statusStyles: Record<EnquiryStatus, string> = {
  Pending:
    "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800",
  Accepted:
    "bg-green-50 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-800",
  Rejected:
    "bg-red-50 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800",
};

export default function BuyerEnquiries() {
  const [enquiries, setEnquiries] = useState(initialEnquiries);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [notice, setNotice] = useState("");

  const stats = useMemo(
    () => ({
      total: enquiries.length,
      pending: enquiries.filter((e) => e.status === "Pending").length,
      accepted: enquiries.filter((e) => e.status === "Accepted").length,
      rejected: enquiries.filter((e) => e.status === "Rejected").length,
    }),
    [enquiries]
  );

  const filteredEnquiries = useMemo(() => {
    return enquiries.filter((enquiry) => {
      const term = search.toLowerCase();

      const matchesSearch =
        enquiry.buyer.toLowerCase().includes(term) ||
        enquiry.product.toLowerCase().includes(term) ||
        enquiry.id.toLowerCase().includes(term) ||
        enquiry.location.toLowerCase().includes(term);

      const matchesFilter =
        filter === "All" || enquiry.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [enquiries, search, filter]);

  function updateStatus(id: string, status: EnquiryStatus) {
    setEnquiries((previous) =>
      previous.map((enquiry) =>
        enquiry.id === id ? { ...enquiry, status } : enquiry
      )
    );

    setNotice(`Enquiry ${id} marked as ${status}.`);
    window.setTimeout(() => setNotice(""), 3000);
  }

  return (
    <div className="enquiries-page min-h-screen bg-[#f5f8f5] text-slate-800 transition-colors duration-300 dark:bg-[#101a16] dark:text-slate-100">

      <style>{`
        .dark .enquiries-page header {
          background: rgba(16, 26, 22, 0.95);
          border-color: #263d31;
        }

        .dark .enquiries-page .enquiry-card,
        .dark .enquiries-page .stat-card,
        .dark .enquiries-page .management-card {
          background: #192720;
          border-color: #2b4034;
        }

        .dark .enquiries-page .main-text {
          color: #f1f5f2;
        }

        .dark .enquiries-page .muted-text {
          color: #a1b3a7;
        }

        .dark .enquiries-page input,
        .dark .enquiries-page select {
          background: #14221a;
          color: #f1f5f2;
          border-color: #385143;
        }

        .dark .enquiries-page input::placeholder {
          color: #84988a;
        }

        .dark .enquiries-page select option {
          background: #192720;
          color: #f1f5f2;
        }

        .dark .enquiries-page .back-button {
          color: #a7f3d0;
          border-color: #385143;
        }

        .dark .enquiries-page .back-button:hover {
          background: #263d31;
        }

        .dark .enquiries-page .crop-box {
          background: #20382a;
        }

        .dark .enquiries-page .crop-title {
          color: #a7f3d0;
        }

        .dark .enquiries-page .price-box {
          background: rgba(120, 83, 20, 0.18);
        }

        .dark .enquiries-page .price-title {
          color: #fcd995;
        }

        .dark .enquiries-page .empty-box {
          background: #192720;
        }

        .dark .enquiries-page .empty-title {
          color: #f1f5f2;
        }

        .dark .enquiries-page .success-toast {
          background: #064e3b;
          color: #d1fae5;
        }

        .dark .enquiries-page .reject-button {
          border-color: #7f3030;
          color: #fca5a5;
        }

        .dark .enquiries-page .reject-button:hover {
          background: rgba(127, 29, 29, 0.2);
        }
      `}</style>

      <header className="sticky top-0 z-30 border-b border-green-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <BrandLogo />

          <div className="flex items-center gap-4">
            <span className="muted-text hidden text-sm font-medium text-slate-500 sm:block">
              Farmer Portal
            </span>

            <Link
              to="/farmer"
              className="back-button rounded-xl border border-green-200 px-4 py-2 text-sm font-semibold text-green-800 transition hover:bg-green-50"
            >
              ← Dashboard
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-8">

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-700 dark:text-green-400">
            Farmer Marketplace
          </p>

          <h1 className="main-text mt-2 text-3xl font-extrabold text-slate-900 dark:text-white md:text-4xl">
            Buyer Enquiries
          </h1>

          <p className="muted-text mt-2 max-w-2xl text-slate-500">
            Manage purchase requests from buyers and connect directly with
            agricultural markets.
          </p>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total Enquiries", value: stats.total, icon: "📩", color: "text-slate-900 dark:text-white" },
            { label: "Pending", value: stats.pending, icon: "⏳", color: "text-amber-700 dark:text-amber-300" },
            { label: "Accepted", value: stats.accepted, icon: "✓", color: "text-green-700 dark:text-green-300" },
            { label: "Rejected", value: stats.rejected, icon: "↗", color: "text-red-700 dark:text-red-300" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="stat-card rounded-2xl border border-green-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <p className="muted-text text-sm font-medium text-slate-500">
                  {stat.label}
                </p>

                <span className="text-xl">{stat.icon}</span>
              </div>

              <p className={`mt-3 text-3xl font-extrabold ${stat.color}`}>
                {stat.value}
              </p>
            </motion.div>
          ))}
        </div>

        <section className="management-card mt-8 rounded-2xl border border-green-100 bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="main-text text-xl font-bold text-slate-900">
                Enquiry Management
              </h2>

              <p className="muted-text mt-1 text-sm text-slate-500">
                Review buyer requests and respond to offers.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search buyer, crop or ID..."
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100 sm:w-64"
              />

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-green-600"
              >
                <option value="All">All Enquiries</option>
                <option value="Pending">Pending</option>
                <option value="Accepted">Accepted</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <AnimatePresence mode="popLayout">
              {filteredEnquiries.map((enquiry) => (
                <motion.article
                  layout
                  key={enquiry.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="enquiry-card rounded-2xl border border-slate-200 p-5 transition hover:border-green-200 hover:shadow-md"
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div className="flex-1">

                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="main-text text-lg font-bold text-slate-900">
                          {enquiry.buyer}
                        </h3>

                        <span
                          className={`rounded-full border px-3 py-1 text-xs font-bold ${statusStyles[enquiry.status]}`}
                        >
                          {enquiry.status}
                        </span>
                      </div>

                      <p className="muted-text mt-1 text-sm text-slate-500">
                        📍 {enquiry.location}
                      </p>

                      <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
                        {enquiry.id} · {enquiry.date}
                      </p>

                      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                        <div className="crop-box rounded-xl bg-green-50 p-3">
                          <p className="muted-text text-xs text-slate-500">
                            Crop
                          </p>

                          <p className="crop-title mt-1 font-bold text-green-900">
                            {enquiry.product}
                          </p>
                        </div>

                        <div className="crop-box rounded-xl bg-green-50 p-3">
                          <p className="muted-text text-xs text-slate-500">
                            Quantity
                          </p>

                          <p className="crop-title mt-1 font-bold text-green-900">
                            {enquiry.quantity} {enquiry.unit}
                          </p>
                        </div>

                        <div className="price-box col-span-2 rounded-xl bg-amber-50 p-3 sm:col-span-1">
                          <p className="muted-text text-xs text-slate-500">
                            Offered price
                          </p>

                          <p className="price-title mt-1 font-bold text-amber-800">
                            ₹{enquiry.offeredPrice.toLocaleString("en-IN")} / Quintal
                          </p>
                        </div>
                      </div>

                      <p className="muted-text mt-4 text-sm leading-relaxed text-slate-600">
                        <span className="main-text font-semibold text-slate-800">
                          Buyer message:{" "}
                        </span>
                        {enquiry.message}
                      </p>
                    </div>

                    {enquiry.status === "Pending" && (
                      <div className="flex gap-2 lg:flex-col">
                        <button
                          onClick={() => updateStatus(enquiry.id, "Accepted")}
                          className="flex-1 rounded-xl bg-green-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-green-800"
                        >
                          ✓ Accept
                        </button>

                        <button
                          onClick={() => updateStatus(enquiry.id, "Rejected")}
                          className="reject-button flex-1 rounded-xl border border-red-200 px-4 py-2.5 text-sm font-bold text-red-600 transition hover:bg-red-50"
                        >
                          ✕ Reject
                        </button>
                      </div>
                    )}
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>

            {filteredEnquiries.length === 0 && (
              <div className="empty-box rounded-xl bg-slate-50 py-12 text-center">
                <p className="empty-title text-lg font-bold text-slate-700">
                  No enquiries found
                </p>

                <p className="muted-text mt-1 text-sm text-slate-500">
                  Try another search or filter.
                </p>
              </div>
            )}
          </div>
        </section>

        <p className="muted-text mt-5 text-center text-xs text-slate-400">
          Demo enquiries only. Data is temporary and will reset when this page
          is refreshed. Backend integration will be added later.
        </p>
      </main>

      <AnimatePresence>
        {notice && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="success-toast fixed bottom-5 right-5 z-50 rounded-xl bg-green-900 px-5 py-3 text-sm font-semibold text-white shadow-xl"
          >
            {notice}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
