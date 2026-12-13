# Tasks: DeskBuddy Aura Gallery, Photo Studio & Live Digital Twin

**Input**: Design documents from `specs/001-deskbuddy-aura-studio/`  
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/device-transport.md`, `quickstart.md`

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Maps task to User Story (`US1`..`US6`)
- Every task includes exact target file paths and explicit acceptance criteria.

---

## Phase 1: Setup (Assets, Theme Tokens & Routing Base)

**Purpose**: Prepare curated Gen Z artworks in `public/buddyscreens/`, global dark-room CSS tokens, and Next.js 16 routing config.

- [X] T001 Curate and generate high-contrast portrait `240x280`-friendly OLED artworks for all 5 gallery categories (`Anime & Cyberpunk`, `Pixel Rain & Synthwave`, `OLED Minimal`, `Neon Y2K`, `Cozy Pet`, plus Harvey Aura) in `public/buddyscreens/` — *Acceptance*: Every theme card has a real local image asset with zero raw white/ad screenshots and fast load size.
- [X] T002 [P] Update `next.config.ts` to keep `cacheComponents: true` compatible with dynamic `/d/[deviceId]` and unoptimized crisp local portrait assets — *Acceptance*: No build-time image loader restrictions.
- [X] T003 [P] Configure obsidian `#09090B` background, `#141418` Bento card tokens, `1px solid #26262E` hairline borders, dual-neon rim glow utilities, and lightweight CSS animations (`pixel-rain`, `neon-scan`, `star-drift`) in `app/layout.tsx` and `app/globals.css` — *Acceptance*: Zero white page flashes, crisp typography (`Geist` / `Geist Mono`), zero heavy blur/shadow on the Buddy display surface.

---

## Phase 2: Foundational (Core Data, Transport & Audio Engine)

**Purpose**: Blocking domain layer (`lib/*`) required by all 5 Buddy screens and Bento cards.

- [X] T004 Implement canonical domain datasets (`EditionConfig` for `AQUA / ZEN`, `LUMI / NIGHT OWL`, `HERITAGE / DROP`, `WatchTheme` catalog, `02_AURA_QUOTES_AND_THEMES.json` quote packs, `MagneticAccessory` catalog, and `I2S MAX98357A` English voice phrases) in `lib/deskbuddy-data.ts` — *Citation*: `data-model.md` (`EditionConfig.id`, `EditionConfig.primary`, `EditionConfig.secondary`, `WatchTheme.category`, `WatchTheme.feed`, `QuotePackId`, `MagneticAccessory.rarity`). *Acceptance*: All 3 editions, 5 gallery categories with named themes, 3 clock layouts, 3 photo templates, and 23 quotes are strongly typed and exported.
- [X] T005 [P] Implement unified device transport layer with `getTransportMode()`, `measurePayloadBytes()`, `sendDeviceCommand()`, `subscribeDeviceState()`, and `uploadWallpaper(blob)` in `lib/device-transport.ts` per `contracts/device-transport.md` — *Citation*: `data-model.md` (`TransportEnvelope`, `DeviceStateSnapshot`, `BuddyScreenId`). *Acceptance*: Every JSON command to `deskbuddy/{device_id}/cmd` and state echo on `deskbuddy/{device_id}/state` is UTF-8 byte-checked `< 512 bytes`, `Mock` mode persists state in `localStorage` and emits live telemetry, and zero socket calls exist outside this module.
- [X] T006 [P] Implement HTML5 Canvas `240x280 px` auto-cropper and oversized animated-asset static fallback processor in `lib/image-cropper.ts` — *Citation*: `data-model.md` (`CustomWallpaperDraft.croppedDataUrl`, `CustomWallpaperDraft.overlayOpacity`, `CustomWallpaperDraft.isFallbackStatic`). *Acceptance*: Static images center-crop to `240x280 px`; animated files `> 2.5 MB` or `> 6s` extract a crisp static keyframe and flag `isFallbackStatic: true` without crashing.
- [X] T007 [P] Implement Web Audio tactile chime + English AI voice preview engine (`I2S MAX98357A` profile) in `lib/audio-engine.ts` — *Citation*: `data-model.md` (`AudioSettings.volume`, `AudioSettings.muted`, `AudioSettings.profile`). *Acceptance*: Volume `0–100` and mute are respected on preview playback without unhandled browser autoplay errors.

