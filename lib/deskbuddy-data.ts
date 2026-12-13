export type EditionId = "aqua-zen" | "lumi-night-owl" | "heritage-drop";

export type BuddyScreenId =
  | "living-face"
  | "gallery"
  | "photo-studio"
  | "focus-aura"
  | "mini-ping";

export type LivingMood =
  | "idle"
  | "happy"
  | "focus"
  | "sleepy"
  | "sulky"
  | "fireworks";

export type GalleryFeed = "collections" | "for-you" | "favorites";

export type ThemeCategory =
  | "all"
  | "anime-cyberpunk"
  | "pixel-synthwave"
  | "oled-minimal"
  | "neon-y2k"
  | "cozy-pet";

export type ClockLayout = "top-horizontal" | "stacked-10-09" | "compact-17-05";

export type PhotoTemplate = "full-bleed" | "framed-photo" | "round-photo";

export type FocusMode = "25p" | "50p" | "flow";

export type QuotePackId = "harvey_win_aura" | "anime_lock_in" | "mini_ping_warm";

export type AccessoryId =
  | "none"
  | "sprout"
  | "cat-ears"
  | "grad-cap"
  | "sunglasses"
  | "secret-gold";

export interface EditionConfig {
  id: EditionId;
  name: string;
  shortName: string;
  badge: string;
  description: string;
  primary: string;
  secondary: string;
  chassisFinish: string;
  shellTint: string;
  variants: string[];
}

export interface WatchTheme {
  id: string;
  title: string;
  category: Exclude<ThemeCategory, "all">;
  categoryLabel: string;
  feed: "collections" | "for-you";
  imageSrc?: string;
  proceduralKind?: "signal-lost-404" | "oled-pulse";
  motionEffect: "none" | "pixel-rain" | "neon-scan" | "star-drift" | "pulse-grid";
  accentColor: string;
  isLive: boolean;
  defaultClock: ClockLayout;
}

export interface MagneticAccessory {
  id: AccessoryId;
  name: string;
  viName: string;
  rarity: "Base" | "Common" | "Rare" | "Secret";
  mount: "top" | "front-eyes";
  accent: string;
  weight: number;
}

export interface VoicePhrase {
  id: string;
  label: string;
  text: string;
  durationHint: string;
}

export const DISPLAY_SPEC = {
  width: 240,
  height: 280,
  safeAreaPx: 24,
  oledBlack: "#000000",
} as const;

export const BUDDY_SCREENS: {
  id: BuddyScreenId;
  index: number;
  title: string;
  shortLabel: string;
}[] = [
  { id: "living-face", index: 1, title: "Living Face", shortLabel: "1. Face" },
  { id: "gallery", index: 2, title: "Theme Gallery", shortLabel: "2. Themes" },
  { id: "photo-studio", index: 3, title: "Photo Studio", shortLabel: "3. Photo" },
  { id: "focus-aura", index: 4, title: "Focus & Aura", shortLabel: "4. Focus" },
  { id: "mini-ping", index: 5, title: "Mini-Ping", shortLabel: "5. Ping" },
];

export const EDITIONS: EditionConfig[] = [
  {
    id: "aqua-zen",
    name: "AQUA / ZEN",
    shortName: "AQUA",
    badge: "PANTONE 2027",
    description: "Aqua Splash & Mint Sage — calm precision & healing desk glow.",
    primary: "#38BDF8",
    secondary: "#A7F3D0",
    chassisFinish: "#0E171D",
    shellTint: "rgba(56, 189, 248, 0.18)",
    variants: ["Aqua Splash", "Cloud Cream", "Mint Sage"],
  },
  {
    id: "lumi-night-owl",
    name: "LUMI / NIGHT OWL",
    shortName: "LUMI",
    badge: "WGSN CYBER",
    description: "Luminous Indigo & Hot Pink — high-contrast midnight tech setup.",
    primary: "#818CF8",
    secondary: "#EC4899",
    chassisFinish: "#11121E",
    shellTint: "rgba(129, 140, 248, 0.2)",
    variants: ["Luminous Blue", "Midnight Navy", "Matte Charcoal"],
  },
  {
    id: "heritage-drop",
    name: "HERITAGE / DROP",
    shortName: "HERITAGE",
    badge: "LIMITED #0042",
    description: "Amber Gold & Crimson Rose — serialized Drop #001–#100 collector edition.",
    primary: "#F59E0B",
    secondary: "#FB7185",
    chassisFinish: "#1A130F",
    shellTint: "rgba(245, 158, 11, 0.2)",
    variants: ["Amber Gold #0042", "Crimson Lacquer", "Obsidian Brass"],
  },
];

