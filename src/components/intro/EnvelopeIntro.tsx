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
  const envelopeRef = useRef<HTMLDivElement | null>(null);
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
        scale: 1.15,
        opacity: 0,
        duration: 0.35,
        ease: "power2.out",
      });
    }

    if (flapRef.current) {
      tl.to(
        flapRef.current,
        {
          rotateX: 180,
          duration: 0.7,
          ease: "power2.inOut",
          onComplete: () => {
            if (flapRef.current) {
              flapRef.current.style.zIndex = "5";
            }
          },
        },
        0.15
      );
    }

    if (cardRef.current) {
      tl.to(
        cardRef.current,
        {
          y: -105,
          duration: 0.75,
          ease: "power3.out",
        },
        0.5
      );
    }

    if (overlayRef.current) {
      tl.to(
        overlayRef.current,
        {
          opacity: 0,
          duration: 0.55,
          ease: "power2.inOut",
        },
        1.15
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
        className={`mb-6 text-center text-xs tracking-[0.22em] text-[#AD4548] uppercase sm:text-sm ${
          lang === "te" ? "font-telugu tracking-normal normal-case" : "font-heading italic"
        }`}
      >
        {WEDDING_DATA.temple.sanctuaryEyebrow[lang]}
      </p>

      {/* Interactive 3D Envelope */}
      <div
        ref={envelopeRef}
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
        className="group relative w-full max-w-[340px] cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#AD4548] sm:max-w-[420px]"
        style={{ perspective: "1200px" }}
      >
        <div className="relative h-[230px] w-full rounded-xl shadow-[0_24px_60px_rgba(89,72,60,0.22)] sm:h-[275px]">
          {/* Envelope Back Interior */}
          <div className="absolute inset-0 rounded-xl border border-[#C4A263] bg-[#EBD9B7]" />

          {/* Inner Invitation Card Sliding Out */}
          <div
            ref={cardRef}
            className="absolute inset-x-4 top-4 bottom-4 z-10 flex flex-col items-center justify-center rounded-lg border-2 border-[#AD4548]/75 bg-[#FFFDF8] px-4 text-center shadow-md"
          >
            <div className="w-full rounded border border-[#C4A263]/60 px-3 py-4">
              <p
                className={`text-2xl text-[#AD4548] sm:text-3xl ${
                  lang === "te" ? "font-telugu font-semibold" : "font-calligraphy"
                }`}
              >
                {WEDDING_DATA.opening.subtitle[lang]}
              </p>
              <p className="font-couple mt-1.5 text-base tracking-wide text-[#59483C] sm:text-lg">
                {WEDDING_DATA.couple.groomName} &amp; Pavitra
              </p>
              <p className="mt-1 text-[11px] tracking-[0.18em] text-[#59483C]/75 uppercase">
                18 December 2026
              </p>
            </div>
          </div>

          {/* Envelope Front Pocket (Left, Right, Bottom Flaps) */}
          <svg
            viewBox="0 0 420 275"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-20 h-full w-full rounded-xl"
            aria-hidden="true"
          >
            {/* Left Fold */}
            <polygon points="0,0 210,148 0,275" fill="#F3E6CD" stroke="#C4A263" strokeWidth="1" />
            {/* Right Fold */}
            <polygon points="420,0 210,148 420,275" fill="#F0DFBF" stroke="#C4A263" strokeWidth="1" />
            {/* Bottom Fold */}
            <polygon points="0,275 210,132 420,275" fill="#F8EED8" stroke="#C4A263" strokeWidth="1.2" />
          </svg>

          {/* Top Triangular Flap (rotates open on click) */}
          <div
            ref={flapRef}
            className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[56%] origin-top"
            style={{ transformStyle: "preserve-3d" }}
          >
            <svg
              viewBox="0 0 420 155"
              preserveAspectRatio="none"
              className="h-full w-full drop-shadow-[0_6px_10px_rgba(89,72,60,0.12)]"
              aria-hidden="true"
            >
              <polygon
                points="0,0 420,0 210,152"
                fill="#FAF0DA"
                stroke="#C4A263"
                strokeWidth="1.5"
              />
              <polygon
                points="14,6 406,6 210,142"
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
            className="pointer-events-none absolute top-[52%] left-1/2 z-40 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#E4C788] bg-[#AD4548] shadow-[0_6px_18px_rgba(173,69,72,0.45)] transition-transform duration-300 group-hover:scale-105 sm:h-20 sm:w-20"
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