**Checkpoint**: Foundation ready — all user stories can now build cleanly on `lib/*`.

---

## Phase 3: User Story 1 - Zero-Friction Live Digital Twin & Flush Touch Control (Priority: P1) 🎯 MVP

**Goal**: Instant `/ -> /d/demo-01` and `/d/[deviceId]` entry, sticky `240x280 px` `#000000` Digital Twin with `24 px` safe-area, 3 synchronized editions, and bidirectional 3-zone Flush Touch Bar (`Left`, `Center`, `Right`).

**Independent Test**: Visit `/`, land on `/d/demo-01` with zero login/ads, switch all 3 editions, tap/swipe Flush Touch Bar zones, and verify sticky positioning and `>= 44x44 px` touch hit areas on `375px` mobile and `1280px` desktop.

- [X] T008 [US1] Implement immediate server redirect `/` -> `/d/demo-01` in `app/page.tsx` and `<Suspense>`-wrapped dynamic device route in `app/d/[deviceId]/page.tsx` — *Acceptance*: Zero login, zero registration, zero banners/ads, Next.js 16 `cacheComponents` compliant.
- [X] T009 [P] [US1] Build `ClockOverlay.tsx` supporting `Top Horizontal`, `Stacked 10/09`, and `Compact 17:05` layouts inside the `24 px` safe-area in `components/deskbuddy/ClockOverlay.tsx` — *Citation*: `data-model.md` (`ClockLayout`). *Acceptance*: All 3 clock styles remain crisp with subtle contrast scrim and zero clipping at the 4 rounded corners.
- [X] T010 [US1] Build `BuddyScreenViewport.tsx` rendering the exact `240x280 px` True OLED Black (`#000000`) display with `24 px` corner safe-area framing and 5-screen switch surface in `components/deskbuddy/BuddyScreenViewport.tsx` — *Citation*: `data-model.md` (`BuddyScreenId`). *Acceptance*: Screen content never overflows `240x280 px` or intrudes into the `24 px` corner safe-area.
- [X] T011 [US1] Build `DigitalTwinChassis.tsx` featuring edition-synced dual-neon rim glow, magnetic accessory mount slots, and 3-zone Flush Touch Bar (`Left - Center - Right`) with `>= 44x44 px` zones in `components/deskbuddy/DigitalTwinChassis.tsx` — *Citation*: `data-model.md` (`EditionConfig.id`). *Acceptance*: Touch bar zones switch screens, trigger confirm/pause/ping-ack, emit `TOUCH_EVENT` via `lib/device-transport.ts`, and stay sticky on mobile/desktop.

---

## Phase 4: User Story 2 - Living Face (60 FPS) & Watch / Live Theme Gallery (Priority: P1)

**Goal**: 60 FPS blur-free `Living Face` (`idle`, `happy`, `focus`, `sleepy`, `sulky`, `fireworks`) and `Collections` / `For You` / `Favorites` gallery across all 5 categories + 3 clock layouts.

**Independent Test**: Cycle all 6 Living Face expressions smoothly, filter all 5 theme categories (`Anime & Cyberpunk`, `Pixel Rain & Synthwave`, `OLED Minimal`, `Neon Y2K`, `Cozy Pet`), toggle `Favorites`, and switch all 3 clock styles.