export const LIVING_MOODS: {
  id: LivingMood;
  label: string;
  caption: string;
}[] = [
  { id: "idle", label: "Idle", caption: "Organic blink & glance" },
  { id: "happy", label: "Happy", caption: "Warm crescent smile" },
  { id: "focus", label: "Focus", caption: "Locked-in narrow beam" },
  { id: "sleepy", label: "Sleepy", caption: "Late-night heavy lids" },
  { id: "sulky", label: "Sulky", caption: "Canceled timer pout" },
  { id: "fireworks", label: "Fireworks", caption: "Session cleared hype" },
];

export const GALLERY_CATEGORIES: { id: ThemeCategory; label: string }[] = [
  { id: "all", label: "All Vibes" },
  { id: "anime-cyberpunk", label: "Anime & Cyberpunk" },
  { id: "pixel-synthwave", label: "Pixel Rain & Synthwave" },
  { id: "oled-minimal", label: "OLED Minimal" },
  { id: "neon-y2k", label: "Neon Y2K" },
  { id: "cozy-pet", label: "Cozy Pet" },
];

export const CLOCK_LAYOUTS: {
  id: ClockLayout;
  label: string;
  preview: string;
}[] = [
  { id: "top-horizontal", label: "Top Horizontal", preview: "10:09" },
  { id: "stacked-10-09", label: "Stacked 10/09", preview: "10 / 09" },
  { id: "compact-17-05", label: "Compact 17:05", preview: "17:05" },
];

export const PHOTO_TEMPLATES: {
  id: PhotoTemplate;
  label: string;
  desc: string;
}[] = [
  {
    id: "full-bleed",
    label: "Photo Watch Face",
    desc: "Full 240x280 bleed + scrim",
  },
  {
    id: "framed-photo",
    label: "Framed Photo",
    desc: "OLED bezel card frame",
  },
  {
    id: "round-photo",
    label: "Round Photo",
    desc: "Floating circular portal",
  },
];

