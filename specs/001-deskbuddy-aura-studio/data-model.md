# Data Model: DeskBuddy Aura Gallery, Photo Studio & Live Digital Twin

**Feature**: `001-deskbuddy-aura-studio`  
**Date**: 2026-12-13

## Core Entities & TypeScript Interfaces

### 1. Edition & Palette (`EditionId`, `EditionConfig`)
- `id`: `'aqua-zen' | 'lumi-night-owl' | 'heritage-drop'`
- `name`: `'AQUA / ZEN' | 'LUMI / NIGHT OWL' | 'HERITAGE / DROP'`
- `tagline`: Edition subtitle & serial tag (e.g., `#0042`)
- `primary`: `'#38BDF8' | '#818CF8' | '#F59E0B'`
- `secondary`: `'#A7F3D0' | '#EC4899' | '#FB7185'`
- `chassisGradient`: Subtle dark anodized shell colors matching hardware variants (`Aqua Splash`, `Luminous Blue`, `Heritage Gold/Crimson`)

### 2. Buddy Screen Navigation (`BuddyScreenId`)
- `1`: `'living-face'` — Living Face (60 FPS)
- `2`: `'gallery'` — Watch & Live Theme Gallery
- `3`: `'photo-studio'` — Personalized Photo Watch Studio
- `4`: `'focus-aura'` — Smart Focus & Aura Quotes
- `5`: `'mini-ping'` — Mini-Ping

### 3. Living Face Mood (`LivingMood`)
- `'idle' | 'happy' | 'focus' | 'sleepy' | 'sulky' | 'fireworks'`
- Transition triggers:
  - Direct selection in Bento control card
  - Flush Touch Bar Center tap (`happy` reaction / pet bounce)
  - Pomodoro early cancel -> `'sulky'`
  - Pomodoro completion -> `'fireworks'`

### 4. Watch & Live Theme Gallery (`ThemeCategory`, `GalleryFeed`, `ClockLayout`, `WatchTheme`)
- `GalleryFeed`: `'collections' | 'for-you' | 'favorites'`
- `ThemeCategory`:
  - `'all'`
  - `'anime-cyberpunk'` (`Neon Eyes`, `Edgerunners Vibe`, `Books & Tea`, `Dreamy Skies`, `Arknights`, `Blue Archive`, `Rail Rush`)
  - `'pixel-synthwave'` (`Pixel Rain & Synthwave` series)
  - `'oled-minimal'` (`Monochrome`, `Signal Lost 404`, `Unit-7 Terminal`, `Marble Rebel`)
  - `'neon-y2k'` (`Hot Pink XO`, `Pink Ghost`, `Neon Graffiti`)
  - `'cozy-pet'` (`Mochi`, `Study Cats`, `Cat Beats`, `Pet Radio`)
- `ClockLayout`: `'top-horizontal' | 'stacked-10-09' | 'compact-17-05'`
- `WatchTheme`:
  - `id: string`
  - `title: string`
  - `category: Exclude<ThemeCategory, 'all'>`
  - `feed: 'collections' | 'for-you'`
  - `imageSrc: string` (curated `/buddyscreens/*.png` or procedural OLED canvas preset)
  - `motionEffect: 'none' | 'pixel-rain' | 'neon-scan' | 'star-drift' | 'pulse-grid'`
  - `accentColor: string`
  - `isLive: boolean`

### 5. Personalized Photo Watch Studio (`PhotoTemplate`, `CustomWallpaperDraft`)
- `PhotoTemplate`: `'full-bleed' | 'framed-photo' | 'round-photo'`
- `CustomWallpaperDraft`:
  - `template: PhotoTemplate`
  - `sourceName: string`
  - `croppedDataUrl: string` (exact `240x280 px` JPEG/WebP data URL)
  - `overlayOpacity: number` (clamped `0.30` to `0.70`)
  - `isFallbackStatic: boolean` (true when an oversized animated asset fell back to static keyframe)
  - `updatedAt: number`

### 6. Smart Focus & Aura Quotes (`FocusMode`, `QuotePackId`, `FocusState`)
- `FocusMode`: `'25p' | '50p' | 'flow'`
- `QuotePackId`: `'harvey_win_aura' | 'anime_lock_in' | 'mini_ping_warm'`
- `FocusState`:
  - `mode: FocusMode`
  - `running: boolean`
  - `elapsedSeconds: number`
  - `targetSeconds: number | null` (`1500` for `25p`, `3000` for `50p`, `null` for `flow`)
  - `tickerEnabled: boolean` (MUST default to `false`)
  - `tickerText: string` (1-line compact text when enabled)
  - `quotePack: QuotePackId`
  - `quoteIndex: number`

### 7. Mini-Ping (`MiniPingMessage`)
- `targetDeviceId: string`
- `kind: 'heartbeat' | 'text'`
- `text: string` (strictly `<= 40` characters, enforced on input and transport serialization)
- `color: '#FB7185'`
- `acknowledged: boolean`
- `timestamp: number`

### 8. Magnetic Blind-Box Accessories (`AccessoryId`, `MagneticAccessory`)
- `AccessoryId`: `'none' | 'sprout' | 'cat-ears' | 'grad-cap' | 'sunglasses' | 'secret-gold'`
- `rarity`: `'Base' | 'Common' | 'Rare' | 'Secret'`
- `mount`: `'top' | 'front-eyes'`

### 9. Audio State (`AudioSettings`)
- `volume: number` (`0`–`100`)
- `muted: boolean`
- `activePhraseId: string`
- `profile`: `'I2S MAX98357A'`

### 10. Unified Device Transport (`TransportEnvelope`, `DeviceStateSnapshot`)
- Topic conventions:
  - Command: `deskbuddy/{device_id}/cmd`
  - State: `deskbuddy/{device_id}/state`
- Strict payload constraint: UTF-8 byte length of serialized JSON `TransportEnvelope` MUST be `< 512` bytes.
