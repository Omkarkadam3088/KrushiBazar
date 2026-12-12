
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import BrandLogo from "../components/BrandLogo";

type OrderStatus = "Pending" | "Accepted" | "Rejected" | "Completed";

interface Order {
  id: string;
  buyer: string;
  product: string;
  quantity: number;
  unit: string;
  price: number;
  date: string;
  status: OrderStatus;
}

const initialOrders: Order[] = [
  {
    id: "KB-ORD-1001",
    buyer: "Green Valley Traders",
    product: "Fresh Wheat",
    quantity: 20,
    unit: "Quintal",
    price: 48000,
    date: "12 Dec 2026",
    status: "Pending",
  },
  {
    id: "KB-ORD-1002",
    buyer: "Maharashtra Agro Foods",
    product: "Red Onion",
    quantity: 15,
    unit: "Quintal",
    price: 27000,
    date: "11 Dec 2026",
    status: "Accepted",
  },
  {
    id: "KB-ORD-1003",
    buyer: "FreshMart Wholesale",
    product: "Fresh Tomato",
    quantity: 10,
    unit: "Quintal",
    price: 12000,
    date: "10 Dec 2026",
    status: "Completed",
  },
  {
    id: "KB-ORD-1004",
    buyer: "Shree Ganesh Traders",
    product: "Soybean",
    quantity: 25,
    unit: "Quintal",
    price: 112500,
    date: "09 Dec 2026",
    status: "Pending",
  },
  {
    id: "KB-ORD-1005",
    buyer: "City Fresh Market",
    product: "Potato",
    quantity: 12,
    unit: "Quintal",
    price: 18000,
    date: "08 Dec 2026",
    status: "Rejected",
  },
];

