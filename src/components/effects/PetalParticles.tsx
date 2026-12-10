"use client";

import type { CSSProperties } from "react";

interface Petal {
  id: number;
  left: string;
  size: number;
  fill: string;
  stroke: string;
  delay: string;
  duration: string;
  drift: string;
}

const PETALS: Petal[] = Array.from({ length: 14 }, (_, i) => {
  const variant = i % 3;
  return {
    id: i,
    left: `${5 + ((i * 7.1) % 90)}%`,
    size: 14 + (i % 3) * 4,
    fill: variant === 0 ? "#D99A9D" : variant === 1 ? "#FFFDF7" : "#E5B95C",
    stroke: variant === 0 ? "#AD4548" : variant === 1 ? "#D8B98C" : "#C4A263",
    delay: `-${((i * 1.35) % 9).toFixed(2)}s`,
    duration: `${(9 + (i % 4) * 1.8).toFixed(1)}s`,
    drift: `${i % 2 === 0 ? 28 : -28}px`,
  };
});

export function PetalParticles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
      style={{ contain: "layout style paint" }}
    >
      {PETALS.map((p, idx) => {
        const style = {
          left: p.left,
          width: `${p.size}px`,
          height: `${Math.round(p.size * 1.25)}px`,
          "--petal-delay": p.delay,
          "--petal-duration": p.duration,
          "--petal-drift": p.drift,
        } as CSSProperties;

        return (
          <svg
            key={p.id}
            viewBox="0 0 28 36"
            style={style}
            className={`animate-petal-fall absolute -top-10 opacity-0 ${
              idx >= 6 ? "hidden md:block" : "block"
            }`}
            fill="none"
          >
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
        );
      })}
    </div>
  );
}
