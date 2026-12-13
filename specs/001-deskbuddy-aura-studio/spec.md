# Feature Specification: DeskBuddy Aura Gallery, Photo Studio & Live Digital Twin

**Feature Branch**: `001-deskbuddy-aura-studio`  
**Created**: 2026-12-13  
**Status**: Draft  
**Input**: User description: "DeskBuddy Web companion & Live Digital Twin (`240x280 px`) featuring Zero-Friction `/d/[deviceId]` access, 5 interactive Buddy screens (Living Face, Watch & Live Theme Gallery, Personalized Photo Watch Studio, Smart Focus & Aura Quotes, Mini-Ping), 3 hardware editions, magnetic blind-box accessories, I2S English AI voice preview, and `< 512 bytes` unified device transport."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Zero-Friction Live Digital Twin & Flush Touch Control (Priority: P1)

A Gen Z desk setup creator or DeskBuddy owner scans a QR/NFC tag or opens the web link on phone or desktop and lands immediately on their device cockpit (`/d/demo-01` from `/`, or `/d/{deviceId}`) with zero login walls, registration prompts, app-download banners, ads, or reward popups. At the top on mobile (or pinned in the left column on desktop), they see a true-to-scale portrait `240x280 px` True OLED Black (`#000000`) Digital Twin screen framed inside a sleek dual-neon hardware bezel matching their chosen edition (`AQUA / ZEN`, `LUMI / NIGHT OWL`, or `HERITAGE / DROP`). Immediately below the display sits a 3-zone virtual Flush Touch Bar (`Left`, `Center`, `Right`) that lets them swipe/tap between the 5 Buddy screens, confirm/pause active modes, or respond to a Mini-Ping while staying bidirectionally synced with the Bento control cards.

**Why this priority**: The sticky `240x280 px` Live Digital Twin and 3-zone Flush Touch Bar are the visual anchor of the entire experience—delivering instant 3-second TikTok/Reels visual impact and zero-friction hardware simulation before any customization happens.

**Independent Test**: Open `/`, verify automatic arrival at `/d/demo-01` without authentication or promotional overlays, switch across all 3 editions, interact with all 3 zones of the Flush Touch Bar, and confirm all 5 Buddy screens stay within the `24 px` corner safe-area with zero clipped elements.

**Acceptance Scenarios**:

1. **Given** a visitor opens the root URL `/`, **When** the page loads, **Then** they are routed immediately to `/d/demo-01` with zero login/signup gates, zero ads, and zero app-install or reward popups.
2. **Given** a user views `/d/{deviceId}` on mobile or desktop, **When** they scroll the control Bento deck, **Then** the `240x280 px` Digital Twin remains pinned/sticky (top on mobile, left column on desktop) with a `24 px` safe-area margin protecting eyes, digits, icons, and quotes from rounded corner clipping.
3. **Given** the user taps or swipes the 3-zone Flush Touch Bar (`Left`, `Center`, `Right`), **When** switching screens or toggling an action, **Then** both the Live Digital Twin screen and the active Bento panel update in bidirectional sync, and all interactive touch controls meet at least `44x44 px` target size.
4. **Given** the user switches between `AQUA / ZEN` (`#38BDF8` / `#A7F3D0`), `LUMI / NIGHT OWL` (`#818CF8` / `#EC4899`), and `HERITAGE / DROP` (`#F59E0B` / `#FB7185`), **When** an edition is selected, **Then** the Digital Twin bezel glow, ambient dual-neon edge accents, and active UI highlights update consistently across the interface.

---

### User Story 2 - Living Face (60 FPS) & Watch / Live Theme Gallery (Priority: P1)

Users want their DeskBuddy screen to feel alive like a desk art toy on camera and match their nightly mood. On Screen 1 (`Living Face`), expressive animated eyes cycle smoothly at 60 FPS across `idle`, `happy`, `focus`, `sleepy`, `sulky`, and `fireworks` moods using lightweight easing without heavy blur or drop-shadow effects that would degrade embedded frame rates. On Screen 2 (`Watch & Live Theme Gallery`), users browse `Collections` and `For You` feeds filtered across 5 curated categories (`Anime & Cyberpunk`, `Pixel Rain & Synthwave`, `OLED Minimal`, `Neon Y2K`, `Cozy Pet`), heart items into `Favorites`, and choose between 3 clock digit layouts (`Top Horizontal`, `Stacked 10/09`, `Compact 17:05`) rendered crisply on the `240x280 px` display.

