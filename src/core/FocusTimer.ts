export interface FocusTimerSnapshot {
  presetMinutes: 25 | 50;
  durationSec: number;
  remainingSec: number;
  running: boolean;
  formatted: string;
}

export class FocusTimer {
  private presetMinutes: 25 | 50 = 25;
  private durationSec = 25 * 60;
  private remainingSec = 25 * 60;
  private running = false;
  private lastWholeSec = 25 * 60;

  private listeners = new Set<(snap: FocusTimerSnapshot) => void>();
  private completeListeners = new Set<() => void>();

  onChange(fn: (snap: FocusTimerSnapshot) => void): () => void {
    this.listeners.add(fn);
    fn(this.getSnapshot());
    return () => this.listeners.delete(fn);
  }

  onComplete(fn: () => void): () => void {
    this.completeListeners.add(fn);
    return () => this.completeListeners.delete(fn);
  }

  setPreset(minutes: 25 | 50): void {
    this.presetMinutes = minutes;
    this.durationSec = minutes * 60;
    this.remainingSec = this.durationSec;
    this.lastWholeSec = this.remainingSec;
    this.running = false;
    this.emit();
  }

  toggle(): boolean {
    if (this.remainingSec <= 0) {
      this.remainingSec = this.durationSec;
    }
    this.running = !this.running;
    this.emit();
    return this.running;
  }

  reset(): void {
    this.running = false;
    this.remainingSec = this.durationSec;
    this.lastWholeSec = this.remainingSec;
    this.emit();
  }

  tick(dt: number): void {
    if (!this.running) return;
    this.remainingSec = Math.max(0, this.remainingSec - dt);
    const whole = Math.ceil(this.remainingSec);
    if (whole !== this.lastWholeSec) {
      this.lastWholeSec = whole;
      this.emit();
    }
    if (this.remainingSec <= 0) {
      this.running = false;
      this.emit();
      for (const fn of this.completeListeners) fn();
    }
  }

  getSnapshot(): FocusTimerSnapshot {
    const total = Math.max(0, Math.ceil(this.remainingSec));
    const mm = String(Math.floor(total / 60)).padStart(2, '0');
    const ss = String(total % 60).padStart(2, '0');
    return {
      presetMinutes: this.presetMinutes,
      durationSec: this.durationSec,
      remainingSec: this.remainingSec,
      running: this.running,
      formatted: `${mm}:${ss}`,
    };
  }

  private emit(): void {
    const snap = this.getSnapshot();
    for (const fn of this.listeners) fn(snap);
  }
}
