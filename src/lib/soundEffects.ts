/**
 * Lightweight Web Audio API micro-interaction sound synthesizer.
 * Generates soft, warm bell chimes without external audio files.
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

interface BellPartial {
  freq: number;
  gain: number;
  decay: number;
}

/**
 * Plays a soft, warm bell chime layered from sine partials with gentle attack.
 */
function playSoftBell(
  ctx: AudioContext,
  partials: BellPartial[],
  attack = 0.008
): void {
  const now = ctx.currentTime;

  for (const partial of partials) {
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(partial.freq, now);

    gainNode.gain.setValueAtTime(0.0001, now);
    gainNode.gain.linearRampToValueAtTime(partial.gain, now + attack);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + partial.decay);

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + partial.decay + 0.02);
  }
}

/**
 * Delicate soft bell chime when cursor shrinks on hover.
 */
export function playCursorShrinkSound(): void {
  if (!isSoundEnabled()) return;
  const nowMs = performance.now();
  if (nowMs - lastHoverTime < 85) return;
  lastHoverTime = nowMs;

  const ctx = getAudioContext();
  if (!ctx || ctx.state !== "running") return;

  playSoftBell(
    ctx,
    [
      { freq: 880, gain: 0.022, decay: 0.22 },
      { freq: 1760, gain: 0.008, decay: 0.14 },
    ],
    0.009
  );
}

/**
 * Warm resonant soft bell note when pressing interactive elements.
 */
export function playClickSound(): void {
  if (!isSoundEnabled()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  if (ctx.state === "suspended") {
    ctx.resume().catch(() => {});
    return;
  }

  playSoftBell(
    ctx,
    [
      { freq: 659.25, gain: 0.032, decay: 0.3 },
      { freq: 1318.5, gain: 0.011, decay: 0.18 },
      { freq: 1977.75, gain: 0.004, decay: 0.11 },
    ],
    0.006
  );
}
