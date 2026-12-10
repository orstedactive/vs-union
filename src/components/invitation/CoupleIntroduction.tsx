"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Language, WEDDING_DATA } from "@/data/wedding";
import { prefersReducedMotion, registerGsapPlugins } from "@/lib/animations";
import { LotusDivider } from "@/components/effects/LotusDivider";

interface CoupleIntroductionProps {
  lang: Language;
}

function ScrollRoller({ position }: { position: "top" | "bottom" }) {
  return (
    <div
      aria-hidden="true"
      className={`relative z-20 -mx-3 flex items-center justify-center sm:-mx-7 ${
        position === "top" ? "-mb-2" : "-mt-2"
      }`}
    >
      {/* Left Gold Finial */}
      <div
        className="h-4 w-7 shrink-0 rounded-l-full border border-[#8E6B3E] shadow-sm sm:h-5 sm:w-10"
        style={{
          background:
            "linear-gradient(180deg, #F6E3AC 0%, #C4A263 55%, #8E6B3E 100%)",
        }}
      />
      {/* Left Gold Collar */}
      <div
        className="h-10 w-4 shrink-0 rounded-sm border border-[#8E6B3E] shadow-md sm:h-12 sm:w-5"
        style={{
          background:
            "linear-gradient(180deg, #F7E7B4 0%, #C4A263 50%, #7F5E32 100%)",
        }}
      />
      {/* Ivory Parchment Cylinder */}
      <div
        className="h-8 flex-1 border-y border-[#B89352]/70 shadow-[0_6px_16px_rgba(89,72,60,0.22)] sm:h-10"
        style={{
          background:
            "linear-gradient(180deg, #DFC79C 0%, #FFFDF8 36%, #F3E4C6 72%, #C9A96E 100%)",
        }}
      />
      {/* Right Gold Collar */}
      <div
        className="h-10 w-4 shrink-0 rounded-sm border border-[#8E6B3E] shadow-md sm:h-12 sm:w-5"
        style={{
          background:
            "linear-gradient(180deg, #F7E7B4 0%, #C4A263 50%, #7F5E32 100%)",
        }}
      />
      {/* Right Gold Finial */}
      <div
        className="h-4 w-7 shrink-0 rounded-r-full border border-[#8E6B3E] shadow-sm sm:h-5 sm:w-10"
        style={{
          background:
            "linear-gradient(180deg, #F6E3AC 0%, #C4A263 55%, #8E6B3E 100%)",
        }}
      />
    </div>
  );
}

