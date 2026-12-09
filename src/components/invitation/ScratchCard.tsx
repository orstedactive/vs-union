"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { RotateCcw, Sparkles } from "lucide-react";
import { Language, WEDDING_DATA } from "@/data/wedding";
import { LotusDivider } from "@/components/effects/LotusDivider";
import { BotanicalLeafBackdrop, RoseCorner } from "@/components/intro/HeroDecorations";

interface ScratchCardProps {
  lang: Language;
}

const REVEAL_THRESHOLD = 0.52;

export function ScratchCard({ lang }: ScratchCardProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const rafCheckRef = useRef<number | null>(null);
  const moveCounterRef = useRef(0);
  const revealedRef = useRef(false);

  const [revealed, setRevealed] = useState(false);
  const [progress, setProgress] = useState(0);

  const paintGoldFoil = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const w = Math.round(rect.width);
    const h = Math.round(rect.height);
    if (w < 10 || h < 10) return;

    canvas.width = w;
    canvas.height = h;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    ctx.globalCompositeOperation = "source-over";

    // Rich antique gold metallic foil gradient
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#D8B98C");
    grad.addColorStop(0.25, "#C4A263");
    grad.addColorStop(0.5, "#E6CE97");
    grad.addColorStop(0.75, "#B88F4D");
    grad.addColorStop(1, "#D8B98C");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle brushed foil horizontal sheen
    ctx.strokeStyle = "rgba(255, 245, 223, 0.16)";
    ctx.lineWidth = 1;
    for (let y = 4; y < h; y += 5) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y + (y % 10 === 0 ? 1.5 : -1.5));
      ctx.stroke();
    }

    // Double ornamental temple border
    ctx.strokeStyle = "rgba(89, 72, 60, 0.28)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(12, 12, w - 24, h - 24);
    ctx.strokeRect(18, 18, w - 36, h - 36);

    // Lotus mandala watermark
    const cx = w / 2;
    const cy = h / 2 - 14;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = "rgba(89, 72, 60, 0.24)";
    ctx.lineWidth = 1.3;
    for (let i = 0; i < 12; i++) {
      ctx.rotate((Math.PI * 2) / 12);
      ctx.beginPath();
      ctx.ellipse(0, -30, 9, 23, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(0, 0, 15, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Foil label
    ctx.fillStyle = "rgba(89, 72, 60, 0.78)";
    ctx.font = '600 13px "Times New Roman", Times, Georgia, serif';
    ctx.textAlign = "center";
    ctx.fillText(`✦  ${WEDDING_DATA.scratchCard.foilLabel[lang]}  ✦`, cx, cy + 82);

    revealedRef.current = false;
    setRevealed(false);
    setProgress(0);
    moveCounterRef.current = 0;
  }, [lang]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    paintGoldFoil();

    const observer = new ResizeObserver(() => {
      if (!revealedRef.current) {
        paintGoldFoil();
      }
    });
    observer.observe(container);

    return () => {
      observer.disconnect();
      if (rafCheckRef.current !== null) {
        cancelAnimationFrame(rafCheckRef.current);
      }
    };
  }, [paintGoldFoil]);

  const measureClearedRatio = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealedRef.current) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const { width, height } = canvas;
    if (width === 0 || height === 0) return;

    const data = ctx.getImageData(0, 0, width, height).data;
    const stride = 12 * 4;
    let cleared = 0;
    let total = 0;

    for (let i = 3; i < data.length; i += stride) {
      total++;
      if (data[i] < 128) {
        cleared++;
      }
    }

    const ratio = total > 0 ? cleared / total : 0;
    const pct = Math.min(100, Math.round(ratio * 100));
    setProgress(pct);

    if (ratio >= REVEAL_THRESHOLD) {
      revealedRef.current = true;
      setRevealed(true);
      setProgress(100);
    }
  }, []);

  const scheduleRatioCheck = useCallback(() => {
    if (rafCheckRef.current !== null) return;
    rafCheckRef.current = requestAnimationFrame(() => {
      rafCheckRef.current = null;
      measureClearedRatio();
    });
  }, [measureClearedRatio]);

  const getLocalCoords = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / (rect.width || 1);
    const scaleY = canvas.height / (rect.height || 1);
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY,
    };
  };

  const scratchAt = (x: number, y: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealedRef.current) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "#000000";
    ctx.strokeStyle = "#000000";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 48;

    const prev = lastPointRef.current;
    if (prev) {
      ctx.beginPath();
      ctx.moveTo(prev.x, prev.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, 24, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    lastPointRef.current = { x, y };
    moveCounterRef.current += 1;
    if (moveCounterRef.current % 3 === 0) {
      scheduleRatioCheck();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (revealedRef.current) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    lastPointRef.current = null;
    const pt = getLocalCoords(e.clientX, e.clientY);
    scratchAt(pt.x, pt.y);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || revealedRef.current) return;
    e.preventDefault();
    const pt = getLocalCoords(e.clientX, e.clientY);
    scratchAt(pt.x, pt.y);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    scheduleRatioCheck();
  };

  return (
    <section
      id="scratch-card"
      aria-label="Interactive Muhurtham Scratch Card"
      className="relative overflow-hidden border-b border-[#C4A263]/35 bg-[#FFF5DF] px-4 py-16 sm:py-24"
    >
      {/* Subtle Botanical Leaf-Vine Wallpaper */}
      <BotanicalLeafBackdrop />

      {/* Four-Corner Realistic Watercolor Rose Bouquets */}
      <RoseCorner
        corner="tl"
        className="absolute top-0 left-0 z-10 h-40 w-40 sm:h-56 sm:w-56 md:h-64 md:w-64"
      />
      <RoseCorner
        corner="tr"
        className="absolute top-0 right-0 z-10 h-40 w-40 sm:h-56 sm:w-56 md:h-64 md:w-64"
      />
      <RoseCorner
        corner="bl"
        className="absolute bottom-0 left-0 z-10 h-40 w-40 sm:h-56 sm:w-56 md:h-64 md:w-64"
      />
      <RoseCorner
        corner="br"
        className="absolute right-0 bottom-0 z-10 h-40 w-40 sm:h-56 sm:w-56 md:h-64 md:w-64"
      />

      <div className="relative z-20 mx-auto max-w-xl text-center">
        <h2
          className={`text-4xl text-[#AD4548] sm:text-5xl ${
            lang === "te" ? "font-telugu font-semibold" : "font-calligraphy"
          }`}
        >
          {WEDDING_DATA.scratchCard.heading[lang]}
        </h2>

        <LotusDivider className="my-5" />

        <p
          className={`mb-7 flex items-center justify-center gap-2 text-sm text-[#59483C]/90 sm:text-base ${
            lang === "te" ? "font-telugu" : ""
          }`}
        >
          <Sparkles className="h-4 w-4 shrink-0 text-[#C4A263]" aria-hidden="true" />
          <span>{WEDDING_DATA.scratchCard.instruction[lang]}</span>
        </p>

        {/* Ornamental Ivory, Kumkum & Antique-Gold Frame */}
        <div className="relative mx-auto w-full max-w-[350px] rounded-3xl border-2 border-[#AD4548]/75 bg-[#F3E6CD] p-3.5 shadow-[0_20px_50px_rgba(89,72,60,0.16)] sm:max-w-[390px] sm:p-5">
          <div className="rounded-2xl border border-[#C4A263] p-1.5">
            {/* Scratchable Card Surface + Underlying Muhurtham Card */}
            <div
              ref={containerRef}
              className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-[#C4A263]/70 bg-[#FFF5DF]"
            >
              {/* Underlying Revealed Invitation Card */}
              <div
                className={`flex h-full w-full flex-col items-center justify-center px-5 py-6 text-center transition-all duration-700 ${
                  revealed ? "scale-100 opacity-100" : "scale-[0.98] opacity-95"
                }`}
                style={{
                  background:
                    "radial-gradient(circle at 50% 40%, #FFFDF8 0%, #FFF5DF 70%, #F3E6CD 100%)",
                }}
              >
                <p
                  className={`text-xs tracking-[0.22em] text-[#AD4548] uppercase ${
                    lang === "te" ? "font-telugu tracking-normal normal-case text-sm" : "font-heading"
                  }`}
                >
                  {WEDDING_DATA.scratchCard.eyebrow[lang]}
                </p>

                <p
                  className={`mt-2 text-2xl text-[#AD4548] ${
                    lang === "te" ? "font-telugu font-semibold" : "font-heading"
                  }`}
                >
                  {WEDDING_DATA.scratchCard.auspiciousPhrase[lang]}
                </p>

                <div className="gold-shimmer-line my-3 h-px w-24" />

                <p className="font-couple text-xl text-[#59483C] sm:text-2xl">
                  {WEDDING_DATA.ceremony.muhurtham.date[lang]}
                </p>
                <p className="mt-1.5 text-base font-semibold tracking-wide text-[#AD4548] sm:text-lg">
                  {WEDDING_DATA.ceremony.muhurtham.time[lang]}
                </p>

                <div className="mt-3 space-y-0.5 text-xs text-[#59483C]/85 sm:text-sm">
                  <p className={lang === "te" ? "font-telugu" : ""}>
                    {WEDDING_DATA.ceremony.muhurtham.nakshatram[lang]}
                  </p>
                  <p className={lang === "te" ? "font-telugu" : ""}>
                    {WEDDING_DATA.ceremony.muhurtham.lagnam[lang]}
                  </p>
                </div>

                <div className="gold-shimmer-line my-4 h-px w-28" />

                <p className="font-couple text-xl tracking-wide text-[#AD4548] sm:text-2xl">
                  {WEDDING_DATA.couple.groomName} &amp; Pavitra
                </p>
              </div>

              {/* HTML5 Canvas Gold Foil Top Layer */}
              <canvas
                ref={canvasRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                aria-label="Scratch off gold foil to reveal wedding date and time"
                className={`absolute inset-0 z-20 h-full w-full cursor-crosshair touch-none select-none transition-opacity duration-700 ${
                  revealed ? "pointer-events-none opacity-0" : "opacity-100"
                }`}
              />
            </div>
          </div>
        </div>

        {/* Progress / Reset */}
        <div className="mt-5 flex min-h-11 items-center justify-center gap-4 text-xs text-[#59483C]/80">
          {!revealed ? (
            <span className="tracking-wider uppercase">
              {progress > 0 ? `${progress}%` : ""}
            </span>
          ) : (
            <button
              type="button"
              onClick={paintGoldFoil}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#C4A263]/70 bg-[#F3E6CD] px-5 py-2 text-xs font-medium text-[#59483C] transition-colors hover:border-[#AD4548] hover:text-[#AD4548] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AD4548]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className={lang === "te" ? "font-telugu" : ""}>
                {WEDDING_DATA.scratchCard.resetLabel[lang]}
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