**Why this priority**: Expressive eyes and curated Gen Z live watch themes (`Neon Eyes`, `Edgerunners Vibe`, `Arknights`, `Blue Archive`, `Signal Lost 404`, `Hot Pink XO`, `Mochi`, etc.) are the primary daily visual showcase for DeskBuddy owners.

**Independent Test**: Trigger all 6 Living Face expressions, browse every category in `Collections` and `For You`, favorite/unfavorite themes, toggle all 3 clock layouts, and verify instant live rendering inside the `240x280 px` screen with clear digit contrast.

**Acceptance Scenarios**:

1. **Given** Screen 1 (`Living Face`) is active, **When** the user selects any of the 6 moods (`idle`, `happy`, `focus`, `sleepy`, `sulky`, `fireworks`), **Then** the Digital Twin eyes animate smoothly at 60 FPS with clean vector/geometric motion and no heavy blur/shadow filters.
2. **Given** Screen 2 (`Watch & Live Theme Gallery`) is open, **When** the user filters by `Anime & Cyberpunk` (`Neon Eyes`, `Edgerunners Vibe`, `Books & Tea`, `Dreamy Skies`, `Arknights`, `Blue Archive`, `Rail Rush`), `Pixel Rain & Synthwave`, `OLED Minimal` (`Monochrome`, `Signal Lost 404`, `Unit-7 Terminal`, `Marble Rebel`), `Neon Y2K` (`Hot Pink XO`, `Pink Ghost`, `Neon Graffiti`), or `Cozy Pet` (`Mochi`, `Study Cats`, `Cat Beats`, `Pet Radio`), **Then** matching themes display under `Collections` / `For You` and apply live onto the Digital Twin when selected.
3. **Given** a user taps the heart control on any theme card, **When** viewing `Favorites`, **Then** the theme persists in their saved favorites list across browser reloads.
4. **Given** a theme is active on the Digital Twin, **When** the user switches between `Top Horizontal`, `Stacked 10/09`, and `Compact 17:05` clock layouts, **Then** the clock typography repositions cleanly inside the `24 px` safe-area without obscuring key visual focal points.

---

### User Story 3 - Personalized Photo Watch Studio (Priority: P2)

Users want to turn personal photos, anime stills, or short looping clips into a custom DeskBuddy watch face without manual cropping headaches. In `Personalized Photo Watch Studio` (Screen 3), they choose 1 of 3 framing templates (`Photo Watch Face` full-bleed, `Framed Photo`, `Round Photo`), select an asset from the local device or the curated `Buddyscreens` library, automatically crop it to `240x280 px` preserving the `24 px` safe-area, adjust a dark readability overlay slider (`30%–70%`) so clock digits remain high-contrast over vivid imagery, preview it live on the Digital Twin, persist their draft locally in `Mock` mode, and invoke the wallpaper upload contract (`uploadWallpaper(blob)`) through the unified device transport layer.

**Why this priority**: Personalization transforms DeskBuddy from a static gadget into a personal Desk Identity artifact.

**Independent Test**: Pick each of the 3 photo templates, load both a user image and a `Buddyscreens` preset, adjust the dark scrim between `30%` and `70%`, verify clock legibility and `24 px` safe-area framing, save the draft locally, and trigger `uploadWallpaper(blob)`.

**Acceptance Scenarios**:

