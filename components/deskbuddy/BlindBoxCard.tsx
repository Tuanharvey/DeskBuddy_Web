"use client";

import { useState } from "react";
import {
  MAGNETIC_ACCESSORIES,
  type AccessoryId,
  type EditionConfig,
} from "@/lib/deskbuddy-data";

interface BlindBoxCardProps {
  activeAccessoryId: AccessoryId;
  unlockedAccessories: AccessoryId[];
  edition: EditionConfig;
  onSelectAccessory: (id: AccessoryId) => void;
  onUnboxAccessory: (id: AccessoryId) => void;
}

export function BlindBoxCard({
  activeAccessoryId,
  unlockedAccessories,
  edition,
  onSelectAccessory,
  onUnboxAccessory,
}: BlindBoxCardProps) {
  const [opening, setOpening] = useState(false);
  const [lastDrop, setLastDrop] = useState<string | null>(null);

  const handleOpenBlindBox = () => {
    setOpening(true);
    window.setTimeout(() => {
      const pool = MAGNETIC_ACCESSORIES.filter((a) => a.weight > 0);
      const total = pool.reduce((acc, item) => acc + item.weight, 0);
      let roll = Math.random() * total;
      let picked = pool[0];
      for (const item of pool) {
        roll -= item.weight;
        if (roll <= 0) {
          picked = item;
          break;
        }
      }
      onUnboxAccessory(picked.id);
      setLastDrop(
        picked.rarity === "Secret"
          ? `SECRET GOLD DROP: ${picked.viName}!`
          : `Unboxed: ${picked.viName} (${picked.rarity})`
      );
      setOpening(false);
    }, 360);
  };

  return (
    <section className="rounded-3xl border border-[#26262E] bg-[#141418] p-5 flex flex-col justify-between gap-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-zinc-400">
            Universal Magnetic Blind Box
          </span>
          <h3 className="text-base font-semibold text-white mt-0.5">
            Phụ kiện nam châm dùng chung
          </h3>
          <p className="text-xs text-zinc-400 mt-1">
            Snap-on 5×2mm neodymium mount shared across all DeskBuddy shells.
          </p>
        </div>
        <span className="rounded-full border border-[#26262E] bg-[#09090B] px-2.5 py-1 text-[10px] font-mono text-zinc-300 shrink-0">
          {unlockedAccessories.length}/{MAGNETIC_ACCESSORIES.length}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {MAGNETIC_ACCESSORIES.map((acc) => {
          const active = activeAccessoryId === acc.id;
          const isSecret = acc.rarity === "Secret";
          return (
            <button
              key={acc.id}
              type="button"
              onClick={() => onSelectAccessory(acc.id)}
              className="min-h-[48px] rounded-xl border px-3 py-2 text-left transition-colors cursor-pointer"
              style={{
                borderColor: active
                  ? acc.accent
                  : isSecret
                    ? "rgba(245, 158, 11, 0.35)"
                    : "#26262E",
                backgroundColor: active
                  ? `${acc.accent}1A`
                  : isSecret
                    ? "rgba(245, 158, 11, 0.08)"
                    : "#09090B",
              }}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="text-xs font-semibold text-white truncate">
                  {acc.viName}
                </span>
              </div>
              <div
                className="text-[10px] font-mono mt-0.5"
                style={{ color: isSecret ? "#FBBF24" : "#A1A1AA" }}
              >
                {acc.rarity}
              </div>
            </button>
          );
        })}
      </div>

      {lastDrop && (
        <div className="rounded-xl border border-amber-400/30 bg-amber-500/10 px-3 py-2 text-xs font-medium text-amber-200">
          {lastDrop}
        </div>
      )}

      <button
        type="button"
        disabled={opening}
        onClick={handleOpenBlindBox}
        className="w-full min-h-[48px] rounded-2xl text-xs font-semibold text-black cursor-pointer disabled:opacity-60"
        style={{
          background: `linear-gradient(135deg, ${edition.primary}, ${edition.secondary})`,
        }}
      >
        {opening ? "Opening Foil Pouch..." : "Xé túi mù phụ kiện ngẫu nhiên"}
      </button>
    </section>
  );
}
