
import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Sprout,
  ShoppingBag,
  ClipboardList,
  TrendingUp,
  Settings,
  LogOut,
  Menu,
  X,
  Search,
  Bell,
  User,
  ArrowUpRight,
  IndianRupee,
  ShieldCheck,
  Activity,
  Package,
  ChevronRight,
} from "lucide-react";

import BrandLogo from "../components/BrandLogo";
import LanguageSwitcher from "../components/LanguageSwitcher";

const stats = [
  { title: "Total Farmers", value: "1,248", change: "+12.5%", icon: Sprout, color: "bg-green-100 text-green-700" },
  { title: "Total Buyers", value: "856", change: "+8.2%", icon: Users, color: "bg-blue-100 text-blue-700" },
  { title: "Total Products", value: "3,642", change: "+15.4%", icon: ShoppingBag, color: "bg-yellow-100 text-yellow-700" },
  { title: "Total Orders", value: "2,184", change: "+10.8%", icon: ClipboardList, color: "bg-purple-100 text-purple-700" },
];

const activities = [
  { title: "New farmer registered", name: "Rajesh Patil", time: "10 minutes ago", icon: Sprout, color: "bg-green-100 text-green-700" },
  { title: "New buyer registered", name: "Agro Traders Pvt. Ltd.", time: "35 minutes ago", icon: Users, color: "bg-blue-100 text-blue-700" },
  { title: "New product listed", name: "Fresh Organic Wheat", time: "1 hour ago", icon: Package, color: "bg-yellow-100 text-yellow-700" },
  { title: "New order received", name: "Order #KB1024", time: "2 hours ago", icon: ShoppingBag, color: "bg-purple-100 text-purple-700" },
];

