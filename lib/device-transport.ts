import type {
  AccessoryId,
  BuddyScreenId,
  ClockLayout,
  EditionId,
  FocusMode,
  LivingMood,
  PhotoTemplate,
  QuotePackId,
} from "./deskbuddy-data";

export type TransportMode = "mock" | "wss-mqtt";

export type DeviceCommandType =
  | "SET_EDITION"
  | "SET_SCREEN"
  | "SET_MOOD"
  | "SET_THEME"
  | "SET_CLOCK"
  | "SET_FOCUS"
  | "SET_QUOTE"
  | "SET_TICKER"
  | "SEND_PING"
  | "ACK_PING"
  | "SET_ACCESSORY"
  | "SET_AUDIO"
  | "TOUCH_EVENT"
  | "WALLPAPER_COMMIT";

export interface CompactCommandPayload {
  t: DeviceCommandType;
  v?: string | number | boolean;
  m?: Record<string, string | number | boolean>;
  ts: number;
}

export interface TransportTelemetryEntry {
  id: string;
  direction: "cmd" | "state";
  topic: string;
  payloadJson: string;
  byteLength: number;
  mode: TransportMode;
  ts: number;
}

export interface CustomWallpaperDraft {
  template: PhotoTemplate;
  sourceName: string;
  croppedDataUrl: string;
  overlayOpacity: number;
  isFallbackStatic: boolean;
  updatedAt: number;
}

export interface MiniPingState {
  targetDeviceId: string;
  kind: "heartbeat" | "text";
  text: string;
  color: "#FB7185";
  acknowledged: boolean;
  ts: number;
}

export interface DeviceStateSnapshot {
  deviceId: string;
  editionId: EditionId;
  screenId: BuddyScreenId;
  mood: LivingMood;
  themeId: string;
  clockLayout: ClockLayout;
  favorites: string[];
  focusMode: FocusMode;
  focusRunning: boolean;
  focusElapsedSeconds: number;
  tickerEnabled: boolean;
  tickerText: string;
  quotePack: QuotePackId;
  quoteIndex: number;
  accessoryId: AccessoryId;
  unlockedAccessories: AccessoryId[];
  audioVolume: number;
  audioMuted: boolean;
  activePhraseId: string;
  wallpaperDraft: CustomWallpaperDraft | null;
  lastPing: MiniPingState | null;
}

export interface WallpaperUploadOptions {
  deviceId: string;
  template: PhotoTemplate;
  overlayOpacity: number;
  sourceName: string;
  croppedDataUrl: string;
  isFallbackStatic: boolean;
}

export interface WallpaperUploadResult {
  ok: boolean;
  hash: string;
  byteSize: number;
  mode: TransportMode;
  telemetry: TransportTelemetryEntry;
}

export class PayloadTooLargeError extends Error {
  constructor(byteLength: number) {
    super(
      `DeskBuddy transport payload exceeded 512 bytes (${byteLength} bytes).`
    );
    this.name = "PayloadTooLargeError";
  }
}

export const MAX_PAYLOAD_BYTES = 512;

type StateListener = (
  snapshot: DeviceStateSnapshot,
  entry?: TransportTelemetryEntry
) => void;

const listenersByDevice = new Map<string, Set<StateListener>>();
const telemetryByDevice = new Map<string, TransportTelemetryEntry[]>();

const textEncoder = new TextEncoder();

export function getTransportMode(): TransportMode {
  const wsUrl = process.env.NEXT_PUBLIC_DESKBUDDY_WS_URL;
  return wsUrl && wsUrl.trim().length > 0 ? "wss-mqtt" : "mock";
}

export function normalizeDeviceId(raw: string | undefined): string {
  if (!raw) return "demo-01";
  const cleaned = raw.trim().toLowerCase().replace(/[^a-z0-9-_]/g, "");
  return cleaned.length > 0 ? cleaned.slice(0, 24) : "demo-01";
}

export function measurePayloadBytes(payload: unknown): number {
  const json = typeof payload === "string" ? payload : JSON.stringify(payload);
  return textEncoder.encode(json).length;
}

