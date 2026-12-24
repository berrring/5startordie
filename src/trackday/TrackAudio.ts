import type { EngineSoundType } from './TrackCar';

export interface TrackAudioSettings {
  musicVol: number;
  engineVol: number;
  tireVol: number;
  envVol: number;
  bassBoost: boolean;
  muted: boolean;
}

const STORAGE_KEY = 'five-stars-trackday-audio-v1';

const SOUND_PROFILES: Record<EngineSoundType, { base: number; max: number; harm: number; wave: OscillatorType; q: number }> = {
  v8: { base: 44, max: 158, harm: 0.75, wave: 'sawtooth', q: 2.2 },
  flat6: { base: 64, max: 242, harm: 1.5, wave: 'sawtooth', q: 2.9 },
  i6: { base: 56, max: 210, harm: 1.25, wave: 'sawtooth', q: 2.5 },
  v10: { base: 72, max: 272, harm: 1.333, wave: 'sawtooth', q: 3.1 },
  rotary: { base: 86, max: 300, harm: 2.0, wave: 'square', q: 2.4 },
};

export class TrackAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private engineGain: GainNode | null = null;
  private tireGain: GainNode | null = null;
  private envGain: GainNode | null = null;
  private tunnelLP: BiquadFilterNode | null = null;
  private reverbDelay: DelayNode | null = null;
  private reverbFeedback: GainNode | null = null;
  private reverbWet: GainNode | null = null;

  private engMain: OscillatorNode | null = null;
  private engHarm: OscillatorNode | null = null;
  private engSub: OscillatorNode | null = null;
  private engFilter: BiquadFilterNode | null = null;
  private turboOsc: OscillatorNode | null = null;
  private turboGain: GainNode | null = null;

  private tireFilter: BiquadFilterNode | null = null;
  private windFilter: BiquadFilterNode | null = null;

  private settings: TrackAudioSettings;
  private tunnelMix = 0;

  constructor() {
    this.settings = this.loadSettings();
  }

  private loadSettings(): TrackAudioSettings {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw) as Partial<TrackAudioSettings>;
        return {
          musicVol: typeof p.musicVol === 'number' ? p.musicVol : 0.92,
          engineVol: typeof p.engineVol === 'number' ? p.engineVol : 0.78,
          tireVol: typeof p.tireVol === 'number' ? p.tireVol : 0.65,
          envVol: typeof p.envVol === 'number' ? p.envVol : 0.52,
          bassBoost: Boolean(p.bassBoost),
          muted: Boolean(p.muted),
        };
      }
    } catch {
      // ignore
    }
    return {
      musicVol: 0.92,
      engineVol: 0.78,
      tireVol: 0.65,
      envVol: 0.52,
      bassBoost: false,
      muted: false,
    };
  }

  getSettings(): TrackAudioSettings {
    return { ...this.settings };
  }

  updateSettings(partial: Partial<TrackAudioSettings>): TrackAudioSettings {
    this.settings = { ...this.settings, ...partial };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.settings));
    } catch {
      // ignore
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.settings.muted ? 0 : 0.9, this.ctx.currentTime, 0.04);
    }
    return this.getSettings();
  }

  unlock(): void {
    if (!this.ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -10;
      comp.ratio.value = 5;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.settings.muted ? 0 : 0.9;

      // Tunnel low-pass muffle + short comb-delay reverb bus
      this.tunnelLP = this.ctx.createBiquadFilter();
      this.tunnelLP.type = 'lowpass';
      this.tunnelLP.frequency.value = 18000;

      this.reverbDelay = this.ctx.createDelay(0.5);
      this.reverbDelay.delayTime.value = 0.095;
      this.reverbFeedback = this.ctx.createGain();
      this.reverbFeedback.gain.value = 0.42;
      this.reverbWet = this.ctx.createGain();
      this.reverbWet.gain.value = 0;

      this.tunnelLP.connect(this.masterGain);
      this.tunnelLP.connect(this.reverbDelay);
      this.reverbDelay.connect(this.reverbFeedback);
      this.reverbFeedback.connect(this.reverbDelay);
      this.reverbDelay.connect(this.reverbWet);
      this.reverbWet.connect(this.masterGain);
      this.masterGain.connect(comp);
      comp.connect(this.ctx.destination);

      // Engine bus
      this.engFilter = this.ctx.createBiquadFilter();
      this.engFilter.type = 'lowpass';
      this.engFilter.frequency.value = 320;
      this.engineGain = this.ctx.createGain();
      this.engineGain.gain.value = 0;
      this.engFilter.connect(this.engineGain);
      this.engineGain.connect(this.tunnelLP);

      this.engMain = this.ctx.createOscillator();
      this.engHarm = this.ctx.createOscillator();
      this.engSub = this.ctx.createOscillator();
      this.engMain.type = 'sawtooth';
      this.engHarm.type = 'sawtooth';
      this.engSub.type = 'triangle';
      const hg = this.ctx.createGain(); hg.gain.value = 0.34;
      const sg = this.ctx.createGain(); sg.gain.value = 0.55;
      this.engMain.connect(this.engFilter);
      this.engHarm.connect(hg); hg.connect(this.engFilter);
      this.engSub.connect(sg); sg.connect(this.engFilter);
      this.engMain.start();
      this.engHarm.start();
      this.engSub.start();

      this.turboOsc = this.ctx.createOscillator();
      this.turboOsc.type = 'sine';
      this.turboGain = this.ctx.createGain();
      this.turboGain.gain.value = 0;
      this.turboOsc.connect(this.turboGain);
      this.turboGain.connect(this.engineGain);
      this.turboOsc.start();

      // Shared white noise buffer for tires & wind/rain
      const buf = this.ctx.createBuffer(1, this.ctx.sampleRate * 2, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

      const tireSrc = this.ctx.createBufferSource();
      tireSrc.buffer = buf;
      tireSrc.loop = true;
      this.tireFilter = this.ctx.createBiquadFilter();
      this.tireFilter.type = 'bandpass';
      this.tireFilter.frequency.value = 1480;
      this.tireFilter.Q.value = 7.0;
      this.tireGain = this.ctx.createGain();
      this.tireGain.gain.value = 0;
      tireSrc.connect(this.tireFilter);
      this.tireFilter.connect(this.tireGain);
      this.tireGain.connect(this.tunnelLP);
      tireSrc.start();

      const envSrc = this.ctx.createBufferSource();
      envSrc.buffer = buf;
      envSrc.loop = true;
      this.windFilter = this.ctx.createBiquadFilter();
      this.windFilter.type = 'lowpass';
      this.windFilter.frequency.value = 620;
      this.envGain = this.ctx.createGain();
      this.envGain.gain.value = 0;
      envSrc.connect(this.windFilter);
      this.windFilter.connect(this.envGain);
      this.envGain.connect(this.tunnelLP);
      envSrc.start();
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume();
  }

  update(
    dt: number,
    active: boolean,
    soundType: EngineSoundType,
    rpmNorm: number,
    speedMs: number,
    throttle: number,
    driftIntensity: number,
    wetness: number,
    inTunnel: boolean,
    isBoosting: boolean
  ): void {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const p = SOUND_PROFILES[soundType];

    // Smooth tunnel acoustics (low-pass muffle + reverberant tail)
    this.tunnelMix += ((inTunnel ? 1 : 0) - this.tunnelMix) * (1 - Math.exp(-5 * dt));
    if (this.tunnelLP && this.reverbWet) {
      this.tunnelLP.frequency.setTargetAtTime(18000 - this.tunnelMix * 15800, now, 0.08);
      this.reverbWet.gain.setTargetAtTime(this.tunnelMix * 0.48, now, 0.08);
    }

    if (this.engMain && this.engHarm && this.engSub && this.engFilter && this.engineGain && this.turboOsc && this.turboGain) {
      const f = p.base + rpmNorm * (p.max - p.base) + (isBoosting ? 24 : 0);
      this.engMain.type = p.wave;
      this.engMain.frequency.setTargetAtTime(f, now, 0.04);
      this.engHarm.frequency.setTargetAtTime(f * p.harm, now, 0.04);
      this.engSub.frequency.setTargetAtTime(f * 0.5, now, 0.045);
      this.engFilter.Q.value = p.q;
      this.engFilter.frequency.setTargetAtTime(220 + rpmNorm * 1450 + throttle * 320 + (isBoosting ? 500 : 0), now, 0.05);
      const ev = active ? (0.045 + rpmNorm * 0.095 + throttle * 0.03 + (isBoosting ? 0.04 : 0)) * this.settings.engineVol : 0;
      this.engineGain.gain.setTargetAtTime(ev, now, 0.05);
      this.turboOsc.frequency.setTargetAtTime(680 + rpmNorm * 1350, now, 0.06);
      this.turboGain.gain.setTargetAtTime(
        active && (soundType === 'i6' || soundType === 'flat6' || isBoosting) ? (0.025 + rpmNorm * 0.035) : 0,
        now,
        0.07
      );
    }

    if (this.tireGain && this.tireFilter) {
      const tv = active && driftIntensity > 0.12 ? driftIntensity * 0.14 * this.settings.tireVol : 0;
      this.tireFilter.frequency.setTargetAtTime(1250 + driftIntensity * 620 - wetness * 380, now, 0.05);
      this.tireGain.gain.setTargetAtTime(tv, now, 0.04);
    }

    if (this.envGain && this.windFilter) {
      const speedNorm = Math.min(1, speedMs / 75);
      this.windFilter.frequency.setTargetAtTime(340 + speedNorm * 1100 + wetness * 600, now, 0.08);
      const wv = active ? (0.03 + wetness * 0.06 + speedNorm * 0.06) * this.settings.envVol : 0;
      this.envGain.gain.setTargetAtTime(wv, now, 0.08);
    }
  }

  playBackfire(): void {
    if (!this.ctx || !this.engineGain || !this.tunnelLP || this.settings.muted) return;
    const now = this.ctx.currentTime;
    const len = Math.floor(this.ctx.sampleRate * 0.075);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.18));
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 520 + Math.random() * 340;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.26 * this.settings.engineVol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    src.connect(bp);
    bp.connect(g);
    g.connect(this.tunnelLP);
    src.start(now);
  }
}
