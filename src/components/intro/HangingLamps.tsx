"use client";

import { LampFlame } from "@/components/effects/LampFlame";

interface BrassDeepamProps {
  lit: boolean;
  flameDelay?: number;
  chainHeight?: number;
  className?: string;
}

export function BrassDeepam({
  lit,
  flameDelay = 0,
  chainHeight = 90,
  className = "",
}: BrassDeepamProps) {
  return (
    <svg
      viewBox="0 0 100 245"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="brassBody" x1="20" y1="90" x2="80" y2="230" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E4C788" />
          <stop offset="45%" stopColor="#C4A263" />
          <stop offset="100%" stopColor="#8F6E38" />
        </linearGradient>
        <radialGradient id="lampGlowGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE9A3" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#C4A263" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#FFF5DF" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Ornate Hanging Chain */}
      <g stroke="#9D7B40" strokeWidth="2.2">
        <line x1="50" y1="0" x2="50" y2={chainHeight} strokeDasharray="5 3" />
        <circle cx="50" cy={chainHeight * 0.35} r="3.5" fill="#C4A263" />
        <circle cx="50" cy={chainHeight * 0.7} r="3.5" fill="#C4A263" />
      </g>

      {/* Top Hook & Kalash Finial */}
      <circle cx="50" cy={chainHeight + 6} r="5.5" fill="url(#brassBody)" stroke="#6F5328" strokeWidth="1" />
      <path
        d={`M43 ${chainHeight + 16} Q50 ${chainHeight + 8} 57 ${chainHeight + 16} L54 ${chainHeight + 28} L46 ${chainHeight + 28} Z`}
        fill="url(#brassBody)"
        stroke="#6F5328"
        strokeWidth="1"
      />

      {/* Temple Canopy Dome */}
      <path
        d="M32 146 Q50 124 68 146 L73 152 L27 152 Z"
        fill="url(#brassBody)"
        stroke="#6F5328"
        strokeWidth="1.2"
      />
      <line x1="31" y1="152" x2="69" y2="152" stroke="#6F5328" strokeWidth="1.2" />

      {/* Central Stem */}
      <rect x="46" y="152" width="8" height="32" rx="2" fill="url(#brassBody)" stroke="#6F5328" strokeWidth="1" />
      <ellipse cx="50" cy="168" rx="7" ry="3" fill="#E4C788" stroke="#6F5328" strokeWidth="0.9" />

      {/* Flame */}
      <LampFlame lit={lit} delaySeconds={flameDelay} />

      {/* Oil Bowl (Deepam) */}
      <path
        d="M16 188 C24 192 34 190 50 190 C66 190 76 192 84 188 C78 205 64 212 50 212 C36 212 22 205 16 188 Z"
        fill="url(#brassBody)"
        stroke="#6F5328"
        strokeWidth="1.3"
      />
      {/* Lotus Petal Carvings on Bowl */}
      <path
        d="M32 195 Q38 205 44 195 M44 195 Q50 207 56 195 M56 195 Q62 205 68 195"
        stroke="#6F5328"
        strokeWidth="1"
        fill="none"
      />

      {/* Lower Lotus Pendant & Bell */}
      <path
        d="M44 212 L56 212 L52 224 L48 224 Z"
        fill="url(#brassBody)"
        stroke="#6F5328"
        strokeWidth="1"
      />
      <circle cx="50" cy="230" r="4.5" fill="#E4C788" stroke="#6F5328" strokeWidth="1" />
    </svg>
  );
}

interface HangingLampsProps {
  lit: boolean;
  compact?: boolean;
}

const LAMP_CONFIGS = [
  { id: "left-outer", left: "6%", delay: 0.1, scale: "w-14 sm:w-20", desktopOnly: true },
  { id: "left-inner", left: "20%", delay: 0.35, scale: "w-16 sm:w-24", desktopOnly: false },
  { id: "right-inner", right: "20%", delay: 0.25, scale: "w-16 sm:w-24", desktopOnly: false },
  { id: "right-outer", right: "6%", delay: 0.45, scale: "w-14 sm:w-20", desktopOnly: true },
];

export function HangingLamps({ lit, compact = false }: HangingLampsProps) {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex justify-between overflow-hidden">
      {LAMP_CONFIGS.map((lamp, idx) => (
        <div
          key={lamp.id}
          data-lamp-item
          data-lamp-delay={lamp.delay}
          style={{
            left: lamp.left,
            right: lamp.right,
          }}
          className={`absolute top-0 origin-top ${lamp.scale} ${
            lamp.desktopOnly ? "hidden md:block" : "block"
          } ${compact ? "opacity-85" : ""}`}
        >
          <BrassDeepam
            lit={lit}
            flameDelay={idx * 0.28}
            chainHeight={compact ? 58 : 88}
            className="h-auto w-full drop-shadow-[0_10px_14px_rgba(89,72,60,0.14)]"
          />
        </div>
      ))}
    </div>
  );
}