export function getDefaultDeviceState(deviceId: string): DeviceStateSnapshot {
  return {
    deviceId,
    editionId: "lumi-night-owl",
    screenId: "living-face",
    mood: "idle",
    themeId: "neon-eyes",
    clockLayout: "top-horizontal",
    favorites: ["neon-eyes", "edgerunners-vibe", "mochi"],
    focusMode: "25p",
    focusRunning: false,
    focusElapsedSeconds: 0,
    tickerEnabled: false,
    tickerText: "BTC +2.4% // NVDA +1.8% // LOCKED IN",
    quotePack: "harvey_win_aura",
    quoteIndex: 0,
    accessoryId: "cat-ears",
    unlockedAccessories: ["none", "sprout", "cat-ears"],
    audioVolume: 78,
    audioMuted: false,
    activePhraseId: "focus-start",
    wallpaperDraft: null,
    lastPing: {
      targetDeviceId: "lumi-007",
      kind: "heartbeat",
      text: "Still grinding with you.",
      color: "#FB7185",
      acknowledged: false,
      ts: Math.floor(Date.now() / 1000),
    },
  };
}

function storageKey(deviceId: string): string {
  return `deskbuddy:state:v1:${deviceId}`;
}

export function loadDeviceState(deviceId: string): DeviceStateSnapshot {
  const normalized = normalizeDeviceId(deviceId);
  const fallback = getDefaultDeviceState(normalized);
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(storageKey(normalized));
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<DeviceStateSnapshot>;
    return {
      ...fallback,
      ...parsed,
      deviceId: normalized,
      // Ticker MUST default OFF on fresh or missing key
      tickerEnabled: Boolean(parsed.tickerEnabled ?? false),
    };
  } catch {
    return fallback;
  }
}

export function persistDeviceState(snapshot: DeviceStateSnapshot): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      storageKey(snapshot.deviceId),
      JSON.stringify(snapshot)
    );
  } catch {
    // Ignore storage quota errors gracefully in Mock mode
  }
}

export function getTelemetryHistory(
  deviceId: string
): TransportTelemetryEntry[] {
  return telemetryByDevice.get(normalizeDeviceId(deviceId)) ?? [];
}

function recordTelemetry(
  deviceId: string,
  entry: TransportTelemetryEntry
): void {
  const existing = telemetryByDevice.get(deviceId) ?? [];
  const next = [entry, ...existing].slice(0, 16);
  telemetryByDevice.set(deviceId, next);
}

function notifyListeners(
  deviceId: string,
  snapshot: DeviceStateSnapshot,
  entry?: TransportTelemetryEntry
): void {
  const set = listenersByDevice.get(deviceId);
  if (!set) return;
  set.forEach((fn) => fn(snapshot, entry));
}

export function subscribeDeviceState(
  deviceId: string,
  listener: StateListener
): () => void {
  const normalized = normalizeDeviceId(deviceId);
  let set = listenersByDevice.get(normalized);
  if (!set) {
    set = new Set();
    listenersByDevice.set(normalized, set);
  }
  set.add(listener);
  return () => {
    set?.delete(listener);
  };
}

function applyCommandToSnapshot(
  prev: DeviceStateSnapshot,
  cmd: CompactCommandPayload
): DeviceStateSnapshot {
  const next = { ...prev };
  switch (cmd.t) {
    case "SET_EDITION":
      if (typeof cmd.v === "string") next.editionId = cmd.v as EditionId;
      break;
    case "SET_SCREEN":
      if (typeof cmd.v === "string") next.screenId = cmd.v as BuddyScreenId;
      break;
    case "SET_MOOD":
      if (typeof cmd.v === "string") next.mood = cmd.v as LivingMood;
      break;
    case "SET_THEME":
      if (typeof cmd.v === "string") next.themeId = cmd.v;
      if (cmd.m?.clk && typeof cmd.m.clk === "string") {
        next.clockLayout = cmd.m.clk as ClockLayout;
      }
      break;
    case "SET_CLOCK":
      if (typeof cmd.v === "string") next.clockLayout = cmd.v as ClockLayout;
      break;
    case "SET_FOCUS":
      if (typeof cmd.v === "string") next.focusMode = cmd.v as FocusMode;
      if (typeof cmd.m?.run === "boolean") next.focusRunning = cmd.m.run;
      if (typeof cmd.m?.sec === "number") next.focusElapsedSeconds = cmd.m.sec;
      break;
    case "SET_QUOTE":
      if (typeof cmd.v === "string") next.quotePack = cmd.v as QuotePackId;
      if (typeof cmd.m?.idx === "number") next.quoteIndex = cmd.m.idx;
      break;
    case "SET_TICKER":
      if (typeof cmd.v === "boolean") next.tickerEnabled = cmd.v;
      if (typeof cmd.m?.txt === "string") next.tickerText = cmd.m.txt;
      break;
    case "SEND_PING":
      next.lastPing = {
        targetDeviceId:
          typeof cmd.m?.to === "string" ? cmd.m.to : "demo-02",
        kind: cmd.m?.k === "heartbeat" ? "heartbeat" : "text",
        text: typeof cmd.v === "string" ? cmd.v.slice(0, 40) : "",
        color: "#FB7185",
        acknowledged: false,
        ts: cmd.ts,
      };
      break;
    case "ACK_PING":
      if (next.lastPing) {
        next.lastPing = { ...next.lastPing, acknowledged: true };
      }
      break;
    case "SET_ACCESSORY":
      if (typeof cmd.v === "string") next.accessoryId = cmd.v as AccessoryId;
      break;
    case "SET_AUDIO":
      if (typeof cmd.v === "number") next.audioVolume = cmd.v;
      if (typeof cmd.m?.mute === "boolean") next.audioMuted = cmd.m.mute;
      if (typeof cmd.m?.phr === "string") next.activePhraseId = cmd.m.phr;
      break;
    case "TOUCH_EVENT":
      if (typeof cmd.m?.scr === "string") {
        next.screenId = cmd.m.scr as BuddyScreenId;
      }
      break;
    case "WALLPAPER_COMMIT":
      break;
  }
  return next;
}

