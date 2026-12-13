"use client";

import Image from "next/image";
import {
  AURA_QUOTES,
  LIVING_MOODS,
  WATCH_THEMES,
  type EditionConfig,
} from "@/lib/deskbuddy-data";
import type { DeviceStateSnapshot } from "@/lib/device-transport";
import { ClockOverlay } from "./ClockOverlay";
import { LivingFaceCanvas } from "./LivingFaceCanvas";

interface BuddyScreenViewportProps {
  state: DeviceStateSnapshot;
  edition: EditionConfig;
  patPulse: number;
}

function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function BuddyScreenViewport({
  state,
  edition,
  patPulse,
}: BuddyScreenViewportProps) {
  const activeTheme =
    WATCH_THEMES.find((t) => t.id === state.themeId) ?? WATCH_THEMES[0];
  const moodLabel =
    LIVING_MOODS.find((m) => m.id === state.mood)?.label ?? "Idle";

  const activeQuotes = AURA_QUOTES[state.quotePack];
  const activeQuote =
    activeQuotes[state.quoteIndex % activeQuotes.length] ??
    "I win. That's what I do.";

  const totalFocusTarget =
    state.focusMode === "25p"
      ? 25 * 60
      : state.focusMode === "50p"
        ? 50 * 60
        : null;

  const focusRemaining =
    totalFocusTarget !== null
      ? Math.max(0, totalFocusTarget - state.focusElapsedSeconds)
      : state.focusElapsedSeconds;

  const focusProgress =
    totalFocusTarget !== null && totalFocusTarget > 0
      ? Math.min(1, state.focusElapsedSeconds / totalFocusTarget)
      : (state.focusElapsedSeconds % 60) / 60;

  const ringRadius = 46;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringDashOffset = ringCircumference * (1 - focusProgress);

  const studioPhotoSrc =
    state.wallpaperDraft?.croppedDataUrl ??
    activeTheme.imageSrc ??
    "/buddyscreens/neon-eyes.png";
  const studioOverlay = state.wallpaperDraft?.overlayOpacity ?? 0.45;
  const studioTemplate = state.wallpaperDraft?.template ?? "full-bleed";

  return (
    <div
      className="relative w-[240px] h-[280px] rounded-[34px] bg-[#000000] overflow-hidden select-none"
      data-testid="buddy-screen-240x280"
    >
      {/* SCREEN 1: Living Face (60 FPS) */}
      {state.screenId === "living-face" && (
        <div className="relative w-full h-full bg-[#000000]">
          <LivingFaceCanvas
            mood={state.mood}
            primaryColor={edition.primary}
            secondaryColor={edition.secondary}
            patPulse={patPulse}
          />
          <div className="pointer-events-none absolute inset-0 p-[24px] flex flex-col justify-between">
            <div className="flex items-center justify-between text-[10px] font-mono tracking-wider uppercase text-zinc-400">
              <span className="flex items-center gap-1.5">
                <span
                  className="inline-block h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: edition.primary }}
                />
                FACE
              </span>
              <span style={{ color: edition.secondary }}>60 FPS</span>
            </div>
            <div className="flex items-center justify-center">
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-[0.14em] text-zinc-200">
                {moodLabel}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* SCREEN 2: Watch & Live Theme Gallery */}
      {state.screenId === "gallery" && (
        <div className="relative w-full h-full bg-[#000000]">
          {activeTheme.proceduralKind === "signal-lost-404" ? (
            <div className="w-full h-full bg-[#000000] flex flex-col items-center justify-center p-[24px] text-center">
              <div className="w-full border border-[#FB7185]/40 rounded-2xl p-3 bg-zinc-950">
                <div className="text-[10px] font-mono tracking-[0.2em] text-[#FB7185]">
                  ERR // 404
                </div>
                <div className="mt-1 text-xl font-bold font-mono tracking-tight text-white">
                  SIGNAL LOST
                </div>
                <div className="mt-2 h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                  <div className="h-full w-2/3 bg-[#FB7185]" />
                </div>
              </div>
            </div>
          ) : (
            <Image
              src={activeTheme.imageSrc ?? "/buddyscreens/neon-eyes.png"}
              alt={activeTheme.title}
              width={240}
              height={280}
              unoptimized
              className="w-[240px] h-[280px] object-cover"
            />
          )}

          {/* Lightweight Live Motion Layers (no heavy blur) */}
          {activeTheme.motionEffect === "pixel-rain" && (
            <div className="pointer-events-none absolute inset-0 anim-pixel-rain opacity-60" />
          )}
          {activeTheme.motionEffect === "neon-scan" && (
            <div
              className="pointer-events-none absolute inset-x-0 h-[2px] anim-neon-scan opacity-70"
              style={{ backgroundColor: activeTheme.accentColor }}
            />
          )}
          {activeTheme.motionEffect === "star-drift" && (
            <div className="pointer-events-none absolute inset-0 anim-star-drift">
              <span
                className="absolute top-24 left-8 h-1 w-1 rounded-full"
                style={{ backgroundColor: activeTheme.accentColor }}
              />
              <span className="absolute top-36 right-9 h-1 w-1 rounded-full bg-white/80" />
            </div>
          )}

          <ClockOverlay
            layout={state.clockLayout}
            accentColor={activeTheme.accentColor}
            subtitle={activeTheme.title.slice(0, 12)}
          />
        </div>
      )}

      {/* SCREEN 3: Personalized Photo Watch Studio */}
      {state.screenId === "photo-studio" && (
        <div className="relative w-full h-full bg-[#000000]">
          {studioTemplate === "full-bleed" && (
            <>
              <Image
                src={studioPhotoSrc}
                alt="Custom Photo Watch Face"
                width={240}
                height={280}
                unoptimized
                className="w-[240px] h-[280px] object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-black"
                style={{ opacity: studioOverlay }}
              />
            </>
          )}

          {studioTemplate === "framed-photo" && (
            <div className="w-full h-full bg-[#000000] p-[24px] flex flex-col justify-end items-center">
              <div className="relative w-[176px] h-[142px] rounded-2xl overflow-hidden border border-white/20">
                <Image
                  src={studioPhotoSrc}
                  alt="Framed Photo"
                  width={176}
                  height={142}
                  unoptimized
                  className="w-full h-full object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-black"
                  style={{ opacity: studioOverlay }}
                />
              </div>
            </div>
          )}

          {studioTemplate === "round-photo" && (
            <div className="w-full h-full bg-[#000000] p-[24px] flex flex-col justify-end items-center">
              <div
                className="relative w-[132px] h-[132px] rounded-full overflow-hidden border-2"
                style={{ borderColor: edition.primary }}
              >
                <Image
                  src={studioPhotoSrc}
                  alt="Round Photo"
                  width={132}
                  height={132}
                  unoptimized
                  className="w-full h-full object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-black"
                  style={{ opacity: studioOverlay }}
                />
              </div>
            </div>
          )}

          <ClockOverlay
            layout={state.clockLayout}
            accentColor={edition.primary}
            subtitle={
              state.wallpaperDraft?.isFallbackStatic ? "LITE STATIC" : "STUDIO"
            }
          />
        </div>
      )}

      {/* SCREEN 4: Smart Focus & Aura Quotes */}
      {state.screenId === "focus-aura" && (
        <div className="w-full h-full bg-[#000000] p-[24px] flex flex-col justify-between items-center text-center">
          {/* Top bar or optional 1-line Ticker (OFF by default) */}
          <div className="w-full flex items-center justify-center min-h-[18px]">
            {state.tickerEnabled ? (
              <div className="w-full overflow-hidden rounded-full border border-white/10 bg-zinc-950 px-2 py-0.5">
                <div
                  className="whitespace-nowrap text-[9px] font-mono tracking-wider anim-ticker"
                  style={{ color: edition.secondary }}
                >
                  {state.tickerText}
                </div>
              </div>
            ) : (
              <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-zinc-400">
                {state.focusMode === "flow"
                  ? "FLOW STATE"
                  : `POMODORO ${state.focusMode.toUpperCase()}`}
              </span>
            )}
          </div>

          {/* Center SVG Focus Ring */}
          <div className="relative flex items-center justify-center w-[112px] h-[112px]">
            <svg width="112" height="112" viewBox="0 0 112 112">
              <circle
                cx="56"
                cy="56"
                r={ringRadius}
                fill="none"
                stroke="#18181B"
                strokeWidth="7"
              />
              <circle
                cx="56"
                cy="56"
                r={ringRadius}
                fill="none"
                stroke={edition.primary}
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringDashOffset}
                transform="rotate(-90 56 56)"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-[22px] font-bold font-mono tabular-nums tracking-tight text-white">
                {formatDuration(focusRemaining)}
              </span>
              <span
                className="text-[9px] font-mono uppercase tracking-[0.15em]"
                style={{ color: edition.secondary }}
              >
                {state.focusRunning ? "ACTIVE" : "READY"}
              </span>
            </div>
          </div>

          {/* Bottom Quote strictly within 24px safe-area */}
          <p className="w-full text-[11px] leading-[1.35] font-medium text-zinc-200 line-clamp-3">
            &ldquo;{activeQuote}&rdquo;
          </p>
        </div>
      )}

      {/* SCREEN 5: Mini-Ping */}
      {state.screenId === "mini-ping" && (
        <div className="w-full h-full bg-[#000000] p-[24px] flex flex-col justify-between items-center text-center">
          <div className="w-full flex items-center justify-between text-[10px] font-mono uppercase tracking-wider">
            <span className="text-[#FB7185]">MINI-PING</span>
            <span className="text-zinc-400">
              @{state.lastPing?.targetDeviceId ?? "demo-02"}
            </span>
          </div>

          <div className="flex flex-col items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#FB7185]/40 bg-[#FB7185]/10">
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="#FB7185"
                className="anim-heartbeat"
                aria-hidden="true"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
            <p className="text-[13px] font-semibold leading-snug text-white max-w-[184px] break-words">
              {state.lastPing?.text && state.lastPing.text.length > 0
                ? state.lastPing.text
                : "Heartbeat pulse"}
            </p>
          </div>

          <div className="w-full flex justify-center">
            <span
              className={`rounded-full px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider border ${
                state.lastPing?.acknowledged
                  ? "border-emerald-400/40 text-emerald-300 bg-emerald-500/10"
                  : "border-[#FB7185]/40 text-[#FB7185] bg-[#FB7185]/10"
              }`}
            >
              {state.lastPing?.acknowledged
                ? "Acked ✓"
                : "Tap Center to Ack"}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
