
import { useState, type ChangeEvent, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  Building2,
  MapPin,
  BriefcaseBusiness,
  Camera,
  Save,
  X,
  Edit3,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

import BrandLogo from "../components/BrandLogo";
import LanguageSwitcher from "../components/LanguageSwitcher";
import { useLanguage } from "../context/LanguageContext";

interface BuyerDetails {
  name: string;
  email: string;
  phone: string;
  businessName: string;
  businessType: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

const initialProfile: BuyerDetails = {
  name: "Rajesh Sharma",
  email: "rajesh.sharma@example.com",
  phone: "9876543210",
  businessName: "Sharma Agro Traders",
  businessType: "Wholesale Trader",
  address: "Main Market Road",
  city: "Nashik",
  state: "Maharashtra",
  pincode: "422001",
};

const translations = {
  en: {
    title: "Buyer Profile",
    subtitle: "Manage your personal and business information.",
    back: "Buyer Dashboard",
    personal: "Personal Information",
    business: "Business Information",
    name: "Full Name",
    email: "Email Address",
    phone: "Mobile Number",
    businessName: "Business / Organization Name",
    businessType: "Business Type",
    address: "Street Address",
    city: "City",
    state: "State",
    pincode: "PIN Code",
    edit: "Edit Profile",
    save: "Save Changes",
    cancel: "Cancel",
    saved: "Profile updated successfully!",
    photo: "Change Photo",
    verified: "Buyer Account",
    member: "KrushiBazar Member",
    placeholderName: "Enter your full name",
    placeholderEmail: "Enter your email",
    placeholderPhone: "Enter mobile number",
    placeholderBusiness: "Enter business name",
    placeholderAddress: "Enter street address",
    placeholderCity: "Enter city",
    placeholderState: "Enter state",
    placeholderPincode: "Enter PIN code",
    selectType: "Select business type",
    types: [
      "Wholesale Trader",
      "Retailer",
      "Distributor",
      "Food Processing Company",
      "FPO / Cooperative",
      "Other",
    ],
    notice:
      "Your profile information is currently stored locally for demonstration. Backend integration will be added later.",
  },
  mr: {
    title: "खरेदीदार प्रोफाइल",
    subtitle: "तुमची वैयक्तिक आणि व्यवसायाची माहिती व्यवस्थापित करा.",
    back: "खरेदीदार डॅशबोर्ड",
    personal: "वैयक्तिक माहिती",
    business: "व्यवसायाची माहिती",
    name: "पूर्ण नाव",
    email: "ईमेल पत्ता",
    phone: "मोबाईल नंबर",
    businessName: "व्यवसाय / संस्थेचे नाव",
    businessType: "व्यवसायाचा प्रकार",
    address: "पत्ता",
    city: "शहर",
    state: "राज्य",
    pincode: "पिन कोड",
    edit: "प्रोफाइल संपादित करा",
    save: "बदल जतन करा",
    cancel: "रद्द करा",
    saved: "प्रोफाइल यशस्वीरित्या अपडेट झाली!",
    photo: "फोटो बदला",
    verified: "खरेदीदार खाते",
    member: "कृषीबाजार सदस्य",
    placeholderName: "पूर्ण नाव लिहा",
    placeholderEmail: "ईमेल लिहा",
    placeholderPhone: "मोबाईल नंबर लिहा",
    placeholderBusiness: "व्यवसायाचे नाव लिहा",
    placeholderAddress: "पत्ता लिहा",
    placeholderCity: "शहर लिहा",
    placeholderState: "राज्य लिहा",
    placeholderPincode: "पिन कोड लिहा",
    selectType: "व्यवसायाचा प्रकार निवडा",
    types: [
      "घाऊक व्यापारी",
      "किरकोळ विक्रेता",
      "वितरक",
      "अन्न प्रक्रिया कंपनी",
      "शेतकरी उत्पादक संस्था",
      "इतर",
    ],
    notice:
      "तुमची प्रोफाइल माहिती सध्या नमुन्यासाठी स्थानिक पातळीवर साठवली जाते. बॅकएंड जोडणी नंतर केली जाईल.",
  },
  hi: {
    title: "खरीदार प्रोफाइल",
    subtitle: "अपनी व्यक्तिगत और व्यावसायिक जानकारी प्रबंधित करें।",
    back: "खरीदार डैशबोर्ड",
    personal: "व्यक्तिगत जानकारी",
    business: "व्यावसायिक जानकारी",
    name: "पूरा नाम",
    email: "ईमेल पता",
    phone: "मोबाइल नंबर",
    businessName: "व्यवसाय / संगठन का नाम",
    businessType: "व्यवसाय का प्रकार",
    address: "पता",
    city: "शहर",
    state: "राज्य",
    pincode: "पिन कोड",
    edit: "प्रोफाइल संपादित करें",
    save: "बदलाव सेव करें",
    cancel: "रद्द करें",
    saved: "प्रोफाइल सफलतापूर्वक अपडेट हुई!",
    photo: "फोटो बदलें",
    verified: "खरीदार खाता",
    member: "कृषिबाजार सदस्य",
    placeholderName: "अपना पूरा नाम लिखें",
    placeholderEmail: "अपना ईमेल लिखें",
    placeholderPhone: "मोबाइल नंबर लिखें",
    placeholderBusiness: "व्यवसाय का नाम लिखें",
    placeholderAddress: "पता लिखें",
    placeholderCity: "शहर लिखें",
    placeholderState: "राज्य लिखें",
    placeholderPincode: "पिन कोड लिखें",
    selectType: "व्यवसाय का प्रकार चुनें",
    types: [
      "थोक व्यापारी",
      "खुदरा विक्रेता",
      "वितरक",
      "खाद्य प्रसंस्करण कंपनी",
      "किसान उत्पादक संगठन",
      "अन्य",
    ],
    notice:
      "आपकी प्रोफाइल जानकारी फिलहाल प्रदर्शन के लिए स्थानीय रूप से संग्रहीत है। बैकएंड बाद में जोड़ा जाएगा।",
  },
};

export default function BuyerProfile() {
  const { language } = useLanguage();
  const t = translations[language];

  const [profile, setProfile] = useState<BuyerDetails>(initialProfile);
  const [originalProfile, setOriginalProfile] =
    useState<BuyerDetails>(initialProfile);

  const [isEditing, setIsEditing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [photo, setPhoto] = useState("");

  const updateField = (field: keyof BuyerDetails, value: string) => {
    setProfile((previous) => ({
      ...previous,
      [field]: value,
    }));
    setSuccess(false);
  };

  const handlePhoto = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      if (!file.type.startsWith("image/")) return;
      if (file.size > 5 * 1024 * 1024) return;

      setPhoto(URL.createObjectURL(file));
    }
  };

  const handleSave = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setOriginalProfile({ ...profile });
    setIsEditing(false);
    setSuccess(true);
  };

  const handleCancel = () => {
    setProfile({ ...originalProfile });
    setIsEditing(false);
    setSuccess(false);
  };

  const inputClass =
    "buyer-input mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100 disabled:bg-slate-50 disabled:text-slate-600";

  const labelClass =
    "buyer-label flex items-center gap-2 text-sm font-semibold text-slate-700";

  const renderInput = (
    field: keyof BuyerDetails,
    label: string,
    placeholder: string,
    icon: React.ElementType,
    type = "text"
  ) => {
    const Icon = icon;

    return (
      <div>
        <label className={labelClass}>
          <Icon size={16} className="text-green-700" />
          {label}
        </label>

        <input
          type={type}
          value={profile[field]}
          onChange={(e) => updateField(field, e.target.value)}
          placeholder={placeholder}
          disabled={!isEditing}
          required
          className={inputClass}
        />
      </div>
    );
  };

  return (
    <div className="buyer-profile min-h-screen bg-[#f5f8f5] text-slate-800 transition-colors duration-300">
      <style>{`
        .dark .buyer-profile {
          background: #0b1711;
          color: #e2e8f0;
        }

        .dark .buyer-profile header {
          background: rgba(15, 30, 21, 0.96);
          border-color: #294333;
        }

        .dark .buyer-profile .buyer-card {
          background: #14251a;
          border-color: #294333;
        }

        .dark .buyer-profile .buyer-heading {
          color: #f1f5f9;
        }

        .dark .buyer-profile .buyer-muted {
          color: #a3b6a8;
        }

        .dark .buyer-profile .buyer-input {
          background: #0d1d13;
          border-color: #34503c;
          color: #f1f5f9;
        }

        .dark .buyer-profile .buyer-input:disabled {
          background: #192c20;
          color: #aebeb2;
        }

        .dark .buyer-profile .buyer-input::placeholder {
          color: #829889;
        }

        .dark .buyer-profile .buyer-input:focus {
          background: #14251a;
          border-color: #22a052;
        }

        .dark .buyer-profile .buyer-input option {
          background: #14251a;
          color: #f1f5f9;
        }

        .dark .buyer-profile .buyer-label {
          color: #d1dcd3;
        }

        .dark .buyer-profile .buyer-back {
          border-color: #34503c;
          color: #86d6a0;
        }

        .dark .buyer-profile .buyer-back:hover {
          background: #1b3524;
        }

        .dark .buyer-profile .buyer-avatar {
          background: #1c3927;
          border-color: #294333;
          color: #a7efbd;
        }

        .dark .buyer-profile .buyer-avatar-image {
          border-color: #294333;
        }

        .dark .buyer-profile .buyer-section-icon {
          background: #1c3927;
        }

        .dark .buyer-profile .buyer-section-icon svg {
          color: #a7efbd;
        }

        .dark .buyer-profile .buyer-cancel {
          background: #192c20;
          border-color: #3b5543;
          color: #d1dcd3;
        }

        .dark .buyer-profile .buyer-cancel:hover {
          background: #203829;
        }

        .dark .buyer-profile .buyer-success {
          background: #153522;
          border-color: #28623b;
          color: #a7efbd;
        }

        .dark .buyer-profile .buyer-banner {
          border-color: #294333;
        }

        .dark .buyer-profile .buyer-member {
          color: #a3b6a8;
        }

        .dark .buyer-profile .buyer-photo-border {
          border-color: #14251a;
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
              className="buyer-back flex items-center gap-2 rounded-xl border border-green-200 px-3 py-2 text-sm font-semibold text-green-800 transition hover:bg-green-50"
            >
              <ArrowLeft size={16} />
              <span className="hidden sm:inline">{t.back}</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm font-bold uppercase tracking-widest text-green-700">
            KrushiBazar Marketplace
          </p>

          <h1 className="buyer-heading mt-2 text-3xl font-extrabold text-slate-900 md:text-4xl">
            {t.title}
          </h1>

          <p className="buyer-muted mt-2 text-slate-500">
            {t.subtitle}
          </p>
        </motion.div>

        {/* Profile Banner */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="buyer-card buyer-banner mt-8 overflow-hidden rounded-3xl border border-green-100 bg-white shadow-sm"
        >
          <div className="h-32 bg-gradient-to-r from-green-950 via-green-800 to-emerald-600 md:h-40" />

          <div className="flex flex-col justify-between gap-5 px-6 pb-6 sm:flex-row sm:items-end">
            <div className="-mt-14 flex flex-col gap-4 sm:flex-row sm:items-end">
              <div className="relative h-28 w-28 shrink-0">
                {photo ? (
                  <img
                    src={photo}
                    alt="Buyer profile"
                    className="buyer-avatar-image h-28 w-28 rounded-2xl border-4 border-white object-cover shadow-lg"
                  />
                ) : (
                  <div className="buyer-avatar flex h-28 w-28 items-center justify-center rounded-2xl border-4 border-white bg-green-100 text-4xl font-extrabold text-green-800 shadow-lg">
                    {profile.name.charAt(0).toUpperCase()}
                  </div>
                )}

                {isEditing && (
                  <label
                    className="absolute -bottom-2 -right-2 flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border-2 border-white bg-green-700 text-white shadow-lg transition hover:bg-green-800"
                    title={t.photo}
                  >
                    <Camera size={17} />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhoto}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              <div className="pb-1">
                <h2 className="buyer-heading text-2xl font-extrabold text-slate-900">
                  {profile.name || "Buyer"}
                </h2>

                <p className="buyer-member mt-1 text-sm text-slate-500">
                  {t.member}
                </p>

                <div className="mt-2 flex items-center gap-2 text-xs font-semibold text-green-700">
                  <ShieldCheck size={15} />
                  {t.verified}
                </div>
              </div>
            </div>

            {!isEditing && (
              <button
                type="button"
                onClick={() => {
                  setIsEditing(true);
                  setSuccess(false);
                }}
                className="flex items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-green-800"
              >
                <Edit3 size={17} />
                {t.edit}
              </button>
            )}
          </div>
        </motion.section>

        {/* Success Message */}
        {success && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="buyer-success mt-5 flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-semibold text-green-800"
          >
            <CheckCircle2 size={20} />
            {t.saved}
          </motion.div>
        )}

        {/* Profile Form */}
        <form onSubmit={handleSave}>
          <div className="mt-7 grid gap-6 lg:grid-cols-2">
            {/* Personal Information */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="buyer-card rounded-2xl border border-green-100 bg-white p-6 shadow-sm"
            >
              <div className="mb-6 flex items-center gap-3">
                <div className="buyer-section-icon rounded-xl bg-green-100 p-3">
                  <User className="text-green-800" size={22} />
                </div>

                <div>
                  <h2 className="buyer-heading text-lg font-bold text-slate-900">
                    {t.personal}
                  </h2>

                  <p className="buyer-muted text-xs text-slate-400">
                    Your contact details
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                {renderInput("name", t.name, t.placeholderName, User)}
                {renderInput("email", t.email, t.placeholderEmail, Mail, "email")}
                {renderInput("phone", t.phone, t.placeholderPhone, Phone, "tel")}
              </div>
            </motion.section>

            {/* Business Information */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="buyer-card rounded-2xl border border-green-100 bg-white p-6 shadow-sm"
            >
              <div className="mb-6 flex items-center gap-3">
                <div className="buyer-section-icon rounded-xl bg-amber-100 p-3">
                  <Building2 className="text-amber-800" size={22} />
                </div>

                <div>
                  <h2 className="buyer-heading text-lg font-bold text-slate-900">
                    {t.business}
                  </h2>

                  <p className="buyer-muted text-xs text-slate-400">
                    Your business details
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                {renderInput(
                  "businessName",
                  t.businessName,
                  t.placeholderBusiness,
                  Building2
                )}

                <div>
                  <label className={labelClass}>
                    <BriefcaseBusiness size={16} className="text-green-700" />
                    {t.businessType}
                  </label>

                  <select
                    value={profile.businessType}
                    onChange={(e) =>
                      updateField("businessType", e.target.value)
                    }
                    disabled={!isEditing}
                    className={inputClass}
                    required
                  >
                    <option value="">{t.selectType}</option>
                    {initialProfile.businessType && (
                      <option value={initialProfile.businessType}>
                        {language === "mr"
                          ? "घाऊक व्यापारी"
                          : language === "hi"
                            ? "थोक व्यापारी"
                            : "Wholesale Trader"}
                      </option>
                    )}
                    {t.types.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {renderInput(
                  "address",
                  t.address,
                  t.placeholderAddress,
                  MapPin
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  {renderInput("city", t.city, t.placeholderCity, MapPin)}
                  {renderInput("state", t.state, t.placeholderState, MapPin)}
                </div>

                {renderInput(
                  "pincode",
                  t.pincode,
                  t.placeholderPincode,
                  MapPin
                )}
              </div>
            </motion.section>
          </div>

          {/* Edit Actions */}
          {isEditing && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 flex flex-col justify-end gap-3 sm:flex-row"
            >
              <button
                type="button"
                onClick={handleCancel}
                className="buyer-cancel flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-50"
              >
                <X size={17} />
                {t.cancel}
              </button>

              <button
                type="submit"
                className="flex items-center justify-center gap-2 rounded-xl bg-green-700 px-7 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-green-800"
              >
                <Save size={17} />
                {t.save}
              </button>
            </motion.div>
          )}
        </form>

        {/* Notice */}
        <p className="buyer-muted mt-6 text-center text-xs leading-6 text-slate-400">
          {t.notice}
        </p>
      </main>
    </div>
  );
}
