"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { playTouchChime, playVoicePhrase } from "@/lib/audio-engine";
import {
  BUDDY_SCREENS,
  CLOCK_LAYOUTS,
  EDITIONS,
  LIVING_MOODS,
  PHOTO_TEMPLATES,
  type AccessoryId,
  type BuddyScreenId,
  type ClockLayout,
  type EditionId,
  type FocusMode,
  type LivingMood,
  type QuotePackId,
  type WatchTheme,
} from "@/lib/deskbuddy-data";
import {
  getDefaultDeviceState,
  getTelemetryHistory,
  getTransportMode,
  loadDeviceState,
  persistDeviceState,
  sendDeviceCommand,
  subscribeDeviceState,
  type CompactCommandPayload,
  type CustomWallpaperDraft,
  type DeviceStateSnapshot,
  type TransportTelemetryEntry,
} from "@/lib/device-transport";
import { AudioVoiceCard } from "./AudioVoiceCard";
import { BlindBoxCard } from "./BlindBoxCard";
import { DigitalTwinChassis } from "./DigitalTwinChassis";
import { FocusAuraPanel } from "./FocusAuraPanel";
import { GalleryPanel } from "./GalleryPanel";
import { MiniPingPanel } from "./MiniPingPanel";
import { PhotoStudioPanel } from "./PhotoStudioPanel";
import { TransportInspector } from "./TransportInspector";

interface DeskBuddyWorkspaceProps {
  initialDeviceId: string;
}

