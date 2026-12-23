import * as THREE from 'three';
import type { PickupSpot } from '../world/CityGenerator';
import type { GameStateManager } from '../core/GameState';

interface FareScript {
  passengerName: string;
  subtitle: string;
  basePayout: number;
  parTimeSec: number;
  weirdnessGain: number;
  pickupSpotIdx: number;
  dropoffSpotIdx: number;
  lines: [string, string, string];
}

const FARE_SCRIPTS: FareScript[] = [
  {
    passengerName: 'Arthur Vance',
    subtitle: 'Nervous Accountant',
    basePayout: 40,
    parTimeSec: 45,
    weirdnessGain: 1,
    pickupSpotIdx: 0, // (-3.8, 24) close straight ahead from spawn!
    dropoffSpotIdx: 4, // (44.2, 24)
    lines: [
      '"Don\'t take Mercer. The streetlamps blinked out twice before I got in."',
      '"Funny thing... I could swear the same guy walked past me on three corners."',
      '"Keep the change, pal. Tonight this city feels like it\'s holding its breath."',
    ],
  },
  {
    passengerName: 'Evelyn Cross',
    subtitle: 'The Dame in Red',
    basePayout: 55,
    parTimeSec: 40,
    weirdnessGain: 2,
    pickupSpotIdx: 2, // (24, -3.8) tightened closer to center!
    dropoffSpotIdx: 1, // (3.8, -24)
    lines: [
      '"Step on it. My husband thinks I\'m dead, and the police agree with him."',
      '"Look up through the windshield—did the clouds always hum like that?"',
      '"They\'re watching the cabbies, darling. Stay on five stars, or disappear."',
    ],
  },
  {
    passengerName: 'Mr. Grey',
    subtitle: 'The Quiet Man',
    basePayout: 75,
    parTimeSec: 42,
    weirdnessGain: 3,
    pickupSpotIdx: 3, // (-24, 3.8) tightened closer to center!
    dropoffSpotIdx: 0, // (-3.8, 24)
    lines: [
      '"Your odometer reads zero, driver. Mine stopped at midnight ten years ago."',
      '"Notice the rain? It doesn\'t fall on the alleys behind the Velvet Lounge."',
      '"Pull over here. Someone upstairs just moved your name to the red ledger."',
    ],
  },
];

export type PassengerPhase = 'PICKUP' | 'DROPOFF' | 'COMPLETE';

export interface PassengerSnapshot {
  phase: PassengerPhase;
  fareIndex: number;
  totalFares: number;
  targetX: number;
  targetZ: number;
  targetLabel: string;
  passengerName: string;
  distance: number;
  timerRemaining: number;
  tooFastInZone: boolean;
}

function createBeamMaterial(hexColor: number): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(hexColor) },
      uTime: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        float fresnel = pow(max(abs(dot(vNormalView, vViewDir)), 0.001), 1.85);
        float verticalFade = pow(max(1.0 - vUv.y, 0.001), 2.25);
        float pulse = 0.78 + 0.22 * sin(uTime * 3.4 + vUv.y * 6.0);
        float alpha = clamp(fresnel * verticalFade * pulse * 0.20, 0.0, 1.0);
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });
}

function buildPassengerSilhouette(): { group: THREE.Group; arm: THREE.Object3D } {
  const group = new THREE.Group();
  const coatMat = new THREE.MeshStandardMaterial({
    color: 0x161a24,
    roughness: 0.65,
    metalness: 0.15,
  });
  const rimMat = new THREE.MeshStandardMaterial({
    color: 0x262e40,
    emissive: new THREE.Color(0x1f334a),
    emissiveIntensity: 0.55,
    roughness: 0.55,
  });

  // Trench coat body
  const coat = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.38, 1.32, 8), coatMat);
  coat.position.y = 0.66;
  coat.castShadow = true;
  group.add(coat);

  // Shoulders
  const shoulders = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.22, 0.32), rimMat);
  shoulders.position.y = 1.24;
  group.add(shoulders);

  // Head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), coatMat);
  head.position.y = 1.54;
  group.add(head);

  // Classic noir fedora
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.04, 12), rimMat);
  brim.position.y = 1.66;
  group.add(brim);

  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.16, 10), coatMat);
  crown.position.y = 1.75;
  group.add(crown);

  // Waving arm pivot
  const armPivot = new THREE.Group();
  armPivot.position.set(0.36, 1.28, 0);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.56, 0.12), coatMat);
  arm.position.y = 0.24;
  armPivot.add(arm);
  group.add(armPivot);

  return { group, arm: armPivot };
}

export class PassengerSystem {
  readonly group = new THREE.Group();

  private readonly spots: PickupSpot[];
  private readonly gameState: GameStateManager;

  private readonly markerGroup = new THREE.Group();
  private readonly beamMatPickup: THREE.ShaderMaterial;
  private readonly beamMatDropoff: THREE.ShaderMaterial;
  private readonly beamMesh: THREE.Mesh;
  private readonly ringMesh: THREE.Mesh;
  private readonly ringMat: THREE.MeshBasicMaterial;
  private readonly innerRingMesh: THREE.Mesh;
  private readonly innerRingMat: THREE.MeshBasicMaterial;
  private readonly markerLight: THREE.PointLight;

