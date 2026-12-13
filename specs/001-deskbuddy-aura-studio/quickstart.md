# Quickstart & Validation Guide: DeskBuddy Aura Studio

**Feature**: `001-deskbuddy-aura-studio`  
**Date**: 2026-12-13

## Prerequisites

- Node.js 20+ and `pnpm` installed
- Dependencies installed (`node_modules/` present)
- Local development preview: `pnpm dev` (only for interactive checking; per `/ship` workflow, do NOT run `pnpm build` on laptop before pushing to Vercel)

## Verification Scenarios

1. **Zero-Friction Routing (`/ -> /d/demo-01`)**
   - Visit `/`. Confirm immediate redirect to `/d/demo-01` with `#09090B` background, `#141418` Bento cards, `1px solid #26262E` borders, and zero login/signup/ads/popups.
   - Visit `/d/lumi-007`. Confirm normalized dynamic device loading works cleanly.

2. **Sticky `240x280 px` Digital Twin & `24 px` Safe-Area**
   - On mobile (`375x812`) and desktop (`1280x800`), verify the `240x280 px` True OLED Black (`#000000`) frame stays sticky and centered without horizontal overflow.
   - Inspect all 5 screens and 3 clock layouts (`Top Horizontal`, `Stacked 10/09`, `Compact 17:05`) to verify `24 px` inset prevents clipping near corners.

3. **Flush Touch Bar Bidirectional Sync**
   - Tap `Left`, `Center`, and `Right` on the Flush Touch Bar below the screen; confirm active screen cycles smoothly and the Bento workspace tab updates synchronously.
   - Verify all touch targets measure `>= 44x44 px`.

4. **Screen 1 (`Living Face`) 60 FPS & LVGL Compatibility**
   - Trigger `idle`, `happy`, `focus`, `sleepy`, `sulky`, and `fireworks`. Verify smooth motion and zero heavy blur/drop-shadow filters inside the display viewport.

5. **Screen 2 (`Watch & Live Theme Gallery`)**
   - Switch between `Collections`, `For You`, and `Favorites`.
   - Filter all 5 categories (`Anime & Cyberpunk`, `Pixel Rain & Synthwave`, `OLED Minimal`, `Neon Y2K`, `Cozy Pet`), heart/save themes, and verify persistence across reload.

6. **Screen 3 (`Personalized Photo Watch Studio`)**
   - Test `Photo Watch Face`, `Framed Photo`, and `Round Photo`.
   - Upload a large test image (> 2.5 MB animated/oversized fallback test + normal static image) and verify automatic `240x280 px` crop, `30%–70%` dark scrim slider, local draft persistence, and `uploadWallpaper(blob)` execution.

7. **Screen 4 (`Smart Focus & Aura Quotes`) & Screen 5 (`Mini-Ping`)**
   - Start `25p`, `50p`, and `Flow State` timers; confirm 1-line Ticker starts OFF; test `harvey_win_aura`, `anime_lock_in`, and `mini_ping_warm` quotes.
   - In Mini-Ping, verify 40-char limit enforcement and send both heartbeat (`#FB7185`) and custom message.

8. **Magnetic Blind-Box, I2S Audio & `< 512 bytes` Transport Audit**
   - Unbox random accessories (`mầm cây`, `tai mèo`, `mũ tốt nghiệp`, `kính râm`, `Secret` mạ vàng) and confirm chassis snap-on rendering.
   - Adjust I2S volume, toggle mute, and play English AI voice preview.
   - Inspect the live transport telemetry drawer/badge to confirm every command targets `deskbuddy/{device_id}/cmd` and measures `< 512 bytes`.

9. **Static Code Verification (before `/ship`)**
   - Run `pnpm exec tsc --noEmit` and `pnpm lint` (fix all errors/warnings cleanly).
