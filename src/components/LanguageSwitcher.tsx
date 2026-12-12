
import { useLanguage } from "../context/LanguageContext";

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <select
      value={language}
      onChange={(event) =>
        setLanguage(event.target.value as "en" | "mr" | "hi")
      }
      aria-label="Select language"
      className="rounded-xl border border-green-200 bg-white px-3 py-2 text-sm font-medium text-green-900 outline-none transition hover:border-green-500 focus:ring-2 focus:ring-green-500"
    >
      <option value="en">English</option>
      <option value="mr">मराठी</option>
      <option value="hi">हिन्दी</option>
    </select>
  );
}