1. **Given** Screen 3 (`Personalized Photo Watch Studio`) is active, **When** the user picks `Photo Watch Face` (full-bleed), `Framed Photo`, or `Round Photo`, **Then** the Digital Twin preview immediately masks and frames the wallpaper according to the chosen template while keeping clock digits within the `24 px` safe-area.
2. **Given** the user uploads a local static image/loop or selects a `Buddyscreens` asset, **When** the asset loads, **Then** it is automatically cropped/fitted to `240x280 px` without stretching distortion, with a lightweight static fallback if an animated asset exceeds comfortable size thresholds.
3. **Given** a vivid or bright wallpaper is selected, **When** the user drags the dark overlay slider between `30%` and `70%`, **Then** the scrim opacity updates in real time so clock digits and quotes meet crisp visual contrast.
4. **Given** the user clicks Save / Apply Wallpaper in `Mock` mode, **When** confirming, **Then** the customized wallpaper draft is saved locally in the browser and dispatched via `uploadWallpaper(blob)` in the device transport layer.

---

### User Story 4 - Smart Focus Timer & Aura Quotes (Priority: P2)

Students and late-night builders want an anti-distraction focus timer paired with sharp motivational aura quotes on their desk display. On Screen 4 (`Smart Focus & Aura Quotes`), users switch between `25p` Pomodoro, `50p` Deep Pomodoro, and count-up `Flow State`, optionally toggle a 1-line bottom Ticker (OFF by default), and select curated quote packs (`harvey_win_aura`, `anime_lock_in`, `mini_ping_warm`) containing signature lines such as `"I win. That's what I do."`, `"I don't complain. I make it work."`, and `"The World Is Yours."`.

**Why this priority**: Solves the core late-night distraction problem identified in the product blueprint while giving DeskBuddy its distinctive high-conviction Gen Z personality.

**Independent Test**: Start, pause, and reset `25p`, `50p`, and `Flow State` timers; toggle the 1-line Ticker from OFF to ON; cycle through quote modes and verify all quote text fits safely within the `240x280 px` frame (`24 px` safe-area).

**Acceptance Scenarios**:

1. **Given** Screen 4 (`Smart Focus & Aura Quotes`) is active, **When** the user starts `25p`, `50p`, or `Flow State`, **Then** the Digital Twin counts down (`25:00` / `50:00`) or counts up (`00:00+`) cleanly and responds to pause/resume from both the Bento controls and the Flush Touch Bar Center zone.
2. **Given** the optional 1-line Ticker toggle, **When** the page loads initially, **Then** the Ticker is OFF by default and only displays when explicitly enabled by the user.
3. **Given** the user selects `harvey_win_aura`, `anime_lock_in`, or `mini_ping_warm`, **When** cycling or locking a quote, **Then** quotes from the canonical dataset render cleanly without overflowing the `24 px` safe-area.

---

### User Story 5 - Mini-Ping Micro-Connection (Priority: P2)

Close friends or couples with DeskBuddies on separate desks want a quiet, zero-noise way to encourage each other during late-night study sessions. On Screen 5 (`Mini-Ping`), a user enters a target friend `deviceId`, sends either a `#FB7185` heartbeat pulse or a short text ping (max `40` characters, or a 1-tap `mini_ping_warm` preset like `"Still grinding with you."`), previews the incoming ping state on the Digital Twin, and can acknowledge/reply directly via the Flush Touch Bar.

**Why this priority**: Delivers the third core product pillar—quiet micro-connection without social media noise.

**Independent Test**: Enter a friend `deviceId`, test character limit enforcement at `40` characters, send a heartbeat pulse and a message, observe the `#FB7185` ping state on Screen 5, and acknowledge it via the Flush Touch Bar.

**Acceptance Scenarios**:

1. **Given** Screen 5 (`Mini-Ping`) is active, **When** the user types a message longer than `40` characters, **Then** the input enforces the `40`-character maximum and displays a live character counter.
2. **Given** a valid friend `deviceId` and either a `#FB7185` heartbeat or a `<= 40` char message, **When** the user sends the Mini-Ping, **Then** a command payload under `512 bytes` is emitted through the unified device transport layer and the Digital Twin displays the ping confirmation/pulse state.
3. **Given** an active incoming Mini-Ping preview on the Digital Twin, **When** the user taps the Flush Touch Bar response zone, **Then** the ping is acknowledged and reflected in the transport state log.

---

### User Story 6 - Magnetic Blind-Box Accessories, I2S Voice Preview & Unified Transport (Priority: P3)

