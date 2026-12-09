"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Language } from "@/data/wedding";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { EnvelopeIntro } from "@/components/intro/EnvelopeIntro";
import { OpeningSequence } from "@/components/intro/OpeningSequence";
import { TempleEntrance } from "@/components/temple/TempleEntrance";
import { ScratchCard } from "@/components/invitation/ScratchCard";
import { CoupleIntroduction } from "@/components/invitation/CoupleIntroduction";
import { WeddingDetails } from "@/components/invitation/WeddingDetails";
import { ClosingSection } from "@/components/invitation/ClosingSection";
import { OrnamentalEdgeFrame } from "@/components/effects/OrnamentalEdgeFrame";

const PetalParticles = dynamic(
  () => import("@/components/effects/PetalParticles").then((m) => m.PetalParticles),
  { ssr: false }
);

export function SacredUnionExperience() {
  const [lang, setLang] = useState<Language>("en");
  const [envelopeOpened, setEnvelopeOpened] = useState(false);

  const toggleLanguage = () => {
    setLang((prev) => (prev === "en" ? "te" : "en"));
  };

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#FFF5DF] text-[#59483C]">
      {/* Delicate filigree antique-gold edge frame */}
      <OrnamentalEdgeFrame />

      {/* Delicate falling SVG flower petals (lazy-loaded client-side, reduced on mobile) */}
      <PetalParticles />

      {/* Envelope Opening Screen */}
      {!envelopeOpened ? (
        <EnvelopeIntro lang={lang} onOpened={() => setEnvelopeOpened(true)} />
      ) : null}

      {/* Persistent unobtrusive top-right language toggle */}
      <header className="pointer-events-none fixed top-3 right-3 left-3 z-[60] flex items-center justify-end gap-2 sm:top-5 sm:right-6 sm:left-6">
        <div className="pointer-events-auto flex items-center gap-2">
          <LanguageToggle lang={lang} onToggle={toggleLanguage} />
        </div>
      </header>

      <main className="relative z-20">
        {/* Scene 01 — The Auspicious Opening */}
        <OpeningSequence
          play={envelopeOpened}
          lang={lang}
          onEnterTemple={() => scrollToSection("temple-entrance")}
          onSkipIntro={() => scrollToSection("scratch-card")}
        />

        {/* Scene 02 — Grand Temple Entrance & Opening Doors (isolated wrapper for GSAP pin-spacer) */}
        <div className="relative">
          <TempleEntrance lang={lang} />
        </div>

        {/* Scene 03 — Interactive Gold Scratch Card */}
        <ScratchCard lang={lang} />

        {/* Scene 04 — Couple Introduction */}
        <CoupleIntroduction lang={lang} />

        {/* Scene 05 — Wedding Details & Live Countdown */}
        <WeddingDetails lang={lang} />

        {/* Scene 06 — Final Blessings */}
        <ClosingSection lang={lang} />
      </main>
    </div>
  );
}
