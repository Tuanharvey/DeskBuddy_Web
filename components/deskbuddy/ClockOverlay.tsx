"use client";

import { useEffect, useState } from "react";
import type { ClockLayout } from "@/lib/deskbuddy-data";

interface ClockOverlayProps {
  layout: ClockLayout;
  accentColor: string;
  subtitle?: string;
}

export function ClockOverlay({
  layout,
  accentColor,
  subtitle = "SUN 13",
}: ClockOverlayProps) {
  const [timeParts, setTimeParts] = useState<{ hh: string; mm: string }>({
    hh: "10",
    mm: "09",
  });

  useEffect(() => {
    const syncClock = () => {
      const now = new Date();
      setTimeParts({
        hh: String(now.getHours()).padStart(2, "0"),
        mm: String(now.getMinutes()).padStart(2, "0"),
      });
    };
    syncClock();
    const id = window.setInterval(syncClock, 15_000);
    return () => window.clearInterval(id);
  }, []);

  if (layout === "stacked-10-09") {
    return (
      <div className="pointer-events-none absolute inset-0 p-[24px] flex justify-end items-start">
        <div className="flex flex-col items-end leading-[0.86] rounded-xl bg-black/55 px-2.5 py-1.5 border border-white/10">
          <span
            className="text-[36px] font-bold tracking-tight tabular-nums text-white"
            style={{ textShadow: "0 1px 2px rgba(0,0,0,0.9)" }}
          >
            {timeParts.hh}
          </span>
          <span
            className="text-[36px] font-bold tracking-tight tabular-nums"
            style={{
              color: accentColor,
              textShadow: "0 1px 2px rgba(0,0,0,0.9)",
            }}
          >
            {timeParts.mm}
          </span>
        </div>
      </div>
    );
  }

  if (layout === "compact-17-05") {
    return (
      <div className="pointer-events-none absolute inset-0 p-[24px] flex flex-col justify-between items-center">
        <div className="flex items-center gap-2 rounded-full bg-black/65 px-3 py-1 border border-white/12">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: accentColor }}
          />
          <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-zinc-300">
            {subtitle}
          </span>
          <span className="text-[18px] font-bold tracking-tight tabular-nums text-white">
            {timeParts.hh}:{timeParts.mm}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-8 rounded-full bg-white/25 overflow-hidden">
            <span
              className="block h-full w-3/4 rounded-full"
              style={{ backgroundColor: accentColor }}
            />
          </span>
          <span className="text-[9px] font-mono text-zinc-300 bg-black/60 px-1.5 py-0.5 rounded">
            OLED 60HZ
          </span>
        </div>
      </div>
    );
  }

  // Default: top-horizontal
  return (
    <div className="pointer-events-none absolute inset-0 p-[24px] flex flex-col items-center justify-start">
      <div className="flex flex-col items-center rounded-xl bg-black/55 px-3 py-1 border border-white/10">
        <span className="text-[9px] font-mono uppercase tracking-[0.18em] text-zinc-300">
          {subtitle}
        </span>
        <span
          className="text-[32px] leading-none font-bold tracking-tight tabular-nums text-white"
          style={{ textShadow: "0 1px 2px rgba(0,0,0,0.9)" }}
        >
          {timeParts.hh}:{timeParts.mm}
        </span>
      </div>
    </div>
  );
}
