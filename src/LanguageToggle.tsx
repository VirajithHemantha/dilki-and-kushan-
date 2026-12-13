import { useId } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import type { Lang } from "./i18n";

const OPTIONS: { lang: Lang; label: string }[] = [
  { lang: "si", label: "සිංහල" },
  { lang: "en", label: "English" },
];

/** Pill switch: a green thumb with a tiny heart slides to the chosen language. */
export default function LanguageToggle({ lang, onChange }: { lang: Lang; onChange: (lang: Lang) => void }) {
  const thumbId = useId();

  return (
    <div
      role="group"
      aria-label="Language / භාෂාව"
      className="lang-toggle inline-flex p-1 rounded-full bg-white/95 backdrop-blur-md border border-gold-300 shadow-[0_10px_25px_-10px_rgba(29,68,48,0.35)]"
    >
      {OPTIONS.map((option) => {
        const active = option.lang === lang;
        return (
          <button
            key={option.lang}
            type="button"
            lang={option.lang}
            aria-pressed={active}
            onClick={() => onChange(option.lang)}
            className={`relative h-9 min-w-[4.5rem] px-3 rounded-full text-[13px] font-semibold cursor-pointer transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 ${
              active ? "text-white" : "text-theme-700 hover:text-gold-600"
            }`}
          >
            {active && (
              <motion.span
                layoutId={thumbId}
                transition={{ type: "spring", stiffness: 420, damping: 30 }}
                className="absolute inset-0 rounded-full bg-gradient-to-br from-theme-600 to-theme-800"
              >
                <motion.span
                  key={lang}
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 12 }}
                  transition={{ delay: 0.15, type: "spring", stiffness: 400, damping: 12 }}
                  className="absolute -top-1.5 -right-0.5 grid place-items-center w-4 h-4 rounded-full bg-white shadow"
                >
                  <Heart className="w-2.5 h-2.5 fill-gold-400 text-gold-400" aria-hidden="true" />
                </motion.span>
              </motion.span>
            )}
            <span className="relative">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
