"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/animations";

interface Petal {
  id: number;
  left: string;
  size: number;
  fill: string;
  stroke: string;
  delay: number;
  duration: number;
  driftX: number;
  spin: number;
}

const PETALS: Petal[] = Array.from({ length: 18 }, (_, i) => {
  const variant = i % 3;
  return {
    id: i,
    left: `${4 + ((i * 5.7) % 92)}%`,
    size: 16 + (i % 4) * 4,
    fill: variant === 0 ? "#D99A9D" : variant === 1 ? "#FFFDF7" : "#E5B95C",
    stroke: variant === 0 ? "#AD4548" : variant === 1 ? "#D8B98C" : "#C4A263",
    delay: (i * 0.75) % 6,
    duration: 8.5 + (i % 5) * 1.8,
    driftX: i % 2 === 0 ? 55 : -55,
    spin: i % 2 === 0 ? 220 : -220,
  };
});

export function PetalParticles() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const root = containerRef.current;
    if (!root) return;

    const isMobile = window.innerWidth < 768;
    const items = gsap.utils.toArray<HTMLElement>("[data-petal]", root);
    const activeItems = isMobile ? items.slice(0, 8) : items;

    const ctx = gsap.context(() => {
      activeItems.forEach((el, idx) => {
        const p = PETALS[idx];
        gsap.set(el, { y: -40, opacity: 0, rotation: idx * 24 });

        // Vertical fall + opacity fade in/out
        gsap.to(el, {
          y: "108vh",
          rotation: idx * 24 + p.spin,
          duration: p.duration,
          delay: p.delay,
          repeat: -1,
          ease: "none",
        });

        // Gentle horizontal breeze sway
        gsap.to(el, {
          x: p.driftX,
          duration: 2.8 + (idx % 3) * 0.7,
          delay: p.delay,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        // Smooth visibility
        gsap.to(el, {
          opacity: 0.82,
          duration: 1.2,
          delay: p.delay,
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {PETALS.map((p, idx) => (
        <svg
          key={p.id}
          data-petal
          viewBox="0 0 28 36"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${Math.round(p.size * 1.25)}px`,
          }}
          className={`absolute -top-10 opacity-0 drop-shadow-[0_2px_4px_rgba(89,72,60,0.14)] ${
            idx >= 8 ? "hidden md:block" : "block"
          }`}
          fill="none"
        >
          {/* Realistic curved flower petal */}
          <path
            d="M14 2 C22 8 26 19 19 29 C16 33 12 33 9 29 C2 19 6 8 14 2 Z"
            fill={p.fill}
            stroke={p.stroke}
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <path
            d="M14 6 Q15 17 14 29"
            stroke={p.stroke}
            strokeOpacity="0.28"
            strokeWidth="0.9"
          />
        </svg>
      ))}
    </div>
  );
}
