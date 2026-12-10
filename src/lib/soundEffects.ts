/**
 * Lightweight Web Audio API micro-interaction sound synthesizer.
 * Generates clean, crisp sonar/crystal ping sounds without external audio files.
 */

const SOUND_STORAGE_KEY = "portfolio_sound";

let audioCtx: AudioContext | null = null;
let lastHoverTime = 0;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  return audioCtx;
}

export function isSoundEnabled(): boolean {
  if (typeof window === "undefined") return true;
  return localStorage.getItem(SOUND_STORAGE_KEY) !== "false";
}

export function setSoundEnabled(enabled: boolean): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(SOUND_STORAGE_KEY, enabled ? "true" : "false");
  window.dispatchEvent(new Event("portfolio-sound-sync"));
}

/**
 * Unlocks/resumes the shared AudioContext on user gesture.
 */
export function unlockAudio(): void {
  const ctx = getAudioContext();
  if (ctx && ctx.state === "suspended") {
    ctx.resume().catch(() => {});
  }
}

interface PingPartial {
  freq: number;
  gain: number;
  decay: number;
}

/**
 * Plays a clean, resonant ping sound with a crisp attack and smooth decay.
 */
function playPing(ctx: AudioContext, partials: PingPartial[]): void {
  const now = ctx.currentTime;

  for (const partial of partials) {
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(partial.freq, now);

    gainNode.gain.setValueAtTime(0.0001, now);
    gainNode.gain.linearRampToValueAtTime(partial.gain, now + 0.002);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + partial.decay);

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + partial.decay + 0.015);
  }
}

/**
 * Crisp high ping when cursor shrinks on hover.
 */
export function playCursorShrinkSound(): void {
  if (!isSoundEnabled()) return;
  const nowMs = performance.now();
  if (nowMs - lastHoverTime < 80) return;
  lastHoverTime = nowMs;

  const ctx = getAudioContext();
  if (!ctx || ctx.state !== "running") return;

  playPing(ctx, [
    { freq: 1318.5, gain: 0.024, decay: 0.18 },
    { freq: 2637.0, gain: 0.006, decay: 0.09 },
  ]);
}
