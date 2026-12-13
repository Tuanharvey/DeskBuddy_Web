"use client";

import { useState } from "react";
import type {
  TransportMode,
  TransportTelemetryEntry,
} from "@/lib/device-transport";

interface TransportInspectorProps {
  deviceId: string;
  mode: TransportMode;
  entries: TransportTelemetryEntry[];
}

export function TransportInspector({
  deviceId,
  mode,
  entries,
}: TransportInspectorProps) {
  const [expanded, setExpanded] = useState(false);
  const latest = entries[0];

  return (
    <section className="rounded-3xl border border-[#26262E] bg-[#141418] p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shrink-0" />
          <div className="min-w-0">
            <div className="text-xs font-mono font-semibold text-white truncate">
              lib/device-transport.ts •{" "}
              {mode === "mock" ? "MOCK BRIDGE" : "WSS / MQTT TLS"}
            </div>
            <div className="text-[11px] font-mono text-zinc-400 truncate">
              deskbuddy/{deviceId}/cmd &amp; state{" "}
              {latest ? `• Last: ${latest.byteLength}B / 512B` : "• < 512B"}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="min-h-[44px] px-3.5 rounded-xl border border-[#26262E] bg-[#09090B] text-xs font-mono text-zinc-300 hover:text-white cursor-pointer"
        >
          {expanded ? "Hide Packets" : `Packets (${entries.length})`}
        </button>
      </div>

      {expanded && (
        <div className="mt-3 space-y-1.5 max-h-48 overflow-y-auto">
          {entries.length === 0 ? (
            <p className="text-xs font-mono text-zinc-500 py-2">
              Interact with any control or Flush Touch Bar to inspect &lt; 512B
              envelopes.
            </p>
          ) : (
            entries.map((entry) => (
              <div
                key={entry.id}
                className="rounded-xl border border-[#26262E] bg-[#09090B] px-3 py-2 text-[11px] font-mono"
              >
                <div className="flex items-center justify-between text-zinc-400">
                  <span>
                    [{entry.direction.toUpperCase()}] {entry.topic}
                  </span>
                  <span className="text-emerald-300">
                    {entry.byteLength} B
                  </span>
                </div>
                <div className="text-zinc-200 break-all mt-0.5">
                  {entry.payloadJson}
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </section>
  );
}
