import * as THREE from 'three';
import type { ActController, GameStateManager } from '../core/GameState';
import type { InputManager } from '../core/InputManager';
import type { AudioEngine } from '../core/AudioEngine';
import type { CameraRig } from '../core/CameraRig';
import type { ParticleSystem } from '../world/ParticleSystem';
import type { Taxi } from '../entities/Taxi';
import {
  buildCustomCarVisual,
  VEHICLE_LIST,
  type BuiltCarVisual,
  type VehicleId,
  type VehicleSpec,
} from '../entities/VehicleCatalog';
import { buildRaceTrack, type RaceTrackData, type TrackId } from '../world/TrackGenerator';
import type { HUD } from '../ui/HUD';

export type RaceDifficulty = 'EASY' | 'MEDIUM' | 'HARD';

export interface RaceConfig {
  trackId: TrackId;
  laps: 1 | 3 | 5;
  difficulty: RaceDifficulty;
}

export interface RaceHudSnapshot {
  trackId: TrackId;
  trackName: string;
  position: number;
  totalRacers: number;
  lap: number;
  totalLaps: number;
  lapTimeSec: number;
  totalTimeSec: number;
  bestLapSec: number | null;
  splitDeltaSec: number | null;
  countdownText: string;
  finished: boolean;
  isNewRecord: boolean;
  speedKmh: number;
  driftIntensity: number;
  boostCharge: number;
  isBoosting: boolean;
  gear: number;
  rpm: number;
  vehicle: VehicleSpec;
  cameraModeLabel: string;
  minimap: {
    points: Array<{ x: number; y: number }>;
    player: { x: number; y: number; heading: number };
    rivals: Array<{ x: number; y: number; color: string }>;
  };
}

interface AIRacer {
  id: VehicleId;
  name: string;
  color: string;
  visual: BuiltCarVisual;
  u: number;
  lap: number;
  laneOffset: number;
  targetLane: number;
  laneTimer: number;
  speed: number;
  basePace: number;
  x: number;
  z: number;
  heading: number;
}

function bestLapKey(trackId: TrackId): string {
  return `five-stars-best-lap-${trackId}`;
}

export function loadBestLap(trackId: TrackId): number | null {
  try {
    const v = Number(window.localStorage.getItem(bestLapKey(trackId)));
    return Number.isFinite(v) && v > 1 ? v : null;
  } catch {
    return null;
  }
}

function saveBestLap(trackId: TrackId, sec: number): void {
  try {
    window.localStorage.setItem(bestLapKey(trackId), sec.toFixed(2));
  } catch {
    // Ignore storage errors
  }
}

function buildFallbackRivalCab(): BuiltCarVisual {
  const group = new THREE.Group();
  const mat = new THREE.MeshPhysicalMaterial({ color: 0xf2b51d, roughness: 0.3, clearcoat: 0.8 });
  const brakeMat = new THREE.MeshStandardMaterial({ color: 0xff2233, emissive: new THREE.Color(0xff1826), emissiveIntensity: 2.0 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.72, 4.3), mat);
  body.position.y = 0.68;
  group.add(body);
  const cab = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.56, 2.0), mat);
  cab.position.set(0, 1.28, -0.15);
  group.add(cab);
  const tl = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.1, 0.08), brakeMat);
  tl.position.set(0, 0.76, -2.18);
  group.add(tl);
  const fl = new THREE.Group();
  const fr = new THREE.Group();
  return { group, frontLeftPivot: fl, frontRightPivot: fr, wheelSpinMeshes: [], brakeMat };
}

export class RaceMode implements ActController {
  readonly id = 'RACE' as const;

  private readonly scene: THREE.Scene;
  private readonly gameState: GameStateManager;
  private readonly input: InputManager;
  private readonly audio: AudioEngine;
  private readonly cameraRig: CameraRig;
  private readonly particles: ParticleSystem;
  private readonly taxi: Taxi;
  private readonly hud: HUD;
  private readonly streetLightPool: THREE.PointLight[];