function ScrollFloralCluster({
  corner,
  className = "",
}: {
  corner: "tl" | "br";
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none ${
        corner === "br" ? "-scale-x-100 -scale-y-100" : ""
      } ${className}`}
      style={{
        maskImage:
          "radial-gradient(circle at 20% 20%, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 46%, rgba(0,0,0,0) 74%)",
        WebkitMaskImage:
          "radial-gradient(circle at 20% 20%, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 46%, rgba(0,0,0,0) 74%)",
      }}
    >
      <Image
        src="/assets/botanical/rose-corner.jpg"
        alt=""
        fill
        unoptimized
        sizes="192px"
        className="object-contain mix-blend-multiply"
      />
    </div>
  );
}

export function CoupleIntroduction({ lang }: CoupleIntroductionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      const root = sectionRef.current;
      if (!root || prefersReducedMotion()) return;

      const bg = root.querySelector("[data-landscape-bg]");
      const scrollBody = root.querySelector("[data-scroll-body]");
      const items = gsap.utils.toArray<HTMLElement>("[data-intro-reveal]", root);

      if (bg) {
        gsap.fromTo(
          bg,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      if (scrollBody) {
        gsap.fromTo(
          scrollBody,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: root,
              start: "top 75%",
              once: true,
            },
          }
        );
      }

      gsap.fromTo(
        items,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: root,
            start: "top 70%",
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

  const c = WEDDING_DATA.couple;

  return (
    <section
      id="couple-introduction"
      ref={sectionRef}
      aria-label="Couple Introduction"
      className="relative overflow-hidden border-b border-[#C4A263]/45 bg-[#F3E6CD] px-4 py-20 sm:py-28"
    >
      {/* Dreamy Golden-Hour Temple & Lotus Pond Landscape Backdrop */}
      <div
        data-landscape-bg
        className="pointer-events-none absolute -inset-y-12 inset-x-0 z-0"
      >
        <Image
          src="/assets/temple/sacred-landscape.jpg"
          alt="Golden-hour South Indian temple and lotus pond landscape"
          fill
          unoptimized
          sizes="100vw"
          className="object-cover object-center contrast-[1.04] saturate-[1.08]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,245,223,0.95) 0%, rgba(255,245,223,0.12) 18%, rgba(255,245,223,0.08) 82%, rgba(243,230,205,0.96) 100%)",
          }}
        />
      </div>

      {/* Royal Parchment Scroll */}
      <div
        data-scroll-body
        className="relative z-10 mx-auto max-w-2xl px-2 sm:px-6"
      >
        <ScrollRoller position="top" />

        {/* Parchment Sheet */}
        <div
          className="relative overflow-hidden border-x border-[#C4A263]/70 px-6 pt-12 pb-14 text-center shadow-[0_24px_60px_rgba(89,72,60,0.24)] sm:px-14 sm:pt-14 sm:pb-16"
          style={{
            background:
              "linear-gradient(180deg, #E8D2AA 0%, #FFF7E7 9%, #FFFDF8 50%, #FFF6E2 91%, #E5CCA0 100%)",
          }}
        >
          {/* Top-Left Watercolor Rose Cluster (kept cleanly inside parchment sheet) */}
          <ScrollFloralCluster
            corner="tl"
            className="absolute top-0 left-0 z-10 h-32 w-32 sm:h-44 sm:w-44"
          />

          {/* Bottom-Right Watercolor Rose Cluster (kept cleanly inside parchment sheet) */}
          <ScrollFloralCluster
            corner="br"
            className="absolute right-0 bottom-0 z-10 h-32 w-32 sm:h-44 sm:w-44"
          />

          {/* Top Scroll Flourish */}
          <svg
            viewBox="0 0 220 20"
            className="mx-auto mb-3 h-4 w-44 text-[#59483C]/65"
            fill="none"
            aria-hidden="true"
          >
            <path d="M10 10 H85 M135 10 H210" stroke="currentColor" strokeWidth="1" />
            <path d="M92 10 Q110 2 128 10 Q110 18 92 10 Z" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="110" cy="10" r="2.2" fill="#AD4548" />
          </svg>

          {/* Auspicious Trio */}
          <div
            data-intro-reveal
            className={`flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-[#AD4548] sm:gap-10 sm:text-sm ${
              lang === "te" ? "font-telugu" : "font-heading italic"
            }`}
          >
            {WEDDING_DATA.greetings.auspiciousRow[lang].map((phrase) => (
              <span key={phrase}>{phrase}</span>
            ))}
          </div>

          {/* Main Heading — Calligraphic Script */}
          <h2
            data-intro-reveal
            className={`mt-5 text-4xl text-[#AD4548] sm:text-5xl md:text-6xl ${
              lang === "te" ? "font-telugu font-semibold" : "font-calligraphy leading-tight"
            }`}
          >
            {c.sectionHeading[lang]}
          </h2>

          <LotusDivider className="my-5" />

          {/* Blessings & Host Parents */}
          <div
            data-intro-reveal
            className={`space-y-2 text-sm text-[#59483C]/95 sm:text-base ${
              lang === "te" ? "font-telugu" : "font-heading"
            }`}
          >
            <p className={lang === "te" ? "" : "italic"}>
              {c.grandparentsBlessingsLead[lang]}{" "}
              <span className="font-semibold text-[#AD4548]">{c.grandparentsNames}</span>
            </p>
            <p
              className={`pt-1.5 text-lg font-bold text-[#AD4548] sm:text-xl ${
                lang === "te" ? "" : "italic"
              }`}
            >
              {c.parentsHostNames}
            </p>
            <p className={`mx-auto max-w-md pt-1 leading-relaxed ${lang === "te" ? "" : "italic"}`}>
              {c.invitationLead[lang]}
            </p>
          </div>

          {/* Groom & Bride — Prominent Times New Roman */}
          <div data-intro-reveal className="my-8 space-y-3">
            <p className="text-[11px] tracking-[0.25em] text-[#59483C]/70 uppercase">
              {c.groomLabel[lang]}
            </p>
            <div>
              <span className="mr-2 text-sm font-medium text-[#AD4548] sm:text-base">
                {c.groomHonorific}
              </span>
              <span className="font-couple text-4xl tracking-wide text-[#AD4548] sm:text-5xl md:text-6xl">
                {c.groomName}
              </span>
            </div>

            <div className="my-3 flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-[#C4A263]/65" />
              <span
                className={`text-sm text-[#59483C]/80 ${
                  lang === "te" ? "font-telugu" : "italic"
                }`}
              >
                {c.withWord[lang]}
              </span>
              <span className="h-px w-10 bg-[#C4A263]/65" />
            </div>

            <p className="text-[11px] tracking-[0.25em] text-[#59483C]/70 uppercase">
              {c.brideLabel[lang]}
            </p>
            <div>
              <span className="mr-2 text-sm font-medium text-[#AD4548] sm:text-base">
                {c.brideHonorific}
              </span>
              <span className="font-couple text-4xl tracking-wide text-[#AD4548] sm:text-5xl md:text-6xl">
                {c.brideScrollName}
              </span>
            </div>
          </div>

          {/* Bride's Parents */}
          <div
            data-intro-reveal
            className={`space-y-1 text-sm text-[#59483C]/95 sm:text-base ${
              lang === "te" ? "font-telugu" : "font-heading"
            }`}
          >
            <p className={lang === "te" ? "" : "italic"}>
              {c.brideParentsLead[lang]}{" "}
              <span className="font-semibold not-italic text-[#59483C]">
                {c.brideParentsNames}
              </span>
            </p>
            <p className="text-[#59483C]/85">{c.brideHometown}</p>
          </div>

          {/* Kumkum-Red Wax Seal (bottom-left like inspiration scroll) */}
          <div
            data-intro-reveal
            className="mt-8 flex items-center justify-between px-2 sm:px-6"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#E4C788] bg-[#AD4548] shadow-[0_6px_16px_rgba(173,69,72,0.4)] sm:h-16 sm:w-16">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E4C788]/75 sm:h-12 sm:w-12">
                <span className="font-couple text-xs font-semibold tracking-wider text-[#FFF5DF] sm:text-sm">
                  SV&amp;P
                </span>
              </div>
            </div>

            <div className="text-right text-xs text-[#59483C]/80 sm:text-sm">
              <p className="font-heading font-semibold italic text-[#AD4548]">
                {WEDDING_DATA.temple.sanctuaryDate[lang]}
              </p>
              <p>{WEDDING_DATA.ceremony.venue.name}</p>
            </div>
          </div>

          {/* Bottom Scroll Flourish */}
          <svg
            viewBox="0 0 220 20"
            className="mx-auto mt-5 h-4 w-44 text-[#59483C]/65"
            fill="none"
            aria-hidden="true"
          >
            <path d="M10 10 H85 M135 10 H210" stroke="currentColor" strokeWidth="1" />
            <path d="M92 10 Q110 2 128 10 Q110 18 92 10 Z" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="110" cy="10" r="2.2" fill="#AD4548" />
          </svg>
        </div>

        <ScrollRoller position="bottom" />
      </div>
    </section>
  );
}
