"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Language } from "@/data/wedding";
import { prefersReducedMotion, registerGsapPlugins } from "@/lib/animations";
import { HangingLamps } from "./HangingLamps";
import { GaneshReveal } from "./GaneshReveal";
import {
  BotanicalLeafBackdrop,
  HeroMandalaHalo,
  RoseCorner,
} from "./HeroDecorations";
import { SkipIntro } from "@/components/ui/SkipIntro";

interface OpeningSequenceProps {
  lang: Language;
  play: boolean;
  onEnterTemple: () => void;
  onSkipIntro: () => void;
}

export function OpeningSequence({
  lang,
  play,
  onEnterTemple,
  onSkipIntro,
}: OpeningSequenceProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const [lampsLit, setLampsLit] = useState(false);

  useGSAP(
    () => {
      registerGsapPlugins();
      const root = containerRef.current;
      if (!root) return;

      const reduced = prefersReducedMotion();
      const lamps = gsap.utils.toArray<HTMLElement>("[data-lamp-item]", root);
      const ganeshArt = root.querySelector("[data-ganesh-art]");
      const ganeshGlow = root.querySelector("[data-ganesh-glow]");
      const ganeshTexts = gsap.utils.toArray<HTMLElement>("[data-ganesh-text]", root);
      const ganeshCta = root.querySelector("[data-ganesh-cta]");

      if (!play) {
        // Keep opening elements hidden until envelope finishes opening so Ganesha never reveals twice
        gsap.set([...lamps, ganeshArt, ganeshGlow, ...ganeshTexts, ganeshCta], {
          opacity: 0,
        });
        return;
      }

      if (reduced) {
        setLampsLit(true);
        gsap.set([...lamps, ganeshArt, ganeshGlow, ...ganeshTexts, ganeshCta], {
          opacity: 1,
          y: 0,
          scale: 1,
          rotation: 0,
          clearProps: "transform",
        });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // 1-4: Staggered hanging lamp descent with subtle rotation
      lamps.forEach((lamp, idx) => {
        const delay = Number(lamp.dataset.lampDelay ?? idx * 0.15);
        gsap.set(lamp, { y: -150, rotation: idx % 2 === 0 ? -3.5 : 3.5, opacity: 0 });
        tl.to(
          lamp,
          {
            y: 0,
            rotation: 0,
            opacity: 1,
            duration: 1.15,
            ease: "back.out(1.2)",
          },
          delay
        );
      });

      // 5-6: Illuminate flames & golden glow after lamps settle
      tl.call(() => setLampsLit(true), [], 0.95);

      if (ganeshGlow) {
        tl.fromTo(
          ganeshGlow,
          { opacity: 0, scale: 0.75 },
          { opacity: 1, scale: 1, duration: 1.1, ease: "power2.out" },
          1.0
        );
      }

      // 7-8: Reveal Lord Ganesha & Sri Ganeshaya Namaha
      if (ganeshArt) {
        tl.fromTo(
          ganeshArt,
          { opacity: 0, y: 18, scale: 0.94 },
          { opacity: 1, y: 0, scale: 1, duration: 1.0 },
          1.1
        );
      }

      if (ganeshTexts.length > 0) {
        tl.fromTo(
          ganeshTexts,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.75, stagger: 0.14 },
          1.45
        );
      }

      if (ganeshCta) {
        tl.fromTo(
          ganeshCta,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.7 },
          1.85
        );
      }

      // Subtle continuous gentle lamp pendulum sway (lightweight transform only)
      lamps.forEach((lamp, idx) => {
        gsap.to(lamp, {
          rotation: idx % 2 === 0 ? 1.4 : -1.4,
          duration: 3.4 + idx * 0.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 1.6 + idx * 0.2,
        });
      });
    },
    { scope: containerRef, dependencies: [play] }
  );

  return (
    <section
      ref={containerRef}
      aria-label="Auspicious Opening"
      className="relative flex min-h-[94svh] w-full flex-col items-center justify-center overflow-hidden border-b border-[#C4A263]/35 bg-[#FFF5DF]"
    >
      {/* Delicate Botanical Leaf-Vine Wallpaper */}
      <BotanicalLeafBackdrop />

      {/* Top & Bottom Ornate Mandala Crowns */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 z-0 h-56 w-56 -translate-x-1/2 opacity-50 sm:-top-36 sm:h-72 sm:w-72"
      >
        <HeroMandalaHalo className="h-full w-full" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 left-1/2 z-0 h-56 w-56 -translate-x-1/2 opacity-50 sm:-bottom-36 sm:h-72 sm:w-72"
      >
        <HeroMandalaHalo className="h-full w-full" />
      </div>

      {/* Realistic Watercolor Rose Corner Bouquets */}
      <RoseCorner
        corner="tl"
        className="absolute top-0 left-0 z-10 h-44 w-44 sm:h-64 sm:w-64 md:h-72 md:w-72"
      />
      <RoseCorner
        corner="tr"
        className="absolute top-0 right-0 z-10 h-44 w-44 sm:h-64 sm:w-64 md:h-72 md:w-72"
      />
      <RoseCorner
        corner="bl"
        className="absolute bottom-0 left-0 z-10 h-44 w-44 sm:h-64 sm:w-64 md:h-72 md:w-72"
      />
      <RoseCorner
        corner="br"
        className="absolute right-0 bottom-0 z-10 h-44 w-44 sm:h-64 sm:w-64 md:h-72 md:w-72"
      />

      <HangingLamps lit={lampsLit} />

      <GaneshReveal lang={lang} onEnter={onEnterTemple} />

      <div className="relative z-20 pb-6">
        <SkipIntro lang={lang} onSkip={onSkipIntro} />
      </div>
    </section>
  );
}