export function DeskBuddyWorkspace({
  initialDeviceId,
}: DeskBuddyWorkspaceProps) {
  const [state, setState] = useState<DeviceStateSnapshot>(() =>
    getDefaultDeviceState(initialDeviceId)
  );
  const stateRef = useRef<DeviceStateSnapshot>(state);
  const [telemetry, setTelemetry] = useState<TransportTelemetryEntry[]>([]);
  const [patPulse, setPatPulse] = useState(0);
  const [ledFlash, setLedFlash] = useState(false);

  const transportMode = getTransportMode();
  const edition =
    EDITIONS.find((e) => e.id === state.editionId) ?? EDITIONS[1];

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  // Hydrate Mock local state asynchronously after mount & subscribe to 2-way device updates
  useEffect(() => {
    const hydrateId = window.setTimeout(() => {
      const loaded = loadDeviceState(initialDeviceId);
      stateRef.current = loaded;
      setState(loaded);
      setTelemetry(getTelemetryHistory(initialDeviceId));
    }, 0);

    const unsubscribe = subscribeDeviceState(initialDeviceId, (nextSnap) => {
      stateRef.current = nextSnap;
      setState(nextSnap);
      setTelemetry(getTelemetryHistory(initialDeviceId));
    });
    return () => {
      window.clearTimeout(hydrateId);
      unsubscribe();
    };
  }, [initialDeviceId]);

  const pulseLed = useCallback(() => {
    setLedFlash(true);
    window.setTimeout(() => setLedFlash(false), 220);
  }, []);

  const dispatchCommand = useCallback(
    async (
      cmd: Omit<CompactCommandPayload, "ts">,
      optimisticPatch?: Partial<DeviceStateSnapshot>
    ) => {
      pulseLed();
      const prev = stateRef.current;
      const next = optimisticPatch ? { ...prev, ...optimisticPatch } : prev;
      stateRef.current = next;
      setState(next);
      await sendDeviceCommand(
        initialDeviceId,
        { ...cmd, ts: Math.floor(Date.now() / 1000) },
        next
      ).catch(() => {});
    },
    [initialDeviceId, pulseLed]
  );

  // Focus countdown / count-up interval
  useEffect(() => {
    if (!state.focusRunning) return;
    const id = window.setInterval(() => {
      setState((prev) => {
        if (!prev.focusRunning) return prev;
        const target =
          prev.focusMode === "25p"
            ? 25 * 60
            : prev.focusMode === "50p"
              ? 50 * 60
              : null;
        const nextElapsed = prev.focusElapsedSeconds + 1;

        if (target !== null && nextElapsed >= target) {
          playTouchChime("complete", prev.audioVolume, prev.audioMuted);
          const completed: DeviceStateSnapshot = {
            ...prev,
            focusRunning: false,
            focusElapsedSeconds: target,
            mood: "fireworks",
          };
          persistDeviceState(completed);
          return completed;
        }
        const ticked = { ...prev, focusElapsedSeconds: nextElapsed };
        persistDeviceState(ticked);
        return ticked;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [state.focusRunning]);

  const handleSelectEdition = (editionId: EditionId) => {
    playTouchChime("tap", state.audioVolume, state.audioMuted);
    dispatchCommand({ t: "SET_EDITION", v: editionId }, { editionId });
  };

  const handleSelectScreen = (screenId: BuddyScreenId) => {
    playTouchChime("tap", state.audioVolume, state.audioMuted);
    dispatchCommand({ t: "SET_SCREEN", v: screenId }, { screenId });
  };

  const handleSelectMood = (mood: LivingMood) => {
    playTouchChime("tap", state.audioVolume, state.audioMuted);
    if (mood === "happy") setPatPulse((p) => p + 1);
    dispatchCommand(
      { t: "SET_MOOD", v: mood },
      { mood, screenId: "living-face" }
    );
  };

  const handleSelectTheme = (theme: WatchTheme) => {
    playTouchChime("tap", state.audioVolume, state.audioMuted);
    dispatchCommand(
      {
        t: "SET_THEME",
        v: theme.id,
        m: { clk: theme.defaultClock },
      },
      {
        themeId: theme.id,
        clockLayout: theme.defaultClock,
        screenId: "gallery",
      }
    );
  };

  const handleToggleFavorite = (themeId: string) => {
    playTouchChime("tap", state.audioVolume, state.audioMuted);
    const exists = state.favorites.includes(themeId);
    const nextFavs = exists
      ? state.favorites.filter((id) => id !== themeId)
      : [...state.favorites, themeId];
    const nextSnap = { ...state, favorites: nextFavs };
    setState(nextSnap);
    persistDeviceState(nextSnap);
  };

  const handleSelectClock = (clockLayout: ClockLayout) => {
    playTouchChime("tap", state.audioVolume, state.audioMuted);
    dispatchCommand({ t: "SET_CLOCK", v: clockLayout }, { clockLayout });
  };

  const handleDraftChange = (draft: CustomWallpaperDraft) => {
    const stampedDraft = { ...draft, updatedAt: Date.now() };
    const nextSnap = {
      ...state,
      wallpaperDraft: stampedDraft,
      screenId: "photo-studio" as BuddyScreenId,
    };
    stateRef.current = nextSnap;
    setState(nextSnap);
    persistDeviceState(nextSnap);
  };

  const handleFocusMode = (focusMode: FocusMode) => {
    playTouchChime("tap", state.audioVolume, state.audioMuted);
    dispatchCommand(
      { t: "SET_FOCUS", v: focusMode, m: { run: false, sec: 0 } },
      { focusMode, focusRunning: false, focusElapsedSeconds: 0 }
    );
  };

  const handleToggleFocusRun = () => {
    const nextRun = !state.focusRunning;
    playTouchChime("tap", state.audioVolume, state.audioMuted);
    dispatchCommand(
      {
        t: "SET_FOCUS",
        v: state.focusMode,
        m: { run: nextRun, sec: state.focusElapsedSeconds },
      },
      {
        focusRunning: nextRun,
        mood: nextRun ? "focus" : state.mood,
      }
    );
  };

  const handleResetFocus = () => {
    playTouchChime("tap", state.audioVolume, state.audioMuted);
    const nextMood: LivingMood =
      state.focusRunning && state.focusElapsedSeconds > 5 ? "sulky" : "idle";
    dispatchCommand(
      { t: "SET_FOCUS", v: state.focusMode, m: { run: false, sec: 0 } },
      { focusRunning: false, focusElapsedSeconds: 0, mood: nextMood }
    );
  };

  const handleToggleTicker = (tickerEnabled: boolean) => {
    dispatchCommand(
      { t: "SET_TICKER", v: tickerEnabled },
      { tickerEnabled }
    );
  };

  const handleTickerText = (tickerText: string) => {
    dispatchCommand(
      { t: "SET_TICKER", v: state.tickerEnabled, m: { txt: tickerText } },
      { tickerText }
    );
  };

  const handleSelectQuote = (quotePack: QuotePackId, quoteIndex: number) => {
    playTouchChime("tap", state.audioVolume, state.audioMuted);
    dispatchCommand(
      { t: "SET_QUOTE", v: quotePack, m: { idx: quoteIndex } },
      { quotePack, quoteIndex }
    );
  };

  const handleSendPing = (
    targetDeviceId: string,
    kind: "heartbeat" | "text",
    text: string
  ) => {
    playTouchChime("ping", state.audioVolume, state.audioMuted);
    const ts = Math.floor(Date.now() / 1000);
    dispatchCommand(
      {
        t: "SEND_PING",
        v: text.slice(0, 40),
        m: { to: targetDeviceId, k: kind },
      },
      {
        screenId: "mini-ping",
        lastPing: {
          targetDeviceId,
          kind,
          text: text.slice(0, 40),
          color: "#FB7185",
          acknowledged: false,
          ts,
        },
      }
    );
  };

  const handleAckPing = () => {
    playTouchChime("complete", state.audioVolume, state.audioMuted);
    dispatchCommand(
      { t: "ACK_PING", v: true },
      state.lastPing
        ? { lastPing: { ...state.lastPing, acknowledged: true } }
        : undefined
    );
  };

  const handleSelectAccessory = (accessoryId: AccessoryId) => {
    playTouchChime("tap", state.audioVolume, state.audioMuted);
    const nextUnlocked = state.unlockedAccessories.includes(accessoryId)
      ? state.unlockedAccessories
      : [...state.unlockedAccessories, accessoryId];
    dispatchCommand(
      { t: "SET_ACCESSORY", v: accessoryId },
      { accessoryId, unlockedAccessories: nextUnlocked }
    );
  };

  const handleUnboxAccessory = (accessoryId: AccessoryId) => {
    playTouchChime("unbox", state.audioVolume, state.audioMuted);
    const nextUnlocked = state.unlockedAccessories.includes(accessoryId)
      ? state.unlockedAccessories
      : [...state.unlockedAccessories, accessoryId];
    dispatchCommand(
      { t: "SET_ACCESSORY", v: accessoryId },
      { accessoryId, unlockedAccessories: nextUnlocked }
    );
  };

  const handleVolumeChange = (audioVolume: number) => {
    const audioMuted = audioVolume === 0;
    dispatchCommand(
      { t: "SET_AUDIO", v: audioVolume, m: { mute: audioMuted } },
      { audioVolume, audioMuted }
    );
  };

  const handleToggleMute = () => {
    const nextMuted = !state.audioMuted;
    dispatchCommand(
      { t: "SET_AUDIO", v: state.audioVolume, m: { mute: nextMuted } },
      { audioMuted: nextMuted }
    );
  };

  const handlePlayPhrase = (phraseId: string, text: string) => {
    playVoicePhrase(text, state.audioVolume, state.audioMuted);
    dispatchCommand(
      {
        t: "SET_AUDIO",
        v: state.audioVolume,
        m: { mute: state.audioMuted, phr: phraseId },
      },
      { activePhraseId: phraseId }
    );
  };

  // 2-way synchronized Flush Touch Bar handler (Left - Center - Right)
  const handleTouchZone = (zone: "left" | "center" | "right") => {
    const idx = BUDDY_SCREENS.findIndex((s) => s.id === state.screenId);
    if (zone === "left" || zone === "right") {
      const nextIdx =
        zone === "right"
          ? (idx + 1) % BUDDY_SCREENS.length
          : (idx - 1 + BUDDY_SCREENS.length) % BUDDY_SCREENS.length;
      const nextScreen = BUDDY_SCREENS[nextIdx].id;
      playTouchChime("tap", state.audioVolume, state.audioMuted);
      dispatchCommand(
        { t: "TOUCH_EVENT", v: zone, m: { scr: nextScreen } },
        { screenId: nextScreen }
      );
      return;
    }

    // Center zone context-aware interaction
    if (state.screenId === "living-face") {
      setPatPulse((p) => p + 1);
      playTouchChime("tap", state.audioVolume, state.audioMuted);
      dispatchCommand(
        { t: "SET_MOOD", v: "happy" },
        { mood: "happy" }
      );
    } else if (state.screenId === "gallery") {
      const clkIdx = CLOCK_LAYOUTS.findIndex((c) => c.id === state.clockLayout);
      const nextClk = CLOCK_LAYOUTS[(clkIdx + 1) % CLOCK_LAYOUTS.length].id;
      handleSelectClock(nextClk);
    } else if (state.screenId === "photo-studio") {
      const curTpl = state.wallpaperDraft?.template ?? "full-bleed";
      const tplIdx = PHOTO_TEMPLATES.findIndex((t) => t.id === curTpl);
      const nextTpl = PHOTO_TEMPLATES[(tplIdx + 1) % PHOTO_TEMPLATES.length].id;
      handleDraftChange({
        template: nextTpl,
        sourceName: state.wallpaperDraft?.sourceName ?? "Preset",
        croppedDataUrl:
          state.wallpaperDraft?.croppedDataUrl ??
          "/buddyscreens/edgerunners-vibe.png",
        overlayOpacity: state.wallpaperDraft?.overlayOpacity ?? 0.45,
        isFallbackStatic: state.wallpaperDraft?.isFallbackStatic ?? false,
        updatedAt: Date.now(),
      });
    } else if (state.screenId === "focus-aura") {
      handleToggleFocusRun();
    } else if (state.screenId === "mini-ping") {
      handleAckPing();
    }
  };

  return (
    <div className="min-h-screen bg-[#09090B] bg-cyber-grid text-zinc-100">
      {/* Zero-Friction Top Header (No login, no ads, no popups) */}
      <header className="border-b border-[#26262E] bg-[#09090B]/90 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="h-9 w-9 rounded-xl flex items-center justify-center font-mono font-bold text-xs text-black shrink-0"
              style={{
                background: `linear-gradient(135deg, ${edition.primary}, ${edition.secondary})`,
              }}
            >
              DB
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-sm sm:text-base font-semibold tracking-tight text-white truncate">
                  DeskBuddy // Live Studio
                </h1>
                <span className="rounded-full border border-[#26262E] bg-[#141418] px-2 py-0.5 text-[10px] font-mono text-zinc-300">
                  /d/{state.deviceId}
                </span>
              </div>
              <p className="text-[11px] text-zinc-400 truncate">
                240×280 True OLED Digital Twin • Zero-Friction Companion
              </p>
            </div>
          </div>

          {/* Synchronized 3-Edition Switcher */}
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="DeskBuddy Editions"
          >
            {EDITIONS.map((ed) => {
              const active = ed.id === edition.id;
              return (
                <button
                  key={ed.id}
                  type="button"
                  onClick={() => handleSelectEdition(ed.id)}
                  className="min-h-[44px] px-3 rounded-xl border text-xs font-mono font-medium transition-colors cursor-pointer flex items-center gap-2"
                  style={{
                    borderColor: active ? ed.primary : "#26262E",
                    backgroundColor: active ? `${ed.primary}1A` : "#141418",
                    color: active ? "#FFFFFF" : "#A1A1AA",
                  }}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: ed.primary }}
                  />
                  <span>{ed.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Split Workspace: Sticky Digital Twin (Top on Mobile, Left on Desktop) */}
      <main className="mx-auto max-w-7xl px-4 py-5 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[330px_1fr] gap-6 items-start">
          {/* Sticky Live Digital Twin */}
          <aside className="sticky top-0 z-30 -mx-4 px-4 py-3 bg-[#09090B]/95 border-b border-[#26262E] lg:static lg:mx-0 lg:px-0 lg:py-0 lg:bg-transparent lg:border-b-0 lg:sticky lg:top-6">
            <div className="rounded-3xl border border-[#26262E] bg-[#141418] p-4 sm:p-5 flex flex-col items-center">
              <DigitalTwinChassis
                state={state}
                edition={edition}
                patPulse={patPulse}
                ledFlash={ledFlash}
                onTouchZone={handleTouchZone}
              />
            </div>
          </aside>

          {/* Right / Lower Bento Deck */}
          <div className="space-y-5 min-w-0">
            {/* Primary 5-Screen Bento Card */}
            <section className="rounded-3xl border border-[#26262E] bg-[#141418] p-4 sm:p-6">
              {/* 5 Buddy Screen Tabs (Synced with Flush Touch Bar) */}
              <div
                className="flex flex-wrap gap-2 pb-4 mb-5 border-b border-[#26262E]"
                role="tablist"
                aria-label="DeskBuddy 5 Screens"
              >
                {BUDDY_SCREENS.map((scr) => {
                  const active = state.screenId === scr.id;
                  return (
                    <button
                      key={scr.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleSelectScreen(scr.id)}
                      className="min-h-[44px] px-3.5 rounded-xl border text-xs font-medium transition-colors cursor-pointer"
                      style={{
                        borderColor: active ? edition.primary : "#26262E",
                        backgroundColor: active
                          ? `${edition.primary}20`
                          : "#09090B",
                        color: active ? "#FFFFFF" : "#A1A1AA",
                      }}
                    >
                      {scr.shortLabel}
                    </button>
                  );
                })}
              </div>

              {/* Screen 1: Living Face (60 FPS) Controls */}
              {state.screenId === "living-face" && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="text-base font-semibold text-white">
                        Living Face (60 FPS OLED)
                      </h2>
                      <p className="text-xs text-zinc-400">
                        Blur-free vector eyes engineered for smooth LVGL v9
                        porting on ESP32-S3-N16R8.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setPatPulse((p) => p + 1);
                        handleSelectMood("happy");
                      }}
                      className="min-h-[44px] px-4 rounded-xl text-xs font-semibold text-black cursor-pointer"
                      style={{
                        background: `linear-gradient(135deg, ${edition.primary}, ${edition.secondary})`,
                      }}
                    >
                      Pat Head (Bounce)
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {LIVING_MOODS.map((m) => {
                      const active = state.mood === m.id;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => handleSelectMood(m.id)}
                          className="min-h-[56px] rounded-2xl border p-3 text-left transition-colors cursor-pointer"
                          style={{
                            borderColor: active ? edition.primary : "#26262E",
                            backgroundColor: active
                              ? `${edition.primary}18`
                              : "#09090B",
                          }}
                        >
                          <div className="text-xs font-semibold text-white">
                            {m.label}
                          </div>
                          <div className="text-[11px] text-zinc-400 mt-0.5">
                            {m.caption}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Screen 2: Watch & Live Theme Gallery */}
              {state.screenId === "gallery" && (
                <GalleryPanel
                  activeThemeId={state.themeId}
                  clockLayout={state.clockLayout}
                  favorites={state.favorites}
                  edition={edition}
                  onSelectTheme={handleSelectTheme}
                  onToggleFavorite={handleToggleFavorite}
                  onSelectClock={handleSelectClock}
                />
              )}

              {/* Screen 3: Personalized Photo Watch Studio */}
              {state.screenId === "photo-studio" && (
                <PhotoStudioPanel
                  deviceId={state.deviceId}
                  draft={state.wallpaperDraft}
                  edition={edition}
                  onDraftChange={handleDraftChange}
                  onUploaded={() =>
                    setTelemetry(getTelemetryHistory(state.deviceId))
                  }
                />
              )}

              {/* Screen 4: Smart Focus & Aura Quotes */}
              {state.screenId === "focus-aura" && (
                <FocusAuraPanel
                  focusMode={state.focusMode}
                  focusRunning={state.focusRunning}
                  focusElapsedSeconds={state.focusElapsedSeconds}
                  tickerEnabled={state.tickerEnabled}
                  tickerText={state.tickerText}
                  quotePack={state.quotePack}
                  quoteIndex={state.quoteIndex}
                  edition={edition}
                  onModeChange={handleFocusMode}
                  onToggleRun={handleToggleFocusRun}
                  onReset={handleResetFocus}
                  onToggleTicker={handleToggleTicker}
                  onTickerTextChange={handleTickerText}
                  onSelectQuote={handleSelectQuote}
                />
              )}

              {/* Screen 5: Mini-Ping */}
              {state.screenId === "mini-ping" && (
                <MiniPingPanel
                  lastPing={state.lastPing}
                  onSendPing={handleSendPing}
                  onAckPing={handleAckPing}
                />
              )}
            </section>

            {/* Shared Magnetic Blind-Box & I2S Voice Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <BlindBoxCard
                activeAccessoryId={state.accessoryId}
                unlockedAccessories={state.unlockedAccessories}
                edition={edition}
                onSelectAccessory={handleSelectAccessory}
                onUnboxAccessory={handleUnboxAccessory}
              />
              <AudioVoiceCard
                volume={state.audioVolume}
                muted={state.audioMuted}
                activePhraseId={state.activePhraseId}
                edition={edition}
                onVolumeChange={handleVolumeChange}
                onToggleMute={handleToggleMute}
                onPlayPhrase={handlePlayPhrase}
              />
            </div>

            {/* Unified Transport Telemetry Card */}
            <TransportInspector
              deviceId={state.deviceId}
              mode={transportMode}
              entries={telemetry}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
