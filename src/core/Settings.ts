import type { CameraViewMode } from './CameraRig';

export type GraphicsPreset = 'LOW' | 'MEDIUM' | 'HIGH';

export interface GameSettings {
  graphics: GraphicsPreset;
  masterVolume: number; // 0..1
  sfxVolume: number; // 0..1
  musicVolume: number; // 0..1
  showRadio: boolean;
  showMinimap: boolean;
  showSpeedometer: boolean;
  showPopups: boolean;
  showFps: boolean;
  defaultCamera: CameraViewMode;
  steerSensitivity: number; // 0.6..1.5
}

const STORAGE_KEY = 'five-stars-settings-v1';

export const DEFAULT_SETTINGS: GameSettings = {
  graphics: 'HIGH',
  masterVolume: 0.88,
  sfxVolume: 0.72,
  musicVolume: 0.95,
  showRadio: true,
  showMinimap: true,
  showSpeedometer: true,
  showPopups: true,
  showFps: false,
  defaultCamera: 'CHASE_CLOSE',
  steerSensitivity: 1.0,
};

function clamp01(v: unknown, fallback: number): number {
  const n = Number(v);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(0, Math.min(1, n));
}

function clampRange(v: unknown, min: number, max: number, fallback: number): number {
  const n = Number(v);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

export class SettingsManager {
  private current: GameSettings;
  private readonly listeners = new Set<(s: GameSettings) => void>();

  constructor() {
    this.current = this.load();
  }

  private load(): GameSettings {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_SETTINGS };
      const parsed = JSON.parse(raw) as Partial<GameSettings>;
      const graphics: GraphicsPreset =
        parsed.graphics === 'LOW' || parsed.graphics === 'MEDIUM' || parsed.graphics === 'HIGH'
          ? parsed.graphics
          : DEFAULT_SETTINGS.graphics;
      const defaultCamera: CameraViewMode =
        parsed.defaultCamera === 'CHASE_CLOSE' ||
        parsed.defaultCamera === 'CHASE_FAR' ||
        parsed.defaultCamera === 'HOOD'
          ? parsed.defaultCamera
          : DEFAULT_SETTINGS.defaultCamera;
      return {
        graphics,
        masterVolume: clamp01(parsed.masterVolume, DEFAULT_SETTINGS.masterVolume),
        sfxVolume: clamp01(parsed.sfxVolume, DEFAULT_SETTINGS.sfxVolume),
        musicVolume: clamp01(parsed.musicVolume, DEFAULT_SETTINGS.musicVolume),
        showRadio: typeof parsed.showRadio === 'boolean' ? parsed.showRadio : DEFAULT_SETTINGS.showRadio,
        showMinimap:
          typeof parsed.showMinimap === 'boolean' ? parsed.showMinimap : DEFAULT_SETTINGS.showMinimap,
        showSpeedometer:
          typeof parsed.showSpeedometer === 'boolean'
            ? parsed.showSpeedometer
            : DEFAULT_SETTINGS.showSpeedometer,
        showPopups:
          typeof parsed.showPopups === 'boolean' ? parsed.showPopups : DEFAULT_SETTINGS.showPopups,
        showFps: typeof parsed.showFps === 'boolean' ? parsed.showFps : DEFAULT_SETTINGS.showFps,
        defaultCamera,
        steerSensitivity: clampRange(
          parsed.steerSensitivity,
          0.6,
          1.5,
          DEFAULT_SETTINGS.steerSensitivity
        ),
      };
    } catch {
      return { ...DEFAULT_SETTINGS };
    }
  }

  private save(): void {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.current));
    } catch {
      // Ignore storage quota / sandbox restrictions
    }
  }

  get(): GameSettings {
    return { ...this.current };
  }

  update(partial: Partial<GameSettings>): GameSettings {
    this.current = { ...this.current, ...partial };
    this.save();
    const snap = this.get();
    for (const l of this.listeners) l(snap);
    return snap;
  }

  reset(): GameSettings {
    this.current = { ...DEFAULT_SETTINGS };
    this.save();
    const snap = this.get();
    for (const l of this.listeners) l(snap);
    return snap;
  }

  onChange(listener: (s: GameSettings) => void): () => void {
    this.listeners.add(listener);
    listener(this.get());
    return () => this.listeners.delete(listener);
  }
}