  private config: RaceConfig = {
    trackId: 'midnight_circuit',
    laps: 3,
    difficulty: 'MEDIUM',
  };
  private track: RaceTrackData | null = null;
  private readonly rivalsGroup = new THREE.Group();
  private rivals: AIRacer[] = [];

  private playerU = 0;
  private playerLap = 1;
  private passedHalfway = false;
  private playerProgress = 0;
  private countdownTimer = 0;
  private lastBeepStep = 4;
  private elapsedRaceSec = 0;
  private currentLapStartSec = 0;
  private bestLapSec: number | null = null;
  private splitDeltaSec: number | null = null;
  private finished = false;
  private isNewRecord = false;
  private finalRank = 1;
  private boostPadCooldown = 0;
  private smokeTimer = 0;
  private lastGear = 1;
  private lightUpdateTimer = 0;
  private animTime = 0;

  constructor(deps: {
    scene: THREE.Scene;
    gameState: GameStateManager;
    input: InputManager;
    audio: AudioEngine;
    cameraRig: CameraRig;
    particles: ParticleSystem;
    taxi: Taxi;
    hud: HUD;
    streetLightPool: THREE.PointLight[];
  }) {
    this.scene = deps.scene;
    this.gameState = deps.gameState;
    this.input = deps.input;
    this.audio = deps.audio;
    this.cameraRig = deps.cameraRig;
    this.particles = deps.particles;
    this.taxi = deps.taxi;
    this.hud = deps.hud;
    this.streetLightPool = deps.streetLightPool;
    this.scene.add(this.rivalsGroup);
  }

  configure(partial: Partial<RaceConfig>): RaceConfig {
    this.config = { ...this.config, ...partial };
    return this.getConfig();
  }

  getConfig(): RaceConfig {
    return { ...this.config };
  }

  enter(): void {
    this.rivalsGroup.visible = true;
    this.taxi.raceSpeedScale = 1.24;
    this.reset();
  }

  exit(): void {
    this.taxi.raceSpeedScale = 1.0;
    this.rivalsGroup.visible = false;
    this.clearRivals();
    if (this.track) {
      this.scene.remove(this.track.group);
      this.track.dispose();
      this.track = null;
    }
    this.audio.updateVehicleAudio(0, 0, 0, false);
  }

  reset(): void {
    // Rebuild track cleanly if missing or switched
    if (!this.track || this.track.id !== this.config.trackId) {
      if (this.track) {
        this.scene.remove(this.track.group);
        this.track.dispose();
      }
      this.track = buildRaceTrack(this.config.trackId);
      this.scene.add(this.track.group);
    }

    this.clearRivals();
    this.particles.clear();
    this.bestLapSec = loadBestLap(this.config.trackId);
    this.splitDeltaSec = null;
    this.finished = false;
    this.isNewRecord = false;
    this.finalRank = 1;
    this.elapsedRaceSec = 0;
    this.currentLapStartSec = 0;
    this.countdownTimer = 2.4;
    this.lastBeepStep = 4;
    this.boostPadCooldown = 0;
    this.lastGear = 1;
    this.smokeTimer = 0;
    this.passedHalfway = false;
    this.playerLap = 1;

    // Place player on P4 starting grid slightly behind u = 0
    const startSample = this.sampleAt(0.985);
    const px = startSample.point.x + startSample.right.x * 2.8;
    const pz = startSample.point.z + startSample.right.z * 2.8;
    this.playerU = 0.985;
    this.playerProgress = -0.015;
    this.taxi.reset(px, pz, startSample.heading);
    this.taxi.boostCharge = 0.7;
    this.cameraRig.snapBehind(this.taxi.root.position, this.taxi.heading);

    // Spawn 3 AI rivals from VehicleCatalog (never duplicate player's car)
    const rivalPool = VEHICLE_LIST.filter((v) => v.id !== this.taxi.vehicleId);
    const diffMult =
      this.config.difficulty === 'EASY' ? 0.76 : this.config.difficulty === 'HARD' ? 1.03 : 0.9;
    const gridSlots = [
      { u: 0.996, lane: -2.8 },
      { u: 0.996, lane: 2.8 },
      { u: 0.985, lane: -2.8 },
    ];
    for (let i = 0; i < 3; i++) {
      const spec = rivalPool[i % rivalPool.length];
      const visual =
        spec.id === 'taxi' ? buildFallbackRivalCab() : buildCustomCarVisual(spec.id);
      const slot = gridSlots[i];
      const s = this.sampleAt(slot.u);
      const rx = s.point.x + s.right.x * slot.lane;
      const rz = s.point.z + s.right.z * slot.lane;
      visual.group.position.set(rx, 0, rz);
      visual.group.rotation.y = s.heading;
      this.rivalsGroup.add(visual.group);

      this.rivals.push({
        id: spec.id,
        name: spec.name,
        color: spec.accentHex,
        visual,
        u: slot.u,
        lap: 1,
        laneOffset: slot.lane,
        targetLane: slot.lane,
        laneTimer: 1.5 + i * 0.8,
        speed: 0,
        basePace: (44 + i * 2.2) * diffMult,
        x: rx,
        z: rz,
        heading: s.heading,
      });
    }

    this.hud.setRaceFinishVisible(false);
    this.updateStreetlightPool();
  }

