"use client";

import Image from "next/image";
import { Language, WEDDING_DATA } from "@/data/wedding";
import { HeroMandalaHalo } from "./HeroDecorations";

interface GaneshRevealProps {
  lang: Language;
  onEnter: () => void;
}

export function GaneshReveal({ lang, onEnter }: GaneshRevealProps) {
  return (
    <div className="relative z-20 flex flex-col items-center px-4 pt-24 pb-8 text-center sm:pt-32">
      {/* Delicate golden aura behind Lord Ganesha */}
      <div
        data-ganesh-glow
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 sm:h-96 sm:w-96"
        style={{
          background:
            "radial-gradient(circle, rgba(196,162,99,0.34) 0%, rgba(216,185,140,0.16) 45%, rgba(255,245,223,0) 75%)",
        }}
      />

      {/* Auspicious top row */}
      <div
        data-ganesh-text
        className={`mb-3 flex flex-wrap items-center justify-center gap-5 text-sm font-medium text-[#AD4548] sm:gap-10 sm:text-base ${
          lang === "te" ? "font-telugu" : "font-heading italic"
        }`}
      >
        {WEDDING_DATA.greetings.auspiciousRow[lang].map((phrase) => (
          <span key={phrase}>{phrase}</span>
        ))}
      </div>

      {/* Lord Ganesha Illustration inside Gold Mandala Halo */}
      <div className="relative mx-auto my-2 flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80">
        <HeroMandalaHalo className="pointer-events-none absolute inset-0 h-full w-full opacity-45" />
        <div
          data-ganesh-art
          className="will-change-transform relative h-52 w-52 overflow-hidden rounded-full sm:h-64 sm:w-64"
          style={{
            maskImage:
              "radial-gradient(circle, rgba(0,0,0,1) 52%, rgba(0,0,0,0) 92%)",
            WebkitMaskImage:
              "radial-gradient(circle, rgba(0,0,0,1) 52%, rgba(0,0,0,0) 92%)",
          }}
        >
          <Image
            src="/assets/ganesha/lord-ganesha.jpg"
            alt="Traditional South Indian ceremonial illustration of Lord Ganesha"
            fill
            priority
            loading="eager"
            sizes="(max-width: 640px) 208px, 256px"
            className="object-contain mix-blend-multiply"
          />
        </div>
      </div>

      {/* Opening Ceremonial Greeting */}
      <h1
        data-ganesh-text
        className={`mt-4 text-4xl text-[#AD4548] sm:text-5xl md:text-6xl ${
          lang === "te" ? "font-telugu font-semibold" : "font-calligraphy"
        }`}
      >
        {WEDDING_DATA.greetings.ganesha[lang]}
      </h1>

      <p
        data-ganesh-text
        className={`mt-3 max-w-md text-sm text-[#59483C]/90 sm:text-base ${
          lang === "te" ? "font-telugu" : ""
        }`}
      >
        {WEDDING_DATA.opening.prompt[lang]}
      </p>

      {/* Subtle Invitation to Enter */}
      <div data-ganesh-cta className="mt-7">
        <button
          type="button"
          onClick={onEnter}
          className="group inline-flex min-h-11 items-center gap-3 rounded-full border border-[#C4A263] bg-[#F3E6CD]/95 px-7 py-3 text-sm font-medium tracking-wide text-[#59483C] shadow-[0_8px_24px_rgba(173,69,72,0.12)] transition-all hover:border-[#AD4548] hover:bg-[#AD4548] hover:text-[#FFF5DF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AD4548]"
        >
          <span className={lang === "te" ? "font-telugu" : "font-heading tracking-wider"}>
            {WEDDING_DATA.controls.enterTemple[lang]}
          </span>
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-300 group-hover:translate-y-0.5"
          >
            ↓
          </span>
        </button>
      </div>
    </div>
  );
}
