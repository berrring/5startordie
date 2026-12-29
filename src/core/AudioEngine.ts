export class AudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;

  private rainGain: GainNode | null = null;
  private sfxBusGain: GainNode | null = null;

  private engineOscMain: OscillatorNode | null = null;
  private engineOscSub: OscillatorNode | null = null;
  private engineFilter: BiquadFilterNode | null = null;
  private engineGain: GainNode | null = null;

  private rainVolume = 0.55;
  private sfxVolume = 0.22;
  private weatherRainScale = 1.0;
  private indoor = false;

  unlock(): void {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 1.0;

      const limiter = this.ctx.createDynamicsCompressor();
      limiter.threshold.value = -14;
      limiter.knee.value = 12;
      limiter.ratio.value = 4;
      this.masterGain.connect(limiter);
      limiter.connect(this.ctx.destination);

      this.sfxBusGain = this.ctx.createGain();
      this.sfxBusGain.gain.value = this.sfxVolume;
      this.sfxBusGain.connect(this.masterGain);

      this.setupRainLayer();
      this.setupSoftEngineLayer();
      this.applyVolumes();
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  setVolumes(rainVol: number, sfxVol: number): void {
    this.rainVolume = Math.max(0, Math.min(1, rainVol));
    this.sfxVolume = Math.max(0, Math.min(1, sfxVol));
    this.applyVolumes();
  }

  setWeatherRainScale(scale: number): void {
    this.weatherRainScale = Math.max(0, Math.min(1, scale));
    this.applyVolumes();
  }

  setIndoor(indoor: boolean): void {
    this.indoor = indoor;
    this.applyVolumes();
  }

  private applyVolumes(): void {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    if (this.rainGain) {
      const indoorMult = this.indoor ? 0.55 : 1.0;
      const targetRain = this.rainVolume * this.weatherRainScale * indoorMult * 0.24;
      this.rainGain.gain.setTargetAtTime(targetRain, now, 0.22);
    }
    if (this.sfxBusGain) {
      this.sfxBusGain.gain.setTargetAtTime(this.sfxVolume, now, 0.08);
    }
  }

  update(speedKmh: number, throttle: number, isMovingMode: boolean): void {
    if (!this.ctx || this.ctx.state !== 'running') return;
    if (!this.engineOscMain || !this.engineOscSub || !this.engineFilter || !this.engineGain) return;

    const now = this.ctx.currentTime;
    const speedNorm = Math.min(1, Math.max(0, speedKmh / 90));
    const baseFreq = isMovingMode ? 44 + speedNorm * 58 : 38;
    const cutoff = isMovingMode ? 96 + speedNorm * 155 + Math.abs(throttle) * 45 : 88;
    const level = isMovingMode
      ? this.indoor
        ? 0.012
        : 0.02 + speedNorm * 0.024 + Math.abs(throttle) * 0.008
      : 0.014;

    this.engineOscMain.frequency.setTargetAtTime(baseFreq, now, 0.09);
    this.engineOscSub.frequency.setTargetAtTime(baseFreq * 0.5, now, 0.09);
    this.engineFilter.frequency.setTargetAtTime(cutoff, now, 0.12);
    this.engineGain.gain.setTargetAtTime(level, now, 0.14);
  }

  playSoftChime(): void {
    if (!this.ctx || !this.sfxBusGain || this.sfxVolume <= 0.01) return;
    const now = this.ctx.currentTime;
    this.playTone(329.63, now, 0.36, 0.12, 'sine');
    this.playTone(493.88, now + 0.07, 0.44, 0.09, 'triangle');
    this.playTone(659.25, now + 0.14, 0.55, 0.06, 'sine');
  }

  private playTone(
    freq: number,
    startTime: number,
    duration: number,
    volume: number,
    type: OscillatorType
  ): void {
    if (!this.ctx || !this.sfxBusGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(this.sfxBusGain);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.03);
  }

  private setupRainLayer(): void {
    if (!this.ctx || !this.masterGain) return;
    const length = this.ctx.sampleRate * 3;
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const out = buffer.getChannelData(0);

    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      out[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.095;
      b6 = white * 0.115926;
    }

    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 2600;

    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 920;
    bp.Q.value = 0.48;

    this.rainGain = this.ctx.createGain();
    this.rainGain.gain.value = 0;

    src.connect(bp);
    bp.connect(lp);
    lp.connect(this.rainGain);
    this.rainGain.connect(this.masterGain);
    src.start();
  }

  private setupSoftEngineLayer(): void {
    if (!this.ctx || !this.sfxBusGain) return;

    this.engineOscMain = this.ctx.createOscillator();
    this.engineOscMain.type = 'triangle';
    this.engineOscMain.frequency.value = 42;

    this.engineOscSub = this.ctx.createOscillator();
    this.engineOscSub.type = 'sine';
    this.engineOscSub.frequency.value = 21;

    const subGain = this.ctx.createGain();
    subGain.gain.value = 0.55;

    this.engineFilter = this.ctx.createBiquadFilter();
    this.engineFilter.type = 'lowpass';
    this.engineFilter.frequency.value = 120;
    this.engineFilter.Q.value = 0.8;

    this.engineGain = this.ctx.createGain();
    this.engineGain.gain.value = 0.015;

    this.engineOscMain.connect(this.engineFilter);
    this.engineOscSub.connect(subGain);
    subGain.connect(this.engineFilter);
    this.engineFilter.connect(this.engineGain);
    this.engineGain.connect(this.sfxBusGain);

    this.engineOscMain.start();
    this.engineOscSub.start();
  }

  dispose(): void {
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}
