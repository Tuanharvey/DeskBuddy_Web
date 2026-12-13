# Implementation Plan: DeskBuddy Aura Gallery, Photo Studio & Live Digital Twin

**Branch**: `001-deskbuddy-aura-studio` | **Date**: 2026-12-13 | **Spec**: [spec.md](file:///c:/Users/DELL/DeskBuddy_Web/specs/001-deskbuddy-aura-studio/spec.md)

**Input**: Feature specification from `/specs/001-deskbuddy-aura-studio/spec.md`

## Summary

Build the zero-friction, Gen Z TikTok/Reels-ready DeskBuddy companion web cockpit (`/d/[deviceId]`, with `/` redirecting directly to `/d/demo-01`) anchored by a sticky portrait `240x280 px` True OLED Black (`#000000`) Live Digital Twin, a 3-zone Flush Touch Bar with bidirectional sync, 5 interactive Buddy screens (`Living Face` 60 FPS, `Watch & Live Theme Gallery`, `Personalized Photo Watch Studio`, `Smart Focus & Aura Quotes`, `Mini-Ping`), 3 synchronized hardware editions (`AQUA / ZEN`, `LUMI / NIGHT OWL`, `HERITAGE / DROP`), magnetic blind-box accessories, `I2S MAX98357A` English AI voice preview, and a strictly `< 512 bytes` unified device transport layer in `lib/device-transport.ts`.

## Technical Context

**Language/Version**: TypeScript 5 (`strict: true`), React 19.3.1, Next.js 16.5.1 (App Router with `cacheComponents: true` & `partialPrefetching: true`)  
**Primary Dependencies**: Tailwind CSS 4.3.3 (`@tailwindcss/turbopack`), `lucide-react` (or zero-bloat inline geometric SVGs — check if zero extra runtime deps keeps bundle lean), native Web Audio API + SpeechSynthesis, HTML5 Canvas 2D for `240x280 px` photo cropping & fallback keyframe extraction  
**Storage**: Browser `localStorage` for `Mock` device state, favorite themes, unlocked blind-box accessories, and Photo Studio draft persistence (`240x280 px` data URLs)  
**Testing**: `pnpm exec tsc --noEmit`, `pnpm lint`, interactive UI & viewport verification (`375px` mobile + `1280px` desktop), plus runtime transport byte-length assertions (`< 512 bytes`)  
**Target Platform**: Mobile-first Safari iOS / Android Chrome & Desktop browsers, deployed on Vercel (`origin/main`)  
**Project Type**: Next.js App Router Web Application  
**Performance Goals**: 60 FPS `Living Face` animation without heavy blur/drop-shadow filters (portable to ESP32-S3-N16R8 LVGL v9); instant route entry; sub-50ms local Mock sync echo  
**Constraints**: Zero login/signup/ads/popups; `240x280 px` screen with `24 px` safe-area at all 4 corners; `>= 44x44 px` touch targets; `< 512 bytes` JSON payload per command on `deskbuddy/{device_id}/cmd` & `deskbuddy/{device_id}/state`; no `pnpm build` on laptop  
**Scale/Scope**: 2 App Router routes (`/`, `/d/[deviceId]`), 5 Buddy screens, 19+ curated themes across 5 categories in `public/buddyscreens/`, 3 photo templates, 3 clock layouts, 3 editions, 23 canonical quotes

## Constitution Check

*GATE: `.specify/memory/constitution.md` currently contains template placeholders; applying strict project & hardware-spec gates derived from `spec.md` and `01_BUSINESS_AND_PRODUCT_BLUEPRINT.md`:*

- [x] **Transport Isolation Gate**: Zero WebSocket/MQTT calls inside UI components; all commands and `uploadWallpaper(blob)` reside in `lib/device-transport.ts`.
- [x] **Payload Budget Gate**: Every JSON envelope emitted to `deskbuddy/{device_id}/cmd` or `deskbuddy/{device_id}/state` is strictly validated `< 512 bytes`.
- [x] **LVGL v9 60 FPS Fidelity Gate**: Screen 1 (`Living Face`) uses crisp geometric canvas/SVG easing (`ease-out-back`) with zero heavy CSS blur or multi-layer drop-shadow filters.
- [x] **Display Safe-Area & Contrast Gate**: Exact `240x280 px` frame preserves `24 px` corner safe-area across all 5 screens, 3 clock layouts, and 3 photo templates; dark scrim slider `30%–70%` plus digit text-scrim guarantees legibility.
- [x] **Zero-Friction & Anti-Clutter Gate**: Zero auth, zero ads, zero reward popups, zero white backgrounds; Ticker defaulted OFF.

## Project Structure

### Documentation (this feature)

```text
specs/001-deskbuddy-aura-studio/
├── plan.md                        # This file
├── research.md                    # Phase 0 technical & aesthetic research
├── data-model.md                  # Entity definitions & state transitions
├── quickstart.md                  # End-to-end validation scenarios
├── checklists/
│   └── requirements.md            # Stage 1 audit checklist
└── contracts/
    └── device-transport.md        # lib/device-transport.ts contract (< 512 bytes)
```

### Source Code (repository root)

```text
app/
├── layout.tsx                     # Obsidian #09090B theme, fonts (Space Grotesk / Geist / JetBrains Mono)
├── globals.css                    # Custom OLED keyframes (pixel rain, scanlines, dual-neon rim), no heavy screen blurs
├── page.tsx                       # Immediate server redirect("/") -> "/d/demo-01"
└── d/
    └── [deviceId]/
        └── page.tsx               # Suspense-wrapped dynamic cockpit for Next 16 cacheComponents

components/
└── deskbuddy/
    ├── DeskBuddyWorkspace.tsx     # Top-level responsive Bento + sticky Digital Twin coordinator
    ├── DigitalTwinChassis.tsx     # Hardware bezel, dual-neon rim glow, magnetic accessory mount, 3-zone Flush Touch Bar
    ├── BuddyScreenViewport.tsx    # Exact 240x280 px #000000 display with 24 px safe-area & 5 screen renderers
    ├── LivingFaceCanvas.tsx       # 60 FPS RAF/Canvas Living Face (6 moods, ease-out-back, zero heavy blur)
    ├── ClockOverlay.tsx           # 3 clock layouts (Top Horizontal, Stacked 10/09, Compact 17:05) + scrim
    ├── GalleryPanel.tsx           # Screen 2 Bento controls (Collections, For You, Favorites, 5 categories, 3 clock styles)
    ├── PhotoStudioPanel.tsx       # Screen 3 Bento controls (3 templates, auto 240x280 crop, 30-70% overlay, fallback)
    ├── FocusAuraPanel.tsx         # Screen 4 Bento controls (25p/50p/Flow, Ticker toggle OFF default, quote packs)
    ├── MiniPingPanel.tsx          # Screen 5 Bento controls (#FB7185 heartbeat, 40-char limit, friend deviceId)
    ├── BlindBoxCard.tsx           # Universal magnetic blind-box unboxer & accessory selector
    ├── AudioVoiceCard.tsx         # I2S MAX98357A volume, quick mute, English AI voice preview
    └── TransportInspector.tsx     # Compact collapsible < 512 bytes cmd/state payload inspector

lib/
├── device-transport.ts            # Unified Mock + WSS/MQTT adapter, uploadWallpaper(blob), < 512 bytes guard
├── deskbuddy-data.ts              # 3 editions, 02_AURA_QUOTES_AND_THEMES.json, gallery catalog, accessories, voice phrases
├── image-cropper.ts               # Auto 240x280 px cover crop + heavy animated asset static keyframe fallback
└── audio-engine.ts                # Web Audio tactile feedback + English AI voice preview

public/
└── buddyscreens/                  # Curated, ultra-sharp Gen Z portrait artworks (no raw ugly screenshots)
```

**Structure Decision**: Clean single Next.js 16 App Router workspace with strict separation between hardware/transport logic (`lib/device-transport.ts`), media processing (`lib/image-cropper.ts`), domain catalog (`lib/deskbuddy-data.ts`), and modular Bento UI components (`components/deskbuddy/*`).

## Complexity Tracking

No constitution violations; architecture remains self-contained with zero unrequested dependencies or external runtime servers.
