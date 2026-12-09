"use client";

function CornerFiligree({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Outer L-frame lines */}
      <path d="M4 112 V14 Q4 4 14 4 H112" stroke="#C4A263" strokeWidth="1.4" strokeOpacity="0.75" />
      <path d="M10 96 V18 Q10 10 18 10 H96" stroke="#C4A263" strokeWidth="0.9" strokeOpacity="0.55" />

      {/* Ornamental lotus & botanical scrollwork */}
      <path
        d="M14 14 C28 14 34 26 26 34 C18 42 14 28 14 14 Z"
        fill="#AD4548"
        fillOpacity="0.18"
        stroke="#C4A263"
        strokeWidth="1.2"
      />
      <path
        d="M18 18 C36 16 54 24 66 12 C56 30 38 34 24 28"
        stroke="#C4A263"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M18 18 C16 36 24 54 12 66 C30 56 34 38 28 24"
        stroke="#C4A263"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Delicate curled tendrils */}
      <path
        d="M36 10 C46 22 64 22 76 10 M10 36 C22 46 22 64 10 76"
        stroke="#C4A263"
        strokeWidth="1"
        strokeOpacity="0.7"
        strokeLinecap="round"
      />

      {/* Small lotus & kumkum accents */}
      <circle cx="14" cy="14" r="3" fill="#AD4548" fillOpacity="0.75" />
      <circle cx="82" cy="10" r="2" fill="#C4A263" />
      <circle cx="10" cy="82" r="2" fill="#C4A263" />
      <circle cx="40" cy="40" r="2.2" fill="#C4A263" fillOpacity="0.7" />
    </svg>
  );
}

export function OrnamentalEdgeFrame() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-2 z-25 sm:inset-3.5"
    >
      {/* Delicate hairline gold perimeter */}
      <div className="absolute inset-0 rounded-xl border border-[#C4A263]/30" />

      {/* Four Filigree Corners */}
      <CornerFiligree className="absolute top-0 left-0 h-16 w-16 sm:h-24 sm:w-24" />
      <CornerFiligree className="absolute top-0 right-0 h-16 w-16 -scale-x-100 sm:h-24 sm:w-24" />
      <CornerFiligree className="absolute bottom-0 left-0 h-16 w-16 -scale-y-100 sm:h-24 sm:w-24" />
      <CornerFiligree className="absolute right-0 bottom-0 h-16 w-16 -scale-x-100 -scale-y-100 sm:h-24 sm:w-24" />

      {/* Mid-edge vertical lotus-vine medallions on tablet/desktop */}
      <svg
        viewBox="0 0 24 140"
        className="absolute top-1/2 left-0 hidden h-28 w-5 -translate-x-1/2 -translate-y-1/2 md:block"
        fill="none"
      >
        <line x1="12" y1="0" x2="12" y2="140" stroke="#C4A263" strokeWidth="1" strokeOpacity="0.45" />
        <path d="M12 52 C18 60 18 80 12 88 C6 80 6 60 12 52 Z" fill="#FFF5DF" stroke="#C4A263" strokeWidth="1.2" />
        <circle cx="12" cy="70" r="3" fill="#AD4548" fillOpacity="0.7" />
        <circle cx="12" cy="34" r="2" fill="#C4A263" />
        <circle cx="12" cy="106" r="2" fill="#C4A263" />
      </svg>

      <svg
        viewBox="0 0 24 140"
        className="absolute top-1/2 right-0 hidden h-28 w-5 translate-x-1/2 -translate-y-1/2 md:block"
        fill="none"
      >
        <line x1="12" y1="0" x2="12" y2="140" stroke="#C4A263" strokeWidth="1" strokeOpacity="0.45" />
        <path d="M12 52 C18 60 18 80 12 88 C6 80 6 60 12 52 Z" fill="#FFF5DF" stroke="#C4A263" strokeWidth="1.2" />
        <circle cx="12" cy="70" r="3" fill="#AD4548" fillOpacity="0.7" />
        <circle cx="12" cy="34" r="2" fill="#C4A263" />
        <circle cx="12" cy="106" r="2" fill="#C4A263" />
      </svg>
    </div>
  );
}
