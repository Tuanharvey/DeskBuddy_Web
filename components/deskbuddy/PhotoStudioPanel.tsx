"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  PHOTO_TEMPLATES,
  WATCH_THEMES,
  type EditionConfig,
  type PhotoTemplate,
} from "@/lib/deskbuddy-data";
import {
  uploadWallpaper,
  type CustomWallpaperDraft,
  type WallpaperUploadResult,
} from "@/lib/device-transport";
import {
  cropImageUrlTo240x280,
  processWallpaperFile,
} from "@/lib/image-cropper";

interface PhotoStudioPanelProps {
  deviceId: string;
  draft: CustomWallpaperDraft | null;
  edition: EditionConfig;
  onDraftChange: (draft: CustomWallpaperDraft) => void;
  onUploaded: (result: WallpaperUploadResult) => void;
}

const STUDIO_PRESETS = WATCH_THEMES.filter((t) => Boolean(t.imageSrc)).slice(0, 6);

export function PhotoStudioPanel({
  deviceId,
  draft,
  edition,
  onDraftChange,
  onUploaded,
}: PhotoStudioPanelProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const currentTemplate: PhotoTemplate = draft?.template ?? "full-bleed";
  const currentOverlay = draft?.overlayOpacity ?? 0.45;
  const currentDataUrl =
    draft?.croppedDataUrl ?? "/buddyscreens/edgerunners-vibe.png";

  const handleSelectTemplate = (template: PhotoTemplate) => {
    onDraftChange({
      template,
      sourceName: draft?.sourceName ?? "Preset",
      croppedDataUrl: currentDataUrl,
      overlayOpacity: currentOverlay,
      isFallbackStatic: draft?.isFallbackStatic ?? false,
      updatedAt: 0,
    });
  };

  const handleOverlayChange = (pct: number) => {
    const clamped = Math.min(0.7, Math.max(0.3, pct / 100));
    onDraftChange({
      template: currentTemplate,
      sourceName: draft?.sourceName ?? "Preset",
      croppedDataUrl: currentDataUrl,
      overlayOpacity: clamped,
      isFallbackStatic: draft?.isFallbackStatic ?? false,
      updatedAt: 0,
    });
  };

  const handlePickPreset = async (src: string, title: string) => {
    setErrorMsg(null);
    setBusy(true);
    try {
      const cropped = await cropImageUrlTo240x280(src);
      onDraftChange({
        template: currentTemplate,
        sourceName: title,
        croppedDataUrl: cropped.croppedDataUrl,
        overlayOpacity: currentOverlay,
        isFallbackStatic: false,
        updatedAt: 0,
      });
      setStatusMsg(`Auto-cropped "${title}" to 240x280 px (24 px safe-area).`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to crop preset.");
    } finally {
      setBusy(false);
    }
  };

  const handleFileUpload = async (file: File | undefined) => {
    if (!file) return;
    setErrorMsg(null);
    setStatusMsg(null);
    setBusy(true);
    try {
      const processed = await processWallpaperFile(file);
      onDraftChange({
        template: currentTemplate,
        sourceName: file.name,
        croppedDataUrl: processed.croppedDataUrl,
        overlayOpacity: currentOverlay,
        isFallbackStatic: processed.isFallbackStatic,
        updatedAt: 0,
      });
      setStatusMsg(
        processed.fallbackReason ??
          `Cropped "${file.name}" to 240x280 px ready for uploadWallpaper().`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Unsupported media file.");
    } finally {
      setBusy(false);
    }
  };

  const handleSaveAndUpload = async () => {
    setErrorMsg(null);
    setBusy(true);
    try {
      const res = await fetch(currentDataUrl);
      const blob = await res.blob();
      const result = await uploadWallpaper(blob, {
        deviceId,
        template: currentTemplate,
        overlayOpacity: currentOverlay,
        sourceName: draft?.sourceName ?? "Studio Face",
        croppedDataUrl: currentDataUrl,
        isFallbackStatic: draft?.isFallbackStatic ?? false,
      });
      onUploaded(result);
      setStatusMsg(
        `Saved draft locally & dispatched uploadWallpaper(blob) [${Math.round(
          result.byteSize / 1024
        )} KB, ${result.telemetry.byteLength}B cmd].`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* 1. 3 Framing Templates */}
      <div>
        <div className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
          1. Photo Watch Template
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {PHOTO_TEMPLATES.map((tpl) => {
            const active = currentTemplate === tpl.id;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => handleSelectTemplate(tpl.id)}
                className="min-h-[52px] rounded-2xl border p-3 text-left transition-colors cursor-pointer"
                style={{
                  borderColor: active ? edition.primary : "#26262E",
                  backgroundColor: active ? `${edition.primary}18` : "#09090B",
                }}
              >
                <div className="text-xs font-semibold text-white">
                  {tpl.label}
                </div>
                <div className="text-[11px] text-zinc-400 mt-0.5">{tpl.desc}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Upload Local Image/Loop OR Pick Buddyscreens Preset */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">
            2. Source Media (Auto Crop 240x280 px)
          </span>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif,video/mp4,video/webm"
            className="hidden"
            onChange={(e) => handleFileUpload(e.target.files?.[0])}
          />
          <button
            type="button"
            disabled={busy}
            onClick={() => fileInputRef.current?.click()}
            className="min-h-[44px] px-4 rounded-xl border border-[#26262E] bg-[#09090B] hover:border-white/30 text-xs font-semibold text-white cursor-pointer disabled:opacity-50"
          >
            + Upload Image / Short Loop
          </button>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {STUDIO_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              disabled={busy}
              onClick={() =>
                preset.imageSrc && handlePickPreset(preset.imageSrc, preset.title)
              }
              className="min-h-[44px] rounded-xl overflow-hidden border border-[#26262E] hover:border-white/40 bg-black aspect-[6/7] cursor-pointer"
              title={`Use ${preset.title}`}
            >
              <Image
                src={preset.imageSrc ?? "/buddyscreens/neon-eyes.png"}
                alt={preset.title}
                width={120}
                height={140}
                unoptimized
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* 3. Readability Dark Overlay Slider (30% - 70%) */}
      <div className="rounded-2xl border border-[#26262E] bg-[#09090B] p-4">
        <div className="flex items-center justify-between text-xs mb-2.5">
          <span className="font-medium text-zinc-200">
            Clock Contrast Scrim (30%–70%)
          </span>
          <span
            className="font-mono font-bold"
            style={{ color: edition.secondary }}
          >
            {Math.round(currentOverlay * 100)}%
          </span>
        </div>
        <input
          type="range"
          min={30}
          max={70}
          step={1}
          value={Math.round(currentOverlay * 100)}
          onChange={(e) => handleOverlayChange(Number(e.target.value))}
          aria-label="Dark Overlay Opacity Percentage"
          className="db-range w-full min-h-[44px]"
        />
        <p className="text-[11px] text-zinc-400">
          Keeps clock digits &amp; icons crisp over bright photos while respecting the
          24 px corner safe-area.
        </p>
      </div>

      {/* Status / Fallback Banner + Save/Upload CTA */}
      {draft?.isFallbackStatic && (
        <div className="rounded-xl border border-amber-400/30 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-200">
          Lite Static Fallback active: oversized animated loop was distilled to a
          crisp 240x280 keyframe.
        </div>
      )}
      {statusMsg && (
        <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-200">
          {statusMsg}
        </div>
      )}
      {errorMsg && (
        <div className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200">
          {errorMsg}
        </div>
      )}

      <button
        type="button"
        disabled={busy}
        onClick={handleSaveAndUpload}
        className="w-full min-h-[48px] rounded-2xl text-sm font-semibold text-black transition-opacity hover:opacity-95 cursor-pointer disabled:opacity-50"
        style={{
          background: `linear-gradient(135deg, ${edition.primary}, ${edition.secondary})`,
        }}
      >
        {busy
          ? "Processing 240x280..."
          : "Save Draft (Mock) & Sync uploadWallpaper(blob)"}
      </button>
    </div>
  );
}
