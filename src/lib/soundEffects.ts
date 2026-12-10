/**
 * Lightweight Web Audio API micro-interaction sound synthesizer.
 * Generates organic tactile tap & mechanical click sounds without external audio files.
 */

const SOUND_STORAGE_KEY = "portfolio_sound";

let audioCtx: AudioContext | null = null;
let noiseBuffer: AudioBuffer | null = null;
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

function getNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) {
    return noiseBuffer;
  }
  const length = Math.floor(ctx.sampleRate * 0.05);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  noiseBuffer = buffer;
  return buffer;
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

/**
 * Plays a short filtered noise transient + subtle resonant body tap.
 */
function playPercussiveTap(
  ctx: AudioContext,
  opts: {
    noiseFreq: number;
    noiseQ: number;
    noiseGain: number;
    noiseDuration: number;
    toneStartFreq: number;
    toneEndFreq: number;
    toneGain: number;
    toneDuration: number;
  }
): void {
  const now = ctx.currentTime;

  // Filtered noise transient
  const noise = ctx.createBufferSource();
  noise.buffer = getNoiseBuffer(ctx);

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(opts.noiseFreq, now);
  filter.Q.setValueAtTime(opts.noiseQ, now);

  const nGain = ctx.createGain();
  nGain.gain.setValueAtTime(0.0001, now);
  nGain.gain.linearRampToValueAtTime(opts.noiseGain, now + 0.002);
  nGain.gain.exponentialRampToValueAtTime(0.0001, now + opts.noiseDuration);

  noise.connect(filter);
  filter.connect(nGain);
  nGain.connect(ctx.destination);

  noise.start(now);
  noise.stop(now + opts.noiseDuration + 0.005);

  // Subtle tonal body
  const osc = ctx.createOscillator();
  const tGain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(opts.toneStartFreq, now);
  osc.frequency.exponentialRampToValueAtTime(
    opts.toneEndFreq,
    now + opts.toneDuration
  );

  tGain.gain.setValueAtTime(0.0001, now);
  tGain.gain.linearRampToValueAtTime(opts.toneGain, now + 0.002);
  tGain.gain.exponentialRampToValueAtTime(0.0001, now + opts.toneDuration);

  osc.connect(tGain);
  tGain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + opts.toneDuration + 0.005);
}

/**
 * Airy, subtle tactile tick when cursor shrinks on hover.
 */
export function playCursorShrinkSound(): void {
  if (!isSoundEnabled()) return;
  const nowMs = performance.now();
  if (nowMs - lastHoverTime < 65) return;
  lastHoverTime = nowMs;

  const ctx = getAudioContext();
  if (!ctx || ctx.state !== "running") return;

  playPercussiveTap(ctx, {
    noiseFreq: 2600,
    noiseQ: 2.2,
    noiseGain: 0.028,
    noiseDuration: 0.014,
    toneStartFreq: 960,
    toneEndFreq: 740,
    toneGain: 0.018,
    toneDuration: 0.02,
  });
}

/**
 * Crisp mechanical switch click when pressing interactive elements.
 */
export function playClickSound(): void {
  if (!isSoundEnabled()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  if (ctx.state === "suspended") {
    ctx.resume().catch(() => {});
    return;
  }

  playPercussiveTap(ctx, {
    noiseFreq: 1850,
    noiseQ: 1.8,
    noiseGain: 0.05,
    noiseDuration: 0.016,
    toneStartFreq: 240,
    toneEndFreq: 115,
    toneGain: 0.042,
    toneDuration: 0.028,
  });
}