  private clearRivals(): void {
    this.rivalsGroup.clear();
    this.rivals.length = 0;
  }

  private sampleAt(u: number) {
    const t = this.track!;
    const wrapped = ((u % 1) + 1) % 1;
    const idx = Math.floor(wrapped * t.samples.length) % t.samples.length;
    return t.samples[idx];
  }

  private findNearestSample(x: number, z: number, hintU: number): { index: number; distSq: number } {
    const t = this.track!;
    const n = t.samples.length;
    const center = Math.floor((((hintU % 1) + 1) % 1) * n) % n;
    let bestIdx = center;
    let bestDistSq = Infinity;
    const windowSize = 26;
    for (let d = -windowSize; d <= windowSize; d++) {
      const idx = (center + d + n) % n;
      const s = t.samples[idx];
      const dx = x - s.point.x;
      const dz = z - s.point.z;
      const dSq = dx * dx + dz * dz;
      if (dSq < bestDistSq) {
        bestDistSq = dSq;
        bestIdx = idx;
      }
    }
    return { index: bestIdx, distSq: bestDistSq };
  }

  getSnapshot(): RaceHudSnapshot {
    const t = this.track;
    const countdownText =
      this.countdownTimer > 1.6
        ? '3'
        : this.countdownTimer > 0.8
          ? '2'
          : this.countdownTimer > 0
            ? '1'
            : this.elapsedRaceSec < 0.75
              ? 'GO!'
              : '';
    return {
      trackId: this.config.trackId,
      trackName: t?.meta.name ?? 'Midnight Circuit',
      position: this.computePosition(),
      totalRacers: 4,
      lap: Math.min(this.playerLap, this.config.laps),
      totalLaps: this.config.laps,
      lapTimeSec: Math.max(0, this.elapsedRaceSec - this.currentLapStartSec),
      totalTimeSec: this.elapsedRaceSec,
      bestLapSec: this.bestLapSec,
      splitDeltaSec: this.splitDeltaSec,
      countdownText,
      finished: this.finished,
      isNewRecord: this.isNewRecord,
      speedKmh: this.taxi.getSpeedKmh(),
      driftIntensity: this.taxi.driftIntensity,
      boostCharge: this.taxi.boostCharge,
      isBoosting: this.taxi.isBoosting,
      gear: this.taxi.gear,
      rpm: this.taxi.rpm,
      vehicle: this.taxi.getVehicleSpec(),
      cameraModeLabel: this.cameraRig.getViewModeLabel(),
      minimap: t
        ? {
            points: t.minimapPoints,
            player: { ...t.worldToMinimap(this.taxi.root.position.x, this.taxi.root.position.z), heading: this.taxi.heading },
            rivals: this.rivals.map((r) => ({ ...t.worldToMinimap(r.x, r.z), color: r.color })),
          }
        : {
            points: [],
            player: { x: 0.5, y: 0.5, heading: 0 },
            rivals: [],
          },
    };
  }

