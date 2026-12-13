"use client";

import { useState } from "react";
import { AURA_QUOTES } from "@/lib/deskbuddy-data";
import type { MiniPingState } from "@/lib/device-transport";

interface MiniPingPanelProps {
  lastPing: MiniPingState | null;
  onSendPing: (
    targetDeviceId: string,
    kind: "heartbeat" | "text",
    text: string
  ) => void;
  onAckPing: () => void;
}

const MAX_PING_CHARS = 40;

export function MiniPingPanel({
  lastPing,
  onSendPing,
  onAckPing,
}: MiniPingPanelProps) {
  const [targetId, setTargetId] = useState(
    lastPing?.targetDeviceId ?? "lumi-007"
  );
  const [message, setMessage] = useState("Still grinding with you.");

  const trimmedTarget = targetId.trim() || "lumi-007";
  const remaining = MAX_PING_CHARS - message.length;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label
            htmlFor="ping-target-id"
            className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5"
          >
            Friend Device ID
          </label>
          <input
            id="ping-target-id"
            type="text"
            maxLength={24}
            value={targetId}
            onChange={(e) => setTargetId(e.target.value)}
            placeholder="lumi-007"
            className="w-full min-h-[44px] rounded-xl border border-[#26262E] bg-[#09090B] px-3 text-sm font-mono text-white focus:outline-none focus:border-[#FB7185]"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label
              htmlFor="ping-message"
              className="text-[11px] font-mono uppercase tracking-wider text-zinc-400"
            >
              Short Note
            </label>
            <span
              className={`text-[11px] font-mono ${
                remaining <= 5 ? "text-[#FB7185]" : "text-zinc-400"
              }`}
            >
              {message.length}/{MAX_PING_CHARS}
            </span>
          </div>
          <input
            id="ping-message"
            type="text"
            maxLength={MAX_PING_CHARS}
            value={message}
            onChange={(e) => setMessage(e.target.value.slice(0, MAX_PING_CHARS))}
            placeholder="Drink water, legend."
            className="w-full min-h-[44px] rounded-xl border border-[#26262E] bg-[#09090B] px-3 text-sm text-white focus:outline-none focus:border-[#FB7185]"
          />
        </div>
      </div>

      {/* Warm Presets from 02_AURA_QUOTES_AND_THEMES.json */}
      <div className="flex flex-wrap gap-2">
        {AURA_QUOTES.mini_ping_warm.map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => setMessage(preset.slice(0, MAX_PING_CHARS))}
            className="min-h-[44px] px-3 rounded-full border border-[#26262E] bg-[#09090B] hover:border-[#FB7185]/60 text-xs text-zinc-300 cursor-pointer"
          >
            {preset}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => onSendPing(trimmedTarget, "heartbeat", "Heartbeat ❤️")}
          className="min-h-[48px] px-4 rounded-2xl border border-[#FB7185]/50 bg-[#FB7185]/15 text-xs font-semibold text-[#FB7185] hover:bg-[#FB7185]/25 cursor-pointer"
        >
          Send #FB7185 Heartbeat
        </button>

        <button
          type="button"
          disabled={message.trim().length === 0}
          onClick={() =>
            onSendPing(
              trimmedTarget,
              "text",
              message.trim().slice(0, MAX_PING_CHARS)
            )
          }
          className="flex-1 min-h-[48px] px-4 rounded-2xl bg-[#FB7185] text-xs font-semibold text-black hover:opacity-95 cursor-pointer disabled:opacity-40"
        >
          Send Mini-Ping to @{trimmedTarget}
        </button>

        {lastPing && !lastPing.acknowledged && (
          <button
            type="button"
            onClick={onAckPing}
            className="min-h-[48px] px-4 rounded-2xl border border-emerald-400/40 bg-emerald-500/10 text-xs font-semibold text-emerald-300 cursor-pointer"
          >
            Acknowledge Ping
          </button>
        )}
      </div>
    </div>
  );
}