To complete the physical desk toy experience and hardware readiness, users can unbox and attach shared magnetic blind-box accessories onto the Digital Twin chassis (`Sprout / Mầm cây`, `Cat Ears / Tai mèo`, `Graduation Cap / Mũ tốt nghiệp`, `Sunglasses / Kính râm`, and the rare gold-plated `Secret` edition), preview AI English voice clips (`I2S MAX98357A` profile) with volume and quick-mute controls, and inspect/operate all device commands through a single transport layer (`Mock` mode by default, ready for TLS/WSS MQTT topics `deskbuddy/{device_id}/cmd` and `deskbuddy/{device_id}/state` with payloads `< 512 bytes`).

**Why this priority**: Elevates the unboxing/collectible charm of DeskBuddy on Reels and establishes the clean hardware boundary for ESP32-S3-N16R8 integration.

**Independent Test**: Open a random blind box, verify each accessory attaches visibly to the top/side of the Digital Twin chassis, adjust I2S voice volume/mute and trigger live browser audio playback, and inspect emitted transport payloads to confirm `< 512 bytes` JSON size and topic format.

**Acceptance Scenarios**:

1. **Given** the Magnetic Blind-Box Accessory card, **When** the user clicks the random blind-box unbox trigger or selects an unlocked accessory (`mầm cây`, `tai mèo`, `mũ tốt nghiệp`, `kính râm`, `Secret mạ vàng`), **Then** the accessory visibly snaps onto the top or side of the Digital Twin chassis (with distinct gold-foil styling for the rare `Secret` drop).
2. **Given** the AI English Voice & Audio (`I2S MAX98357A`) card, **When** the user adjusts volume, toggles quick mute, or triggers a voice/chime preview, **Then** audible feedback plays directly in the browser (respecting mute/volume) and sends a compact state/cmd update through the transport layer.
3. **Given** any device interaction across all 5 screens, accessories, or audio controls, **When** a command or state sync occurs, **Then** it routes exclusively through the unified transport module using `deskbuddy/{device_id}/cmd` and `deskbuddy/{device_id}/state` JSON envelopes strictly under `512 bytes` (`Mock` mode by default), with zero direct socket/MQTT calls inside UI components.

---

### Edge Cases

