"use client";

import { ArrowDown } from "lucide-react";
import { Language, WEDDING_DATA } from "@/data/wedding";

interface SkipIntroProps {
  lang: Language;
  onSkip: () => void;
}

export function SkipIntro({ lang, onSkip }: SkipIntroProps) {
  return (
    <button
      type="button"
      onClick={onSkip}
      className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#C4A263]/70 bg-[#FFF5DF]/90 px-4 py-2 text-xs font-medium tracking-wider text-[#59483C] uppercase shadow-sm transition-all hover:border-[#AD4548] hover:bg-[#F3E6CD] hover:text-[#AD4548] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AD4548]"
    >
      <span className={lang === "te" ? "font-telugu normal-case" : ""}>
        {WEDDING_DATA.controls.skipIntro[lang]}
      </span>
      <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
    </button>
  );
}
