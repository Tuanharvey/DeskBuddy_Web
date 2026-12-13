"use client";

import Image from "next/image";
import { useState } from "react";
import {
  CLOCK_LAYOUTS,
  GALLERY_CATEGORIES,
  WATCH_THEMES,
  type ClockLayout,
  type EditionConfig,
  type GalleryFeed,
  type ThemeCategory,
  type WatchTheme,
} from "@/lib/deskbuddy-data";

interface GalleryPanelProps {
  activeThemeId: string;
  clockLayout: ClockLayout;
  favorites: string[];
  edition: EditionConfig;
  onSelectTheme: (theme: WatchTheme) => void;
  onToggleFavorite: (themeId: string) => void;
  onSelectClock: (layout: ClockLayout) => void;
}

export function GalleryPanel({
  activeThemeId,
  clockLayout,
  favorites,
  edition,
  onSelectTheme,
  onToggleFavorite,
  onSelectClock,
}: GalleryPanelProps) {
  const [feed, setFeed] = useState<GalleryFeed>("collections");
  const [category, setCategory] = useState<ThemeCategory>("all");

  const filteredThemes = WATCH_THEMES.filter((theme) => {
    if (feed === "favorites" && !favorites.includes(theme.id)) return false;
    if (feed === "collections" && theme.feed !== "collections" && category === "all") {
      return true;
    }
    if (feed === "for-you" && theme.feed !== "for-you" && category === "all") {
      return true;
    }
    if (category !== "all" && theme.category !== category) return false;
    return true;
  }).sort((a, b) => {
    if (feed === "collections") {
      return (a.feed === "collections" ? 0 : 1) - (b.feed === "collections" ? 0 : 1);
    }
    if (feed === "for-you") {
      return (a.feed === "for-you" ? 0 : 1) - (b.feed === "for-you" ? 0 : 1);
    }
    return 0;
  });

  return (
    <div className="space-y-5">
      {/* Feed Tabs + Clock Style Selector */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          className="inline-flex rounded-xl bg-[#09090B] p-1 border border-[#26262E]"
          role="tablist"
          aria-label="Gallery Feeds"
        >
          {(
            [
              { id: "collections", label: "Collections" },
              { id: "for-you", label: "For You" },
              { id: "favorites", label: `Favorites (${favorites.length})` },
            ] as { id: GalleryFeed; label: string }[]
          ).map((tab) => {
            const active = feed === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFeed(tab.id)}
                className={`min-h-[44px] px-3.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[#1C1C22] text-white border border-white/10"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 3 Clock Digit Layouts */}
        <div className="flex flex-wrap items-center gap-1.5">
          {CLOCK_LAYOUTS.map((clk) => {
            const active = clockLayout === clk.id;
            return (
              <button
                key={clk.id}
                type="button"
                onClick={() => onSelectClock(clk.id)}
                className="min-h-[44px] px-3 rounded-xl text-xs font-mono border transition-colors cursor-pointer"
                style={{
                  borderColor: active ? edition.primary : "#26262E",
                  backgroundColor: active ? `${edition.primary}18` : "#09090B",
                  color: active ? "#FFFFFF" : "#A1A1AA",
                }}
              >
                {clk.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 5 Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {GALLERY_CATEGORIES.map((cat) => {
          const active = category === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className="min-h-[44px] px-3.5 rounded-full text-xs font-medium border transition-colors cursor-pointer"
              style={{
                borderColor: active ? edition.secondary : "#26262E",
                backgroundColor: active ? `${edition.secondary}1A` : "#09090B",
                color: active ? "#FFFFFF" : "#A1A1AA",
              }}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Theme Grid */}
      {filteredThemes.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#26262E] bg-[#09090B] p-8 text-center">
          <p className="text-sm text-zinc-400">
            No themes saved in Favorites yet. Tap the heart on any theme below.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {filteredThemes.map((theme) => {
            const isSelected = activeThemeId === theme.id;
            const isFav = favorites.includes(theme.id);
            return (
              <div
                key={theme.id}
                className="group relative rounded-2xl border bg-[#09090B] p-2 transition-colors"
                style={{
                  borderColor: isSelected ? edition.primary : "#26262E",
                }}
              >
                <button
                  type="button"
                  onClick={() => onSelectTheme(theme)}
                  className="w-full text-left cursor-pointer"
                >
                  <div className="relative aspect-[6/7] w-full rounded-xl overflow-hidden bg-black border border-white/5">
                    {theme.proceduralKind === "signal-lost-404" ? (
                      <div className="w-full h-full flex flex-col items-center justify-center p-3 text-center bg-black">
                        <span className="text-[10px] font-mono text-[#FB7185]">
                          404
                        </span>
                        <span className="text-xs font-mono font-bold text-white mt-0.5">
                          SIGNAL LOST
                        </span>
                      </div>
                    ) : (
                      <Image
                        src={theme.imageSrc ?? "/buddyscreens/neon-eyes.png"}
                        alt={theme.title}
                        width={240}
                        height={280}
                        unoptimized
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    )}
                    <div className="pointer-events-none absolute top-2 left-2 flex items-center gap-1">
                      {theme.isLive && (
                        <span className="rounded-full bg-black/80 border border-white/15 px-1.5 py-0.5 text-[9px] font-mono text-emerald-300">
                          LIVE
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="mt-2 px-1">
                    <div className="text-xs font-semibold text-zinc-100 truncate">
                      {theme.title}
                    </div>
                    <div className="text-[10px] text-zinc-400 truncate">
                      {theme.categoryLabel}
                    </div>
                  </div>
                </button>

                {/* >= 44x44px Heart Favorite Button */}
                <button
                  type="button"
                  onClick={() => onToggleFavorite(theme.id)}
                  aria-label={
                    isFav
                      ? `Remove ${theme.title} from Favorites`
                      : `Save ${theme.title} to Favorites`
                  }
                  className="absolute top-2.5 right-2.5 h-[44px] w-[44px] rounded-full flex items-center justify-center bg-black/75 border border-white/15 hover:bg-black transition-colors cursor-pointer"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill={isFav ? "#FB7185" : "none"}
                    stroke={isFav ? "#FB7185" : "#E4E4E7"}
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
