import type { VehicleId } from '../entities/VehicleCatalog';

interface EngineProfile {
  mainWave: OscillatorType;
  harmWave: OscillatorType;
  subWave: OscillatorType;
  baseHz: number;
  maxHz: number;
  harmMult: number;
  subMult: number;
  harmGain: number;
  subGain: number;
  filterMin: number;
  filterMax: number;
  filterQ: number;
  presenceHz: number;
  presenceGainDb: number;
  turboAmount: number;
  turboBaseHz: number;
  turboSweepHz: number;
  volumeScale: number;
}

const ENGINE_PROFILES: Record<VehicleId, EngineProfile> = {
  taxi: {
    mainWave: 'sawtooth',
    harmWave: 'triangle',
    subWave: 'sine',
    baseHz: 48,
    maxHz: 128,
    harmMult: 1.0,
    subMult: 0.5,
    harmGain: 0.25,
    subGain: 0.48,
    filterMin: 180,
    filterMax: 780,
    filterQ: 1.5,
    presenceHz: 620,
    presenceGainDb: 1.5,
    turboAmount: 0,
    turboBaseHz: 600,
    turboSweepHz: 400,
    volumeScale: 0.9,
  },
  audi_rs6: {
    mainWave: 'sawtooth',
    harmWave: 'square',
    subWave: 'triangle',
    baseHz: 42,
    maxHz: 148,
    harmMult: 0.75, // cross-plane twin-turbo V8 growl
    subMult: 0.5,
    harmGain: 0.34,
    subGain: 0.62,
    filterMin: 210,
    filterMax: 1220,
    filterQ: 2.3,
    presenceHz: 460,
    presenceGainDb: 4.5,
    turboAmount: 0.032,
    turboBaseHz: 780,
    turboSweepHz: 920,
    volumeScale: 1.08,
  },
  porsche_911: {
    mainWave: 'sawtooth',
    harmWave: 'sawtooth',
    subWave: 'triangle',
    baseHz: 66,
    maxHz: 245,
    harmMult: 1.5, // metallic high-revving flat-6 fifth harmonic
    subMult: 0.5,
    harmGain: 0.38,
    subGain: 0.35,
    filterMin: 320,
    filterMax: 1850,
    filterQ: 2.8,
    presenceHz: 1180,
    presenceGainDb: 4.0,
    turboAmount: 0.01,
    turboBaseHz: 1100,
    turboSweepHz: 650,
    volumeScale: 0.96,
  },
  ferrari_488: {
    mainWave: 'sawtooth',
    harmWave: 'sawtooth',
    subWave: 'triangle',
    baseHz: 60,
    maxHz: 230,
    harmMult: 1.333, // raspy flat-plane V8 bark
    subMult: 0.5,
    harmGain: 0.42,
    subGain: 0.38,
    filterMin: 300,
    filterMax: 1980,
    filterQ: 3.1,
    presenceHz: 1020,
    presenceGainDb: 5.0,
    turboAmount: 0.024,
    turboBaseHz: 960,
    turboSweepHz: 860,
    volumeScale: 1.0,
  },
  bugatti_chiron: {
    mainWave: 'triangle',
    harmWave: 'sawtooth',
    subWave: 'sine',
    baseHz: 38,
    maxHz: 138,
    harmMult: 1.25, // smooth massive W16 turbine drone
    subMult: 0.5,
    harmGain: 0.36,
    subGain: 0.78,
    filterMin: 180,
    filterMax: 1120,
    filterQ: 1.8,
    presenceHz: 360,
    presenceGainDb: 5.5,
    turboAmount: 0.048,
    turboBaseHz: 520,
    turboSweepHz: 1180,
    volumeScale: 1.12,
  },
};

