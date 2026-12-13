# Technical Research: DeskBuddy Aura Studio

**Feature**: `001-deskbuddy-aura-studio`  
**Date**: 2026-12-13

## 1. Next.js 16 App Router & `cacheComponents` Routing Strategy

- **Context**: `next.config.ts` enables `cacheComponents: true` and `partialPrefetching: true` on Next.js `16.5.1`.
- **Decision**:
  - `app/page.tsx` performs a clean server-side `redirect("/d/demo-01")` using `next/navigation`.
  - `app/d/[deviceId]/page.tsx` resolves `params` (`await params`) cleanly, normalizes `deviceId` (fallback `"demo-01"`), and renders a `<Suspense>`-wrapped client cockpit (`DeskBuddyWorkspace`) so `cacheComponents: true` builds cleanly on Vercel without uncached dynamic-param build errors.
  - `next.config.ts` sets `images: { unoptimized: true }` if needed, or uses standard `<img>` / optimized local static assets in `public/buddyscreens/` with explicit `width`/`height` for crisp rendering and Canvas cropping compatibility.
- **Rationale**: Prevents Vercel production build errors under Next.js 16 `cacheComponents` while keeping `/d/[deviceId]` zero-friction and instantaneous.
- **Alternatives Considered**: Converting `app/d/[deviceId]` to static-only routes with `generateStaticParams` — rejected because physical DeskBuddy units have arbitrary hardware IDs (e.g., `mch-0042`, `lumi-0109`, friend ping targets).

## 2. 60 FPS Living Face & LVGL v9 Embedded Portability

- **Decision**: Render Screen 1 (`Living Face`) on a lightweight, hardware-accelerated `requestAnimationFrame` SVG/Canvas geometric renderer using crisp rounded rectangles, arcs, and `ease-out-back` curves on a `#000000` True OLED Black surface. Strictly prohibit `backdrop-filter: blur()`, CSS `filter: blur()`, and multi-layer `box-shadow` inside the `240x280 px` display viewport.
- **Rationale**: Matches ESP32-S3-N16R8 + LVGL v9 (ST7789 240x280 via SPI DMA + 8MB PSRAM) where heavy Gaussian blur drops FPS below 30, whereas vector/primitive fills and crisp 1px borders sustain a locked 60 FPS both in-browser and on hardware.
- **Alternatives Considered**: WebGL/Three.js shader canvas or heavy CSS glow filters — rejected due to unnecessary GPU/CPU overhead and poor portability to LVGL v9 primitives.

## 3. Heavy Animated Asset Fallback Mechanism

- **Decision**: Enforce client-side and gallery-level asset budget rules:
  - Curated `Buddyscreens` assets in `public/buddyscreens/` are stored as crisp, lightweight portrait artworks (`.png`/`.webp` under ~250 KB) paired with lightweight CSS/RAF animated loop overlays (pixel rain, scanline pulse, neon shimmer, starfield drift) so themes feel alive at 60 FPS without multi-megabyte GIF/video stalls.
  - In `Personalized Photo Watch Studio` (Screen 3), user-uploaded files undergo size & dimension validation:
    - Static images (`image/png`, `image/jpeg`, `image/webp`) are auto-cropped via an offscreen `<canvas>` to exact `240x280 px` (center-cover preserving `24 px` safe-area framing) and compressed (`image/webp` / `image/jpeg` <= 180 KB) for fast `uploadWallpaper(blob)`.
    - Animated uploads (`image/gif`, `video/mp4`, `video/webm`) exceeding `2.5 MB` or `6s` duration automatically trigger a **Lightweight Static Fallback**: the studio extracts the crispest keyframe at `240x280 px` onto `<canvas>`, displays a clear non-blocking badge (`Lite Fallback Active — optimized for 240x280 flash`), and keeps preview + `uploadWallpaper(blob)` functional without freezing mobile browsers or exceeding ESP32 flash limits.
- **Rationale**: Prevents OOM crashes on mobile Safari and guarantees instant responsiveness on TikTok/Reels shoots.

## 4. Zero-Latency Browser Audio Preview (`I2S MAX98357A` Profile)

- **Decision**: Implement `lib/audio-engine.ts` combining Web Audio API synthesized chimes/UI clicks (zero external MP3 dependency) and `window.speechSynthesis` (gracefully guarded when unavailable) to preview the sweet English AI phrases stored in Flash (`"Focus mode on. Let's do this!"`, `"I win. That's what I do."`, `"Mini-Ping received!"`, `"Break time! Hydrate and stretch."`) while syncing volume (`0–100`) and `muted` state through `lib/device-transport.ts`.
- **Rationale**: Guarantees 100% offline/sandbox reliability with zero paid TTS API cost, mirroring the blueprint's 16MB Flash `.mp3` architecture.

## 5. Gen Z Cyber-Bento Aesthetic & TikTok 3-Second Hook

- **Decision**: Pair `#09090B` obsidian backdrop + `#141418` Bento cards (`1px solid #26262E`) with a sticky `240x280 px` hardware chassis featuring dual-neon rim highlights synced to `AQUA / ZEN`, `LUMI / NIGHT OWL`, and `HERITAGE / DROP`, plus magnetic blind-box snap-on accessories on the chassis top/side.
- **Rationale**: High-contrast dark aesthetic prevents glare in dark-room desk setup videos and keeps the True OLED Black `#000000` Buddy screen seamlessly melted into the 1.69" IPS bezel.
