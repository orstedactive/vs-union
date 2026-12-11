"use client";

import Image from "next/image";
import { Language, WEDDING_DATA } from "@/data/wedding";

interface TempleDoorsProps {
  lang: Language;
}

export function TempleDoors({ lang }: TempleDoorsProps) {
  return (
    <div className="pointer-events-none relative mx-auto flex h-[360px] w-full max-w-[310px] overflow-hidden rounded-t-3xl border-[5px] border-[#8E6B3E] bg-[#FFF5DF] shadow-[0_24px_60px_rgba(89,72,60,0.3)] sm:h-[450px] sm:max-w-[390px]">
      {/* Bright warm invitation sanctuary revealed behind the doors */}
      <div
        data-sanctuary-inner
        className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, #FFFDF7 0%, #FFF5DF 58%, #F3E6CD 100%)",
        }}
      >
        <span
          className={`text-[11px] tracking-[0.18em] text-[#AD4548] uppercase ${
            lang === "te" ? "font-telugu tracking-normal normal-case text-xs" : "font-heading"
          }`}
        >
          {WEDDING_DATA.temple.sanctuaryEyebrow[lang]}
        </span>

        <div className="gold-shimmer-line my-3 h-px w-28" />

        <p
          className={`text-xl text-[#AD4548] sm:text-2xl ${
            lang === "te" ? "font-telugu font-semibold" : "font-heading"
          }`}
        >
          {WEDDING_DATA.temple.sanctuaryTitle[lang]}
        </p>

        <p className="font-couple mt-4 text-2xl tracking-wide text-[#59483C] sm:text-3xl">
          {WEDDING_DATA.couple.groomName} &amp; {WEDDING_DATA.couple.brideName}
        </p>

        <p
          className={`mt-2 text-xs tracking-[0.2em] text-[#59483C]/80 uppercase ${
            lang === "te" ? "font-telugu tracking-normal normal-case text-sm" : ""
          }`}
        >
          {WEDDING_DATA.temple.sanctuaryDate[lang]}
        </p>
      </div>

      {/* Left Door */}
      <div
        data-temple-door="left"
        className="relative z-10 h-full w-1/2 overflow-hidden border-r border-[#59483C]/65 will-change-transform"
      >
        <Image
          src="/assets/temple/temple-door-panel.jpg"
          alt="Left carved wooden temple door"
          fill
          sizes="200px"
          className="object-cover"
        />
      </div>

      {/* Right Door */}
      <div
        data-temple-door="right"
        className="relative z-10 h-full w-1/2 overflow-hidden border-l border-[#59483C]/65 will-change-transform"
      >
        <Image
          src="/assets/temple/temple-door-panel.jpg"
          alt="Right carved wooden temple door"
          fill
          sizes="200px"
          className="-scale-x-100 object-cover"
        />
      </div>
    </div>
  );
}