- [X] T012 [P] [US2] Build 60 FPS `requestAnimationFrame` geometric eye renderer (`idle`, `happy`, `focus`, `sleepy`, `sulky`, `fireworks`) with `ease-out-back` easing and zero blur/drop-shadow filters in `components/deskbuddy/LivingFaceCanvas.tsx` — *Citation*: `data-model.md` (`LivingMood`). *Acceptance*: Smooth 60 FPS animation on `#000000` canvas, portable to LVGL v9, responsive to mood changes and Flush Touch Bar head-pats.
- [X] T013 [US2] Build `GalleryPanel.tsx` with `Collections` / `For You` / `Favorites` feeds, 5 category filters, heart favorite persistence, and 3 clock-layout selectors in `components/deskbuddy/GalleryPanel.tsx` — *Citation*: `data-model.md` (`GalleryFeed`, `ThemeCategory`, `ClockLayout`, `WatchTheme.isLive`). *Acceptance*: All named themes (`Neon Eyes`, `Edgerunners Vibe`, `Books & Tea`, `Dreamy Skies`, `Arknights`, `Blue Archive`, `Rail Rush`, `Pixel Rain & Synthwave`, `Monochrome`, `Signal Lost 404`, `Unit-7 Terminal`, `Marble Rebel`, `Hot Pink XO`, `Pink Ghost`, `Neon Graffiti`, `Mochi`, `Study Cats`, `Cat Beats`, `Pet Radio`) filter accurately and apply live on Screen 2.

---

## Phase 5: User Story 3 - Personalized Photo Watch Studio (Priority: P2)

**Goal**: 3 photo templates (`Photo Watch Face`, `Framed Photo`, `Round Photo`), device/`Buddyscreens` image picker, auto `240x280 px` crop, `30%–70%` dark scrim slider, local draft persistence, and `uploadWallpaper(blob)`.

**Independent Test**: Select each of the 3 templates, upload an image (and test oversized animated fallback), slide dark overlay `30%–70%`, save draft in `Mock` mode, and verify `uploadWallpaper(blob)` telemetry `< 512 bytes`.

- [X] T014 [US3] Build `PhotoStudioPanel.tsx` integrating `lib/image-cropper.ts` (`30%–70%` overlay slider, 3 template selectors, `Buddyscreens` picker, local upload, fallback badge, and `uploadWallpaper(blob)` trigger) in `components/deskbuddy/PhotoStudioPanel.tsx` — *Citation*: `data-model.md` (`PhotoTemplate`, `CustomWallpaperDraft.overlayOpacity`, `CustomWallpaperDraft.isFallbackStatic`). *Acceptance*: Clock digits remain crisp across `30%–70%`, crop fits `240x280 px` (`24 px` safe-area), and `Mock` draft persists across page reloads.

---

## Phase 6: User Story 4 - Smart Focus Timer & Aura Quotes (Priority: P2)

**Goal**: Pomodoro `25p` / `50p` + count-up `Flow State`, 1-line Ticker (OFF by default), and `02_AURA_QUOTES_AND_THEMES.json` quote modes on Screen 4.

**Independent Test**: Run/pause/reset `25p`, `50p`, and `Flow State`; verify Ticker defaults to OFF; switch quote packs (`harvey_win_aura`, `anime_lock_in`, `mini_ping_warm`) and confirm zero clipping in `240x280 px`.

- [X] T015 [US4] Build `FocusAuraPanel.tsx` with `25p` / `50p` / `Flow State` timer controls, optional 1-line bottom Ticker toggle (default OFF), and quote pack/line selector in `components/deskbuddy/FocusAuraPanel.tsx` — *Citation*: `data-model.md` (`FocusState.mode`, `FocusState.tickerEnabled`, `FocusState.quotePack`). *Acceptance*: Quotes (`"I win. That's what I do."`, `"I don't complain. I make it work."`, `"The World Is Yours."`, etc.) render inside the `24 px` safe-area and Flush Touch Bar Center pauses/resumes active timer.

---

## Phase 7: User Story 5 - Mini-Ping Micro-Connection (Priority: P2)

**Goal**: `#FB7185` heartbeat pulse or `<= 40`-character message to a friend's `deviceId` with live incoming ping preview & Flush Touch Bar response.

**Independent Test**: Enforce `40`-character cap, send heartbeat + message to `lumi-009`, view Screen 5 pulse on Digital Twin, and acknowledge via Flush Touch Bar.