export class AudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;

  private engineOscMain: OscillatorNode | null = null;
  private engineOscHarm: OscillatorNode | null = null;
  private engineOscSub: OscillatorNode | null = null;
  private engineHarmGain: GainNode | null = null;
  private engineSubGain: GainNode | null = null;
  private engineTurboOsc: OscillatorNode | null = null;
  private engineTurboGain: GainNode | null = null;
  private engineFilter: BiquadFilterNode | null = null;
  private enginePresence: BiquadFilterNode | null = null;
  private engineGain: GainNode | null = null;
  private currentProfileId: VehicleId = 'taxi';

  private rainGain: GainNode | null = null;

  private screechFilter: BiquadFilterNode | null = null;
  private screechTone: OscillatorNode | null = null;
  private screechGain: GainNode | null = null;

  private muted = false;
  private masterVolume = 0.88;
  private sfxVolume = 0.72;
  private lastCollisionMs = 0;
  private tensionTimer = 0;
  private ufoHumTimer = 0;
  private glitchStutterTimer = 0;

  private effectiveGain(): number {
    return this.muted ? 0 : Math.min(1, this.masterVolume * this.sfxVolume);
  }

  unlock(): void {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.effectiveGain();

      // Gentle soft limiter so engine/SFX punch cleanly alongside full-volume music
      const limiter = this.ctx.createDynamicsCompressor();
      limiter.threshold.value = -10;
      limiter.knee.value = 12;
      limiter.ratio.value = 5;
      this.masterGain.connect(limiter);
      limiter.connect(this.ctx.destination);

      this.setupEngineLayer();
      this.setupRainLayer();
      this.setupScreechLayer();
      this.applyEngineProfile(this.currentProfileId);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  isMuted(): boolean {
    return this.muted;
  }

  setVolumes(master: number, sfx: number): void {
    this.masterVolume = Math.max(0, Math.min(1, master));
    this.sfxVolume = Math.max(0, Math.min(1, sfx));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.effectiveGain(), this.ctx.currentTime, 0.04);
    }
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.setTargetAtTime(this.effectiveGain(), now, 0.04);
    }
  }

  setVehicleProfile(id: VehicleId): void {
    this.currentProfileId = id;
    this.applyEngineProfile(id);
  }

  private applyEngineProfile(id: VehicleId): void {
    if (!this.engineOscMain || !this.engineOscHarm || !this.engineOscSub || !this.engineFilter || !this.enginePresence || !this.engineHarmGain || !this.engineSubGain) {
      return;
    }
    const p = ENGINE_PROFILES[id];
    this.engineOscMain.type = p.mainWave;
    this.engineOscHarm.type = p.harmWave;
    this.engineOscSub.type = p.subWave;
    this.engineHarmGain.gain.value = p.harmGain;
    this.engineSubGain.gain.value = p.subGain;
    this.engineFilter.Q.value = p.filterQ;
    this.enginePresence.frequency.value = p.presenceHz;
    this.enginePresence.gain.value = p.presenceGainDb;
  }

  toggleMute(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  updateVehicleAudio(
    speedKmh: number,
    throttle: number,
    driftIntensity: number,
    isPlaying: boolean,
    isBoosting = false,
    rpm = -1,
    pitchScale = 1.0,
    vehicleId?: VehicleId
  ): void {
    if (vehicleId && vehicleId !== this.currentProfileId) {
      this.setVehicleProfile(vehicleId);
    }
    if (!this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const p = ENGINE_PROFILES[this.currentProfileId];

    if (
      this.engineOscMain &&
      this.engineOscHarm &&
      this.engineOscSub &&
      this.engineFilter &&
      this.engineGain &&
      this.engineTurboOsc &&
      this.engineTurboGain
    ) {
      const speedNorm = Math.min(1.3, Math.max(0, speedKmh / 160));
      const r = rpm >= 0 ? Math.min(1.15, Math.max(0.12, rpm)) : Math.min(1.05, 0.16 + speedNorm * 0.85);
      const baseFreq = isPlaying
        ? (p.baseHz + r * (p.maxHz - p.baseHz) + (isBoosting ? 24 : 0)) * (rpm >= 0 ? 1.0 : pitchScale)
        : p.baseHz * 0.82;
      const cutoff = isPlaying
        ? p.filterMin + r * (p.filterMax - p.filterMin) + Math.abs(throttle) * 280 + (isBoosting ? 480 : 0)
        : 150;
      const vol = isPlaying
        ? (0.048 + r * 0.068 + Math.abs(throttle) * 0.025 + (isBoosting ? 0.036 : 0)) * p.volumeScale
        : 0.018;

      this.engineOscMain.frequency.setTargetAtTime(baseFreq, now, 0.04);
      this.engineOscHarm.frequency.setTargetAtTime(baseFreq * p.harmMult, now, 0.04);
      this.engineOscSub.frequency.setTargetAtTime(baseFreq * p.subMult, now, 0.045);
      this.engineFilter.frequency.setTargetAtTime(cutoff, now, 0.055);
      this.engineGain.gain.setTargetAtTime(vol, now, 0.055);

      const turboLevel =
        isPlaying && p.turboAmount > 0
          ? p.turboAmount * (0.25 + r * 0.85) * (throttle > 0.1 || isBoosting ? 1.25 : 0.35) + (isBoosting ? 0.018 : 0)
          : 0;
      this.engineTurboOsc.frequency.setTargetAtTime(p.turboBaseHz + r * p.turboSweepHz, now, 0.08);
      this.engineTurboGain.gain.setTargetAtTime(turboLevel, now, 0.07);
    }

    if (this.rainGain) {
      this.rainGain.gain.setTargetAtTime(isPlaying ? 0.11 : 0.085, now, 0.25);
    }

    if (this.screechGain && this.screechFilter && this.screechTone) {
      const s = isPlaying ? Math.min(1, Math.max(0, driftIntensity)) : 0;
      const vol = s > 0.08 ? s * 0.13 : 0;
      this.screechGain.gain.setTargetAtTime(vol, now, 0.035);
      this.screechFilter.frequency.setTargetAtTime(1380 + s * 480, now, 0.05);
      this.screechTone.frequency.setTargetAtTime(890 + s * 200, now, 0.05);
    }
  }

  playCollision(impactSpeed: number): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const nowMs = performance.now();
    if (nowMs - this.lastCollisionMs < 180) return;
    this.lastCollisionMs = nowMs;

    const now = this.ctx.currentTime;
    const intensity = Math.min(1, Math.max(0.2, impactSpeed / 22));

    // Low thud
    const osc = this.ctx.createOscillator();
    const oscGain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(118 + intensity * 30, now);
    osc.frequency.exponentialRampToValueAtTime(34, now + 0.22);

    oscGain.gain.setValueAtTime(0.32 * intensity, now);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

    osc.connect(oscGain);
    oscGain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.26);

    // Metallic crunch burst
    const duration = 0.16;
    const sampleCount = Math.floor(this.ctx.sampleRate * duration);
    const buf = this.ctx.createBuffer(1, sampleCount, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sampleCount * 0.28));
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buf;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 520 + intensity * 650;

    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.24 * intensity, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(this.masterGain);
    noise.start(now);
  }

  playPickup(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    // Warm noir Rhodes minor-9th dyad
    this.playTone(329.63, now, 0.38, 0.11, 'triangle'); // E4
    this.playTone(493.88, now + 0.08, 0.45, 0.09, 'sine'); // B4
    this.playTone(739.99, now + 0.16, 0.55, 0.06, 'sine'); // F#5
  }

  playDropoff(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    // Warm resolved cash chime arpeggio
    this.playTone(392.0, now, 0.26, 0.1, 'triangle'); // G4
    this.playTone(493.88, now + 0.07, 0.28, 0.1, 'triangle'); // B4
    this.playTone(587.33, now + 0.14, 0.34, 0.11, 'sine'); // D5
    this.playTone(783.99, now + 0.21, 0.52, 0.1, 'sine'); // G5
  }

  playTeaserSting(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    // Deep dramatic noir sting
    const sub = this.ctx.createOscillator();
    const subGain = this.ctx.createGain();
    sub.type = 'sawtooth';
    sub.frequency.setValueAtTime(55, now);
    sub.frequency.exponentialRampToValueAtTime(41.2, now + 1.6);

    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(340, now);
    lp.frequency.exponentialRampToValueAtTime(95, now + 1.7);

    subGain.gain.setValueAtTime(0.001, now);
    subGain.gain.linearRampToValueAtTime(0.24, now + 0.08);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 1.8);

    sub.connect(lp);
    lp.connect(subGain);
    subGain.connect(this.masterGain);
    sub.start(now);
    sub.stop(now + 1.85);

    this.playTone(110, now + 0.02, 1.4, 0.07, 'triangle');
    this.playTone(155.56, now + 0.05, 1.5, 0.06, 'sine'); // minor/tritone tension
  }

  playGunshot(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;

    // Punchy low thump
    const thump = this.ctx.createOscillator();
    const thumpGain = this.ctx.createGain();
    thump.type = 'sine';
    thump.frequency.setValueAtTime(195, now);
    thump.frequency.exponentialRampToValueAtTime(42, now + 0.095);
    thumpGain.gain.setValueAtTime(0.28, now);
    thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    thump.connect(thumpGain);
    thumpGain.connect(this.masterGain);
    thump.start(now);
    thump.stop(now + 0.12);

    // Sharp gunfire crack noise burst
    const dur = 0.09;
    const len = Math.floor(this.ctx.sampleRate * dur);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.2));
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buf;

    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1450 + Math.random() * 280, now);
    bp.Q.value = 0.85;

    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.26, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    noise.connect(bp);
    bp.connect(nGain);
    nGain.connect(this.masterGain);
    noise.start(now);
  }

  playEnemyShot(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const dur = 0.08;
    const len = Math.floor(this.ctx.sampleRate * dur);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.24));
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buf;

    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 980;
    bp.Q.value = 1.1;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    noise.connect(bp);
    bp.connect(gain);
    gain.connect(this.masterGain);
    noise.start(now);
    this.playTone(130, now, 0.06, 0.09, 'sine');
  }

  playReload(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    // Mag release click, mag seat clack, bolt rack
    this.playTone(620, now, 0.06, 0.09, 'square');
    this.playTone(440, now + 0.52, 0.08, 0.1, 'triangle');
    this.playTone(780, now + 0.96, 0.07, 0.09, 'sawtooth');
    this.playTone(960, now + 1.01, 0.06, 0.07, 'square');
  }

  playHitMarker(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    this.playTone(2400, now, 0.036, 0.085, 'triangle');
  }

  playPlayerDamage(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(98, now);
    osc.frequency.exponentialRampToValueAtTime(30, now + 0.18);

    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 260;

    gain.gain.setValueAtTime(0.24, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

    osc.connect(lp);
    lp.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.21);
  }

  playCashPickup(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    this.playTone(880, now, 0.12, 0.08, 'sine');
    this.playTone(1318.5, now + 0.07, 0.22, 0.08, 'sine');
  }

  updateShootoutTension(active: boolean, dt: number): void {
    if (!active || !this.ctx || !this.masterGain || this.ctx.state !== 'running' || this.muted) {
      this.tensionTimer = 0;
      return;
    }
    this.tensionTimer -= dt;
    if (this.tensionTimer <= 0) {
      this.tensionTimer = 0.625; // ~96 BPM subtle noir heartbeat bass
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const lp = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(55, now);
      osc.frequency.exponentialRampToValueAtTime(48, now + 0.22);
      lp.type = 'lowpass';
      lp.frequency.value = 160;
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.085, now + 0.025);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.connect(lp);
      lp.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.3);
    }
  }

  playAlienHorn(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const freqs = [55, 58.27, 82.41]; // eerie War-of-the-Worlds dissonant sub brass
    for (const f of freqs) {
      const osc = this.ctx.createOscillator();
      const lp = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.exponentialRampToValueAtTime(f * 0.72, now + 2.2);
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(160, now);
      lp.frequency.exponentialRampToValueAtTime(640, now + 0.55);
      lp.frequency.exponentialRampToValueAtTime(140, now + 2.2);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.11, now + 0.25);
      g.gain.exponentialRampToValueAtTime(0.001, now + 2.35);
      osc.connect(lp);
      lp.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 2.4);
    }
  }

  updateUfoHum(active: boolean, dt: number): void {
    if (!active || !this.ctx || !this.masterGain || this.ctx.state !== 'running' || this.muted) {
      this.ufoHumTimer = 0;
      return;
    }
    this.ufoHumTimer -= dt;
    if (this.ufoHumTimer <= 0) {
      this.ufoHumTimer = 0.85;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(74, now);
      osc.frequency.linearRampToValueAtTime(92, now + 0.42);
      osc.frequency.linearRampToValueAtTime(70, now + 0.84);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.045, now + 0.22);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.86);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.88);
    }
  }

  playLaserCharge(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(210, now);
    osc.frequency.exponentialRampToValueAtTime(1180, now + 1.15);
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(520, now);
    bp.frequency.exponentialRampToValueAtTime(1900, now + 1.15);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.075, now + 0.9);
    g.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
    osc.connect(bp);
    bp.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 1.22);
  }

  playLaserZap(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(860, now);
    osc.frequency.exponentialRampToValueAtTime(55, now + 0.35);
    g.gain.setValueAtTime(0.22, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.4);
  }

  playPortalWhoosh(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const dur = 0.9;
    const len = Math.floor(this.ctx.sampleRate * dur);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(220, now);
    bp.frequency.exponentialRampToValueAtTime(1600, now + 0.42);
    bp.frequency.exponentialRampToValueAtTime(260, now + dur);
    bp.Q.value = 3.2;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.22, now + 0.28);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    src.connect(bp);
    bp.connect(g);
    g.connect(this.masterGain);
    src.start(now);
  }

  playExplosion(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const sub = this.ctx.createOscillator();
    const sg = this.ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(110, now);
    sub.frequency.exponentialRampToValueAtTime(24, now + 1.1);
    sg.gain.setValueAtTime(0.38, now);
    sg.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
    sub.connect(sg);
    sg.connect(this.masterGain);
    sub.start(now);
    sub.stop(now + 1.25);

    const dur = 1.0;
    const len = Math.floor(this.ctx.sampleRate * dur);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.36));
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buf;
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(980, now);
    lp.frequency.exponentialRampToValueAtTime(120, now + dur);
    const ng = this.ctx.createGain();
    ng.gain.setValueAtTime(0.3, now);
    ng.gain.exponentialRampToValueAtTime(0.001, now + dur);
    noise.connect(lp);
    lp.connect(ng);
    ng.connect(this.masterGain);
    noise.start(now);
  }

  playBossSting(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    this.playTone(73.42, now, 1.5, 0.16, 'sawtooth'); // D2
    this.playTone(110.0, now + 0.04, 1.4, 0.11, 'triangle'); // A2
    this.playTone(155.56, now + 0.08, 1.5, 0.1, 'sawtooth'); // Eb3 tritone sting
  }

  updateGlitchStutter(active: boolean, dt: number): void {
    if (!active || !this.ctx || !this.masterGain || this.ctx.state !== 'running' || this.muted) {
      this.glitchStutterTimer = 0;
      return;
    }
    this.glitchStutterTimer -= dt;
    if (this.glitchStutterTimer <= 0) {
      this.glitchStutterTimer = 0.28 + Math.random() * 0.24;
      const now = this.ctx.currentTime;
      const steps = [55, 110, 61.74, 82.41, 146.83];
      const freq = steps[Math.floor(Math.random() * steps.length)];
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.setValueAtTime(freq * (Math.random() > 0.5 ? 1.5 : 0.75), now + 0.055);
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 420;
      g.gain.setValueAtTime(0.032, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(lp);
      lp.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.13);
    }
  }

  playDistortedChime(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    this.playTone(587.33, now, 0.14, 0.075, 'square');
    this.playTone(622.25, now + 0.03, 0.18, 0.065, 'sawtooth'); // intentional clash
    this.playTone(1046.5, now + 0.07, 0.12, 0.045, 'square');
  }

  playErrorBeep(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    this.playTone(880, now, 0.07, 0.08, 'square');
    this.playTone(440, now + 0.08, 0.11, 0.09, 'square');
  }

  playBrokenFanfare(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    // Triumphant brass fanfare that crashes off-key & stutters
    this.playTone(261.63, now, 0.18, 0.1, 'sawtooth');
    this.playTone(329.63, now + 0.16, 0.18, 0.1, 'sawtooth');
    this.playTone(392.0, now + 0.32, 0.22, 0.11, 'sawtooth');
    this.playTone(523.25, now + 0.52, 0.32, 0.12, 'square');
    // Broken pitch-drop stutter tail
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(518, now + 0.82);
    osc.frequency.linearRampToValueAtTime(212, now + 1.45);
    osc.frequency.setValueAtTime(311, now + 1.48);
    osc.frequency.exponentialRampToValueAtTime(72, now + 2.0);
    g.gain.setValueAtTime(0.11, now + 0.82);
    g.gain.exponentialRampToValueAtTime(0.001, now + 2.05);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now + 0.82);
    osc.stop(now + 2.08);
  }

  playBoostWhoosh(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const dur = 0.55;
    const len = Math.floor(this.ctx.sampleRate * dur);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.5));
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buf;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(280, now);
    bp.frequency.exponentialRampToValueAtTime(1950, now + 0.22);
    bp.frequency.exponentialRampToValueAtTime(520, now + dur);
    bp.Q.value = 1.6;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.28, now + 0.05);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    noise.connect(bp);
    bp.connect(g);
    g.connect(this.masterGain);
    noise.start(now);

    const sub = this.ctx.createOscillator();
    const sg = this.ctx.createGain();
    sub.type = 'sawtooth';
    sub.frequency.setValueAtTime(65, now);
    sub.frequency.exponentialRampToValueAtTime(185, now + 0.28);
    sg.gain.setValueAtTime(0.14, now);
    sg.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    sub.connect(sg);
    sg.connect(this.masterGain);
    sub.start(now);
    sub.stop(now + 0.36);
  }

  playPropSmash(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const dur = 0.14;
    const len = Math.floor(this.ctx.sampleRate * dur);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.22));
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buf;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(750 + Math.random() * 420, now);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.18, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    noise.connect(bp);
    bp.connect(g);
    g.connect(this.masterGain);
    noise.start(now);
    this.playTone(220 + Math.random() * 90, now, 0.08, 0.09, 'triangle');
  }

  playCarHorn(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    // Classic vintage dual-tone cab horn
    this.playTone(349.23, now, 0.24, 0.075, 'sawtooth'); // F4
    this.playTone(440.0, now, 0.24, 0.065, 'sawtooth'); // A4
  }

  playComboUp(combo: number): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const base = 440 + Math.min(5, combo) * 95;
    this.playTone(base, now, 0.1, 0.065, 'triangle');
    this.playTone(base * 1.25, now + 0.05, 0.14, 0.055, 'sine');
  }

  playPickupPowerup(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    this.playTone(523.25, now, 0.12, 0.09, 'triangle');
    this.playTone(659.25, now + 0.06, 0.14, 0.09, 'triangle');
    this.playTone(1046.5, now + 0.12, 0.24, 0.09, 'sine');
  }

  private playTone(
    freq: number,
    startTime: number,
    duration: number,
    volume: number,
    type: OscillatorType
  ): void {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  private setupEngineLayer(): void {
    if (!this.ctx || !this.masterGain) return;

    this.engineOscMain = this.ctx.createOscillator();
    this.engineOscMain.type = 'sawtooth';
    this.engineOscMain.frequency.value = 46;

    this.engineOscHarm = this.ctx.createOscillator();
    this.engineOscHarm.type = 'triangle';
    this.engineOscHarm.frequency.value = 46;

    this.engineOscSub = this.ctx.createOscillator();
    this.engineOscSub.type = 'sine';
    this.engineOscSub.frequency.value = 23;

    this.engineHarmGain = this.ctx.createGain();
    this.engineHarmGain.gain.value = 0.25;

    this.engineSubGain = this.ctx.createGain();
    this.engineSubGain.gain.value = 0.45;

    this.engineFilter = this.ctx.createBiquadFilter();
    this.engineFilter.type = 'lowpass';
    this.engineFilter.frequency.value = 180;
    this.engineFilter.Q.value = 2.0;

    this.enginePresence = this.ctx.createBiquadFilter();
    this.enginePresence.type = 'peaking';
    this.enginePresence.frequency.value = 600;
    this.enginePresence.Q.value = 1.1;
    this.enginePresence.gain.value = 2.0;

    this.engineGain = this.ctx.createGain();
    this.engineGain.gain.value = 0.02;

    this.engineTurboOsc = this.ctx.createOscillator();
    this.engineTurboOsc.type = 'sine';
    this.engineTurboOsc.frequency.value = 820;

    this.engineTurboGain = this.ctx.createGain();
    this.engineTurboGain.gain.value = 0;

    this.engineOscMain.connect(this.engineFilter);
    this.engineOscHarm.connect(this.engineHarmGain);
    this.engineHarmGain.connect(this.engineFilter);
    this.engineOscSub.connect(this.engineSubGain);
    this.engineSubGain.connect(this.engineFilter);

    this.engineFilter.connect(this.enginePresence);
    this.enginePresence.connect(this.engineGain);
    this.engineGain.connect(this.masterGain);

    this.engineTurboOsc.connect(this.engineTurboGain);
    this.engineTurboGain.connect(this.masterGain);

    this.engineOscMain.start();
    this.engineOscHarm.start();
    this.engineOscSub.start();
    this.engineTurboOsc.start();
  }

  private setupRainLayer(): void {
    if (!this.ctx || !this.masterGain) return;

    const length = this.ctx.sampleRate * 3;
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const output = buffer.getChannelData(0);

    // Paul Kellet pink noise generator
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    let b4 = 0;
    let b5 = 0;
    let b6 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.09;
      b6 = white * 0.115926;
    }

    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1150;
    bp.Q.value = 0.55;

    const shelf = this.ctx.createBiquadFilter();
    shelf.type = 'highshelf';
    shelf.frequency.value = 3200;
    shelf.gain.value = 3.5;

    this.rainGain = this.ctx.createGain();
    this.rainGain.gain.value = 0.11;

    src.connect(bp);
    bp.connect(shelf);
    shelf.connect(this.rainGain);
    this.rainGain.connect(this.masterGain);
    src.start();
  }

  private setupScreechLayer(): void {
    if (!this.ctx || !this.masterGain) return;

    const length = this.ctx.sampleRate * 1.5;
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    this.screechFilter = this.ctx.createBiquadFilter();
    this.screechFilter.type = 'bandpass';
    this.screechFilter.frequency.value = 1450;
    this.screechFilter.Q.value = 9.0;

    this.screechTone = this.ctx.createOscillator();
    this.screechTone.type = 'triangle';
    this.screechTone.frequency.value = 920;

    const toneGain = this.ctx.createGain();
    toneGain.gain.value = 0.08;

    this.screechGain = this.ctx.createGain();
    this.screechGain.gain.value = 0;

    src.connect(this.screechFilter);
    this.screechFilter.connect(this.screechGain);

    this.screechTone.connect(toneGain);
    toneGain.connect(this.screechGain);

    this.screechGain.connect(this.masterGain);

    src.start();
    this.screechTone.start();
  }

  playGearShift(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const bufLen = Math.floor(this.ctx.sampleRate * 0.075);
    const buf = this.ctx.createBuffer(1, bufLen, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufLen * 0.25));
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const flt = this.ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.value = 420;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.16, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    src.connect(flt);
    flt.connect(g);
    g.connect(this.masterGain);
    src.start(now);
  }

  playCarSwitch(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    this.playTone(440, now, 0.1, 0.09, 'triangle');
    this.playTone(659.25, now + 0.06, 0.16, 0.1, 'sine');
  }

  playDownshiftCrackle(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    for (let k = 0; k < 2; k++) {
      const start = now + k * 0.055;
      const len = Math.floor(this.ctx.sampleRate * 0.04);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.22));
      }
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 680 + k * 240;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.14, start);
      g.gain.exponentialRampToValueAtTime(0.001, start + 0.045);
      src.connect(bp);
      bp.connect(g);
      g.connect(this.masterGain);
      src.start(start);
    }
  }

  playRaceBeep(isGo: boolean): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    this.playTone(isGo ? 880 : 440, now, isGo ? 0.38 : 0.16, isGo ? 0.2 : 0.14, isGo ? 'sawtooth' : 'triangle');
  }

  dispose(): void {
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}