- **Oversized or corrupted custom wallpaper upload**: If a user picks an unsupported file type, a corrupted image, or a heavy animated asset exceeding safe size/memory budgets, the studio must gracefully reject or fall back to a lightweight static/poster frame and show a clear non-blocking message without crashing the Digital Twin.
- **Extreme bright/white custom photo background**: Even at the minimum `30%` dark overlay setting, clock digits and quotes must remain legible via subtle text-scrim backing and high-contrast foreground typography; the slider allows strengthening up to `70%`.
- **Empty or over-limit Mini-Ping input**: Empty messages (unless sending a pure heartbeat pulse) are prevented from submitting, and text beyond `40` characters is truncated/blocked cleanly so transport payloads stay `< 512 bytes`.
- **Invalid or missing `deviceId` URL segment**: Accessing `/d/unknown-id` or arbitrary device IDs must still load cleanly in `Mock` zero-friction mode using normalized `deviceId` routing without throwing a 404 or demanding login.
- **Small mobile viewports (`360px–390px` wide)**: The sticky `240x280 px` Digital Twin and 3-zone Flush Touch Bar must fit comfortably without horizontal page overflow, and all interactive targets must stay `>= 44x44 px`.
- **Audio autoplay restrictions**: If browser audio context requires a user gesture, triggering preview or touch feedback resumes audio cleanly without throwing unhandled exceptions.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001 (Zero-Friction Routing)**: System MUST redirect `/` directly to `/d/demo-01` and render `/d/[deviceId]` immediately with zero authentication, zero registration, zero app-download banners, zero advertisements, and zero reward popups.
- **FR-002 (Visual Palette & 3 Hardware Editions)**: System MUST render the web studio on `#09090B` background with `#141418` Bento cards and `1px solid #26262E` borders, render the virtual Buddy display in True OLED Black (`#000000`), and support switching across all 3 synchronized editions: `AQUA / ZEN` (`#38BDF8` / `#A7F3D0`), `LUMI / NIGHT OWL` (`#818CF8` / `#EC4899`), and `HERITAGE / DROP` (`#F59E0B` / `#FB7185`) with dual-neon edge accents.
- **FR-003 (Sticky `240x280 px` Digital Twin & `24 px` Safe-Area)**: System MUST pin the Digital Twin at the top on mobile viewports and in the left column on desktop viewports at an exact `240x280 px` aspect ratio with large rounded corners and a minimum `24 px` safe-area margin at all 4 corners so eyes, clock digits, icons, and quotes are never clipped.
- **FR-004 (3-Zone Flush Touch Bar Bidirectional Sync)**: System MUST provide a 3-zone virtual Flush Touch Bar (`Left`, `Center`, `Right`) directly beneath the `240x280 px` screen that supports screen switching, confirm/pause actions, and Mini-Ping acknowledgement, synchronized bidirectionally with the active Bento UI controls.
- **FR-005 (Screen 1 — Living Face 60 FPS)**: System MUST animate expressive eyes across 6 states (`idle`, `happy`, `focus`, `sleepy`, `sulky`, `fireworks`) at 60 FPS using smooth easing without heavy blur or drop-shadow filters, keeping visual complexity portable to LVGL v9 on ESP32-S3-N16R8.
- **FR-006 (Screen 2 — Watch & Live Theme Gallery)**: System MUST provide `Collections` and `For You` discovery views filterable across all 5 categories (`Anime & Cyberpunk` including `Neon Eyes`, `Edgerunners Vibe`, `Books & Tea`, `Dreamy Skies`, `Arknights`, `Blue Archive`, `Rail Rush`; `Pixel Rain & Synthwave`; `OLED Minimal` including `Monochrome`, `Signal Lost 404`, `Unit-7 Terminal`, `Marble Rebel`; `Neon Y2K` including `Hot Pink XO`, `Pink Ghost`, `Neon Graffiti`; and `Cozy Pet` including `Mochi`, `Study Cats`, `Cat Beats`, `Pet Radio`), a heart button persisting `Favorites`, and 3 clock digit layouts (`Top Horizontal`, `Stacked 10/09`, `Compact 17:05`).
- **FR-007 (Screen 3 — Personalized Photo Watch Studio)**: System MUST support 3 photo templates (`Photo Watch Face` full-bleed, `Framed Photo`, `Round Photo`), accept local static/loop uploads and curated `Buddyscreens` selections, auto-crop to `240x280 px` within the `24 px` safe-area, provide a `30%–70%` dark overlay slider, persist drafts in the browser in `Mock` mode, provide lightweight fallback handling for heavy animated assets, and expose `uploadWallpaper(blob)` in `lib/device-transport.ts`.
- **FR-008 (Screen 4 — Smart Focus & Aura Quotes)**: System MUST provide `25p` and `50p` Pomodoro modes plus count-up `Flow State`, an optional 1-line Ticker defaulted to OFF, and quote selection backed by the canonical `02_AURA_QUOTES_AND_THEMES.json` dataset (`harvey_win_aura`, `anime_lock_in`, `mini_ping_warm`, including `"I win. That's what I do."`, `"I don't complain. I make it work."`, and `"The World Is Yours."`).
- **FR-009 (Screen 5 — Mini-Ping)**: System MUST allow sending a `#FB7185` heartbeat signal or a custom message up to `40` characters to a target friend `deviceId`, with character-limit enforcement and live incoming-ping preview/acknowledgement.
- **FR-010 (Magnetic Blind-Box Accessories)**: System MUST include a shared magnetic blind-box accessory card (`mầm cây`, `tai mèo`, `mũ tốt nghiệp`, `kính râm`, and rare gold-plated `Secret`) with randomized unboxing and visual attachment onto the top/side of the Digital Twin chassis.
- **FR-011 (AI English Voice & I2S Audio Preview)**: System MUST include an audio card (`I2S MAX98357A` profile) with volume slider, quick mute toggle, and live in-browser playback preview of English AI motivational/companion phrases.
- **FR-012 (Unified Device Transport Boundary)**: System MUST route all device commands and state updates exclusively through `lib/device-transport.ts` using JSON payloads strictly under `512 bytes` on topics `deskbuddy/{device_id}/cmd` and `deskbuddy/{device_id}/state` (defaulting to `Mock` mode and structured for WSS/MQTT via Cloudflare Workers / Durable Objects); UI components MUST NOT initiate WebSocket or MQTT connections directly.
- **FR-013 (Touch Accessibility & Contrast)**: System MUST ensure every interactive button, card action, and Flush Touch Bar zone has a minimum `44x44 px` touch target and crisp text contrast over dark surfaces and vivid wallpapers.

