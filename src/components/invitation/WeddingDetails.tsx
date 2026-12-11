"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Calendar, Clock, MapPin, Utensils } from "lucide-react";
import { Language, WEDDING_DATA } from "@/data/wedding";
import { prefersReducedMotion, registerGsapPlugins } from "@/lib/animations";
import { LotusDivider } from "@/components/effects/LotusDivider";
import { Countdown } from "@/components/ui/Countdown";
import { BotanicalLeafBackdrop, RoseCorner } from "@/components/intro/HeroDecorations";

interface WeddingDetailsProps {
  lang: Language;
}

export function WeddingDetails({ lang }: WeddingDetailsProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      const root = sectionRef.current;
      if (!root || prefersReducedMotion()) return;

      const cards = gsap.utils.toArray<HTMLElement>("[data-detail-card]", root);
      gsap.fromTo(
        cards,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.14,
          ease: "power2.out",
          scrollTrigger: {
            trigger: root,
            start: "top 75%",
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

  const d = WEDDING_DATA.ceremony;

  return (
    <section
      id="wedding-details"
      ref={sectionRef}
      aria-label="Wedding Details"
      className="relative overflow-hidden bg-[#FFF5DF] px-4 py-16 sm:py-24"
    >
      {/* Subtle Botanical Leaf-Vine Wallpaper */}
      <BotanicalLeafBackdrop />

      {/* Four-Corner Realistic Watercolor Rose Bouquets */}
      <RoseCorner
        corner="tl"
        className="absolute top-0 left-0 z-10 h-40 w-40 sm:h-56 sm:w-56 md:h-64 md:w-64"
      />
      <RoseCorner
        corner="tr"
        className="absolute top-0 right-0 z-10 h-40 w-40 sm:h-56 sm:w-56 md:h-64 md:w-64"
      />
      <RoseCorner
        corner="bl"
        className="absolute bottom-0 left-0 z-10 h-40 w-40 sm:h-56 sm:w-56 md:h-64 md:w-64"
      />
      <RoseCorner
        corner="br"
        className="absolute right-0 bottom-0 z-10 h-40 w-40 sm:h-56 sm:w-56 md:h-64 md:w-64"
      />

      <div className="relative z-20 mx-auto max-w-4xl">
        <div className="text-center">
          <h2
            className={`text-4xl text-[#AD4548] sm:text-5xl md:text-6xl ${
              lang === "te" ? "font-telugu font-semibold" : "font-calligraphy"
            }`}
          >
            {d.sectionHeading[lang]}
          </h2>
          <LotusDivider className="my-6" />
        </div>

        {/* Three Ceremony Cards */}
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {/* SUMUHURTHAM */}
          <article
            data-detail-card
            className="flex flex-col items-center rounded-2xl border-2 border-[#C4A263]/75 bg-[#FFF5DF] p-6 text-center shadow-[0_14px_34px_rgba(89,72,60,0.08)]"
          >
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#C4A263] bg-[#F3E6CD]">
              <Calendar className="h-5 w-5 text-[#AD4548]" aria-hidden="true" />
            </div>
            <h3
              className={`text-base font-bold text-[#AD4548] ${
                lang === "te" ? "font-telugu" : "font-heading italic"
              }`}
            >
              {d.muhurtham.label[lang]}
            </h3>
            <p className="font-couple mt-3 text-xl text-[#59483C] sm:text-2xl">
              {d.muhurtham.date[lang]}
            </p>
            <p className="mt-1.5 flex items-center gap-1.5 text-base font-semibold text-[#AD4548]">
              <Clock className="h-4 w-4" aria-hidden="true" />
              <span className={lang === "te" ? "font-telugu" : ""}>
                {d.muhurtham.time[lang]}
              </span>
            </p>
            <p
              className={`mt-1 text-xs text-[#59483C]/85 ${
                lang === "te" ? "font-telugu" : "italic"
              }`}
            >
              {d.muhurtham.earlyHoursNote[lang]}
            </p>
            <div className="gold-shimmer-line my-3.5 h-px w-16" />
            <p className={`text-sm text-[#59483C]/90 ${lang === "te" ? "font-telugu" : ""}`}>
              {d.muhurtham.nakshatram[lang]}
            </p>
            <p className={`mt-0.5 text-sm text-[#59483C]/90 ${lang === "te" ? "font-telugu" : ""}`}>
              {d.muhurtham.lagnam[lang]}
            </p>
          </article>

          {/* VENUE */}
          <article
            data-detail-card
            className="flex flex-col items-center rounded-2xl border-2 border-[#C4A263]/75 bg-[#FFF5DF] p-6 text-center shadow-[0_14px_34px_rgba(89,72,60,0.08)]"
          >
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#C4A263] bg-[#F3E6CD]">
              <MapPin className="h-5 w-5 text-[#AD4548]" aria-hidden="true" />
            </div>
            <h3
              className={`text-base font-bold text-[#AD4548] ${
                lang === "te" ? "font-telugu" : "font-heading italic"
              }`}
            >
              {d.venue.label[lang]}
            </h3>
            <p className="font-couple mt-3 text-2xl text-[#59483C]">{d.venue.name}</p>
            <address className="mt-2 space-y-0.5 text-sm not-italic text-[#59483C]/90">
              {d.venue.addressLines.map((line) => (
                <div key={line}>{line}</div>
              ))}
            </address>
            <a
              href={d.venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-[#AD4548]/70 bg-[#F3E6CD]/85 px-4 py-2 text-xs font-medium text-[#AD4548] transition-colors hover:bg-[#AD4548] hover:text-[#FFF5DF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AD4548]"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className={lang === "te" ? "font-telugu" : ""}>
                {d.venue.directionsLabel[lang]}
              </span>
            </a>
          </article>

          {/* DINNER */}
          <article
            data-detail-card
            className="flex flex-col items-center rounded-2xl border-2 border-[#C4A263]/75 bg-[#FFF5DF] p-6 text-center shadow-[0_14px_34px_rgba(89,72,60,0.08)]"
          >
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#C4A263] bg-[#F3E6CD]">
              <Utensils className="h-5 w-5 text-[#AD4548]" aria-hidden="true" />
            </div>
            <h3
              className={`text-base font-bold text-[#AD4548] ${
                lang === "te" ? "font-telugu" : "font-heading italic"
              }`}
            >
              {d.dinner.label[lang]}
            </h3>
            <p className={`font-couple mt-3 text-xl text-[#59483C] ${lang === "te" ? "font-telugu" : ""}`}>
              {d.dinner.date[lang]}
            </p>
            <p className={`mt-2 text-base font-semibold text-[#AD4548] ${lang === "te" ? "font-telugu" : ""}`}>
              {d.dinner.time[lang]}
            </p>
            <div className="gold-shimmer-line my-3.5 h-px w-16" />
            <p className={`text-sm text-[#59483C]/90 ${lang === "te" ? "font-telugu" : ""}`}>
              {d.dinner.location[lang]}
            </p>
          </article>
        </div>

        {/* Live Wedding Countdown */}
        <div className="mt-12 rounded-2xl border-2 border-[#C4A263]/65 bg-[#FFF5DF]/90 px-4 py-8 shadow-[0_12px_32px_rgba(89,72,60,0.06)] sm:px-8">
          <Countdown lang={lang} />
        </div>
      </div>
    </section>
  );
}