export const WATCH_THEMES: WatchTheme[] = [
  {
    id: "neon-eyes",
    title: "Neon Eyes",
    category: "anime-cyberpunk",
    categoryLabel: "Anime & Cyberpunk",
    feed: "collections",
    imageSrc: "/buddyscreens/neon-eyes.png",
    motionEffect: "neon-scan",
    accentColor: "#38BDF8",
    isLive: true,
    defaultClock: "top-horizontal",
  },
  {
    id: "edgerunners-vibe",
    title: "Edgerunners Vibe",
    category: "anime-cyberpunk",
    categoryLabel: "Anime & Cyberpunk",
    feed: "for-you",
    imageSrc: "/buddyscreens/edgerunners-vibe.png",
    motionEffect: "pixel-rain",
    accentColor: "#EC4899",
    isLive: true,
    defaultClock: "stacked-10-09",
  },
  {
    id: "books-and-tea",
    title: "Books & Tea",
    category: "anime-cyberpunk",
    categoryLabel: "Anime & Cyberpunk",
    feed: "collections",
    imageSrc: "/buddyscreens/books-and-tea.png",
    motionEffect: "star-drift",
    accentColor: "#A7F3D0",
    isLive: false,
    defaultClock: "compact-17-05",
  },
  {
    id: "dreamy-skies",
    title: "Dreamy Skies",
    category: "anime-cyberpunk",
    categoryLabel: "Anime & Cyberpunk",
    feed: "for-you",
    imageSrc: "/buddyscreens/dreamy-skies.svg",
    motionEffect: "star-drift",
    accentColor: "#818CF8",
    isLive: true,
    defaultClock: "top-horizontal",
  },
  {
    id: "arknights",
    title: "Arknights",
    category: "anime-cyberpunk",
    categoryLabel: "Anime & Cyberpunk",
    feed: "collections",
    imageSrc: "/buddyscreens/arknights.png",
    motionEffect: "neon-scan",
    accentColor: "#38BDF8",
    isLive: true,
    defaultClock: "compact-17-05",
  },
  {
    id: "blue-archive",
    title: "Blue Archive",
    category: "anime-cyberpunk",
    categoryLabel: "Anime & Cyberpunk",
    feed: "for-you",
    imageSrc: "/buddyscreens/blue-archive.png",
    motionEffect: "star-drift",
    accentColor: "#38BDF8",
    isLive: false,
    defaultClock: "top-horizontal",
  },
  {
    id: "rail-rush",
    title: "Rail Rush",
    category: "anime-cyberpunk",
    categoryLabel: "Anime & Cyberpunk",
    feed: "for-you",
    imageSrc: "/buddyscreens/rail-rush.png",
    motionEffect: "star-drift",
    accentColor: "#F59E0B",
    isLive: true,
    defaultClock: "stacked-10-09",
  },
  {
    id: "pixel-rain-night",
    title: "Pixel Rain Night",
    category: "pixel-synthwave",
    categoryLabel: "Pixel Rain & Synthwave",
    feed: "collections",
    imageSrc: "/buddyscreens/pixel-rain.svg",
    motionEffect: "pixel-rain",
    accentColor: "#38BDF8",
    isLive: true,
    defaultClock: "compact-17-05",
  },
  {
    id: "synthwave-horizon",
    title: "Synthwave Grid",
    category: "pixel-synthwave",
    categoryLabel: "Pixel Rain & Synthwave",
    feed: "for-you",
    imageSrc: "/buddyscreens/synthwave-grid.png",
    motionEffect: "neon-scan",
    accentColor: "#EC4899",
    isLive: true,
    defaultClock: "top-horizontal",
  },
  {
    id: "monochrome",
    title: "Monochrome",
    category: "oled-minimal",
    categoryLabel: "OLED Minimal",
    feed: "collections",
    imageSrc: "/buddyscreens/monochrome.png",
    motionEffect: "none",
    accentColor: "#F8FAFC",
    isLive: false,
    defaultClock: "top-horizontal",
  },
  {
    id: "signal-lost-404",
    title: "Signal Lost 404",
    category: "oled-minimal",
    categoryLabel: "OLED Minimal",
    feed: "for-you",
    proceduralKind: "signal-lost-404",
    motionEffect: "neon-scan",
    accentColor: "#FB7185",
    isLive: true,
    defaultClock: "compact-17-05",
  },
  {
    id: "unit-7-terminal",
    title: "Unit-7 Terminal",
    category: "oled-minimal",
    categoryLabel: "OLED Minimal",
    feed: "collections",
    imageSrc: "/buddyscreens/unit-7-terminal.svg",
    motionEffect: "pulse-grid",
    accentColor: "#34D399",
    isLive: true,
    defaultClock: "top-horizontal",
  },
  {
    id: "marble-rebel",
    title: "Marble Rebel",
    category: "oled-minimal",
    categoryLabel: "OLED Minimal",
    feed: "for-you",
    imageSrc: "/buddyscreens/marble-rebel.png",
    motionEffect: "none",
    accentColor: "#FB7185",
    isLive: false,
    defaultClock: "top-horizontal",
  },
  {
    id: "harvey-win-poster",
    title: "Harvey Closer",
    category: "oled-minimal",
    categoryLabel: "OLED Minimal",
    feed: "for-you",
    imageSrc: "/buddyscreens/harvey-aura.svg",
    motionEffect: "none",
    accentColor: "#F59E0B",
    isLive: false,
    defaultClock: "top-horizontal",
  },
  {
    id: "hot-pink-xo",
    title: "Hot Pink XO",
    category: "neon-y2k",
    categoryLabel: "Neon Y2K",
    feed: "collections",
    imageSrc: "/buddyscreens/hot-pink-xo.png",
    motionEffect: "star-drift",
    accentColor: "#EC4899",
    isLive: true,
    defaultClock: "stacked-10-09",
  },
  {
    id: "pink-ghost",
    title: "Pink Ghost",
    category: "neon-y2k",
    categoryLabel: "Neon Y2K",
    feed: "for-you",
    imageSrc: "/buddyscreens/pink-ghost.svg",
    motionEffect: "star-drift",
    accentColor: "#EC4899",
    isLive: true,
    defaultClock: "stacked-10-09",
  },
  {
    id: "neon-graffiti",
    title: "Neon Graffiti",
    category: "neon-y2k",
    categoryLabel: "Neon Y2K",
    feed: "collections",
    imageSrc: "/buddyscreens/neon-graffiti.png",
    motionEffect: "neon-scan",
    accentColor: "#38BDF8",
    isLive: false,
    defaultClock: "top-horizontal",
  },
  {
    id: "mochi",
    title: "Mochi",
    category: "cozy-pet",
    categoryLabel: "Cozy Pet",
    feed: "collections",
    imageSrc: "/buddyscreens/mochi.png",
    motionEffect: "star-drift",
    accentColor: "#A7F3D0",
    isLive: true,
    defaultClock: "top-horizontal",
  },
  {
    id: "study-cats",
    title: "Study Cats",
    category: "cozy-pet",
    categoryLabel: "Cozy Pet",
    feed: "for-you",
    imageSrc: "/buddyscreens/study-cats.png",
    motionEffect: "none",
    accentColor: "#818CF8",
    isLive: false,
    defaultClock: "stacked-10-09",
  },
  {
    id: "cat-beats",
    title: "Cat Beats",
    category: "cozy-pet",
    categoryLabel: "Cozy Pet",
    feed: "collections",
    imageSrc: "/buddyscreens/cat-beats.svg",
    motionEffect: "pulse-grid",
    accentColor: "#EC4899",
    isLive: true,
    defaultClock: "compact-17-05",
  },
  {
    id: "pet-radio",
    title: "Pet Radio",
    category: "cozy-pet",
    categoryLabel: "Cozy Pet",
    feed: "for-you",
    imageSrc: "/buddyscreens/pet-radio.png",
    motionEffect: "star-drift",
    accentColor: "#F59E0B",
    isLive: true,
    defaultClock: "compact-17-05",
  },
];

