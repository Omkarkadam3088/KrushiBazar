
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import BrandLogo from "../components/BrandLogo";

interface FarmerProfileData {
  name: string;
  email: string;
  phone: string;
  farmName: string;
  location: string;
  address: string;
  farmSize: string;
  experience: string;
  crops: string;
  about: string;
}

const initialProfile: FarmerProfileData = {
  name: "Ayush Patil",
  email: "ayush.patil@example.com",
  phone: "+91 98765 43210",
  farmName: "Patil Farms",
  location: "Nashik, Maharashtra",
  address: "Nashik, Maharashtra, India",
  farmSize: "12 Acres",
  experience: "8 Years",
  crops: "Wheat, Onion, Tomato, Soybean",
  about:
    "We focus on quality agricultural production and connecting directly with buyers.",
};

export default function FarmerProfile() {
  const [profile, setProfile] = useState(initialProfile);
  const [editing, setEditing] = useState(false);
  const [notice, setNotice] = useState("");
  const [photo, setPhoto] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setEditing(false);
    setNotice("Profile updated successfully!");

    window.setTimeout(() => setNotice(""), 3000);
  }

  function handlePhotoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setNotice("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setNotice("Image must be smaller than 5 MB.");
      return;
    }

    setPhoto(URL.createObjectURL(file));
    setNotice("Profile photo updated.");
    window.setTimeout(() => setNotice(""), 3000);
  }

  const fields: {
    label: string;
    name: keyof FarmerProfileData;
    placeholder: string;
    type?: string;
  }[] = [
    { label: "Full Name", name: "name", placeholder: "Enter your name" },
    { label: "Email Address", name: "email", placeholder: "Enter your email", type: "email" },
    { label: "Mobile Number", name: "phone", placeholder: "Enter mobile number" },
    { label: "Farm Name", name: "farmName", placeholder: "Enter farm name" },
    { label: "Farm Location", name: "location", placeholder: "City, State" },
    { label: "Farm Address", name: "address", placeholder: "Enter full address" },
    { label: "Farm Size", name: "farmSize", placeholder: "e.g. 10 Acres" },
    { label: "Farming Experience", name: "experience", placeholder: "e.g. 5 Years" },
    { label: "Main Crops", name: "crops", placeholder: "Enter your crops" },
  ];

  return (
    <div className="farmer-profile min-h-screen bg-[#f5f8f5] text-slate-800 transition-colors duration-300">
      <style>{`
        .dark .farmer-profile {
          background: #0b1711;
          color: #e2e8f0;
        }

        .dark .farmer-profile header {
          background: rgba(15, 30, 21, 0.95);
          border-color: #263d2e;
        }

        .dark .farmer-profile .profile-card {
          background: #14251a;
          border-color: #294333;
        }

        .dark .farmer-profile .profile-heading {
          color: #f1f5f9;
        }

        .dark .farmer-profile .profile-muted {
          color: #a3b6a8;
        }

        .dark .farmer-profile .profile-text {
          color: #d1dcd3;
        }

        .dark .farmer-profile .profile-divider {
          border-color: #294333;
        }

        .dark .farmer-profile .profile-input {
          background: #0d1d13;
          border-color: #34503c;
          color: #f1f5f9;
        }

        .dark .farmer-profile .profile-input:disabled {
          background: #192c20;
          color: #aebeb2;
        }

        .dark .farmer-profile .profile-input::placeholder {
          color: #829889;
        }

        .dark .farmer-profile .profile-input:focus {
          background: #14251a;
          border-color: #22a052;
        }

        .dark .farmer-profile .profile-secondary-button {
          border-color: #3b5543;
          color: #d1dcd3;
        }

        .dark .farmer-profile .profile-secondary-button:hover {
          background: #203829;
        }

        .dark .farmer-profile .profile-back-button {
          border-color: #34503c;
          color: #86d6a0;
        }

        .dark .farmer-profile .profile-back-button:hover {
          background: #1b3524;
        }

        .dark .farmer-profile .profile-avatar {
          background: #1c3927;
          border-color: #345b40;
          color: #a7efbd;
        }

        .dark .farmer-profile .profile-account-badge {
          background: #1c3927;
          color: #a7efbd;
        }

        .dark .farmer-profile .profile-edit-button {
          background: #15803d;
        }

        .dark .farmer-profile .profile-edit-button:hover {
          background: #166534;
        }
      `}</style>

      <header className="sticky top-0 z-30 border-b border-green-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <BrandLogo />

          <Link
            to="/farmer"
            className="profile-back-button rounded-xl border border-green-200 px-4 py-2 text-sm font-semibold text-green-800 transition hover:bg-green-50"
          >
            ← Dashboard
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-9">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-700">
            Account Management
          </p>

          <h1 className="profile-heading mt-2 text-3xl font-extrabold text-slate-900 md:text-4xl">
            My Profile
          </h1>

          <p className="profile-muted mt-2 text-slate-500">
            Manage your personal and farming information.
          </p>
        </motion.div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[320px_1fr]">
          <motion.aside
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            className="profile-card h-fit rounded-2xl border border-green-100 bg-white p-6 shadow-sm"
          >
            <div className="flex flex-col items-center text-center">
              <div className="relative">
                {photo ? (
                  <img
                    src={photo}
                    alt="Farmer profile"
                    className="h-28 w-28 rounded-full border-4 border-green-100 object-cover"
                  />
                ) : (
                  <div className="profile-avatar flex h-28 w-28 items-center justify-center rounded-full border-4 border-green-100 bg-green-50 text-4xl font-extrabold text-green-800">
                    {profile.name.charAt(0).toUpperCase() || "F"}
                  </div>
                )}

                <label
                  htmlFor="profile-photo"
                  className="absolute bottom-0 right-0 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-green-700 text-white shadow"
                  title="Change profile photo"
                >
                  ✎
                </label>

                <input
                  id="profile-photo"
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="hidden"
                />
              </div>

              <h2 className="profile-heading mt-4 text-xl font-extrabold text-slate-900">
                {profile.name}
              </h2>

              <p className="profile-muted mt-1 text-sm text-slate-500">
                {profile.farmName}
              </p>

              <span className="profile-account-badge mt-3 rounded-full bg-green-50 px-4 py-1.5 text-xs font-bold text-green-800">
                ✓ Farmer Account
              </span>
            </div>

            <div className="profile-divider my-6 border-t border-slate-100" />

            <div className="space-y-4 text-sm">
              <div>
                <p className="text-xs font-semibold uppercase text-slate-400">
                  Location
                </p>
                <p className="profile-text mt-1 font-semibold text-slate-700">
                  📍 {profile.location}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase text-slate-400">
                  Farm Size
                </p>
                <p className="profile-text mt-1 font-semibold text-slate-700">
                  🌾 {profile.farmSize}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase text-slate-400">
                  Experience
                </p>
                <p className="profile-text mt-1 font-semibold text-slate-700">
                  🚜 {profile.experience}
                </p>
              </div>
            </div>
          </motion.aside>

          <motion.section
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="profile-card rounded-2xl border border-green-100 bg-white p-6 shadow-sm md:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="profile-heading text-xl font-extrabold text-slate-900">
                  Personal & Farm Details
                </h2>
                <p className="profile-muted mt-1 text-sm text-slate-500">
                  Keep your account information updated.
                </p>
              </div>

              {!editing && (
                <button
                  onClick={() => setEditing(true)}
                  className="profile-edit-button rounded-xl bg-green-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-green-800"
                >
                  ✎ Edit Profile
                </button>
              )}
            </div>

            <form onSubmit={handleSave} className="mt-7">
              <div className="grid gap-5 sm:grid-cols-2">
                {fields.map((field) => (
                  <div
                    key={field.name}
                    className={
                      field.name === "address" || field.name === "crops"
                        ? "sm:col-span-2"
                        : ""
                    }
                  >
                    <label className="profile-text mb-2 block text-sm font-semibold text-slate-700">
                      {field.label}
                    </label>

                    <input
                      type={field.type || "text"}
                      name={field.name}
                      value={profile[field.name]}
                      onChange={handleChange}
                      disabled={!editing}
                      placeholder={field.placeholder}
                      className="profile-input w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-green-600 focus:bg-white focus:ring-2 focus:ring-green-100 disabled:cursor-not-allowed disabled:text-slate-600"
                    />
                  </div>
                ))}
              </div>

              <div className="mt-5">
                <label className="profile-text mb-2 block text-sm font-semibold text-slate-700">
                  About Your Farm
                </label>

                <textarea
                  name="about"
                  rows={4}
                  value={profile.about}
                  onChange={handleChange}
                  disabled={!editing}
                  className="profile-input w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-green-600 focus:bg-white focus:ring-2 focus:ring-green-100 disabled:cursor-not-allowed disabled:text-slate-600"
                  placeholder="Tell buyers about your farm..."
                />
              </div>

              {editing && (
                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="submit"
                    className="rounded-xl bg-green-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-green-800"
                  >
                    Save Changes
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setProfile(initialProfile);
                      setEditing(false);
                    }}
                    className="profile-secondary-button rounded-xl border border-slate-200 px-6 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </form>
          </motion.section>
        </div>

        <p className="profile-muted mt-6 text-center text-xs text-slate-400">
          Demo profile. Information is stored temporarily in page state.
          Backend integration and permanent profile storage will be added later.
        </p>
      </main>

      <AnimatePresence>
        {notice && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-5 right-5 z-50 rounded-xl bg-green-900 px-5 py-3 text-sm font-semibold text-white shadow-xl"
          >
            {notice}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
