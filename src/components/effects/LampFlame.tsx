"use client";

interface LampFlameProps {
  lit: boolean;
  delaySeconds?: number;
  className?: string;
}

export function LampFlame({ lit, delaySeconds = 0, className = "" }: LampFlameProps) {
  return (
    <g
      className={className}
      style={{
        opacity: lit ? 1 : 0,
        transition: `opacity 700ms ease-out ${delaySeconds}s`,
      }}
    >
      {/* Warm radial glow */}
      <circle
        cx="50"
        cy="178"
        r="22"
        fill="url(#lampGlowGrad)"
        opacity={lit ? 0.7 : 0}
      />
      {/* Animated flame */}
      <g
        className={lit ? "animate-flame" : ""}
        style={{
          animationDelay: `${delaySeconds}s`,
          transformOrigin: "50px 185px",
        }}
      >
        <path
          d="M50 162 C55 170 57 178 50 185 C43 178 45 170 50 162 Z"
          fill="#E89E3C"
        />
        <path
          d="M50 167 C53 173 54 179 50 184 C46 179 47 173 50 167 Z"
          fill="#FFF3B0"
        />
      </g>
    </g>
  );
}
