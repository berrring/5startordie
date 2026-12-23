import * as THREE from 'three';
import type { ActController, GameStateManager } from '../core/GameState';
import type { InputManager } from '../core/InputManager';
import type { AudioEngine } from '../core/AudioEngine';
import type { CameraRig } from '../core/CameraRig';
import type { CityData, StreetlightAnchor } from '../world/CityGenerator';
import type { ParticleSystem } from '../world/ParticleSystem';
import type { CityChaos } from '../world/CityChaos';
import type { Taxi } from '../entities/Taxi';
import type { PassengerSystem } from '../entities/PassengerSystem';
import type { HUD } from '../ui/HUD';

export interface Act1Dependencies {
  gameState: GameStateManager;
  input: InputManager;
  audio: AudioEngine;
  cameraRig: CameraRig;
  city: CityData;
  cityChaos: CityChaos;
  particles: ParticleSystem;
  taxi: Taxi;
  passengers: PassengerSystem;
  hud: HUD;
  streetLightPool: THREE.PointLight[];
}

export class Act1Taxi implements ActController {
  readonly id = 'ACT1_TAXI' as const;

  private readonly deps: Act1Dependencies;
  private smokeTimer = 0;
  private ratingPenaltyCooldown = 0;
  private lightUpdateTimer = 0;
  private animTime = 0;
  private lastGear = 1;
  private readonly nearestLamps: Array<{ anchor: StreetlightAnchor; distSq: number }> = [];

  constructor(deps: Act1Dependencies) {
    this.deps = deps;
  }

  enter(): void {
    this.deps.passengers.setVisible(true);
    this.reset();
    this.deps.hud.showToast('Follow the cyan beam to pick up your first fare', 'info');
  }

  reset(): void {
    this.deps.taxi.reset(0, 0, 0);
    this.deps.cityChaos.reset();
    this.deps.particles.clear();
    this.deps.passengers.reset();
    this.deps.cameraRig.snapBehind(this.deps.taxi.root.position, this.deps.taxi.heading);
    this.smokeTimer = 0;
    this.ratingPenaltyCooldown = 0;
    this.updateStreetlightPool();
  }

  update(dt: number): void {
    this.animTime += dt;
    const { input, taxi, city, cityChaos, particles, audio, passengers, cameraRig, hud, gameState } = this.deps;
    gameState.tickCombo(dt);

    const driveInput = input.getDriveInput();
    const res = taxi.update(dt, driveInput, city.aabbs);
    const spec = taxi.getVehicleSpec();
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

    if (this.ratingPenaltyCooldown > 0) {
      this.ratingPenaltyCooldown -= dt;
    }

    // Handle collisions (sparks, screen shake, audio thud, rating penalty)
    for (const col of res.collisions) {
      particles.emitCollisionSparks(col.point.x, 0.2, col.point.z, col.normal.x, col.normal.z);
      audio.playCollision(col.impactSpeed);
      cameraRig.addShake(Math.min(1, col.impactSpeed / 18));
      passengers.notifyCollision(col.impactSpeed);

      gameState.events.emit('taxi:collision', {
        impactSpeed: col.impactSpeed,
        point: col.point,
        normal: col.normal,
      });

      if (col.impactSpeed > 6.8 && this.ratingPenaltyCooldown <= 0) {
        const drop = col.impactSpeed > 15 ? -0.35 : -0.2;
        const applied = gameState.adjustRating(drop);
        this.ratingPenaltyCooldown = 1.0;
        if (applied < 0) {
          hud.flashRating('hurt');
          hud.showToast(`Rough driving! Rating ${applied.toFixed(1)} \u2605`, 'warn');
        }
      }
    }

    // Emit rear-tire drift smoke & wet road spray
    if (res.driftIntensity > 0.16 && res.speedMs > 4.0) {
      this.smokeTimer += dt;
      const interval = 0.028;
      while (this.smokeTimer >= interval) {
        this.smokeTimer -= interval;
        particles.emitDriftSmoke(
          res.rearLeftWorld.x,
          res.rearLeftWorld.y,
          res.rearLeftWorld.z,
          taxi.vx,
          taxi.vz,
          res.driftIntensity
        );
        particles.emitDriftSmoke(
          res.rearRightWorld.x,
          res.rearRightWorld.y,
          res.rearRightWorld.z,
          taxi.vx,
          taxi.vz,
          res.driftIntensity
        );
      }
    } else {
      this.smokeTimer = 0;
    }

    // Update passengers (pickup/dropoff + escalating noir dialogue)
    passengers.update(dt, taxi.root.position, res.speedMs, (occupied) => {
      taxi.setOccupied(occupied);
    });

    // Update pooled streetlight PointLights near the taxi
    this.lightUpdateTimer -= dt;
    if (this.lightUpdateTimer <= 0) {
      this.lightUpdateTimer = 0.12;
      this.updateStreetlightPool();
    }

    // Continuous vehicle audio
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

    // Chase camera with turn lag, velocity drift swing, FOV boost, road ripple, shake
    cameraRig.updateChase(dt, taxi.root.position, taxi.heading, res.speedMs, res.isBoosting, taxi.vx, taxi.vz);

    const snap = passengers.getSnapshot(taxi.root.position);
    cityChaos.updateNavChevron(
      taxi.root.position,
      snap.targetX,
      snap.targetZ,
      snap.phase === 'DROPOFF' ? 0xffc94a : 0x4de3ff,
      this.animTime,
      snap.phase !== 'COMPLETE'
    );

    // Update HUD telemetry
    hud.update({
      speedKmh: res.speedKmh,
      driftIntensity: res.driftIntensity,
      boostCharge: res.boostCharge,
      isBoosting: res.isBoosting,
      gear: res.gear,
      rpm: res.rpm,
      vehicleName: spec.shortName,
      maxDisplayKmh: spec.maxDisplayKmh,
      taxiHeading: taxi.heading,
      taxiX: taxi.root.position.x,
      taxiZ: taxi.root.position.z,
      passenger: snap,
    });
  }

  exit(): void {
    this.deps.passengers.setVisible(false);
    this.deps.audio.updateVehicleAudio(0, 0, 0, false);
  }

  updateStreetlightPool(): void {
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
