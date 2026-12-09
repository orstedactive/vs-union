"use client";

import Image from "next/image";

export function BotanicalLeafBackdrop() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-35"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id="heroLeafVinePattern"
          width="140"
          height="180"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M70 180 C62 140 78 100 70 60 C62 30 74 10 70 0"
            stroke="#D8B98C"
            strokeWidth="1"
            fill="none"
          />
          <path
            d="M70 155 C52 145 46 125 60 118 C68 130 70 144 70 155 Z"
            stroke="#D8B98C"
            strokeWidth="0.9"
            fill="#D8B98C"
            fillOpacity="0.08"
          />
          <path
            d="M70 125 C88 115 94 95 80 88 C72 100 70 114 70 125 Z"
            stroke="#D8B98C"
            strokeWidth="0.9"
            fill="#D8B98C"
            fillOpacity="0.08"
          />
          <path
            d="M70 88 C50 78 44 58 58 50 C67 62 70 76 70 88 Z"
            stroke="#D8B98C"
            strokeWidth="0.9"
            fill="#D8B98C"
            fillOpacity="0.08"
          />
          <path
            d="M70 52 C88 42 94 22 80 14 C72 26 70 40 70 52 Z"
            stroke="#D8B98C"
            strokeWidth="0.9"
            fill="#D8B98C"
            fillOpacity="0.08"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#heroLeafVinePattern)" />
    </svg>
  );
}

export function HeroMandalaHalo({ className = "" }: { className?: string }) {
  const petals12 = Array.from({ length: 12 }, (_, i) => i * 30);
  const petals24 = Array.from({ length: 24 }, (_, i) => i * 15);

  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="mandalaBronzeGold" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E6C987" />
          <stop offset="55%" stopColor="#B8894A" />
          <stop offset="100%" stopColor="#7C4D2B" />
        </radialGradient>
      </defs>

      <circle cx="200" cy="200" r="186" stroke="url(#mandalaBronzeGold)" strokeWidth="1.4" strokeDasharray="4 5" />
      <circle cx="200" cy="200" r="170" stroke="url(#mandalaBronzeGold)" strokeWidth="1.6" />
      <circle cx="200" cy="200" r="138" stroke="url(#mandalaBronzeGold)" strokeWidth="1.2" />
      <circle cx="200" cy="200" r="104" stroke="url(#mandalaBronzeGold)" strokeWidth="1" />

      {petals24.map((deg) => (
        <g key={`o-${deg}`} transform={`rotate(${deg} 200 200)`}>
          <path
            d="M200 14 C208 30 208 42 200 52 C192 42 192 30 200 14 Z"
            stroke="url(#mandalaBronzeGold)"
            strokeWidth="1.1"
          />
          <circle cx="200" cy="9" r="2.2" fill="#8E5B32" />
        </g>
      ))}

      {petals12.map((deg) => (
        <g key={`i-${deg}`} transform={`rotate(${deg} 200 200)`}>
          <path
            d="M200 62 C216 84 216 110 200 132 C184 110 184 84 200 62 Z"
            stroke="url(#mandalaBronzeGold)"
            strokeWidth="1.3"
          />
          <path
            d="M200 76 C209 92 209 106 200 120 C191 106 191 92 200 76 Z"
            stroke="url(#mandalaBronzeGold)"
            strokeWidth="0.9"
          />
          <circle cx="200" cy="54" r="3" fill="#8E5B32" />
        </g>
      ))}
    </svg>
  );
}

export function RoseCorner({
  corner,
  className = "",
}: {
  corner: "tl" | "tr" | "bl" | "br";
  className?: string;
}) {
  const flipClass =
    corner === "tr"
      ? "-scale-x-100"
      : corner === "bl"
        ? "-scale-y-100"
        : corner === "br"
          ? "-scale-x-100 -scale-y-100"
          : "";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none overflow-hidden ${flipClass} ${className}`}
      style={{
        maskImage:
          "radial-gradient(circle at 12% 12%, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 46%, rgba(0,0,0,0) 74%)",
        WebkitMaskImage:
          "radial-gradient(circle at 12% 12%, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 46%, rgba(0,0,0,0) 74%)",
      }}
    >
      <Image
        src="/assets/botanical/rose-corner.jpg"
        alt=""
        fill
        priority
        sizes="(max-width: 640px) 180px, 280px"
        className="object-contain mix-blend-multiply"
      />
    </div>
  );
}
