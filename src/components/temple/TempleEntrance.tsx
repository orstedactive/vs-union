"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Language, WEDDING_DATA } from "@/data/wedding";
import { prefersReducedMotion, registerGsapPlugins } from "@/lib/animations";
import { TempleDoors } from "./TempleDoors";
import { JasmineToran } from "./JasmineToran";
import { BananaPlantDecor } from "./BananaPlantDecor";
import { HangingLamps } from "@/components/intro/HangingLamps";

interface TempleEntranceProps {
  lang: Language;
}

export function TempleEntrance({ lang }: TempleEntranceProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      const root = sectionRef.current;
      if (!root) return;

      const reduced = prefersReducedMotion();
      const bg = root.querySelector("[data-temple-bg]");
      const leftDoor = root.querySelector('[data-temple-door="left"]');
      const rightDoor = root.querySelector('[data-temple-door="right"]');
      const sanctuary = root.querySelector("[data-sanctuary-inner]");

      if (reduced) {
        if (leftDoor) gsap.set(leftDoor, { xPercent: -94 });
        if (rightDoor) gsap.set(rightDoor, { xPercent: 94 });
        return;
      }

      const isMobile = window.innerWidth < 768;

      // Pinned ScrollTrigger: as user scrolls, camera glides forward & temple doors part open
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: isMobile ? "+=80%" : "+=105%",
          pin: true,
          scrub: 0.45,
          anticipatePin: 1,
          fastScrollEnd: true,
        },
      });

      if (bg) {
        tl.fromTo(bg, { scale: 1 }, { scale: 1.05, ease: "none", force3D: true }, 0);
      }
      if (leftDoor) {
        tl.fromTo(
          leftDoor,
          { xPercent: 0 },
          { xPercent: -96, ease: "power2.inOut", force3D: true },
          0.08
        );
      }
      if (rightDoor) {
        tl.fromTo(
          rightDoor,
          { xPercent: 0 },
          { xPercent: 96, ease: "power2.inOut", force3D: true },
          0.08
        );
      }
      if (sanctuary) {
        tl.fromTo(
          sanctuary,
          { scale: 0.96, opacity: 0.7 },
          { scale: 1, opacity: 1, ease: "power2.out", force3D: true },
          0.2
        );
      }

      ScrollTrigger.refresh();

      return () => {
        ScrollTrigger.getAll().forEach((st) => {
          if (st.trigger === root) st.kill();
        });
      };
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="temple-entrance"
      ref={sectionRef}
      aria-label="Grand Temple Entrance"
      className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden border-b border-[#C4A263]/45 bg-[#F3E6CD] py-14 sm:py-16"
    >
      {/* Background: Wide Dravidian Temple Entrance */}
      <div data-temple-bg className="will-change-transform absolute inset-0 z-0 opacity-60 sm:opacity-70">
        <Image
          src="/assets/temple/temple-entrance.jpg"
          alt="South Indian Dravidian temple entrance decorated for a wedding"
          fill
          unoptimized
          sizes="100vw"
          className="object-cover object-center contrast-[1.03]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,245,223,0.92) 0%, rgba(243,230,205,0.4) 45%, rgba(255,245,223,0.94) 100%)",
          }}
        />
      </div>

      {/* Top Jasmine & Mango-Leaf Toran */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 mx-auto max-w-5xl">
        <JasmineToran className="h-auto w-full" />
      </div>

      {/* Foreground Hanging Brass Lamps */}
      <HangingLamps lit compact />

      {/* Central Doorway & Flanking Banana Plants */}
      <div className="relative z-20 mx-auto flex w-full max-w-4xl flex-col items-center px-4 pt-12 sm:pt-16">
        <h2
          className={`mb-2 text-center text-4xl text-[#AD4548] sm:text-5xl ${
            lang === "te" ? "font-telugu font-semibold" : "font-calligraphy"
          }`}
        >
          {WEDDING_DATA.opening.subtitle[lang]}
        </h2>

        <p
          className={`mb-6 text-center text-xs tracking-wider text-[#59483C]/80 uppercase sm:text-sm ${
            lang === "te" ? "font-telugu tracking-normal normal-case" : ""
          }`}
        >
          {WEDDING_DATA.opening.scrollCue[lang]}
        </p>

        <div className="relative flex w-full items-end justify-center gap-2 sm:gap-6">
          <div className="hidden w-24 shrink-0 sm:block md:w-32">
            <BananaPlantDecor side="left" className="h-auto w-full" />
          </div>

          <TempleDoors lang={lang} />

          <div className="hidden w-24 shrink-0 sm:block md:w-32">
            <BananaPlantDecor side="right" className="h-auto w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
