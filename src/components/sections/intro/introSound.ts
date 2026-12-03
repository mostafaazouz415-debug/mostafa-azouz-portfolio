/**
 * Intro sound — "Upbeat Corporate" (option 5, chosen by Mostafa from six), made entirely in code
 * with the Web Audio API (no audio files, nothing to download). Positive, bright, never harsh:
 * - pad:    piano-like chords on the beat (F → G → Am → C) with a soft kick under the sentence
 * - beat:   a kick + clap on every process word, with a piano note climbing the scale
 * - impact: a big C-major chord, a kick, a clap and a bright sparkle when the final word lands
 * - whoosh: a light air sweep as the final word grows and opens onto the hero
 * Everything runs through a shared hall reverb and a compressor. Browsers only allow sound after
 * the visitor has interacted with the site, so the context may start suspended; `unlock()`
 * resumes it from the first click / tap / key.
 */
export type IntroSound = {
  readonly running: boolean;
  unlock: () => Promise<boolean>;
  setMuted: (muted: boolean) => void;
  pad: (seconds: number) => void;
  beat: (index: number, count: number) => void;
  impact: () => void;
  whoosh: (seconds: number) => void;
  fadeOutAndClose: (seconds?: number) => void;
};

type WebkitWindow = Window & { webkitAudioContext?: typeof AudioContext };

