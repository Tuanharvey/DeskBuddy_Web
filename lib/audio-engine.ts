let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctx) return null;
  if (!sharedCtx) {
    sharedCtx = new Ctx();
  }
  if (sharedCtx.state === "suspended") {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

export function playTouchChime(
  kind: "tap" | "ping" | "unbox" | "complete",
  volumePercent: number,
  muted: boolean
): void {
  if (muted || volumePercent <= 0) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const gainLevel = Math.min(0.28, (volumePercent / 100) * 0.22);
  const now = ctx.currentTime;

  const playTone = (
    freq: number,
    startOffset: number,
    duration: number,
    type: OscillatorType = "sine"
  ) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now + startOffset);
    gain.gain.setValueAtTime(0.0001, now + startOffset);
    gain.gain.exponentialRampToValueAtTime(gainLevel, now + startOffset + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + startOffset);
    osc.stop(now + startOffset + duration + 0.02);
  };

  if (kind === "tap") {
    playTone(680, 0, 0.07, "triangle");
  } else if (kind === "ping") {
    playTone(587.33, 0, 0.14, "sine");
    playTone(880, 0.09, 0.2, "sine");
  } else if (kind === "unbox") {
    playTone(523.25, 0, 0.11, "triangle");
    playTone(659.25, 0.09, 0.11, "triangle");
    playTone(783.99, 0.18, 0.14, "triangle");
    playTone(1046.5, 0.27, 0.24, "sine");
  } else {
    playTone(659.25, 0, 0.14, "sine");
    playTone(987.77, 0.12, 0.22, "sine");
  }
}

export function playVoicePhrase(
  text: string,
  volumePercent: number,
  muted: boolean
): void {
  if (muted || volumePercent <= 0) return;
  playTouchChime("tap", volumePercent, false);

  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.volume = Math.min(1, Math.max(0.05, volumePercent / 100));
    utterance.rate = 1.02;
    utterance.pitch = 1.08;

    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find(
      (v) =>
        v.lang.startsWith("en") &&
        (v.name.includes("Samantha") ||
          v.name.includes("Aria") ||
          v.name.includes("Google US English") ||
          v.name.includes("Natural"))
    );
    if (preferred) utterance.voice = preferred;
    window.speechSynthesis.speak(utterance);
  } catch {
    // Graceful no-op in headless/restricted browsers
  }
}
