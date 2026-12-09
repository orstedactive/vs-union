"use client";

import { Languages } from "lucide-react";
import { Language, WEDDING_DATA } from "@/data/wedding";

interface LanguageToggleProps {
  lang: Language;
  onToggle: () => void;
}

export function LanguageToggle({ lang, onToggle }: LanguageToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={
        lang === "en" ? "Switch language to Telugu" : "Switch language to English"
      }
      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#C4A263]/60 bg-[#FFF5DF]/92 px-3.5 py-2 text-xs font-medium tracking-wide text-[#59483C] shadow-sm backdrop-blur-sm transition-colors hover:border-[#AD4548] hover:text-[#AD4548] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AD4548] sm:text-sm"
    >
      <Languages className="h-4 w-4 text-[#AD4548]" aria-hidden="true" />
      <span className={lang === "en" ? "font-telugu" : ""}>
        {WEDDING_DATA.controls.languageLabel[lang]}
      </span>
    </button>
  );
}
