"use client";

interface BananaPlantDecorProps {
  side: "left" | "right";
  className?: string;
}

export function BananaPlantDecor({ side, className = "" }: BananaPlantDecorProps) {
  return (
    <svg
      viewBox="0 0 180 340"
      className={`${side === "right" ? "-scale-x-100" : ""} ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Brass Kalash / Planter Base */}
      <path
        d="M52 280 L128 280 L118 326 Q90 334 62 326 Z"
        fill="#C4A263"
        stroke="#6F5328"
        strokeWidth="1.5"
      />
      <ellipse cx="90" cy="280" rx="40" ry="7" fill="#D8B98C" stroke="#6F5328" strokeWidth="1.3" />

      {/* Main Stem */}
      <path d="M84 280 Q86 210 90 135 Q94 210 96 280 Z" fill="#5D6E47" />

      {/* Broad Banana Leaves */}
      <path
        d="M90 155 C60 115 24 105 10 132 C34 148 64 162 90 170 Z"
        fill="#72845B"
        stroke="#4D5B3C"
        strokeWidth="1.2"
      />
      <path
        d="M90 140 C66 80 42 36 22 46 C34 86 58 122 90 150 Z"
        fill="#7E9165"
        stroke="#4D5B3C"
        strokeWidth="1.2"
      />
      <path
        d="M90 135 C92 75 106 24 134 20 C128 65 112 108 92 145 Z"
        fill="#72845B"
        stroke="#4D5B3C"
        strokeWidth="1.2"
      />
      <path
        d="M92 162 C126 122 158 122 172 152 C148 164 118 172 92 178 Z"
        fill="#667850"
        stroke="#4D5B3C"
        strokeWidth="1.2"
      />
      <path
        d="M90 185 C58 182 28 196 18 222 C44 218 70 206 90 198 Z"
        fill="#667850"
        stroke="#4D5B3C"
        strokeWidth="1.2"
      />

      {/* Hanging Banana Blossom & Mango Leaf Accents */}
      <path d="M74 172 Q70 205 74 226" stroke="#85966B" strokeWidth="2.5" />
      <path d="M74 224 C66 234 68 248 74 256 C80 248 82 234 74 224 Z" fill="#AD4548" />
    </svg>
  );
}