export function createIntroSound(): IntroSound | null {
  const AC = window.AudioContext || (window as WebkitWindow).webkitAudioContext;
  if (!AC) return null;
  const ctx = new AC();
  const VOLUME = 0.75;

  // master → compressor → speakers
  const master = ctx.createGain();
  master.gain.value = VOLUME;
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -14;
  comp.ratio.value = 3.5;
  master.connect(comp).connect(ctx.destination);

  // shared reverb: a generated 3s hall with a slightly dark tail
  const reverb = ctx.createConvolver();
  const irLen = Math.floor(ctx.sampleRate * 3);
  const ir = ctx.createBuffer(2, irLen, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = ir.getChannelData(ch);
    let last = 0;
    for (let i = 0; i < irLen; i++) {
      last = last * 0.8 + (Math.random() * 2 - 1) * 0.2;
      d[i] = last * (1 - i / irLen) ** 2.2;
    }
  }
  reverb.buffer = ir;
  const wet = ctx.createGain();
  wet.gain.value = 0.85;
  reverb.connect(wet).connect(master);

  // one second of white noise for claps and the whoosh
  const noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const nd = noise.getChannelData(0);
  for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;

  let muted = false;
  const live = () => ctx.state === "running" && !muted;
  const now = () => ctx.currentTime;

  /** a gain node that goes to the master and (some of it) to the reverb */
  const bus = (send = 0.3) => {
    const g = ctx.createGain();
    g.connect(master);
    if (send > 0) {
      const s = ctx.createGain();
      s.gain.value = send;
      g.connect(s).connect(reverb);
    }
    return g;
  };
  const env = (gain: GainNode, t: number, peak: number, attack: number, decay: number) => {
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(peak, t + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
  };
  const osc = (type: OscillatorType, f: number, t: number, stop: number, out: AudioNode, detune = 0) => {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    o.detune.value = detune;
    o.connect(out);
    o.start(t);
    o.stop(t + stop);
    return o;
  };
  const filter = (type: BiquadFilterType, f: number, q = 0.8) => {
    const b = ctx.createBiquadFilter();
    b.type = type;
    b.frequency.value = f;
    b.Q.value = q;
    return b;
  };
  const noiseSrc = (t: number, seconds: number) => {
    const src = ctx.createBufferSource();
    src.buffer = noise;
    src.loop = true;
    src.start(t);
    src.stop(t + seconds);
    return src;
  };
  /** a short, punchy kick */
  const kick = (t: number, peak: number, length = 0.3, send = 0.1) => {
    const g = bus(send);
    env(g, t, peak, 0.004, length);
    const o = osc("sine", 140, t, length + 0.1, g);
    o.frequency.exponentialRampToValueAtTime(50, t + length * 0.45);
  };
  /** a clap: band-passed noise burst */
  const clap = (t: number, peak: number) => {
    const s = noiseSrc(t, 0.2);
    const g = bus(0.5);
    env(g, t, peak, 0.002, 0.13);
    s.connect(filter("bandpass", 1500, 1.1)).connect(g);
  };
  /** a piano-like chord: a soft triangle body with a quieter octave on top */
  const piano = (t: number, notes: number[], peak: number) => {
    for (const f of notes) {
      const g = bus(0.45);
      env(g, t, peak, 0.004, 0.9);
      osc("triangle", f, t, 1, g);
      const g2 = bus(0.3);
      env(g2, t, peak * 0.35, 0.003, 0.4);
      osc("sine", f * 2, t, 0.5, g2);
    }
  };

  return {
    get running() {
      return ctx.state === "running";
    },

    async unlock() {
      try {
        await ctx.resume();
      } catch {
        /* still blocked */
      }
      return ctx.state === "running";
    },

    setMuted(next) {
      muted = next;
      master.gain.cancelScheduledValues(now());
      master.gain.setTargetAtTime(next ? 0 : VOLUME, now(), 0.06);
    },

    pad(seconds) {
      if (!live()) return;
      const t = now();
      const beatLen = 60 / 120;
      // F → G → Am → C, one chord per beat, a soft kick every other beat
      const chords = [
        [174.61, 220, 261.63],
        [196, 246.94, 293.66],
        [220, 261.63, 329.63],
        [261.63, 329.63, 392],
      ];
      for (let x = 0, k = 0; x < seconds - 0.1; x += beatLen, k++) {
        piano(t + x, chords[k % 4], 0.07);
        if (k % 2) kick(t + x, 0.3, 0.25);
      }
    },

    beat(index, count) {
      if (!live()) return;
      const t = now();
      const p = index / Math.max(1, count - 1); // 0 → 1 as the words speed up
      kick(t, 0.6 + p * 0.25);
      clap(t, 0.13 + p * 0.05);
      // a piano note climbing C major: C D E F G A B C
      const top = [523.25, 587.33, 659.25, 698.46, 783.99, 880, 987.77, 1046.5];
      const g = bus(0.5);
      env(g, t, 0.07, 0.003, 0.5);
      osc("triangle", top[Math.min(index, top.length - 1)], t, 0.6, g);
    },

    impact() {
      if (!live()) return;
      const t = now();
      kick(t, 0.95, 0.8, 0.3);
      // a big C-major chord, a warm pad under it, a clap and a bright sparkle
      piano(t, [130.81, 261.63, 329.63, 392, 523.25], 0.12);
      const lp = filter("lowpass", 2400);
      const pg = bus(0.6);
      env(pg, t, 0.12, 0.05, 2.2);
      lp.connect(pg);
      for (const f of [261.63, 329.63, 392]) for (const dt of [-8, 8]) osc("sawtooth", f, t, 2.4, lp, dt);
      [1046.5, 1318.51, 1567.98, 2093].forEach((f, i) => {
        const g = bus(0.8);
        env(g, t + i * 0.06, 0.04, 0.004, 1);
        osc("sine", f, t, 1.4, g);
      });
      clap(t, 0.2);
    },

    whoosh(seconds) {
      if (!live()) return;
      const t = now();
      const src = noiseSrc(t, seconds + 0.4);
      const bp = filter("bandpass", 120, 0.7);
      bp.frequency.setValueAtTime(120, t);
      bp.frequency.exponentialRampToValueAtTime(2200, t + seconds);
      const g = bus(0.7);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.18, t + seconds * 0.85);
      g.gain.exponentialRampToValueAtTime(0.0001, t + seconds + 0.4);
      src.connect(bp).connect(g);
    },

    fadeOutAndClose(seconds = 0.8) {
      const t = now();
      master.gain.cancelScheduledValues(t);
      master.gain.setTargetAtTime(0, t, seconds / 4);
      window.setTimeout(() => ctx.close().catch(() => {}), seconds * 1000 + 300);
    },
  };
}