const statusStyles: Record<OrderStatus, string> = {
  Pending: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
  Accepted: "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300",
  Rejected: "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300",
  Completed: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
};

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [notice, setNotice] = useState("");

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesSearch =
        order.id.toLowerCase().includes(search.toLowerCase()) ||
        order.buyer.toLowerCase().includes(search.toLowerCase()) ||
        order.product.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" || order.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [orders, search, filter]);

  const totalOrders = orders.length;
  const pendingOrders = orders.filter(
    (order) => order.status === "Pending"
  ).length;
  const acceptedOrders = orders.filter(
    (order) => order.status === "Accepted"
  ).length;
  const completedOrders = orders.filter(
    (order) => order.status === "Completed"
  ).length;

  const updateStatus = (id: string, status: OrderStatus) => {
    setOrders((current) =>
      current.map((order) =>
        order.id === id ? { ...order, status } : order
      )
    );

    setNotice(`Order ${id} updated to ${status}.`);
    window.setTimeout(() => setNotice(""), 3000);
  };

  const formatCurrency = (amount: number) =>
    `₹${amount.toLocaleString("en-IN")}`;

  return (
    <div className="orders-page min-h-screen bg-[#f5f8f3] text-slate-800 transition-colors duration-300 dark:bg-[#101a16] dark:text-slate-100">

      <style>{`
        .dark .orders-page header {
          background: rgba(16, 26, 22, 0.95);
          border-color: #263d31;
        }

        .dark .orders-page .orders-card {
          background: #192720;
          border-color: #2b4034;
        }

        .dark .orders-page .orders-card h2,
        .dark .orders-page .orders-card .main-text {
          color: #f1f5f2;
        }

        .dark .orders-page .muted-text {
          color: #a1b3a7;
        }

        .dark .orders-page .table-heading {
          background: #21342a;
          color: #b8c9bd;
        }

        .dark .orders-page tbody {
          border-color: #2b4034;
        }

        .dark .orders-page tbody tr {
          border-color: #2b4034;
        }

        .dark .orders-page tbody tr:hover {
          background: rgba(16, 185, 129, 0.07);
        }

        .dark .orders-page input,
        .dark .orders-page select {
          background: #14221a;
          color: #f1f5f2;
          border-color: #385143;
        }

        .dark .orders-page input::placeholder {
          color: #84988a;
        }

        .dark .orders-page select option {
          background: #192720;
          color: #f1f5f2;
        }

        .dark .orders-page .back-button {
          color: #a7f3d0;
          border-color: #385143;
        }

        .dark .orders-page .back-button:hover {
          background: #263d31;
        }

        .dark .orders-page .demo-notice {
          background: rgba(120, 83, 20, 0.18);
          border-color: #795a29;
          color: #fcd995;
        }

        .dark .orders-page .success-notice {
          background: rgba(16, 185, 129, 0.12);
          border-color: #27634a;
          color: #a7f3d0;
        }

        .dark .orders-page .stat-card {
          background: #192720;
          border-color: #2b4034;
        }

        .dark .orders-page .stat-card .neutral-stat {
          color: #f1f5f2;
        }

        .dark .orders-page .stat-card .green-stat {
          color: #6ee7b7;
        }

        .dark .orders-page .stat-card .amber-stat {
          color: #fcd34d;
        }

        .dark .orders-page .stat-card .blue-stat {
          color: #93c5fd;
        }

        .dark .orders-page .stat-card .icon-box {
          background: #263d31;
        }

        .dark .orders-page .table-footer {
          border-color: #2b4034;
        }

        .dark .orders-page .no-action {
          color: #91a397;
        }

        .dark .orders-page .empty-text {
          color: #cbd5ce;
        }
      `}</style>

      <header className="sticky top-0 z-30 border-b border-emerald-100 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <BrandLogo />

          <div className="flex items-center gap-3">
            <Link
              to="/farmer"
              className="back-button rounded-xl border border-emerald-200 px-4 py-2 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-50"
            >
              Back to Dashboard
            </Link>

            <div className="hidden h-10 w-10 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-800 sm:flex">
              F
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-400">
            Farmer Workspace
          </p>

          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Orders Management
          </h1>

          <p className="muted-text mt-2 max-w-2xl text-slate-500">
            Manage buyer orders, review requests and track your order progress
            in one place.
          </p>
        </motion.div>

        <div className="demo-notice mb-6 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <strong>Demo data:</strong> These sample orders are stored in
          temporary page state. Backend and database integration will be
          added later.
        </div>

        <AnimatePresence>
          {notice && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="success-notice mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800"
            >
              {notice}
            </motion.div>
          )}
        </AnimatePresence>

        <section className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: "Total Orders",
              value: totalOrders,
              color: "neutral-stat",
              icon: "📦",
            },
            {
              label: "Pending Orders",
              value: pendingOrders,
              color: "amber-stat",
              icon: "⏳",
            },
            {
              label: "Accepted Orders",
              value: acceptedOrders,
              color: "blue-stat",
              icon: "✓",
            },
            {
              label: "Completed Orders",
              value: completedOrders,
              color: "green-stat",
              icon: "★",
            },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="stat-card rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-4 flex items-center justify-between">
                <p className="muted-text text-sm font-medium text-slate-500">
                  {stat.label}
                </p>

                <span className="icon-box flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-xl">
                  {stat.icon}
                </span>
              </div>

              <p className={`text-3xl font-black ${stat.color}`}>
                {stat.value}
              </p>
            </motion.div>
          ))}
        </section>

        <section className="orders-card overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-sm">

          <div className="border-b border-slate-100 p-5 sm:p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  All Orders
                </h2>

                <p className="muted-text mt-1 text-sm text-slate-500">
                  Review and update the status of buyer orders.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  type="text"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search buyer, product or order ID..."
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 sm:w-72"
                />

                <select
                  value={filter}
                  onChange={(event) => setFilter(event.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-500"
                >
                  <option value="All">All Statuses</option>
                  <option value="Pending">Pending</option>
                  <option value="Accepted">Accepted</option>
                  <option value="Rejected">Rejected</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="table-heading bg-[#f7faf6] text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-6 py-4 font-bold">Order Details</th>
                  <th className="px-6 py-4 font-bold">Buyer</th>
                  <th className="px-6 py-4 font-bold">Quantity</th>
                  <th className="px-6 py-4 font-bold">Order Value</th>
                  <th className="px-6 py-4 font-bold">Date</th>
                  <th className="px-6 py-4 font-bold">Status</th>
                  <th className="px-6 py-4 font-bold">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="transition hover:bg-emerald-50/40"
                  >
                    <td className="px-6 py-5">
                      <p className="main-text font-bold text-slate-900">
                        {order.product}
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        {order.id}
                      </p>
                    </td>

                    <td className="px-6 py-5">
                      <p className="main-text font-semibold text-slate-700">
                        {order.buyer}
                      </p>
                    </td>

                    <td className="muted-text px-6 py-5 text-sm text-slate-600">
                      {order.quantity} {order.unit}
                    </td>

                    <td className="main-text px-6 py-5 font-bold text-slate-900">
                      {formatCurrency(order.price)}
                    </td>

                    <td className="muted-text px-6 py-5 text-sm text-slate-500">
                      {order.date}
                    </td>

                    <td className="px-6 py-5">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-bold ${statusStyles[order.status]}`}
                      >
                        {order.status}
                      </span>
                    </td>

                    <td className="px-6 py-5">
                      <div className="flex flex-wrap gap-2">
                        {order.status === "Pending" && (
                          <>
                            <button
                              onClick={() =>
                                updateStatus(order.id, "Accepted")
                              }
                              className="rounded-lg bg-emerald-700 px-3 py-2 text-xs font-bold text-white transition hover:bg-emerald-800"
                            >
                              Accept
                            </button>

                            <button
                              onClick={() =>
                                updateStatus(order.id, "Rejected")
                              }
                              className="rounded-lg border border-red-200 px-3 py-2 text-xs font-bold text-red-700 transition hover:bg-red-50 dark:border-red-900 dark:text-red-300 dark:hover:bg-red-900/20"
                            >
                              Reject
                            </button>
                          </>
                        )}

                        {order.status === "Accepted" && (
                          <button
                            onClick={() =>
                              updateStatus(order.id, "Completed")
                            }
                            className="rounded-lg bg-blue-700 px-3 py-2 text-xs font-bold text-white transition hover:bg-blue-800"
                          >
                            Complete
                          </button>
                        )}

                        {(order.status === "Completed" ||
                          order.status === "Rejected") && (
                          <span className="no-action text-xs font-medium text-slate-400">
                            No action available
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredOrders.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-6 py-16 text-center"
                    >
                      <div className="text-4xl">🔍</div>

                      <p className="empty-text mt-3 font-bold text-slate-700">
                        No orders found
                      </p>

                      <p className="muted-text mt-1 text-sm text-slate-400">
                        Try changing your search or status filter.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="table-footer flex flex-col gap-2 border-t border-slate-100 px-6 py-4 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <span>
              Showing {filteredOrders.length} of {orders.length} orders
            </span>

            <span className="font-medium text-emerald-700 dark:text-emerald-400">
              Connecting Farmers & Markets Directly.
            </span>
          </div>
        </section>
      </main>
    </div>
  );
}
