"use client";

export function LotusDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <div className="gold-shimmer-line h-px w-16 sm:w-28" />
      <svg viewBox="0 0 48 28" className="h-6 w-10 shrink-0" fill="none">
        <path
          d="M24 4 C27 11 27 18 24 23 C21 18 21 11 24 4 Z"
          fill="#AD4548"
        />
        <path
          d="M24 23 C17 20 13 14 14 7 C19 10 22 16 24 23 Z"
          fill="#D99A9D"
        />
        <path
          d="M24 23 C31 20 35 14 34 7 C29 10 26 16 24 23 Z"
          fill="#D99A9D"
        />
        <path
          d="M24 23 C14 23 7 19 6 13 C12 14 18 18 24 23 Z"
          fill="#C4A263"
          opacity="0.8"
        />
        <path
          d="M24 23 C34 23 41 19 42 13 C36 14 30 18 24 23 Z"
          fill="#C4A263"
          opacity="0.8"
        />
      </svg>
      <div className="gold-shimmer-line h-px w-16 sm:w-28" />
    </div>
  );
}