  private computePosition(): number {
    if (this.finished) return this.finalRank;
    let rank = 1;
    for (const r of this.rivals) {
      const rp = r.u > 0.92 && r.lap === 1 ? r.u - 1 : (r.lap - 1) + r.u;
      if (rp > this.playerProgress) rank++;
    }
    return rank;
  }

  update(dt: number): void {
    const t = this.track;
    if (!t) return;
    this.animTime += dt;
    this.gameState.tickCombo(dt);

    // Animate glowing boost pads
    for (const pad of t.boostPads) {
      const mat = pad.mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.55 + Math.sin(this.animTime * 8 + pad.u * 15) * 0.25;
    }

    // Race countdown
    if (this.countdownTimer > 0) {
      this.countdownTimer = Math.max(0, this.countdownTimer - dt);
      const step = Math.ceil(this.countdownTimer / 0.8);
      if (step < this.lastBeepStep && step >= 1) {
        this.lastBeepStep = step;
        this.audio.playRaceBeep(false);
      }
      if (this.countdownTimer === 0) {
        this.audio.playRaceBeep(true);
      }
      this.audio.updateVehicleAudio(0, 0.2, 0, true, false, 0.22, this.taxi.getVehicleSpec().enginePitchScale, this.taxi.vehicleId);
      this.cameraRig.updateChase(dt, this.taxi.root.position, this.taxi.heading, 0, false, 0, 0);
      this.hud.updateRace(this.getSnapshot());
      return;
    }

    if (!this.finished) {
      this.elapsedRaceSec += dt;
    }
    if (this.boostPadCooldown > 0) this.boostPadCooldown -= dt;

    // 1. Update player car with open-circuit speed tuning
    const driveInput = this.finished
      ? { throttle: 0.25, brake: 0, steer: 0, handbrake: false, boost: false }
      : this.input.getDriveInput();
    const res = this.taxi.update(dt, driveInput, []);
    const spec = this.taxi.getVehicleSpec();

    if (res.gear > this.lastGear && driveInput.throttle > 0 && res.speedMs > 6) {
      this.audio.playGearShift();
    } else if (res.gear < this.lastGear && driveInput.throttle === 0 && res.speedMs > 18) {
      this.audio.playDownshiftCrackle();
    }
    this.lastGear = res.gear;

    if (res.boostJustTriggered) {
      this.audio.playBoostWhoosh();
      this.cameraRig.addShake(0.2);
    }
    if (res.driftCompletedPoints > 0 && !this.finished) {
      this.gameState.addComboScore('DRIFT', res.driftCompletedPoints, 'gold');
      this.audio.playComboUp(this.gameState.combo);
    }
    if (res.isBoosting) {
      this.particles.emitExhaustFlame(res.rearLeftWorld.x, res.rearLeftWorld.y + 0.16, res.rearLeftWorld.z, this.taxi.vx, this.taxi.vz);
      this.particles.emitExhaustFlame(res.rearRightWorld.x, res.rearRightWorld.y + 0.16, res.rearRightWorld.z, this.taxi.vx, this.taxi.vz);
    }

    // 2. Smooth track barrier clamping (never gets trapped!)
    const nearest = this.findNearestSample(this.taxi.root.position.x, this.taxi.root.position.z, this.playerU);
    const s = t.samples[nearest.index];
    const relX = this.taxi.root.position.x - s.point.x;
    const relZ = this.taxi.root.position.z - s.point.z;
    const lateral = relX * s.right.x + relZ * s.right.z;
    const maxLat = t.halfWidth - 1.25;
    if (Math.abs(lateral) > maxLat) {
      const clampedLat = Math.sign(lateral) * maxLat;
      const along = relX * s.tangent.x + relZ * s.tangent.z;
      this.taxi.root.position.x = s.point.x + s.tangent.x * along + s.right.x * clampedLat;
      this.taxi.root.position.z = s.point.z + s.tangent.z * along + s.right.z * clampedLat;
      const vn = (this.taxi.vx * s.right.x + this.taxi.vz * s.right.z) * Math.sign(lateral);
      if (vn > 0) {
        this.taxi.vx -= s.right.x * Math.sign(lateral) * vn * 1.15;
        this.taxi.vz -= s.right.z * Math.sign(lateral) * vn * 1.15;
        if (vn > 4.0) {
          this.audio.playCollision(vn);
          this.cameraRig.addShake(Math.min(0.45, vn / 24));
          this.particles.emitCollisionSparks(
            this.taxi.root.position.x,
            0.35,
            this.taxi.root.position.z,
            -s.right.x * Math.sign(lateral),
            -s.right.z * Math.sign(lateral)
          );
        }
      }
    }

    // 3. Monotonic lap & halfway tracking
    const prevU = this.playerU;
    this.playerU = s.u;
    if (this.playerU > 0.35 && this.playerU < 0.72) {
      this.passedHalfway = true;
    }
    if (!this.finished && this.passedHalfway && prevU > 0.85 && this.playerU < 0.15) {
      this.passedHalfway = false;
      const lapTime = this.elapsedRaceSec - this.currentLapStartSec;
      this.currentLapStartSec = this.elapsedRaceSec;
      if (this.bestLapSec === null || lapTime < this.bestLapSec) {
        this.splitDeltaSec = this.bestLapSec !== null ? lapTime - this.bestLapSec : null;
        this.bestLapSec = lapTime;
        this.isNewRecord = true;
        saveBestLap(this.config.trackId, lapTime);
      } else {
        this.splitDeltaSec = lapTime - this.bestLapSec;
      }

      if (this.playerLap >= this.config.laps) {
        this.finalRank = this.computePosition();
        this.finished = true;
        this.audio.playDropoff();
        this.hud.setRaceFinishVisible(true, this.finalRank, this.elapsedRaceSec, this.bestLapSec, this.isNewRecord);
      } else {
        this.playerLap++;
        this.audio.playPickup();
        this.hud.showToast(`LAP ${this.playerLap} / ${this.config.laps}`, 'gold');
      }
    }
    this.playerProgress =
      this.playerLap === 1 && !this.passedHalfway && this.playerU > 0.9
        ? this.playerU - 1
        : (this.playerLap - 1) + this.playerU;

    // 4. Boost pad check
    if (!this.finished && this.boostPadCooldown <= 0) {
      for (const pad of t.boostPads) {
        if (Math.hypot(this.taxi.root.position.x - pad.x, this.taxi.root.position.z - pad.z) < 5.6) {
          this.boostPadCooldown = 1.0;
          this.taxi.triggerExternalBoost(1.15);
          this.audio.playBoostWhoosh();
          this.cameraRig.addShake(0.28);
          this.gameState.addComboScore('BOOST PAD', 150, 'cyan');
          break;
        }
      }
    }

    // 5. Update 3 AI rival racers
    this.updateRivals(dt, t);

    // 6. Drift smoke & lights
    if (res.driftIntensity > 0.16 && res.speedMs > 4.0) {
      this.smokeTimer += dt;
      while (this.smokeTimer >= 0.028) {
        this.smokeTimer -= 0.028;
        this.particles.emitDriftSmoke(res.rearLeftWorld.x, res.rearLeftWorld.y, res.rearLeftWorld.z, this.taxi.vx, this.taxi.vz, res.driftIntensity);
        this.particles.emitDriftSmoke(res.rearRightWorld.x, res.rearRightWorld.y, res.rearRightWorld.z, this.taxi.vx, this.taxi.vz, res.driftIntensity);
      }
    } else {
      this.smokeTimer = 0;
    }

    this.lightUpdateTimer -= dt;
    if (this.lightUpdateTimer <= 0) {
      this.lightUpdateTimer = 0.16;
      this.updateStreetlightPool();
    }

    this.audio.updateVehicleAudio(
      res.speedKmh,
      Math.max(driveInput.throttle, driveInput.brake),
      res.driftIntensity,
      true,
      res.isBoosting,
      res.rpm,
      spec.enginePitchScale,
      this.taxi.vehicleId
    );
    this.cameraRig.updateChase(dt, this.taxi.root.position, this.taxi.heading, res.speedMs, res.isBoosting, this.taxi.vx, this.taxi.vz);

    this.hud.updateRace(this.getSnapshot());
  }