- [X] T016 [US5] Build `MiniPingPanel.tsx` with friend `deviceId` input, `#FB7185` heartbeat trigger, `<= 40` char message composer + counter, and `mini_ping_warm` quick replies in `components/deskbuddy/MiniPingPanel.tsx` — *Citation*: `data-model.md` (`MiniPingMessage.text`, `MiniPingMessage.color`, `MiniPingMessage.targetDeviceId`). *Acceptance*: Over-40 input is blocked, payload stays `< 512 bytes`, and Screen 5 updates synchronously.

---

## Phase 8: User Story 6 - Magnetic Blind-Box, I2S Voice Preview & Workspace Integration (Priority: P3)

**Goal**: Shared magnetic blind-box accessories (`mầm cây`, `tai mèo`, `mũ tốt nghiệp`, `kính râm`, rare gold `Secret`), `I2S MAX98357A` English AI voice preview card, transport telemetry inspector, and unified Bento coordinator.

**Independent Test**: Open blind box and snap each accessory onto Digital Twin, test I2S volume/mute/voice preview, inspect `< 512 bytes` transport logs, and verify full workspace responsiveness on `375px` and `1280px`.

- [X] T017 [P] [US6] Build `BlindBoxCard.tsx` with randomized blind-box opening animation and magnetic accessory snap-on selector in `components/deskbuddy/BlindBoxCard.tsx` — *Citation*: `data-model.md` (`AccessoryId`, `MagneticAccessory.rarity`). *Acceptance*: All 5 accessories + `none` attach cleanly onto the top/eyes of `DigitalTwinChassis` with gold shimmer for `Secret`.
- [X] T018 [P] [US6] Build `AudioVoiceCard.tsx` (`I2S MAX98357A`) with volume slider, quick mute button, and English AI voice phrase preview triggers in `components/deskbuddy/AudioVoiceCard.tsx` — *Citation*: `data-model.md` (`AudioSettings.volume`, `AudioSettings.muted`). *Acceptance*: Browser audio preview plays cleanly and syncs compact commands via `lib/device-transport.ts`.
- [X] T019 [P] [US6] Build `TransportInspector.tsx` showing live `Mock` / `WSS-MQTT` status, `deskbuddy/{device_id}/cmd` & `state` topics, and byte-size badge (`< 512 B`) in `components/deskbuddy/TransportInspector.tsx` — *Acceptance*: Never initiates direct socket connections; strictly reads `lib/device-transport.ts` telemetry.
- [X] T020 [US6] Assemble `DeskBuddyWorkspace.tsx` coordinating sticky Digital Twin, Edition switcher, 5-screen Bento tabs (2-way synced with Flush Touch Bar), BlindBox, AudioVoice, and TransportInspector in `components/deskbuddy/DeskBuddyWorkspace.tsx` — *Acceptance*: Zero horizontal overflow on mobile (`375px`), every interactive button `>= 44x44 px`, clean `#09090B` + `#141418` + `1px solid #26262E` Bento grid.

---

## Phase 9: Polish & Stage 4 Verification Gate

**Purpose**: Mandatory static & visual quality verification before `/ship`.

- [X] T021 Run `pnpm exec tsc --noEmit` and `pnpm lint`, resolving 100% of TypeScript and ESLint issues across `app/`, `components/`, and `lib/`.
- [X] T022 Verify `240x280 px` display overflow, `24 px` safe-area margin, high text contrast over vivid wallpapers (`30%–70%` scrim), `>= 44x44 px` touch targets, and `< 512 bytes` JSON payload compliance across all scenarios in `specs/001-deskbuddy-aura-studio/quickstart.md`.
- [X] T023 Execute `/ship` workflow (`git status` -> `git add .` -> `git commit -m "feat: DeskBuddy full aura gallery and studio"` -> `git push origin main`) without running `pnpm build` on laptop.

---

## Dependencies & Execution Order

- **Phase 1 (Setup)** -> **Phase 2 (Foundational `lib/*`)** -> **Phase 3 (US1 MVP)** -> **Phases 4–8 (US2–US6 panels can build in parallel once Phase 3 viewport/chassis contracts exist)** -> **Phase 9 (Audit & `/ship`)**.
- **Parallel Opportunities**: `T002`/`T003`, `T005`/`T006`/`T007`, and `T012`–`T019` touch distinct files and can be implemented in parallel batches.
