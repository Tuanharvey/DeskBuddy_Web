# Contract: Unified Device Transport (`lib/device-transport.ts`)

**Feature**: `001-deskbuddy-aura-studio`  
**Date**: 2026-12-13

## Architectural Boundary

- **Strict Isolation**: All device commands, state subscriptions, and wallpaper uploads MUST pass exclusively through `lib/device-transport.ts`.
- **Forbidden**: No React UI component (`app/**`, `components/**`) may instantiate `WebSocket`, `EventSource`, or MQTT clients directly.
- **Modes**:
  - `'mock'` (default): Simulates < 60ms round-trip hardware echo, persists device state per `deviceId` in `localStorage`, validates `< 512` bytes on every JSON frame, and records an inspectable live telemetry stream for developer/creator verification.
  - `'wss-mqtt'`: Ready-to-wire adapter interface targeting Cloudflare Workers / Durable Objects WSS/MQTT bridge (`NEXT_PUBLIC_DESKBUDDY_WS_URL`).

## Topics & Payload Envelope (`< 512 bytes`)

- Command topic: `deskbuddy/${deviceId}/cmd`
- State topic: `deskbuddy/${deviceId}/state`

```ts
export type TransportMode = 'mock' | 'wss-mqtt';

export type DeviceCommandType =
  | 'SET_EDITION'
  | 'SET_SCREEN'
  | 'SET_MOOD'
  | 'SET_THEME'
  | 'SET_CLOCK'
  | 'SET_FOCUS'
  | 'SET_QUOTE'
  | 'SET_TICKER'
  | 'SEND_PING'
  | 'ACK_PING'
  | 'SET_ACCESSORY'
  | 'SET_AUDIO'
  | 'TOUCH_EVENT'
  | 'WALLPAPER_COMMIT';

export interface CompactCommandPayload {
  t: DeviceCommandType; // short type key
  v?: string | number | boolean;
  m?: Record<string, string | number | boolean>; // compact metadata
  ts: number; // unix seconds
}

export interface TransportTelemetryEntry {
  id: string;
  direction: 'cmd' | 'state';
  topic: string;
  payloadJson: string;
  byteLength: number; // asserted < 512
  mode: TransportMode;
  ts: number;
}
```

## Public API of `lib/device-transport.ts`

1. `getTransportMode(): TransportMode`
2. `measurePayloadBytes(payload: unknown): number` — Uses `TextEncoder` UTF-8 byte count; throws `PayloadTooLargeError` if `>= 512` bytes.
3. `sendDeviceCommand(deviceId: string, cmd: CompactCommandPayload): Promise<TransportTelemetryEntry>`
   - Validates `byteLength < 512`.
   - Emits on `deskbuddy/${deviceId}/cmd`.
   - In `mock` mode, echoes corresponding `deskbuddy/${deviceId}/state` snapshot back to subscribers.
4. `subscribeDeviceState(deviceId: string, listener: (state: DeviceStateSnapshot, entry?: TransportTelemetryEntry) => void): () => void`
   - Supports bidirectional sync (e.g., Flush Touch Bar events or incoming Mini-Ping simulation updating UI tabs and Digital Twin together).
5. `uploadWallpaper(blob: Blob, options?: WallpaperUploadOptions): Promise<WallpaperUploadResult>`
   - Validates `blob` type/size, persists local preview object/data URL in `mock` mode (or uploads multipart/chunked to Cloudflare Worker endpoint when configured), and emits a compact `< 512 bytes` `WALLPAPER_COMMIT` command envelope (`deskbuddy/${deviceId}/cmd`) containing only the wallpaper hash/template/scrim metadata (never raw image bytes in the MQTT JSON envelope!).
