"use client";

import { useEffect, useState } from "react";
import { Language, WEDDING_DATA, WEDDING_EVENT_CONFIG } from "@/data/wedding";

interface CountdownProps {
  lang: Language;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
}

function calculateRemaining(targetMs: number): TimeRemaining {
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, arrived: false };
}

export function Countdown({ lang }: CountdownProps) {
  const [remaining, setRemaining] = useState<TimeRemaining | null>(null);

  useEffect(() => {
    const targetMs = new Date(WEDDING_EVENT_CONFIG.muhurthamIso).getTime();
    const initTimer = window.setTimeout(() => {
      setRemaining(calculateRemaining(targetMs));
    }, 0);
    const timer = window.setInterval(() => {
      setRemaining(calculateRemaining(targetMs));
    }, 1000);
    return () => {
      window.clearTimeout(initTimer);
      window.clearInterval(timer);
    };
  }, []);

  const labels = WEDDING_DATA.ceremony.countdown;

  if (!remaining) {
    return (
      <div className="mx-auto grid max-w-md grid-cols-4 gap-2.5 sm:gap-4" aria-hidden="true">
        {[0, 1, 2, 3].map((slot) => (
          <div
            key={slot}
            className="rounded-xl border border-[#C4A263]/40 bg-[#FFF5DF]/80 px-2 py-3 text-center"
          >
            <div className="font-couple text-2xl text-[#AD4548] sm:text-3xl">--</div>
          </div>
        ))}
      </div>
    );
  }

  if (remaining.arrived) {
    return (
      <p
        className={`text-center text-base font-medium text-[#AD4548] sm:text-lg ${
          lang === "te" ? "font-telugu" : ""
        }`}
      >
        {labels.arrived[lang]}
      </p>
    );
  }

  const units = [
    { value: remaining.days, label: labels.days[lang] },
    { value: remaining.hours, label: labels.hours[lang] },
    { value: remaining.minutes, label: labels.minutes[lang] },
    { value: remaining.seconds, label: labels.seconds[lang] },
  ];

  return (
    <div className="mx-auto w-full max-w-lg">
      <p
        className={`mb-4 text-center text-xs tracking-[0.2em] text-[#59483C]/80 uppercase sm:text-sm ${
          lang === "te" ? "font-telugu tracking-normal" : ""
        }`}
      >
        {labels.heading[lang]}
      </p>
      <div className="grid grid-cols-4 gap-2.5 sm:gap-4">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="rounded-xl border border-[#C4A263]/55 bg-[#FFF5DF]/90 px-2 py-3 text-center shadow-[0_6px_18px_rgba(89,72,60,0.06)] sm:py-4"
          >
            <div className="font-couple text-2xl leading-none text-[#AD4548] tabular-nums sm:text-4xl">
              {String(unit.value).padStart(2, "0")}
            </div>
            <div
              className={`mt-1.5 text-[11px] tracking-wider text-[#59483C]/85 uppercase sm:text-xs ${
                lang === "te" ? "font-telugu tracking-normal" : ""
              }`}
            >
              {unit.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
