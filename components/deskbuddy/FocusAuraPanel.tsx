"use client";

import {
  AURA_QUOTES,
  QUOTE_PACK_META,
  type EditionConfig,
  type FocusMode,
  type QuotePackId,
} from "@/lib/deskbuddy-data";

interface FocusAuraPanelProps {
  focusMode: FocusMode;
  focusRunning: boolean;
  focusElapsedSeconds: number;
  tickerEnabled: boolean;
  tickerText: string;
  quotePack: QuotePackId;
  quoteIndex: number;
  edition: EditionConfig;
  onModeChange: (mode: FocusMode) => void;
  onToggleRun: () => void;
  onReset: () => void;
  onToggleTicker: (enabled: boolean) => void;
  onTickerTextChange: (txt: string) => void;
  onSelectQuote: (pack: QuotePackId, index: number) => void;
}

export function FocusAuraPanel({
  focusMode,
  focusRunning,
  focusElapsedSeconds,
  tickerEnabled,
  tickerText,
  quotePack,
  quoteIndex,
  edition,
  onModeChange,
  onToggleRun,
  onReset,
  onToggleTicker,
  onTickerTextChange,
  onSelectQuote,
}: FocusAuraPanelProps) {
  const quotes = AURA_QUOTES[quotePack];
  const currentQuote = quotes[quoteIndex % quotes.length];

  return (
    <div className="space-y-5">
      {/* Focus Mode Selector */}
      <div className="grid grid-cols-3 gap-2.5">
        {(
          [
            { id: "25p", title: "25p Pomodoro", sub: "Classic sprint" },
            { id: "50p", title: "50p Deep Work", sub: "Extended block" },
            { id: "flow", title: "Flow State", sub: "Count-up mode" },
          ] as { id: FocusMode; title: string; sub: string }[]
        ).map((m) => {
          const active = focusMode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => onModeChange(m.id)}
              className="min-h-[52px] rounded-2xl border p-3 text-left transition-colors cursor-pointer"
              style={{
                borderColor: active ? edition.primary : "#26262E",
                backgroundColor: active ? `${edition.primary}18` : "#09090B",
              }}
            >
              <div className="text-xs font-semibold text-white">{m.title}</div>
              <div className="text-[11px] text-zinc-400">{m.sub}</div>
            </button>
          );
        })}
      </div>

      {/* Timer Run / Pause / Reset */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={onToggleRun}
          className="flex-1 min-h-[48px] rounded-2xl text-sm font-semibold text-black cursor-pointer"
          style={{
            background: `linear-gradient(135deg, ${edition.primary}, ${edition.secondary})`,
          }}
        >
          {focusRunning ? "Pause Focus" : "Start Focus"}
        </button>
        <button
          type="button"
          onClick={onReset}
          disabled={focusElapsedSeconds === 0 && !focusRunning}
          className="min-h-[48px] px-5 rounded-2xl border border-[#26262E] bg-[#09090B] text-xs font-mono text-zinc-200 hover:border-white/25 cursor-pointer disabled:opacity-40"
        >
          Reset
        </button>
      </div>

      {/* Aura Quote Pack Selector (from 02_AURA_QUOTES_AND_THEMES.json) */}
      <div className="rounded-2xl border border-[#26262E] bg-[#09090B] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">
            Aura Quote Library
          </span>
          <button
            type="button"
            onClick={() =>
              onSelectQuote(quotePack, (quoteIndex + 1) % quotes.length)
            }
            className="min-h-[44px] px-3.5 rounded-xl border border-[#26262E] bg-[#141418] text-xs font-medium text-white hover:border-white/30 cursor-pointer"
          >
            Next Quote &rarr;
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {QUOTE_PACK_META.map((pack) => {
            const active = quotePack === pack.id;
            return (
              <button
                key={pack.id}
                type="button"
                onClick={() => onSelectQuote(pack.id, 0)}
                className="min-h-[44px] px-3 rounded-xl border text-xs font-medium cursor-pointer"
                style={{
                  borderColor: active ? edition.secondary : "#26262E",
                  backgroundColor: active ? `${edition.secondary}18` : "#141418",
                  color: active ? "#FFFFFF" : "#A1A1AA",
                }}
              >
                {pack.label}
              </button>
            );
          })}
        </div>

        <div className="rounded-xl border border-white/10 bg-[#141418] p-3 text-sm font-medium text-zinc-100">
          &ldquo;{currentQuote}&rdquo;
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-40 overflow-y-auto pr-1">
          {quotes.map((q, idx) => (
            <button
              key={q}
              type="button"
              onClick={() => onSelectQuote(quotePack, idx)}
              className={`min-h-[44px] rounded-xl px-3 py-2 text-left text-xs border transition-colors cursor-pointer ${
                idx === quoteIndex % quotes.length
                  ? "border-white/30 bg-white/10 text-white"
                  : "border-[#26262E] bg-[#09090B] text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Optional 1-line Ticker (OFF by default) */}
      <div className="rounded-2xl border border-[#26262E] bg-[#09090B] p-4 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold text-white">
              Optional 1-Line Bottom Ticker
            </div>
            <div className="text-[11px] text-zinc-400">
              Defaults OFF to keep the 240x280 display clutter-free.
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={tickerEnabled}
            onClick={() => onToggleTicker(!tickerEnabled)}
            className="min-h-[44px] min-w-[68px] rounded-full px-3 text-xs font-mono font-bold border transition-colors cursor-pointer"
            style={{
              borderColor: tickerEnabled ? edition.primary : "#26262E",
              backgroundColor: tickerEnabled ? `${edition.primary}25` : "#141418",
              color: tickerEnabled ? "#FFFFFF" : "#A1A1AA",
            }}
          >
            {tickerEnabled ? "ON" : "OFF"}
          </button>
        </div>

        {tickerEnabled && (
          <input
            type="text"
            maxLength={48}
            value={tickerText}
            onChange={(e) => onTickerTextChange(e.target.value)}
            aria-label="1-Line Ticker Text"
            placeholder="BTC +2.4% // LOCKED IN"
            className="w-full min-h-[44px] rounded-xl border border-[#26262E] bg-[#141418] px-3 text-xs font-mono text-zinc-100 focus:outline-none focus:border-sky-400"
          />
        )}
      </div>
    </div>
  );
}
