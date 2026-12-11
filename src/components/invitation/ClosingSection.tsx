"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Language, WEDDING_DATA } from "@/data/wedding";
import { prefersReducedMotion, registerGsapPlugins } from "@/lib/animations";
import { LotusDivider } from "@/components/effects/LotusDivider";

interface ClosingSectionProps {
  lang: Language;
}

function GlowingDiya({ delay = 0 }: { delay?: number }) {
  return (
    <svg
      viewBox="0 0 64 56"
      className="h-10 w-11 drop-shadow-[0_0_12px_rgba(245,194,107,0.85)] sm:h-12 sm:w-14"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`diyaHalo-${delay}`} cx="50%" cy="40%" r="50%">
          <stop offset="0%" stopColor="#FFE9A3" stopOpacity="0.95" />
          <stop offset="60%" stopColor="#E89E3C" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#E89E3C" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="22" r="22" fill={`url(#diyaHalo-${delay})`} />

      <g
        className="animate-flame"
        style={{
          animationDelay: `${delay}s`,
          transformOrigin: "32px 30px",
        }}
      >
        <path
          d="M32 9 C37 17 38 25 32 31 C26 25 27 17 32 9 Z"
          fill="#E89E3C"
        />
        <path
          d="M32 14 C35 19 35.5 25 32 30 C28.5 25 29 19 32 14 Z"
          fill="#FFF4B8"
        />
      </g>

      <path
        d="M12 33 C18 36 25 35 32 35 C39 35 46 36 52 33 C47 44 39 48 32 48 C25 48 17 44 12 33 Z"
        fill="#C4A263"
        stroke="#6F5328"
        strokeWidth="1.2"
      />
      <ellipse
        cx="32"
        cy="34"
        rx="16"
        ry="3"
        fill="#8E5B32"
        stroke="#6F5328"
        strokeWidth="0.9"
      />
    </svg>
  );
}

export function ClosingSection({ lang }: ClosingSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      const root = sectionRef.current;
      if (!root || prefersReducedMotion()) return;

      const items = gsap.utils.toArray<HTMLElement>("[data-closing-reveal]", root);
      gsap.fromTo(
        items,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: root,
            start: "top 80%",
            once: true,
          },
        }
      );

      return () => {
        ScrollTrigger.getAll().forEach((st) => {
          if (st.trigger === root) st.kill();
        });
      };
    },
    { scope: sectionRef }
  );

  return (
    <footer
      id="final-blessings"
      ref={sectionRef}
      aria-label="Final Blessings"
      className="relative overflow-hidden bg-[#FFF5DF] px-4 pt-28 pb-16 text-center sm:pt-36 sm:pb-24"
    >
      {/* Crisp, High-Definition Night Temple & Diya Lights Backdrop with Seamless Top Feather */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 14%, rgba(0,0,0,1) 34%, rgba(0,0,0,1) 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 14%, rgba(0,0,0,1) 34%, rgba(0,0,0,1) 100%)",
        }}
      >
        <Image
          src="/assets/temple/night-temple-diyas.jpg"
          alt="South Indian Dravidian temple illuminated by clay diyas at night"
          fill
          unoptimized
          sizes="100vw"
          className="object-cover object-bottom"
        />
        {/* Subtle bottom warmth only to anchor the flickering diyas */}
        <div
          className="absolute inset-x-0 bottom-0 h-28"
          style={{
            background:
              "linear-gradient(to top, rgba(28,19,15,0.65) 0%, rgba(28,19,15,0) 100%)",
          }}
        />
      </div>

      {/* Clean Solid-Ivory Blessing Sanctuary Plaque */}
      <div className="relative z-10 mx-auto max-w-lg rounded-3xl border-2 border-[#C4A263] bg-[#FFF5DF] px-6 py-9 shadow-[0_24px_60px_rgba(20,12,8,0.48)] sm:px-10 sm:py-11">
        {/* Delicate Ganesha & Lotus Emblem */}
        <div
          data-closing-reveal
          className="relative mx-auto mb-3 h-24 w-24 overflow-hidden rounded-full sm:h-28 sm:w-28"
          style={{
            maskImage:
              "radial-gradient(circle, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 98%)",
            WebkitMaskImage:
              "radial-gradient(circle, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 98%)",
          }}
        >
          <Image
            src="/assets/ganesha/lord-ganesha.jpg"
            alt="Lord Ganesha blessing emblem"
            fill
            sizes="112px"
            className="object-contain mix-blend-multiply"
          />
        </div>

        <p
          data-closing-reveal
          className={`text-base leading-relaxed text-[#59483C] sm:text-lg ${
            lang === "te" ? "font-telugu" : "font-heading italic"
          }`}
        >
          &ldquo;{WEDDING_DATA.closing.message[lang]}&rdquo;
        </p>

        <LotusDivider className="my-5" />

        <p
          data-closing-reveal
          className={`text-4xl text-[#AD4548] sm:text-5xl ${
            lang === "te" ? "font-telugu font-semibold" : "font-calligraphy"
          }`}
        >
          {WEDDING_DATA.greetings.closingBlessing[lang]}
        </p>

        <p
          data-closing-reveal
          className={`mt-4 text-sm text-[#59483C]/90 sm:text-base ${
            lang === "te" ? "font-telugu" : "font-heading italic"
          }`}
        >
          {WEDDING_DATA.closing.complimentsLabel[lang]}{" "}
          <span className="font-semibold not-italic text-[#59483C]">
            {WEDDING_DATA.closing.complimentsFrom}
          </span>
        </p>

        <p
          data-closing-reveal
          className="font-couple mt-5 text-sm tracking-widest text-[#AD4548] uppercase"
        >
          {WEDDING_DATA.couple.groomName} &amp; {WEDDING_DATA.couple.brideName} • 18.12.2026
        </p>
      </div>

      {/* Row of Flickering Evening Diyas at the Temple Steps */}
      <div
        aria-hidden="true"
        className="relative z-10 mx-auto mt-12 flex max-w-md items-end justify-center gap-4 sm:gap-8"
      >
        <GlowingDiya delay={0.1} />
        <GlowingDiya delay={0.5} />
        <GlowingDiya delay={0.25} />
        <GlowingDiya delay={0.7} />
        <GlowingDiya delay={0.4} />
      </div>
    </footer>
  );
}