const users = [
  { name: "Rajesh Patil", email: "rajesh@example.com", role: "Farmer", location: "Nashik", status: "Active" },
  { name: "Agro Traders", email: "agro@example.com", role: "Buyer", location: "Pune", status: "Active" },
  { name: "Sunil Jadhav", email: "sunil@example.com", role: "Farmer", location: "Dhule", status: "Pending" },
  { name: "Fresh Market", email: "fresh@example.com", role: "Buyer", location: "Mumbai", status: "Active" },
];

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Users", icon: Users },
  { label: "Products", icon: Package },
  { label: "Orders", icon: ShoppingBag },
  { label: "Analytics", icon: TrendingUp },
  { label: "Settings", icon: Settings },
];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filteredUsers = users.filter((user) =>
    `${user.name} ${user.email} ${user.role} ${user.location}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const handleNavigation = (item: string) => {
    setActiveTab(item);
    setSidebarOpen(false);

    if (item === "Orders") navigate("/orders");
    if (item === "Products") navigate("/market-prices");

    if (item === "Users") {
      document.getElementById("users-section")?.scrollIntoView({ behavior: "smooth" });
    }

    if (item === "Analytics") {
      document.getElementById("analytics-section")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="admin-dashboard min-h-screen bg-[#f5f8f4] text-[#183b2a] transition-colors duration-300">

      <style>{`
        .dark .admin-dashboard {
          background: #0b1711 !important;
          color: #e5eee8 !important;
        }

        .dark .admin-dashboard aside,
        .dark .admin-dashboard header,
        .dark .admin-dashboard .admin-card,
        .dark .admin-dashboard .admin-panel {
          background: #14231a !important;
          border-color: #294333 !important;
          color: #e5eee8 !important;
        }

        .dark .admin-dashboard .admin-muted {
          color: #a5b8aa !important;
        }

        .dark .admin-dashboard .admin-nav:not(.admin-active) {
          color: #c2d2c6 !important;
        }

        .dark .admin-dashboard .admin-nav:not(.admin-active):hover {
          background: #203b2a !important;
          color: #a7e5b7 !important;
        }

        .dark .admin-dashboard .admin-soft {
          background: #1d3525 !important;
          color: #b9e7c4 !important;
        }

        .dark .admin-dashboard .admin-input {
          background: #0e1c13 !important;
          border-color: #385342 !important;
          color: #e5eee8 !important;
        }

        .dark .admin-dashboard .admin-table-row {
          border-color: #294333 !important;
        }

        .dark .admin-dashboard .admin-table-row:hover {
          background: #1b3022 !important;
        }

        .dark .admin-dashboard .admin-progress-bg {
          background: #293b2f !important;
        }

        .dark .admin-dashboard .admin-footer {
          border-color: #294333 !important;
        }
      `}</style>

      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-72 flex-col border-r border-green-100 bg-white transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="flex items-center justify-between border-b border-green-100 px-6 py-6">
          <BrandLogo />

          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-2 hover:bg-green-50"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-5 py-6">
          <div className="admin-soft rounded-2xl bg-green-50 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-800 text-white">
                <ShieldCheck size={22} />
              </div>
              <div>
                <p className="font-bold">Administrator</p>
                <p className="admin-muted text-xs text-green-700">Platform Management</p>
              </div>
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-2 overflow-y-auto px-4">
          <p className="admin-muted mb-4 px-3 text-xs font-bold uppercase tracking-widest text-gray-400">
            Main Menu
          </p>

          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.label;

            return (
              <button
                key={item.label}
                onClick={() => handleNavigation(item.label)}
                className={`admin-nav flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  active
                    ? "admin-active bg-green-800 text-white shadow-lg shadow-green-900/10"
                    : "text-gray-600 hover:bg-green-50 hover:text-green-800"
                }`}
              >
                <Icon size={19} />
                {item.label}
                {active && <ChevronRight className="ml-auto" size={17} />}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-green-100 p-5">
          <button
            onClick={() => navigate("/")}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="min-h-screen lg:ml-72">

        {/* TOPBAR */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-green-100 bg-white/90 px-5 py-4 backdrop-blur-xl md:px-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-green-100 p-2 lg:hidden"
              aria-label="Open sidebar"
            >
              <Menu size={22} />
            </button>

            <div>
              <h1 className="text-xl font-extrabold md:text-2xl">Admin Dashboard</h1>
              <p className="admin-muted hidden text-sm text-gray-500 sm:block">
                Monitor and manage your KrushiBazar platform.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <LanguageSwitcher />

            <button
              className="relative rounded-xl border border-green-100 p-2.5 text-green-800 hover:bg-green-50"
              aria-label="Notifications"
            >
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
            </button>

            <div className="hidden h-10 w-10 items-center justify-center rounded-full bg-green-800 text-white sm:flex">
              <User size={20} />
            </div>
          </div>
        </header>

        <div className="space-y-8 p-5 md:p-8">

          {/* WELCOME */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#123d2c] to-[#207348] p-7 text-white md:p-10"
          >
            <div className="absolute -right-10 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />

            <div className="relative z-10 max-w-2xl">
              <p className="font-semibold text-green-200">KRUSHIBAZAR ADMINISTRATION</p>
              <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
                Welcome, Administrator!
              </h2>
              <p className="mt-4 leading-7 text-green-100">
                Manage farmers, buyers, products and marketplace activities
                from one central dashboard.
              </p>
              <button
                onClick={() => {
                  document.getElementById("users-section")?.scrollIntoView({ behavior: "smooth" });
                  setActiveTab("Users");
                }}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-green-900 transition hover:bg-green-50"
              >
                Manage Users
                <ArrowUpRight size={18} />
              </button>
            </div>
          </motion.section>

          {/* STATISTICS */}
          <section>
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-extrabold">Platform Overview</h2>
                <p className="admin-muted mt-1 text-sm text-gray-500">
                  Summary of marketplace activity
                </p>
              </div>
              <span className="admin-soft rounded-lg bg-green-100 px-3 py-2 text-xs font-bold text-green-800">
                Demo Data
              </span>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat, index) => {
                const Icon = stat.icon;

                return (
                  <motion.div
                    key={stat.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="admin-card rounded-2xl border border-green-50 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="flex items-center justify-between">
                      <div className={`rounded-xl p-3 ${stat.color}`}>
                        <Icon size={23} />
                      </div>
                      <span className="flex items-center gap-1 text-xs font-bold text-green-700">
                        <TrendingUp size={14} />
                        {stat.change}
                      </span>
                    </div>
                    <p className="admin-muted mt-5 text-sm font-medium text-gray-500">{stat.title}</p>
                    <h3 className="mt-1 text-3xl font-extrabold">{stat.value}</h3>
                  </motion.div>
                );
              })}
            </div>
          </section>

          {/* ANALYTICS */}
          <section id="analytics-section" className="grid gap-6 xl:grid-cols-3">
            <div className="admin-panel rounded-2xl border border-green-50 bg-white p-6 shadow-sm xl:col-span-2">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-extrabold">Marketplace Performance</h2>
                  <p className="admin-muted mt-1 text-sm text-gray-500">
                    Illustrative monthly activity
                  </p>
                </div>
                <Activity className="text-green-700" />
              </div>

              <div className="mt-8 flex h-52 items-end justify-between gap-3">
                {[45, 65, 52, 78, 60, 88, 72, 95, 68, 85, 75, 100].map((height, index) => (
                  <div key={index} className="group flex h-full flex-1 flex-col justify-end">
                    <div
                      style={{ height: `${height}%` }}
                      className="w-full rounded-t-lg bg-gradient-to-t from-green-800 to-green-400 transition group-hover:from-yellow-600 group-hover:to-yellow-300"
                    />
                  </div>
                ))}
              </div>

              <div className="admin-muted mt-4 flex justify-between text-xs text-gray-400">
                <span>Jan</span><span>Mar</span><span>May</span>
                <span>Jul</span><span>Sep</span><span>Dec</span>
              </div>
            </div>

            <div className="admin-panel rounded-2xl border border-green-50 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-extrabold">Quick Insights</h2>

              <div className="mt-6 space-y-6">
                {[
                  { label: "Farmers", value: 65, color: "bg-green-600" },
                  { label: "Buyers", value: 45, color: "bg-blue-500" },
                  { label: "Products", value: 82, color: "bg-yellow-500" },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="admin-muted text-gray-500">{item.label}</span>
                      <span className="font-bold">{item.value}%</span>
                    </div>
                    <div className="admin-progress-bg mt-2 h-2 rounded-full bg-gray-100">
                      <div className={`h-2 rounded-full ${item.color}`} style={{ width: `${item.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="admin-soft mt-8 rounded-xl bg-green-50 p-4">
                <div className="flex items-center gap-2 text-green-800">
                  <IndianRupee size={19} />
                  <span className="font-bold">Marketplace Growth</span>
                </div>
                <p className="admin-muted mt-2 text-sm text-gray-600">
                  Platform activity is growing in this illustrative demo.
                </p>
              </div>
            </div>
          </section>

          {/* USER MANAGEMENT */}
          <section
            id="users-section"
            className="admin-panel rounded-2xl border border-green-50 bg-white p-5 shadow-sm md:p-7"
          >
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <h2 className="text-xl font-extrabold">User Management</h2>
                <p className="admin-muted mt-1 text-sm text-gray-500">
                  View registered farmers and buyers.
                </p>
              </div>

              <div className="relative w-full md:w-72">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search users..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="admin-input w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                />
              </div>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[650px] text-left">
                <thead>
                  <tr className="border-b border-gray-100 text-xs uppercase tracking-wider text-gray-400">
                    <th className="px-4 py-4">User</th>
                    <th className="px-4 py-4">Role</th>
                    <th className="px-4 py-4">Location</th>
                    <th className="px-4 py-4">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) => (
                    <tr key={user.email} className="admin-table-row border-b border-gray-50 transition hover:bg-green-50/50">
                      <td className="px-4 py-4">
                        <p className="font-bold">{user.name}</p>
                        <p className="admin-muted mt-1 text-xs text-gray-400">{user.email}</p>
                      </td>
                      <td className="px-4 py-4">
                        <span className="admin-soft rounded-lg bg-green-50 px-3 py-1.5 text-xs font-bold text-green-800">{user.role}</span>
                      </td>
                      <td className="admin-muted px-4 py-4 text-sm text-gray-600">{user.location}</td>
                      <td className="px-4 py-4">
                        <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                          user.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}>
                          {user.status}
                        </span>
                      </td>
                    </tr>
                  ))}

                  {filteredUsers.length === 0 && (
                    <tr>
                      <td colSpan={4} className="admin-muted px-4 py-10 text-center text-sm text-gray-500">
                        No matching users found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          {/* RECENT ACTIVITIES */}
          <section className="admin-panel rounded-2xl border border-green-50 bg-white p-5 shadow-sm md:p-7">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-extrabold">Recent Activities</h2>
                <p className="admin-muted mt-1 text-sm text-gray-500">Latest platform updates</p>
              </div>
              <Activity className="text-green-700" />
            </div>

            <div className="mt-6 space-y-5">
              {activities.map((activity, index) => {
                const Icon = activity.icon;

                return (
                  <div key={index} className="flex items-center gap-4">
                    <div className={`rounded-xl p-3 ${activity.color}`}>
                      <Icon size={20} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold">{activity.title}</p>
                      <p className="admin-muted mt-1 truncate text-xs text-gray-500">{activity.name}</p>
                    </div>
                    <p className="admin-muted whitespace-nowrap text-xs text-gray-400">{activity.time}</p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* FOOTER */}
          <footer className="admin-footer border-t border-green-100 pt-6 text-center text-sm text-gray-400">
            © {new Date().getFullYear()} KrushiBazar Admin Panel. All rights reserved.
          </footer>
        </div>
      </main>
    </div>
  );
}
