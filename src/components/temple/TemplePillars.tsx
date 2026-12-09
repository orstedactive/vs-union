"use client";

import Image from "next/image";

export function TemplePillars() {
  return (
    <>
      {/* Left Carved Dravidian Pillar */}
      <div
        data-temple-pillar="left"
        className="pointer-events-none absolute top-0 bottom-0 -left-4 z-20 hidden w-24 sm:block md:left-0 md:w-32 lg:w-40"
      >
        <Image
          src="/assets/temple/temple-pillar.jpg"
          alt=""
          fill
          sizes="(max-width: 1024px) 128px, 160px"
          className="object-contain object-left mix-blend-multiply"
        />
      </div>

      {/* Right Carved Dravidian Pillar */}
      <div
        data-temple-pillar="right"
        className="pointer-events-none absolute top-0 right-0 bottom-0 z-20 hidden w-24 -scale-x-100 sm:block md:w-32 lg:w-40"
      >
        <Image
          src="/assets/temple/temple-pillar.jpg"
          alt=""
          fill
          sizes="(max-width: 1024px) 128px, 160px"
          className="object-contain object-left mix-blend-multiply"
        />
      </div>
    </>
  );
}
