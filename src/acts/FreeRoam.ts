import * as THREE from 'three';
import type { ActController, GameStateManager } from '../core/GameState';
import type { InputManager } from '../core/InputManager';
import type { AudioEngine } from '../core/AudioEngine';
import type { CameraRig } from '../core/CameraRig';
import type { CityData, StreetlightAnchor } from '../world/CityGenerator';
import type { ParticleSystem } from '../world/ParticleSystem';
import type { CityChaos } from '../world/CityChaos';
import type { Taxi } from '../entities/Taxi';
import type { HUD } from '../ui/HUD';

export interface FreeRoamDependencies {
  gameState: GameStateManager;
  input: InputManager;
  audio: AudioEngine;
  cameraRig: CameraRig;
  city: CityData;
  cityChaos: CityChaos;
  particles: ParticleSystem;
  taxi: Taxi;
  hud: HUD;
  streetLightPool: THREE.PointLight[];
}

export class FreeRoam implements ActController {
  readonly id = 'FREE_ROAM' as const;

  private readonly deps: FreeRoamDependencies;
  private smokeTimer = 0;
  private lightUpdateTimer = 0;
  private maxSpeedKmh = 0;
  private lastGear = 1;
  private readonly nearestLamps: Array<{ anchor: StreetlightAnchor; distSq: number }> = [];

  constructor(deps: FreeRoamDependencies) {
    this.deps = deps;
  }

  enter(): void {
    this.reset();
    const spec = this.deps.taxi.getVehicleSpec();
    this.deps.hud.showToast(`FREE ROAM — ${spec.name} (${spec.drivetrain}) · Press [V] to swap cars`, 'info');
  }

  reset(): void {
    this.deps.taxi.reset(0, 0, 0);
    this.deps.cityChaos.reset();
    this.deps.cityChaos.updateNavChevron(this.deps.taxi.root.position, 0, 0, 0x4de3ff, 0, false);
    this.deps.particles.clear();
    this.deps.cameraRig.snapBehind(this.deps.taxi.root.position, this.deps.taxi.heading);
    this.smokeTimer = 0;
    this.maxSpeedKmh = 0;
    this.lastGear = 1;
    this.updateStreetlightPool();
  }

  update(dt: number): void {
    const { input, taxi, city, cityChaos, particles, audio, cameraRig, hud, gameState } = this.deps;
    gameState.tickCombo(dt);

    const driveInput = input.getDriveInput();
    const res = taxi.update(dt, driveInput, city.aabbs);
    const spec = taxi.getVehicleSpec();

    if (res.speedKmh > this.maxSpeedKmh) {
      this.maxSpeedKmh = res.speedKmh;
    }
    if (res.gear > this.lastGear && driveInput.throttle > 0 && res.speedMs > 6) {
      audio.playGearShift();
    }
    this.lastGear = res.gear;

    if (res.boostJustTriggered) {
      audio.playBoostWhoosh();
      cameraRig.addShake(0.22);
    }
    if (res.driftCompletedPoints > 0) {
      gameState.addComboScore('DRIFT', res.driftCompletedPoints, 'gold');
      audio.playComboUp(gameState.combo);
    }
    if (res.isBoosting) {
      particles.emitExhaustFlame(res.rearLeftWorld.x, res.rearLeftWorld.y + 0.16, res.rearLeftWorld.z, taxi.vx, taxi.vz);
      particles.emitExhaustFlame(res.rearRightWorld.x, res.rearRightWorld.y + 0.16, res.rearRightWorld.z, taxi.vx, taxi.vz);
    }

    cityChaos.updateDriving(dt, taxi, res.isBoosting);
    cityChaos.updateNavChevron(taxi.root.position, 0, 0, 0x4de3ff, 0, false);

    for (const col of res.collisions) {
      particles.emitCollisionSparks(col.point.x, 0.2, col.point.z, col.normal.x, col.normal.z);
      audio.playCollision(col.impactSpeed);
      cameraRig.addShake(Math.min(1, col.impactSpeed / 18));
    }

    if (res.driftIntensity > 0.16 && res.speedMs > 4.0) {
      this.smokeTimer += dt;
      while (this.smokeTimer >= 0.028) {
        this.smokeTimer -= 0.028;
        particles.emitDriftSmoke(res.rearLeftWorld.x, res.rearLeftWorld.y, res.rearLeftWorld.z, taxi.vx, taxi.vz, res.driftIntensity);
        particles.emitDriftSmoke(res.rearRightWorld.x, res.rearRightWorld.y, res.rearRightWorld.z, taxi.vx, taxi.vz, res.driftIntensity);
      }
    } else {
      this.smokeTimer = 0;
    }

    this.lightUpdateTimer -= dt;
    if (this.lightUpdateTimer <= 0) {
      this.lightUpdateTimer = 0.12;
      this.updateStreetlightPool();
    }

    audio.updateVehicleAudio(
      res.speedKmh,
      Math.max(driveInput.throttle, driveInput.brake),
      res.driftIntensity,
      true,
      res.isBoosting,
      res.rpm,
      spec.enginePitchScale,
      taxi.vehicleId
    );

    cameraRig.updateChase(dt, taxi.root.position, taxi.heading, res.speedMs, res.isBoosting, taxi.vx, taxi.vz);

    hud.updateFreeRoam({
      speedKmh: res.speedKmh,
      maxSpeedKmh: this.maxSpeedKmh,
      driftIntensity: res.driftIntensity,
      boostCharge: res.boostCharge,
      isBoosting: res.isBoosting,
      gear: res.gear,
      rpm: res.rpm,
      vehicle: spec,
      cameraModeLabel: cameraRig.getViewModeLabel(),
    });
  }

  exit(): void {
    this.deps.audio.updateVehicleAudio(0, 0, 0, false);
  }

  private updateStreetlightPool(): void {
    const tx = this.deps.taxi.root.position.x;
    const tz = this.deps.taxi.root.position.z;
    const anchors = this.deps.city.streetlights;
    const pool = this.deps.streetLightPool;

    this.nearestLamps.length = 0;
    for (let i = 0; i < anchors.length; i++) {
      const a = anchors[i];
      const dx = a.x - tx;
      const dz = a.z - tz;
      this.nearestLamps.push({ anchor: a, distSq: dx * dx + dz * dz });
    }
    this.nearestLamps.sort((a, b) => a.distSq - b.distSq);

    for (let i = 0; i < pool.length; i++) {
      const item = this.nearestLamps[i];
      if (!item) continue;
      pool[i].position.set(item.anchor.x, item.anchor.y, item.anchor.z);
    }
  }
}
