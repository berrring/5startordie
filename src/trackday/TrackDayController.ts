import * as THREE from 'three';
import type { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import type { ActController, GameStateManager } from '../core/GameState';
import type { InputManager } from '../core/InputManager';
import type { RadioPlayer } from '../core/RadioPlayer';
import type { RainSystem } from '../world/RainSystem';
import type { ParticleSystem } from '../world/ParticleSystem';
import { HAKONE_TOUGE_DEF, type TrackDayLightingId } from './TrackDefinition';
import { createTrackPBRTextures, type TrackPBRBundle } from './PBRTextures';
import { TrackEnvironment, TRACK_LIGHTING_PRESETS } from './TrackEnvironment';
import { buildHakoneTrack, type TrackBuildResult } from './TrackBuilder';
import { TrackCar, type CarManifestEntry, type HandlingPreset, type PaintFinish } from './TrackCar';
import { TrackCamera } from './TrackCamera';
import { TrackAudio } from './TrackAudio';
import { TrackDayUI } from './TrackDayUI';

export interface TrackDayLaunchConfig {
  carId?: string;
  paintColor?: string;
  paintFinish?: PaintFinish;
  lighting?: TrackDayLightingId;
  handling?: HandlingPreset;
}

const BEST_LAP_KEY = 'five-stars-trackday-best-hakone';

export class TrackDayController implements ActController {
  readonly id = 'TRACK_DAY' as const;

  private readonly scene: THREE.Scene;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly bloomPass: UnrealBloomPass;
  private readonly rain: RainSystem;
  private readonly particles: ParticleSystem;
  private readonly gameState: GameStateManager;
  private readonly input: InputManager;
  private readonly radio: RadioPlayer;
  private readonly streetLightPool: THREE.PointLight[];
  private readonly hemiLight: THREE.HemisphereLight;
  private readonly sunLight: THREE.DirectionalLight;
  private readonly onEnvironmentSwap: (tex: THREE.Texture | null) => void;

  private pbr: TrackPBRBundle | null = null;
  private env: TrackEnvironment | null = null;
  private track: TrackBuildResult | null = null;
  private car: TrackCar | null = null;
  private readonly cam: TrackCamera;
  private readonly audio = new TrackAudio();
  private readonly ui: TrackDayUI;

  private active = false;
  private paused = false;
  private lightingId: TrackDayLightingId = 'wet_night';
  private pendingConfig: TrackDayLaunchConfig = {};

  private lapStartSec = 0;
  private elapsedSec = 0;
  private bestLapSec: number | null = null;
  private lastDeltaSec: number | null = null;
  private sectors: [number | null, number | null, number | null] = [null, null, null];
  private passedS1 = false;
  private passedS2 = false;
  private prevU = 0;
  private smokeTimer = 0;
  private lightTimer = 0;

  private unbinds: Array<() => void> = [];

  constructor(deps: {
    scene: THREE.Scene;
    renderer: THREE.WebGLRenderer;
    camera: THREE.PerspectiveCamera;
    bloomPass: UnrealBloomPass;
    rain: RainSystem;
    particles: ParticleSystem;
    gameState: GameStateManager;
    input: InputManager;
    radio: RadioPlayer;
    streetLightPool: THREE.PointLight[];
    hemiLight: THREE.HemisphereLight;
    sunLight: THREE.DirectionalLight;
    uiParent: HTMLElement;
    onEnvironmentSwap: (tex: THREE.Texture | null) => void;
  }) {
    this.scene = deps.scene;
    this.renderer = deps.renderer;
    this.camera = deps.camera;
    this.bloomPass = deps.bloomPass;
    this.rain = deps.rain;
    this.particles = deps.particles;
    this.gameState = deps.gameState;
    this.input = deps.input;
    this.radio = deps.radio;
    this.streetLightPool = deps.streetLightPool;
    this.hemiLight = deps.hemiLight;
    this.sunLight = deps.sunLight;
    this.onEnvironmentSwap = deps.onEnvironmentSwap;

    this.cam = new TrackCamera(this.camera);

    this.ui = new TrackDayUI(deps.uiParent, {
      onSelectCar: (id) => {
        void this.selectCar(id);
      },
      onSelectPaint: (color, finish) => {
        this.car?.applyPaint(color, finish);
      },
      onSelectLighting: (id) => this.applyLighting(id),
      onSelectHandling: (h) => {
        if (this.car) this.car.handling = h;
        this.ui.showChip(`HANDLING: ${h.toUpperCase()}`);
      },
      onResetCar: () => this.reset(),
      onResume: () => this.setPaused(false),
      onBackToMenu: () => this.gameState.returnToMenu(),
      onTogglePhoto: () => this.togglePhotoMode(),
      onToggleFreeze: () => {
        this.cam.frozen = !this.cam.frozen;
      },
      onToggleHud: () => this.ui.toggleHudHidden(),
      onAudioChange: (partial) => {
        const next = this.audio.updateSettings(partial);
        if (partial.musicVol !== undefined) this.radio.setVolume(partial.musicVol);
        if (partial.bassBoost !== undefined) this.radio.setBassBoost(partial.bassBoost);
        this.ui.syncAudioSettings(next);
      },
      onRadioMode: (m) => {
        this.audio.unlock();
        this.radio.setMode(m);
      },
      onRadioToggle: () => {
        this.audio.unlock();
        this.radio.togglePlay();
      },
      onRadioPrev: () => {
        this.audio.unlock();
        this.radio.prev();
      },
      onRadioNext: () => {
        this.audio.unlock();
        this.radio.next();
      },
      onRadioSelectTrack: (idx) => {
        this.audio.unlock();
        this.radio.selectTrack(idx);
      },
      onRadioShuffle: (on) => this.radio.setShuffle(on),
      onRadioLoop: (m) => this.radio.setLoopMode(m),
      onRadioAddFiles: (files) => {
        this.audio.unlock();
        const added = this.radio.addLocalFiles(files);
        if (added > 0) this.ui.showChip(`ADDED ${added} TRACK${added > 1 ? 'S' : ''}`);
      },
    });

    this.radio.onChange((st) => this.ui.syncRadioState(st));
  }

  configure(cfg: TrackDayLaunchConfig): void {
    this.pendingConfig = { ...this.pendingConfig, ...cfg };
  }

  private ensureWorldInitialized(): void {
    if (!this.pbr) this.pbr = createTrackPBRTextures(this.renderer);
    if (!this.env) this.env = new TrackEnvironment(this.renderer);
    if (!this.track) {
      this.track = buildHakoneTrack(HAKONE_TOUGE_DEF, this.pbr);
      this.scene.add(this.track.group);
      this.scene.add(this.env.skyMesh);
    }
    if (!this.car) {
      this.car = new TrackCar(this.pbr);
      this.scene.add(this.car.root);
      this.scene.add(this.car.skidGroup);
    }
  }

  enter(): void {
    this.active = true;
    this.paused = false;
    this.ensureWorldInitialized();
    this.track!.group.visible = true;
    this.env!.skyMesh.visible = true;
    this.car!.root.visible = true;
    this.car!.skidGroup.visible = true;

    this.bestLapSec = this.loadBestLap();
    this.audio.unlock();
    const aud = this.audio.getSettings();
    this.ui.syncAudioSettings(aud);
    this.radio.setVolume(aud.musicVol);
    this.radio.setBassBoost(aud.bassBoost);
    if (!this.radio.getState().playing) this.radio.play();

    this.applyLighting(this.pendingConfig.lighting ?? HAKONE_TOUGE_DEF.defaultLighting);
    this.ui.setVisible(true);
    this.ui.syncOptionChips(
      this.pendingConfig.paintFinish ?? 'gloss',
      this.lightingId,
      this.pendingConfig.handling ?? 'grip'
    );

    void this.car!.loadManifest().then((list: CarManifestEntry[]) => {
      if (!this.active) return;
      const targetId = this.pendingConfig.carId ?? list[0]?.id ?? 'ferrari_458';
      this.ui.populateCars(list, targetId);
      void this.selectCar(targetId, this.pendingConfig.paintColor, this.pendingConfig.paintFinish);
    });
    if (this.pendingConfig.handling) this.car!.handling = this.pendingConfig.handling;

    this.bindKeys();
    this.reset();
  }

  exit(): void {
    this.active = false;
    this.paused = false;
    this.unbindKeys();
    this.ui.setVisible(false);
    this.cam.photoMode = false;
    this.cam.frozen = false;
    if (this.track) this.track.group.visible = false;
    if (this.env) this.env.skyMesh.visible = false;
    if (this.car) {
      this.car.root.visible = false;
      this.car.skidGroup.visible = false;
    }
    this.audio.update(0.016, false, 'v8', 0, 0, 0, 0, 0, false, false);
    this.onEnvironmentSwap(null); // restore noir city PMREM
  }

  reset(): void {
    if (!this.track || !this.car) return;
    const s = this.track.samples[0];
    this.car.resetToSample(s, 0);
    this.car.clearSkidMarks();
    this.particles.clear();
    this.cam.snapBehind(this.car.root.position, this.car.heading);
    this.lapStartSec = this.elapsedSec;
    this.sectors = [null, null, null];
    this.passedS1 = false;
    this.passedS2 = false;
    this.prevU = 0;
    this.updateLights();
  }

  private async selectCar(id: string, color?: string, finish?: PaintFinish): Promise<void> {
    if (!this.car) return;
    const entry = await this.car.selectCar(id);
    if (!entry) return;
    this.car.applyPaint(color ?? entry.defaultColor, finish ?? entry.defaultFinish);
    this.ui.syncOptionChips(finish ?? entry.defaultFinish, undefined, undefined);
    this.ui.showChip(`${entry.name} · ${TRACK_LIGHTING_PRESETS[this.lightingId].label}`);
  }

  applyLighting(id: TrackDayLightingId): void {
    this.lightingId = id;
    if (!this.env || !this.track) return;
    const p = this.env.applyPreset(id);
    this.onEnvironmentSwap(this.env.getEnvironmentTexture(id));
    (this.scene.fog as THREE.FogExp2).color.copy(p.fogColor);
    (this.scene.fog as THREE.FogExp2).density = p.fogDensity;
    this.scene.background = p.fogColor.clone();
    this.hemiLight.color.copy(p.hemiSky);
    this.hemiLight.groundColor.copy(p.hemiGround);
    this.hemiLight.intensity = p.hemiIntensity;
    this.sunLight.color.copy(p.sunColor);
    this.sunLight.intensity = p.sunIntensity;
    this.renderer.toneMappingExposure = p.exposure;
    this.bloomPass.strength = p.bloomStrength;
    this.bloomPass.threshold = p.bloomThreshold;
    this.rain.setDensity(p.rainDensity);
    this.track.asphaltMat.clearcoat = 0.25 + p.wetness * 0.72;
    this.track.asphaltMat.clearcoatRoughness = 0.42 - p.wetness * 0.24;
    this.track.lampBulbMat.color.setHex(p.lightsOn ? 0xffd088 : 0x566070);
    this.ui.showChip(`${this.car?.getActiveEntry()?.name ?? 'TRACK DAY'} · ${p.label}`);
  }

  private setPaused(paused: boolean): void {
    this.paused = paused;
    this.ui.setPauseVisible(paused);
  }

  private togglePhotoMode(): void {
    if (!this.car) return;
    const on = this.cam.togglePhotoMode(this.car.heading);
    this.ui.showChip(on ? 'PHOTO ORBIT · Drag / Scroll / H' : this.cam.getModeLabel());
  }

  private bindKeys(): void {
    this.unbindKeys();
    this.unbinds.push(
      this.input.onKeyPress('KeyC', () => {
        if (!this.active || this.paused) return;
        this.cam.photoMode = false;
        this.cam.cycleMode();
        this.ui.showChip(`CAM: ${this.cam.getModeLabel()}`);
      }),
      this.input.onKeyPress('KeyP', () => {
        if (!this.active || this.paused) return;
        this.togglePhotoMode();
      }),
      this.input.onKeyPress('KeyH', () => {
        if (!this.active) return;
        this.ui.toggleHudHidden();
      }),
      this.input.onKeyPress('Tab', () => {
        if (!this.active || this.paused) return;
        this.ui.toggleMixer();
      }),
      this.input.onKeyPress('Escape', () => {
        if (!this.active) return;
        this.setPaused(!this.paused);
      }),
      this.input.onKeyPress('KeyN', () => {
        if (!this.active) return;
        this.audio.unlock();
        this.radio.next();
        this.ui.showChip(`MUSIC: ${this.radio.getState().title}`);
      })
    );
  }

  private unbindKeys(): void {
    for (const u of this.unbinds) u();
    this.unbinds.length = 0;
  }

  private loadBestLap(): number | null {
    try {
      const v = Number(window.localStorage.getItem(BEST_LAP_KEY));
      return Number.isFinite(v) && v > 3 ? v : null;
    } catch {
      return null;
    }
  }

  private saveBestLap(sec: number): void {
    try {
      window.localStorage.setItem(BEST_LAP_KEY, sec.toFixed(2));
    } catch {
      // ignore
    }
  }

  update(dt: number): void {
    if (!this.active || !this.track || !this.car || !this.env) return;

    const preset = TRACK_LIGHTING_PRESETS[this.lightingId];
    const shouldFreeze = this.paused || (this.cam.photoMode && this.cam.frozen);

    if (!shouldFreeze) {
      this.elapsedSec += dt;
      const driveInput = this.cam.photoMode
        ? { throttle: 0, brake: 0, steer: 0, handbrake: false, boost: false }
        : this.input.getDriveInput();

      const res = this.car.update(
        dt,
        driveInput,
        this.track.samples,
        this.track.halfWidth,
        preset.lightsOn,
        1.0
      );

      if (res.backfire) this.audio.playBackfire();
      if (res.wallImpact > 3.5) {
        this.cam.addShake(Math.min(0.42, res.wallImpact / 22));
        this.particles.emitCollisionSparks(
          this.car.root.position.x,
          this.car.root.position.y + 0.35,
          this.car.root.position.z,
          0,
          1
        );
      }

      // Sector & lap timing
      const [s1u, s2u] = HAKONE_TOUGE_DEF.sectors;
      const lapElapsed = this.elapsedSec - this.lapStartSec;
      if (!this.passedS1 && this.prevU < s1u && res.trackU >= s1u) {
        this.passedS1 = true;
        this.sectors[0] = lapElapsed;
      }
      if (!this.passedS2 && this.passedS1 && this.prevU < s2u && res.trackU >= s2u) {
        this.passedS2 = true;
        this.sectors[1] = lapElapsed - (this.sectors[0] ?? 0);
      }
      if (this.passedS2 && this.prevU > 0.86 && res.trackU < 0.14) {
        this.sectors[2] = lapElapsed - (this.sectors[0] ?? 0) - (this.sectors[1] ?? 0);
        if (this.bestLapSec === null || lapElapsed < this.bestLapSec) {
          this.lastDeltaSec = this.bestLapSec !== null ? lapElapsed - this.bestLapSec : null;
          this.bestLapSec = lapElapsed;
          this.saveBestLap(lapElapsed);
          this.ui.showChip(`NEW BEST LAP: ${lapElapsed.toFixed(2)}s`);
        } else {
          this.lastDeltaSec = lapElapsed - this.bestLapSec;
        }
        this.lapStartSec = this.elapsedSec;
        this.passedS1 = false;
        this.passedS2 = false;
      }
      this.prevU = res.trackU;

      // Drift smoke & wet rooster-tail spray
      if ((res.driftIntensity > 0.16 || preset.wetness > 0.65) && res.speedMs > 9) {
        this.smokeTimer += dt;
        while (this.smokeTimer >= 0.04) {
          this.smokeTimer -= 0.04;
          const intensity = Math.max(res.driftIntensity, preset.wetness * 0.45);
          this.particles.emitDriftSmoke(res.rearLeftWorld.x, res.rearLeftWorld.y, res.rearLeftWorld.z, this.car.vx, this.car.vz, intensity);
          this.particles.emitDriftSmoke(res.rearRightWorld.x, res.rearRightWorld.y, res.rearRightWorld.z, this.car.vx, this.car.vz, intensity);
        }
      }

      this.track.updateMist(dt);
      this.rain.setDensity(res.inTunnel ? 0 : preset.rainDensity);

      // Update TrackAudio + Tunnel acoustics
      this.audio.update(
        dt,
        true,
        this.car.getActiveEntry()?.soundType ?? 'v8',
        res.rpmNorm,
        res.speedMs,
        driveInput.throttle,
        res.driftIntensity,
        preset.wetness,
        res.inTunnel,
        res.isBoosting
      );

      this.lightTimer -= dt;
      if (this.lightTimer <= 0) {
        this.lightTimer = 0.18;
        this.updateLights();
      }

      this.ui.update({
        speedKmh: res.speedKmh,
        gear: res.gear,
        rpmNorm: res.rpmNorm,
        rpmDisplay: res.rpmDisplay,
        lapTimeSec: lapElapsed,
        bestLapSec: this.bestLapSec,
        lastDeltaSec: this.lastDeltaSec,
        sectors: this.sectors,
        camLabel: this.cam.getModeLabel(),
        carName: this.car.getActiveEntry()?.name ?? 'Loading...',
        lightingLabel: preset.label,
        trackName: HAKONE_TOUGE_DEF.name,
        inTunnel: res.inTunnel,
        photoMode: this.cam.photoMode,
        frozen: this.cam.frozen,
        minimapPath: this.track.minimapSvgPath,
        playerDot: this.track.worldToMinimap(this.car.root.position.x, this.car.root.position.z),
      });
    } else {
      this.audio.update(dt, false, 'v8', 0, 0, 0, 0, 0, false, false);
    }

    this.cam.update(
      dt,
      this.car.root.position,
      this.car.heading,
      this.car.vx,
      this.car.vz,
      this.car.isBoosting
    );
    this.env.update(this.elapsedSec, this.camera.position);
  }

  private updateLights(): void {
    if (!this.track || !this.car) return;
    const tx = this.car.root.position.x;
    const tz = this.car.root.position.z;
    const sorted = this.track.lamps
      .map((l) => ({ l, d: (l.x - tx) * (l.x - tx) + (l.z - tz) * (l.z - tz) }))
      .sort((a, b) => a.d - b.d);
    const preset = TRACK_LIGHTING_PRESETS[this.lightingId];
    for (let i = 0; i < this.streetLightPool.length; i++) {
      const item = sorted[i];
      if (!item) continue;
      const pl = this.streetLightPool[i];
      pl.position.set(item.l.x, item.l.y, item.l.z);
      pl.intensity = item.l.inTunnel ? 32 : preset.lightsOn ? 22 : 0;
      pl.color.setHex(item.l.inTunnel ? 0xffd594 : 0xffb85c);
    }
  }

  teleportU(u: number): void {
    if (!this.track || !this.car) return;
    const norm = ((u % 1) + 1) % 1;
    const idx = Math.floor(norm * this.track.samples.length) % this.track.samples.length;
    this.car.resetToSample(this.track.samples[idx], idx);
    this.prevU = this.track.samples[idx].u;
    this.cam.snapBehind(this.car.root.position, this.car.heading);
    this.updateLights();
  }

  getDebugState() {
    return {
      active: this.active,
      carId: this.car?.getActiveEntry()?.id ?? '',
      lighting: this.lightingId,
      handling: this.car?.handling ?? 'grip',
      speedKmh: this.car ? Math.round(Math.hypot(this.car.vx, this.car.vz) * 3.6) : 0,
      trackU: this.car?.trackU ?? 0,
      photoMode: this.cam.photoMode,
      inTunnel: this.track ? this.track.samples[this.car?.sampleIdx ?? 0]?.inTunnel ?? false : false,
    };
  }
}
