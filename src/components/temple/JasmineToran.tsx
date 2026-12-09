"use client";

interface JasmineToranProps {
  className?: string;
}

export function JasmineToran({ className = "" }: JasmineToranProps) {
  const leafPositions = [60, 125, 190, 255, 320, 385, 450, 515, 580, 645, 710, 775, 840, 905];
  const swagArcs = [
    { start: 40, mid: 180, end: 320 },
    { start: 320, mid: 480, end: 640 },
    { start: 640, mid: 800, end: 960 },
  ];

  return (
    <svg
      viewBox="0 0 1000 150"
      className={`animate-toran-sway ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Top Braided Botanical Cord */}
      <path
        d="M15 16 Q500 28 985 16"
        stroke="#72845B"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Mango Leaves along the top */}
      {leafPositions.map((x, idx) => (
        <g key={x} transform={`translate(${x}, ${18 + (idx % 2) * 3}) rotate(${idx % 2 === 0 ? -7 : 7})`}>
          <path
            d="M0 0 C-10 18 -8 40 0 54 C8 40 10 18 0 0 Z"
            fill={idx % 2 === 0 ? "#72845B" : "#5F704A"}
            stroke="#4B5939"
            strokeWidth="0.9"
          />
          <line x1="0" y1="3" x2="0" y2="48" stroke="#D8B98C" strokeWidth="0.8" opacity="0.65" />
        </g>
      ))}

      {/* Jasmine & Marigold Swag Garlands */}
      {swagArcs.map((arc, i) => (
        <g key={i}>
          <path
            d={`M${arc.start} 20 Q${arc.mid} 95 ${arc.end} 20`}
            stroke="#FFF5DF"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d={`M${arc.start} 20 Q${arc.mid} 95 ${arc.end} 20`}
            stroke="#D8B98C"
            strokeWidth="12"
            strokeDasharray="6 10"
            strokeLinecap="round"
            opacity="0.55"
          />
          {/* Marigold accents along arc */}
          <circle cx={arc.start + (arc.mid - arc.start) * 0.45} cy="45" r="7" fill="#D49B3B" stroke="#AD4548" strokeWidth="0.8" />
          <circle cx={arc.mid} cy="57" r="9" fill="#C4A263" stroke="#AD4548" strokeWidth="1" />
          <circle cx={arc.mid + (arc.end - arc.mid) * 0.55} cy="45" r="7" fill="#D49B3B" stroke="#AD4548" strokeWidth="0.8" />

          {/* Hanging Jasmine & Kumkum Tassel */}
          <line x1={arc.mid} y1="66" x2={arc.mid} y2="112" stroke="#FFF5DF" strokeWidth="4" />
          <circle cx={arc.mid} cy="82" r="4" fill="#FFF5DF" stroke="#D8B98C" strokeWidth="0.8" />
          <circle cx={arc.mid} cy="95" r="4" fill="#FFF5DF" stroke="#D8B98C" strokeWidth="0.8" />
          <circle cx={arc.mid} cy="112" r="6" fill="#AD4548" />
          <path d={`M${arc.mid - 5} 118 L${arc.mid + 5} 118 L${arc.mid} 134 Z`} fill="#C4A263" />
        </g>
      ))}
    </svg>
  );
}