  private readonly passengerRig: { group: THREE.Group; arm: THREE.Object3D };

  private fareIndex = 0;
  private phase: PassengerPhase = 'PICKUP';
  private activeSpot: PickupSpot;
  private timerRemaining = 45;
  private rideElapsed = 0;
  private dialogueStep = 0;
  private hadHardCollisionOnRide = false;
  private tooFastInZone = false;
  private animTime = 0;
  private completeDelayTimer = -1;

  constructor(spots: PickupSpot[], gameState: GameStateManager) {
    this.spots = spots;
    this.gameState = gameState;
    this.activeSpot = spots[0];

    // Slender, translucent light beam
    this.beamMatPickup = createBeamMaterial(0x4de3ff);
    this.beamMatDropoff = createBeamMaterial(0xffc94a);
    this.beamMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.6, 1.35, 18, 24, 1, true),
      this.beamMatPickup
    );
    this.beamMesh.position.y = 9;
    this.markerGroup.add(this.beamMesh);

    // Sleek pulsing outer ground ring
    this.ringMat = new THREE.MeshBasicMaterial({
      color: 0x4de3ff,
      transparent: true,
      opacity: 0.58,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.ringMesh = new THREE.Mesh(new THREE.RingGeometry(3.55, 3.92, 40), this.ringMat);
    this.ringMesh.rotation.x = -Math.PI / 2;
    this.ringMesh.position.y = 0.08;
    this.markerGroup.add(this.ringMesh);

    // Delicate pulsing inner ground ring
    this.innerRingMat = new THREE.MeshBasicMaterial({
      color: 0x4de3ff,
      transparent: true,
      opacity: 0.28,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.innerRingMesh = new THREE.Mesh(new THREE.RingGeometry(2.6, 2.74, 40), this.innerRingMat);
    this.innerRingMesh.rotation.x = -Math.PI / 2;
    this.innerRingMesh.position.y = 0.085;
    this.markerGroup.add(this.innerRingMesh);

    this.markerLight = new THREE.PointLight(0x4de3ff, 11, 18, 1.8);
    this.markerLight.position.y = 2.8;
    this.markerGroup.add(this.markerLight);

    this.group.add(this.markerGroup);

    // Stylized waiting passenger silhouette
    this.passengerRig = buildPassengerSilhouette();
    this.group.add(this.passengerRig.group);

    this.reset();
  }

  setVisible(visible: boolean): void {
    this.group.visible = visible;
  }

  reset(): void {
    this.fareIndex = 0;
    this.phase = 'PICKUP';
    this.rideElapsed = 0;
    this.dialogueStep = 0;
    this.hadHardCollisionOnRide = false;
    this.tooFastInZone = false;
    this.completeDelayTimer = -1;
    this.markerGroup.visible = true;
    this.placePickupTarget();
  }

  notifyCollision(impactSpeed: number): void {
    if (this.phase === 'DROPOFF' && impactSpeed > 7.0) {
      this.hadHardCollisionOnRide = true;
    }
  }

  getSnapshot(taxiPos: THREE.Vector3): PassengerSnapshot {
    const script = FARE_SCRIPTS[Math.min(this.fareIndex, FARE_SCRIPTS.length - 1)];
    const dist = Math.hypot(taxiPos.x - this.activeSpot.x, taxiPos.z - this.activeSpot.z);
    return {
      phase: this.phase,
      fareIndex: this.fareIndex,
      totalFares: FARE_SCRIPTS.length,
      targetX: this.activeSpot.x,
      targetZ: this.activeSpot.z,
      targetLabel: this.activeSpot.label,
      passengerName: script.passengerName,
      distance: dist,
      timerRemaining: this.timerRemaining,
      tooFastInZone: this.tooFastInZone,
    };
  }

  update(
    dt: number,
    taxiPos: THREE.Vector3,
    taxiSpeedMs: number,
    onTaxiOccupiedChange: (occupied: boolean) => void
  ): void {
    this.animTime += dt;
    this.beamMatPickup.uniforms.uTime.value = this.animTime;
    this.beamMatDropoff.uniforms.uTime.value = this.animTime;

    // Gently pulse outer & inner ground rings (scale + opacity)
    const pulseWave = Math.sin(this.animTime * 3.2);
    const outerScale = 0.96 + pulseWave * 0.05;
    this.ringMesh.scale.set(outerScale, outerScale, 1);
    this.ringMat.opacity = 0.46 + pulseWave * 0.14;

    const innerWave = Math.sin(this.animTime * 3.2 + 1.1);
    const innerScale = 0.93 + innerWave * 0.07;
    this.innerRingMesh.scale.set(innerScale, innerScale, 1);
    this.innerRingMat.opacity = 0.22 + innerWave * 0.1;

    // Waiting passenger wave animation
    if (this.passengerRig.group.visible) {
      this.passengerRig.arm.rotation.z = -0.35 + Math.sin(this.animTime * 5.2) * 0.48;
      this.passengerRig.group.lookAt(taxiPos.x, this.passengerRig.group.position.y, taxiPos.z);
    }

    if (this.phase === 'COMPLETE') {
      if (this.completeDelayTimer > 0) {
        this.completeDelayTimer -= dt;
        if (this.completeDelayTimer <= 0) {
          this.gameState.advanceNextAct();
        }
      }
      return;
    }

    const script = FARE_SCRIPTS[this.fareIndex];
    const dist = Math.hypot(taxiPos.x - this.activeSpot.x, taxiPos.z - this.activeSpot.z);
    const inZone = dist <= 5.4;
    const slowEnough = taxiSpeedMs < 11.5;
    this.tooFastInZone = inZone && !slowEnough;

    if (this.phase === 'PICKUP') {
      if (inZone && slowEnough) {
        this.phase = 'DROPOFF';
        this.rideElapsed = 0;
        this.dialogueStep = 0;
        this.hadHardCollisionOnRide = false;
        this.timerRemaining = script.parTimeSec;
        this.tooFastInZone = false;

        this.passengerRig.group.visible = false;
        onTaxiOccupiedChange(true);
        this.placeDropoffTarget();

        this.gameState.events.emit('fare:pickup', {
          fareIndex: this.fareIndex,
          passengerName: script.passengerName,
          destinationName: this.activeSpot.label,
        });
        this.gameState.events.emit('hud:toast', {
          text: `${script.passengerName} aboard — head to ${this.activeSpot.label}`,
          tone: 'gold',
        });
      }
      return;
    }

    // DROPOFF phase
    this.rideElapsed += dt;
    this.timerRemaining = Math.max(0, this.timerRemaining - dt);

    // Emit 3 short escalating noir dialogue lines sequentially during the ride
    const triggers = [0.45, 6.2, 12.2];
    if (this.dialogueStep < 3 && this.rideElapsed >= triggers[this.dialogueStep]) {
      this.gameState.events.emit('fare:dialogue', {
        speaker: `${script.passengerName} · ${script.subtitle}`,
        line: script.lines[this.dialogueStep],
        lineIndex: this.dialogueStep,
      });
      this.dialogueStep++;
    }

    if (inZone && slowEnough) {
      // Ensure final ominous line is heard if player arrived very fast
      if (this.dialogueStep < 3) {
        this.gameState.events.emit('fare:dialogue', {
          speaker: `${script.passengerName} · ${script.subtitle}`,
          line: script.lines[2],
          lineIndex: 2,
        });
      }

      const speedBonus = this.timerRemaining > 0 ? Math.round((this.timerRemaining / script.parTimeSec) * 30) : 0;
      const totalPay = script.basePayout + speedBonus;
      const ratingGain = this.hadHardCollisionOnRide ? 0.1 : 0.3;

      this.gameState.addCash(totalPay);
      const ratingDelta = this.gameState.adjustRating(ratingGain);
      this.gameState.faresCompleted = this.fareIndex + 1;
      this.gameState.incrementWeirdness(script.weirdnessGain);

      onTaxiOccupiedChange(false);

      this.gameState.events.emit('fare:dropoff', {
        fareIndex: this.fareIndex,
        payout: script.basePayout,
        bonus: speedBonus,
        ratingDelta,
        weirdness: this.gameState.weirdness,
      });

      this.fareIndex++;
      if (this.fareIndex >= FARE_SCRIPTS.length) {
        this.phase = 'COMPLETE';
        this.markerGroup.visible = false;
        this.completeDelayTimer = 0.75;
        this.gameState.events.emit('hud:toast', {
          text: `Shift complete · +$${totalPay} · Something is coming...`,
          tone: 'gold',
        });
      } else {
        this.phase = 'PICKUP';
        this.placePickupTarget();
        this.gameState.events.emit('hud:toast', {
          text: `Fare complete · +$${totalPay} (${speedBonus > 0 ? `+$${speedBonus} fast bonus` : 'on time'})`,
          tone: 'gold',
        });
      }
    }
  }

  private placePickupTarget(): void {
    const script = FARE_SCRIPTS[this.fareIndex];
    this.activeSpot = this.spots[script.pickupSpotIdx % this.spots.length];

    this.markerGroup.position.set(this.activeSpot.x, 0, this.activeSpot.z);
    this.beamMesh.material = this.beamMatPickup;
    this.ringMat.color.setHex(0x4de3ff);
    this.innerRingMat.color.setHex(0x4de3ff);
    this.markerLight.color.setHex(0x4de3ff);

    this.passengerRig.group.position.set(this.activeSpot.sidewalkX, 0.3, this.activeSpot.sidewalkZ);
    this.passengerRig.group.visible = true;
  }

  private placeDropoffTarget(): void {
    const script = FARE_SCRIPTS[this.fareIndex];
    this.activeSpot = this.spots[script.dropoffSpotIdx % this.spots.length];

    this.markerGroup.position.set(this.activeSpot.x, 0, this.activeSpot.z);
    this.beamMesh.material = this.beamMatDropoff;
    this.ringMat.color.setHex(0xffc94a);
    this.innerRingMat.color.setHex(0xffc94a);
    this.markerLight.color.setHex(0xffc94a);
  }
}
