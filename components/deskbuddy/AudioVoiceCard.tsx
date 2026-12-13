"use client";

import { VOICE_PHRASES, type EditionConfig } from "@/lib/deskbuddy-data";

interface AudioVoiceCardProps {
  volume: number;
  muted: boolean;
  activePhraseId: string;
  edition: EditionConfig;
  onVolumeChange: (vol: number) => void;
  onToggleMute: () => void;
  onPlayPhrase: (phraseId: string, text: string) => void;
}

export function AudioVoiceCard({
  volume,
  muted,
  activePhraseId,
  edition,
  onVolumeChange,
  onToggleMute,
  onPlayPhrase,
}: AudioVoiceCardProps) {
  return (
    <section className="rounded-3xl border border-[#26262E] bg-[#141418] p-5 flex flex-col justify-between gap-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-zinc-400">
            I2S MAX98357A • 2W 2030 Speaker
          </span>
          <h3 className="text-base font-semibold text-white mt-0.5">
            Âm thanh &amp; Giọng nói tiếng Anh AI
          </h3>
        </div>

        <button
          type="button"
          onClick={onToggleMute}
          className="min-h-[44px] min-w-[78px] rounded-xl border px-3 text-xs font-mono font-semibold cursor-pointer"
          style={{
            borderColor: muted ? "#FB7185" : edition.primary,
            backgroundColor: muted
              ? "rgba(251, 113, 133, 0.14)"
              : `${edition.primary}18`,
            color: muted ? "#FDA4AF" : "#FFFFFF",
          }}
        >
          {muted ? "MUTED" : `VOL ${volume}%`}
        </button>
      </div>

      <div className="rounded-2xl border border-[#26262E] bg-[#09090B] px-3.5 py-2.5">
        <input
          type="range"
          min={0}
          max={100}
          value={muted ? 0 : volume}
          onChange={(e) => onVolumeChange(Number(e.target.value))}
          aria-label="I2S Speaker Volume"
          className="db-range w-full min-h-[44px]"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {VOICE_PHRASES.map((phrase) => {
          const active = activePhraseId === phrase.id;
          return (
            <button
              key={phrase.id}
              type="button"
              onClick={() => onPlayPhrase(phrase.id, phrase.text)}
              className="min-h-[48px] rounded-xl border px-3 py-2 text-left transition-colors cursor-pointer flex items-center justify-between gap-2"
              style={{
                borderColor: active ? edition.secondary : "#26262E",
                backgroundColor: active ? `${edition.secondary}15` : "#09090B",
              }}
            >
              <div className="min-w-0">
                <div className="text-xs font-semibold text-white truncate">
                  {phrase.label}
                </div>
                <div className="text-[10px] text-zinc-400 truncate">
                  &ldquo;{phrase.text}&rdquo;
                </div>
              </div>
              <span className="text-[10px] font-mono text-zinc-300 shrink-0">
                &#9654; {phrase.durationHint}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