  private updateRivals(dt: number, t: RaceTrackData): void {
    const px = this.taxi.root.position.x;
    const pz = this.taxi.root.position.z;

    for (const r of this.rivals) {
      r.laneTimer -= dt;
      if (r.laneTimer <= 0) {
        r.laneTimer = 2.0 + Math.random() * 2.5;
        r.targetLane = (Math.random() - 0.5) * (t.halfWidth * 1.15);
      }
      r.laneOffset += (r.targetLane - r.laneOffset) * (1 - Math.exp(-2.4 * dt));

      const s = this.sampleAt(r.u);
      const look = this.sampleAt(r.u + 0.025);
      const cornerSlow = Math.max(0.58, 1 - look.curvature * 1.15);

      // Gentle rubber-banding keeps races close and exciting
      const rp = r.u > 0.9 && r.lap === 1 && r.speed < 2 ? r.u - 1 : (r.lap - 1) + r.u;
      const gap = this.playerProgress - rp;
      const rubber = Math.max(0.84, Math.min(1.16, 1 + gap * 0.45));
      const targetSpeed = r.basePace * cornerSlow * rubber;
      r.speed += (targetSpeed - r.speed) * (1 - Math.exp(-2.5 * dt));

      const prevU = r.u;
      r.u = (r.u + (r.speed * dt) / t.totalLength) % 1;
      if (prevU > 0.85 && r.u < 0.15) r.lap++;

      r.x = s.point.x + s.right.x * r.laneOffset;
      r.z = s.point.z + s.right.z * r.laneOffset;
      r.heading = s.heading;
      r.visual.group.position.set(r.x, 0, r.z);
      r.visual.group.rotation.y = r.heading;

      const wheelAngle = (r.speed * dt) / 0.39;
      for (const w of r.visual.wheelSpinMeshes) {
        w.rotation.x += wheelAngle;
      }

      // Soft bump separation against player
      const dx = px - r.x;
      const dz = pz - r.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 0.01 && dist < 2.8) {
        const push = (2.8 - dist) * 0.5;
        this.taxi.root.position.x += (dx / dist) * push;
        this.taxi.root.position.z += (dz / dist) * push;
        this.taxi.vx += (dx / dist) * 3.5;
        this.taxi.vz += (dz / dist) * 3.5;
        this.cameraRig.addShake(0.18);
      }
    }
  }

  private updateStreetlightPool(): void {
    const t = this.track;
    if (!t || t.lamps.length === 0) return;
    const tx = this.taxi.root.position.x;
    const tz = this.taxi.root.position.z;
    const sorted = t.lamps
      .map((l) => ({ l, d: (l.x - tx) * (l.x - tx) + (l.z - tz) * (l.z - tz) }))
      .sort((a, b) => a.d - b.d);
    for (let i = 0; i < this.streetLightPool.length; i++) {
      const item = sorted[i];
      if (item) this.streetLightPool[i].position.set(item.l.x, item.l.y, item.l.z);
    }
  }
}
