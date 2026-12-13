"use client";

import { useRef, useState } from "react";
import {
  BUDDY_SCREENS,
  MAGNETIC_ACCESSORIES,
  type AccessoryId,
  type EditionConfig,
} from "@/lib/deskbuddy-data";
import type { DeviceStateSnapshot } from "@/lib/device-transport";
import { BuddyScreenViewport } from "./BuddyScreenViewport";

interface DigitalTwinChassisProps {
  state: DeviceStateSnapshot;
  edition: EditionConfig;
  patPulse: number;
  ledFlash: boolean;
  onTouchZone: (zone: "left" | "center" | "right") => void;
}

function MagneticAccessoryRender({ accessoryId }: { accessoryId: AccessoryId }) {
  if (accessoryId === "none") return null;

  if (accessoryId === "sprout") {
    return (
      <div
        className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 z-20"
        title="Mầm cây nam châm"
      >
        <svg width="46" height="40" viewBox="0 0 46 40" aria-hidden="true">
          <path
            d="M23 38 C23 24, 23 16, 23 14"
            stroke="#34D399"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M23 16 C12 6, 4 12, 8 20 C12 25, 20 22, 23 16 Z"
            fill="#A7F3D0"
            stroke="#059669"
            strokeWidth="1.5"
          />
          <path
            d="M23 15 C34 5, 42 11, 38 19 C34 24, 26 21, 23 15 Z"
            fill="#6EE7B7"
            stroke="#059669"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    );
  }

  if (accessoryId === "cat-ears") {
    return (
      <div
        className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 w-[184px] flex justify-between z-20"
        title="Tai mèo nam châm"
      >
        <svg width="44" height="36" viewBox="0 0 44 36" aria-hidden="true">
          <polygon
            points="6,34 14,4 38,28"
            fill="#18181B"
            stroke="#EC4899"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <polygon points="12,30 16,13 30,27" fill="#EC4899" opacity="0.55" />
        </svg>
        <svg width="44" height="36" viewBox="0 0 44 36" aria-hidden="true">
          <polygon
            points="38,34 30,4 6,28"
            fill="#18181B"
            stroke="#38BDF8"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <polygon points="32,30 28,13 14,27" fill="#38BDF8" opacity="0.55" />
        </svg>
      </div>
    );
  }

  if (accessoryId === "grad-cap") {
    return (
      <div
        className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 z-20"
        title="Mũ tốt nghiệp nam châm"
      >
        <svg width="74" height="38" viewBox="0 0 74 38" aria-hidden="true">
          <polygon
            points="37,4 70,15 37,26 4,15"
            fill="#1E1B4B"
            stroke="#818CF8"
            strokeWidth="2"
          />
          <rect
            x="19"
            y="21"
            width="36"
            height="12"
            rx="3"
            fill="#1E1B4B"
            stroke="#818CF8"
            strokeWidth="1.5"
          />
          <line x1="63" y1="16" x2="63" y2="32" stroke="#F59E0B" strokeWidth="2.5" />
          <circle cx="63" cy="33" r="3" fill="#F59E0B" />
        </svg>
      </div>
    );
  }

  if (accessoryId === "secret-gold") {
    return (
      <div
        className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 z-20"
        title="Secret Gold Crown"
      >
        <svg width="68" height="38" viewBox="0 0 68 38" aria-hidden="true">
          <defs>
            <linearGradient id="secretCrownGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
          </defs>
          <polygon
            points="8,32 10,10 24,20 34,5 44,20 58,10 60,32"
            fill="url(#secretCrownGrad)"
            stroke="#FEF3C7"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="34" cy="23" r="3" fill="#FB7185" />
        </svg>
      </div>
    );
  }

  // Sunglasses mount over the upper eye line inside the twin frame
  return (
    <div
      className="pointer-events-none absolute top-[108px] left-1/2 -translate-x-1/2 z-30"
      title="Kính râm nam châm"
    >
      <svg width="174" height="44" viewBox="0 0 174 44" aria-hidden="true">
        <rect
          x="10"
          y="6"
          width="66"
          height="32"
          rx="10"
          fill="rgba(9,9,11,0.82)"
          stroke="#38BDF8"
          strokeWidth="2.5"
        />
        <rect
          x="98"
          y="6"
          width="66"
          height="32"
          rx="10"
          fill="rgba(9,9,11,0.82)"
          stroke="#38BDF8"
          strokeWidth="2.5"
        />
        <line x1="76" y1="16" x2="98" y2="16" stroke="#38BDF8" strokeWidth="3" />
        <line x1="20" y1="14" x2="36" y2="14" stroke="#A7F3D0" strokeWidth="2" opacity="0.7" />
        <line x1="108" y1="14" x2="124" y2="14" stroke="#A7F3D0" strokeWidth="2" opacity="0.7" />
      </svg>
    </div>
  );
}

