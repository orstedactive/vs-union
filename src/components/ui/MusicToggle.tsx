"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { Language, WEDDING_DATA, WEDDING_EVENT_CONFIG } from "@/data/wedding";

interface MusicToggleProps {
  lang: Language;
}

const STORAGE_KEY = "sacred-union-music-enabled";

export function MusicToggle({ lang }: MusicToggleProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const chimeIntervalRef = useRef<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const stopSynthesizedTempleAudio = () => {
    if (chimeIntervalRef.current !== null) {
      window.clearInterval(chimeIntervalRef.current);
      chimeIntervalRef.current = null;
    }
    const ctx = ctxRef.current;
    const master = masterGainRef.current;
    if (ctx && master) {
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(0.0001, now + 0.5);
      window.setTimeout(() => {
        if (ctx.state === "running") {
          void ctx.suspend();
        }
      }, 550);
    }
  };

  const playTempleChime = (ctx: AudioContext, destination: AudioNode) => {
    const now = ctx.currentTime;
    const notes = [587.33, 880.0, 1174.66]; // D5, A5, D6 peaceful temple bell overtones
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);

      const peak = idx === 0 ? 0.045 : idx === 1 ? 0.022 : 0.01;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(peak, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 4.2);

      osc.connect(gain);
      gain.connect(destination);
      osc.start(now);
      osc.stop(now + 4.3);
    });
  };

  const startSynthesizedTempleAudio = async () => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!ctxRef.current) {
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);

      // Gentle low-pass filter for warm tanpura-like resonance
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(420, ctx.currentTime);

      // Sa - Pa - Sa harmonic drone (D3, A3, D4)
      const droneFreqs = [146.83, 220.0, 293.66];
      droneFreqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        osc.type = idx === 1 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        oscGain.gain.setValueAtTime(idx === 0 ? 0.28 : 0.14, ctx.currentTime);
        osc.connect(oscGain);
        oscGain.connect(filter);
        osc.start();
      });

      filter.connect(master);
      master.connect(ctx.destination);

      ctxRef.current = ctx;
      masterGainRef.current = master;
    }

    const ctx = ctxRef.current;
    const master = masterGainRef.current;
    if (!ctx || !master) return;

    if (ctx.state === "suspended") {
      await ctx.resume();
    }

    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(0.0001, now);
    master.gain.linearRampToValueAtTime(0.16, now + 1.2);

    playTempleChime(ctx, master);
    if (chimeIntervalRef.current !== null) {
      window.clearInterval(chimeIntervalRef.current);
    }
    chimeIntervalRef.current = window.setInterval(() => {
      if (ctxRef.current && masterGainRef.current && ctxRef.current.state === "running") {
        playTempleChime(ctxRef.current, masterGainRef.current);
      }
    }, 7500);
  };

  useEffect(() => {
    return () => {
      if (chimeIntervalRef.current !== null) {
        window.clearInterval(chimeIntervalRef.current);
      }
      if (ctxRef.current) {
        void ctxRef.current.close();
      }
    };
  }, []);

  const toggleMusic = async () => {
    const next = !isPlaying;
    setIsPlaying(next);
    window.sessionStorage.setItem(STORAGE_KEY, String(next));

    // If a local audio file is configured, use <audio>
    if (WEDDING_EVENT_CONFIG.audioSrc && audioRef.current) {
      if (next) {
        try {
          await audioRef.current.play();
        } catch {
          setIsPlaying(false);
        }
      } else {
        audioRef.current.pause();
      }
      return;
    }

    // Otherwise play the built-in serene Web Audio temple drone & chimes
    if (next) {
      try {
        await startSynthesizedTempleAudio();
      } catch {
        setIsPlaying(false);
      }
    } else {
      stopSynthesizedTempleAudio();
    }
  };

  const label = isPlaying
    ? WEDDING_DATA.controls.musicOn[lang]
    : WEDDING_DATA.controls.musicOff[lang];

  return (
    <>
      {WEDDING_EVENT_CONFIG.audioSrc ? (
        <audio
          ref={audioRef}
          src={WEDDING_EVENT_CONFIG.audioSrc}
          loop
          preload="none"
        />
      ) : null}
      <button
        type="button"
        onClick={toggleMusic}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? "Mute temple music" : "Play temple music"}
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#C4A263]/60 bg-[#FFF5DF]/92 px-3.5 py-2 text-xs font-medium tracking-wide text-[#59483C] shadow-sm backdrop-blur-sm transition-colors hover:border-[#AD4548] hover:text-[#AD4548] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AD4548] sm:text-sm"
      >
        {isPlaying ? (
          <Volume2 className="h-4 w-4 text-[#AD4548]" aria-hidden="true" />
        ) : (
          <VolumeX className="h-4 w-4 text-[#C4A263]" aria-hidden="true" />
        )}
        <span className={lang === "te" ? "font-telugu" : ""}>{label}</span>
      </button>
    </>
  );
}