### Key Entities

- **DeviceSession**: Represents an active virtual/physical DeskBuddy unit identified by `deviceId`, active `editionId`, active `screenId` (`living-face` | `gallery` | `photo-studio` | `focus-aura` | `mini-ping`), connection mode (`mock` | `wss-mqtt`), and synchronized state snapshot.
- **EditionTheme**: Hardware + UI identity bundle (`aqua-zen`, `lumi-night-owl`, `heritage-drop`) carrying primary/secondary neon hex tokens, shell finish metadata, and dual-glow bezel styling.
- **WatchTheme**: Curated theme entry in the gallery with `id`, `title`, `category`, `feed` (`collections` | `for-you`), visual asset or procedural OLED shader config, fallback poster, and `isFavorite` state.
- **CustomWallpaperDraft**: User-created Screen 3 studio state storing `template` (`full-bleed` | `framed-photo` | `round-photo`), cropped `240x280 px` media reference, `overlayOpacity` (`0.30`–`0.70`), and `clockLayout`.
- **FocusSession & AuraQuote**: Timer state (`25p` | `50p` | `flow`), running status, `tickerEnabled` boolean (default `false`), and quote category/entry from `02_AURA_QUOTES_AND_THEMES.json`.
- **MagneticAccessory**: Collectible blind-box attachment (`sprout`, `cat-ears`, `grad-cap`, `sunglasses`, `secret-gold`) with rarity tier, unlock status, and chassis mount anchor (`top` | `side`).
- **TransportEnvelope**: `< 512 bytes` JSON command/state message targeting `deskbuddy/{device_id}/cmd` or `deskbuddy/{device_id}/state`.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Opening `/` lands on `/d/demo-01` immediately with 0 authentication prompts, 0 ads, and 0 promotional popups.
- **SC-002**: 100% of Buddy screen content (eyes, all 3 clock layouts, icons, and aura quotes) stays inside the `24 px` corner safe-area of the `240x280 px` frame across all 5 screens and 3 photo templates.
- **SC-003**: Screen 1 (`Living Face`) sustains smooth 60 FPS eye animation across all 6 expressions with zero heavy blur or drop-shadow rendering bottlenecks.
- **SC-004**: 100% of device command payloads emitted to the connected/mock hardware channel measure strictly under `512 bytes` and follow `deskbuddy/{device_id}/cmd` and `deskbuddy/{device_id}/state`.
- **SC-005**: 100% of interactive buttons and Flush Touch Bar zones provide at least `44x44 px` touch hit areas with no horizontal overflow on standard `375px` mobile screens.
- **SC-006**: Custom wallpaper clock digits remain legible across bright test imagery at any overlay setting between `30%` and `70%`.

## Assumptions

- **Asset Sourcing**: When `public/buddyscreens/` or a connected Google Drive `Buddyscreens` folder contains user-uploaded stills or short loops, the gallery and Photo Studio consume them directly; otherwise, curated high-craft local assets in `public/buddyscreens/` (combining trending Gen Z Cyber Y2K, Anime & Cyberpunk, Pixel Rain, OLED Minimal, and Cozy Pet visuals) populate the gallery cleanly with zero broken links.
- **Default Transport Mode**: The web app ships in `Mock` transport mode by default (simulating instant device echo, state persistence in browser storage, and `< 512 bytes` payload telemetry) while maintaining a clean adapter interface ready to bind to Cloudflare Workers / Durable Objects WSS/MQTT endpoints via environment configuration.
- **Voice Preview Synthesis**: Browser preview for `I2S MAX98357A` English AI voice phrases can use crisp synthesized/recorded browser audio feedback without requiring external paid TTS API keys at runtime.
