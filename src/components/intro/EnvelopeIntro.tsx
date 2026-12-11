"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { Language, WEDDING_DATA } from "@/data/wedding";
import { prefersReducedMotion } from "@/lib/animations";

interface EnvelopeIntroProps {
  lang: Language;
  onOpened: () => void;
}

export function EnvelopeIntro({ lang, onOpened }: EnvelopeIntroProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const flapRef = useRef<HTMLDivElement | null>(null);
  const sealRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);

    if (prefersReducedMotion()) {
      onOpened();
      return;
    }

    const tl = gsap.timeline({
      onComplete: onOpened,
    });

    if (sealRef.current) {
      tl.to(sealRef.current, {
        scale: 1.12,
        opacity: 0,
        duration: 0.45,
        ease: "power2.out",
        force3D: true,
      });
    }

    if (flapRef.current) {
      tl.to(
        flapRef.current,
        {
          rotateX: 175,
          opacity: 0.25,
          duration: 0.95,
          ease: "power2.inOut",
          force3D: true,
        },
        0.25
      );
    }

    if (cardRef.current) {
      tl.to(
        cardRef.current,
        {
          y: -84,
          scale: 1.02,
          duration: 1.05,
          ease: "power3.out",
          force3D: true,
        },
        0.75
      );
    }

    if (overlayRef.current) {
      tl.to(
        overlayRef.current,
        {
          opacity: 0,
          duration: 0.75,
          ease: "power2.inOut",
        },
        2.35
      );
    }
  };

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Envelope"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#FFF5DF] px-4 py-8 ${
        isOpening ? "pointer-events-none" : ""
      }`}
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 45%, #FFFDF8 0%, #FFF5DF 55%, #F3E6CD 100%)",
      }}
    >
      {/* Top Auspicious Header */}
      <p
        className={`mb-8 text-center text-xs tracking-[0.2em] text-[#AD4548] uppercase sm:text-sm ${
          lang === "te" ? "font-telugu tracking-normal normal-case" : "font-heading italic"
        }`}
      >
        {WEDDING_DATA.temple.sanctuaryEyebrow[lang]}
      </p>

      {/* Interactive 3D Envelope */}
      <div
        onClick={handleOpen}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleOpen();
          }
        }}
        role="button"
        tabIndex={0}
        aria-label={WEDDING_DATA.controls.openEnvelope[lang]}
        className="group relative w-full max-w-[330px] cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#AD4548] sm:max-w-[420px]"
        style={{ perspective: "1100px" }}
      >
        <div className="relative h-[220px] w-full rounded-xl shadow-[0_22px_55px_rgba(89,72,60,0.2)] sm:h-[270px]">
          {/* Envelope Back Interior */}
          <div className="absolute inset-0 rounded-xl border border-[#C4A263] bg-[#E8D4AE]" />

          {/* Inner Invitation Card Sliding Out */}
          <div
            ref={cardRef}
            className="will-change-transform absolute inset-x-4 top-3 bottom-3 z-10 flex flex-col items-center justify-center rounded-lg border-2 border-[#AD4548]/80 bg-[#FFFDF8] px-4 text-center shadow-md"
          >
            <div className="w-full rounded border border-[#C4A263]/65 px-3 py-4">
              <p
                className={`text-2xl text-[#AD4548] sm:text-3xl ${
                  lang === "te" ? "font-telugu font-semibold" : "font-calligraphy"
                }`}
              >
                {WEDDING_DATA.opening.subtitle[lang]}
              </p>
              <p className="font-couple mt-1.5 text-base tracking-wide text-[#59483C] sm:text-lg">
                {WEDDING_DATA.couple.groomName} &amp; {WEDDING_DATA.couple.brideName}
              </p>
              <p className="mt-1 text-[11px] tracking-[0.18em] text-[#59483C]/75 uppercase">
                18 December 2026
              </p>
            </div>
          </div>

          {/* Envelope Front Pocket (Left, Right, Bottom Flaps) */}
          <svg
            viewBox="0 0 420 270"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-20 h-full w-full rounded-xl"
            aria-hidden="true"
          >
            <polygon points="0,0 210,145 0,270" fill="#F3E6CD" stroke="#C4A263" strokeWidth="1" />
            <polygon points="420,0 210,145 420,270" fill="#EEDDC0" stroke="#C4A263" strokeWidth="1" />
            <polygon points="0,270 210,130 420,270" fill="#F8EED8" stroke="#C4A263" strokeWidth="1.2" />
          </svg>

          {/* Top Triangular Flap */}
          <div
            ref={flapRef}
            className="pointer-events-none will-change-transform absolute inset-x-0 top-0 z-30 h-[56%] origin-top"
            style={{ transformStyle: "preserve-3d", backfaceVisibility: "hidden" }}
          >
            <svg
              viewBox="0 0 420 152"
              preserveAspectRatio="none"
              className="h-full w-full drop-shadow-[0_6px_10px_rgba(89,72,60,0.12)]"
              aria-hidden="true"
            >
              <polygon
                points="0,0 420,0 210,150"
                fill="#FAF0DA"
                stroke="#C4A263"
                strokeWidth="1.5"
              />
              <polygon
                points="14,6 406,6 210,140"
                fill="none"
                stroke="#C4A263"
                strokeOpacity="0.45"
                strokeWidth="1"
              />
            </svg>
          </div>

          {/* Kumkum-Red Wax Seal */}
          <div
            ref={sealRef}
            className="pointer-events-none will-change-transform absolute top-[52%] left-1/2 z-40 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#E4C788] bg-[#AD4548] shadow-[0_6px_18px_rgba(173,69,72,0.45)] transition-transform duration-300 group-hover:scale-105 sm:h-20 sm:w-20"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E4C788]/70 sm:h-14 sm:w-14">
              <span className="font-couple text-sm font-semibold tracking-wider text-[#FFF5DF] sm:text-base">
                SV&amp;P
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Prompt below envelope */}
      <button
        type="button"
        onClick={handleOpen}
        className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full border border-[#C4A263] bg-[#F3E6CD]/90 px-6 py-2.5 text-xs font-medium tracking-[0.18em] text-[#59483C] uppercase shadow-sm transition-colors hover:border-[#AD4548] hover:bg-[#AD4548] hover:text-[#FFF5DF] sm:text-sm"
      >
        <span className={lang === "te" ? "font-telugu tracking-normal normal-case" : "font-heading italic"}>
          {WEDDING_DATA.controls.openEnvelope[lang]}
        </span>
      </button>
    </div>
  );
}