export function DigitalTwinChassis({
  state,
  edition,
  patPulse,
  ledFlash,
  onTouchZone,
}: DigitalTwinChassisProps) {
  const pointerStartX = useRef<number | null>(null);
  const [activeZone, setActiveZone] = useState<"left" | "center" | "right" | null>(
    null
  );

  const activeScreenMeta =
    BUDDY_SCREENS.find((s) => s.id === state.screenId) ?? BUDDY_SCREENS[0];
  const activeAcc =
    MAGNETIC_ACCESSORIES.find((a) => a.id === state.accessoryId) ??
    MAGNETIC_ACCESSORIES[0];

  const handleTouchPress = (zone: "left" | "center" | "right") => {
    setActiveZone(zone);
    onTouchZone(zone);
    window.setTimeout(() => setActiveZone(null), 160);
  };

  return (
    <section
      aria-label="Live Digital Twin 240x280"
      className="flex flex-col items-center w-full"
    >
      {/* Top Edition & Magnetic Accessory Pill */}
      <div className="mb-3 flex flex-wrap items-center justify-center gap-2 text-[11px] font-mono">
        <span
          className="rounded-full border px-2.5 py-0.5 tracking-wider uppercase"
          style={{
            borderColor: `${edition.primary}55`,
            color: edition.primary,
            backgroundColor: edition.shellTint,
          }}
        >
          {edition.name}
        </span>
        {activeAcc.id !== "none" && (
          <span className="rounded-full border border-[#26262E] bg-[#141418] px-2.5 py-0.5 text-zinc-300">
            {activeAcc.viName}
          </span>
        )}
      </div>

      {/* Hardware Shell with Dual-Neon Rim Accent */}
      <div className="relative pt-4">
        <MagneticAccessoryRender accessoryId={state.accessoryId} />

        {/* Dual-neon outer rim */}
        <div
          className="relative rounded-[44px] p-[2px]"
          style={{
            background: `linear-gradient(135deg, ${edition.primary}, ${edition.secondary})`,
            boxShadow: `0 0 28px -8px ${edition.primary}66`,
          }}
        >
          {/* Matte anodized desk chassis */}
          <div
            className="rounded-[42px] p-3.5 flex flex-col items-center border border-white/10"
            style={{ backgroundColor: edition.chassisFinish }}
          >
            {/* Subtle hardware status strip + IO7 LED */}
            <div className="w-[240px] mb-2 px-2 flex items-center justify-between text-[9px] font-mono uppercase tracking-[0.16em] text-zinc-400">
              <span>{activeScreenMeta.shortLabel}</span>
              <span className="flex items-center gap-1.5">
                <span
                  className="inline-block h-2 w-2 rounded-full transition-transform duration-150"
                  style={{
                    backgroundColor: ledFlash ? "#FFFFFF" : edition.secondary,
                    transform: ledFlash ? "scale(1.4)" : "scale(1)",
                  }}
                />
                1.69&quot; OLED
              </span>
            </div>

            {/* Exact 240x280 px ST7789 Display Surface */}
            <div
              className="rounded-[34px] ring-1 ring-white/15 bg-black"
              onPointerDown={(e) => {
                pointerStartX.current = e.clientX;
              }}
              onPointerUp={(e) => {
                if (pointerStartX.current === null) return;
                const dx = e.clientX - pointerStartX.current;
                pointerStartX.current = null;
                if (dx > 36) handleTouchPress("left");
                else if (dx < -36) handleTouchPress("right");
              }}
            >
              <BuddyScreenViewport
                state={state}
                edition={edition}
                patPulse={patPulse}
              />
            </div>

            {/* 3-Zone Flush Touch Bar (Left - Center - Right), min >= 44x44px touch target */}
            <div
              className="mt-3 w-[240px] rounded-2xl bg-[#09090B] border border-[#26262E] p-1 grid grid-cols-3 gap-1"
              role="group"
              aria-label="Flush Touch Bar 3 Zones"
            >
              <button
                type="button"
                onClick={() => handleTouchPress("left")}
                className={`min-h-[44px] min-w-[44px] rounded-xl flex flex-col items-center justify-center text-[11px] font-mono transition-colors cursor-pointer ${
                  activeZone === "left"
                    ? "bg-white/15 text-white"
                    : "text-zinc-300 hover:bg-white/5"
                }`}
                aria-label="Flush Touch Bar Left - Previous Screen"
              >
                <span className="text-sm leading-none">&lsaquo;</span>
                <span className="text-[9px] text-zinc-400 mt-0.5">PREV</span>
              </button>

              <button
                type="button"
                onClick={() => handleTouchPress("center")}
                className="min-h-[44px] min-w-[44px] rounded-xl flex flex-col items-center justify-center text-[11px] font-mono transition-colors cursor-pointer border"
                style={{
                  borderColor:
                    activeZone === "center"
                      ? edition.primary
                      : "rgba(255,255,255,0.08)",
                  backgroundColor:
                    activeZone === "center"
                      ? `${edition.primary}25`
                      : "rgba(255,255,255,0.04)",
                  color: "#F8FAFC",
                }}
                aria-label="Flush Touch Bar Center - Confirm or Interact"
              >
                <span
                  className="h-1.5 w-6 rounded-full mb-1"
                  style={{ backgroundColor: edition.primary }}
                />
                <span className="text-[9px] tracking-wider">TAP / ACT</span>
              </button>

              <button
                type="button"
                onClick={() => handleTouchPress("right")}
                className={`min-h-[44px] min-w-[44px] rounded-xl flex flex-col items-center justify-center text-[11px] font-mono transition-colors cursor-pointer ${
                  activeZone === "right"
                    ? "bg-white/15 text-white"
                    : "text-zinc-300 hover:bg-white/5"
                }`}
                aria-label="Flush Touch Bar Right - Next Screen"
              >
                <span className="text-sm leading-none">&rsaquo;</span>
                <span className="text-[9px] text-zinc-400 mt-0.5">NEXT</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