// Canonical dataset synced from 02_AURA_QUOTES_AND_THEMES.json
export const AURA_QUOTES: Record<QuotePackId, string[]> = {
  harvey_win_aura: [
    "I win. That's what I do.",
    "I don't complain. I make it work.",
    "The World Is Yours.",
    "Set your baseline higher than average.",
    "Create a situation where failure isn't an option.",
    "Confidence comes from keeping promises to yourself.",
    "Quiet grind. Loud results.",
    "Pressure makes diamonds.",
    "Built for the late shift.",
    "Zero excuses. Pure output.",
    "Main character energy only.",
    "Play the moment, not the panic.",
  ],
  anime_lock_in: [
    "Arise. Lock in.",
    "Devour the deadline.",
    "One block at a time.",
    "Phone down. Eyes forward.",
    "Flow state activated.",
    "Don't blink till the ring closes.",
  ],
  mini_ping_warm: [
    "Still grinding with you.",
    "Drink water, legend.",
    "Heartbeat sent. Keep going.",
    "Proud of you tonight.",
    "Break time in 5?",
  ],
};

export const QUOTE_PACK_META: { id: QuotePackId; label: string; tag: string }[] = [
  { id: "harvey_win_aura", label: "Harvey Win Aura", tag: "CLOSER" },
  { id: "anime_lock_in", label: "Anime Lock-In", tag: "ARISE" },
  { id: "mini_ping_warm", label: "Mini-Ping Warm", tag: "COZY" },
];

export const MAGNETIC_ACCESSORIES: MagneticAccessory[] = [
  {
    id: "none",
    name: "Clean Shell",
    viName: "Trơn nguyên bản",
    rarity: "Base",
    mount: "top",
    accent: "#52525B",
    weight: 0,
  },
  {
    id: "sprout",
    name: "Zen Sprout",
    viName: "Mầm cây",
    rarity: "Common",
    mount: "top",
    accent: "#A7F3D0",
    weight: 30,
  },
  {
    id: "cat-ears",
    name: "Cyber Cat Ears",
    viName: "Tai mèo",
    rarity: "Common",
    mount: "top",
    accent: "#EC4899",
    weight: 30,
  },
  {
    id: "grad-cap",
    name: "Scholar Cap",
    viName: "Mũ tốt nghiệp",
    rarity: "Rare",
    mount: "top",
    accent: "#818CF8",
    weight: 20,
  },
  {
    id: "sunglasses",
    name: "Midnight Shades",
    viName: "Kính râm",
    rarity: "Rare",
    mount: "front-eyes",
    accent: "#38BDF8",
    weight: 14,
  },
  {
    id: "secret-gold",
    name: "Secret Gold Crown",
    viName: "Bản hiếm Secret mạ vàng",
    rarity: "Secret",
    mount: "top",
    accent: "#F59E0B",
    weight: 6,
  },
];

export const VOICE_PHRASES: VoicePhrase[] = [
  {
    id: "focus-start",
    label: "Focus Start",
    text: "Focus mode on. Eyes forward, let's lock in.",
    durationHint: "1.8s",
  },
  {
    id: "harvey-closer",
    label: "Win Aura",
    text: "I win. That's what I do. Keep building.",
    durationHint: "2.1s",
  },
  {
    id: "ping-alert",
    label: "Mini-Ping",
    text: "Heartbeat ping received. Still grinding with you.",
    durationHint: "2.0s",
  },
  {
    id: "break-chime",
    label: "Hydrate",
    text: "Block complete. Drink water, legend.",
    durationHint: "1.6s",
  },
];