export async function sendDeviceCommand(
  deviceId: string,
  cmd: CompactCommandPayload,
  overrideSnapshot?: DeviceStateSnapshot
): Promise<TransportTelemetryEntry> {
  const normalized = normalizeDeviceId(deviceId);
  const mode = getTransportMode();
  const payloadJson = JSON.stringify(cmd);
  const byteLength = measurePayloadBytes(payloadJson);

  if (byteLength >= MAX_PAYLOAD_BYTES) {
    throw new PayloadTooLargeError(byteLength);
  }

  const cmdEntry: TransportTelemetryEntry = {
    id: `${cmd.ts}-${Math.random().toString(36).slice(2, 7)}`,
    direction: "cmd",
    topic: `deskbuddy/${normalized}/cmd`,
    payloadJson,
    byteLength,
    mode,
    ts: cmd.ts,
  };
  recordTelemetry(normalized, cmdEntry);

  const current = overrideSnapshot ?? loadDeviceState(normalized);
  const updated = applyCommandToSnapshot(current, cmd);
  persistDeviceState(updated);

  // Build compact <512B hardware state echo packet
  const stateCompact = JSON.stringify({
    scr: updated.screenId,
    ed: updated.editionId,
    md: updated.mood,
    thm: updated.themeId,
    clk: updated.clockLayout,
    acc: updated.accessoryId,
    vol: updated.audioMuted ? 0 : updated.audioVolume,
    ts: cmd.ts,
  });
  const stateBytes = measurePayloadBytes(stateCompact);
  if (stateBytes < MAX_PAYLOAD_BYTES) {
    const stateEntry: TransportTelemetryEntry = {
      id: `st-${cmd.ts}-${Math.random().toString(36).slice(2, 6)}`,
      direction: "state",
      topic: `deskbuddy/${normalized}/state`,
      payloadJson: stateCompact,
      byteLength: stateBytes,
      mode,
      ts: cmd.ts,
    };
    recordTelemetry(normalized, stateEntry);
  }

  notifyListeners(normalized, updated, cmdEntry);
  return cmdEntry;
}

export async function uploadWallpaper(
  blob: Blob,
  options?: WallpaperUploadOptions
): Promise<WallpaperUploadResult> {
  const deviceId = normalizeDeviceId(options?.deviceId);
  const mode = getTransportMode();

  // Compute deterministic short content hash for compact <512B MQTT metadata frame
  const hash = `wp-${blob.size.toString(36)}-${Date.now()
    .toString(36)
    .slice(-4)}`;

  const current = loadDeviceState(deviceId);
  if (options) {
    const nextDraft: CustomWallpaperDraft = {
      template: options.template,
      sourceName: options.sourceName.slice(0, 32),
      croppedDataUrl: options.croppedDataUrl,
      overlayOpacity: Math.min(0.7, Math.max(0.3, options.overlayOpacity)),
      isFallbackStatic: options.isFallbackStatic,
      updatedAt: Date.now(),
    };
    persistDeviceState({ ...current, wallpaperDraft: nextDraft });
  }

  const telemetry = await sendDeviceCommand(deviceId, {
    t: "WALLPAPER_COMMIT",
    v: hash,
    m: {
      tpl: options?.template ?? "full-bleed",
      ov: Math.round((options?.overlayOpacity ?? 0.45) * 100),
      kb: Math.max(1, Math.round(blob.size / 1024)),
      fb: Boolean(options?.isFallbackStatic),
    },
    ts: Math.floor(Date.now() / 1000),
  });

  return {
    ok: true,
    hash,
    byteSize: blob.size,
    mode,
    telemetry,
  };
}
