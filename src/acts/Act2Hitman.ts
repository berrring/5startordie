import * as THREE from 'three';
import type { ActController, GameStateManager } from '../core/GameState';
import type { InputManager } from '../core/InputManager';
import type { AudioEngine } from '../core/AudioEngine';
import type { CameraRig } from '../core/CameraRig';
import type { BuildingAABB, CityData, StreetlightAnchor } from '../world/CityGenerator';
import type { ParticleSystem } from '../world/ParticleSystem';
import type { CityChaos, PowerupKind } from '../world/CityChaos';
import type { Taxi } from '../entities/Taxi';
import type { HUD } from '../ui/HUD';

export type Act2Phase = 'DRIVING' | 'ON_FOOT' | 'DEAD';

export interface Act2Snapshot {
  phase: Act2Phase;
  contractIndex: number;
  totalContracts: number;
  contractTitle: string;
  contractLocation: string;
  targetX: number;
  targetZ: number;
  distance: number;
  hp: number;
  maxHp: number;
  ammo: number;
  maxAmmo: number;
  isReloading: boolean;
  targetsRemaining: number;
  contractCleared: boolean;
  canToggleCab: boolean;
  promptText: string;
  speedKmh: number;
  driftIntensity: number;
  taxiHeading: number;
  taxiX: number;
  taxiZ: number;
  boostCharge: number;
  isBoosting: boolean;
  overdriveRemaining: number;
}

interface CoverDef {
  x: number;
  z: number;
  w: number;
  h: number;
  d: number;
  kind: 'crate' | 'dumpster';
}

interface EnemySpawnDef {
  x: number;
  z: number;
  hp: number;
  isBoss?: boolean;
  isFlanker?: boolean;
}

interface ContractDef {
  title: string;
  location: string;
  briefing: string;
  payout: number;
  weirdnessGain: number;
  ratingTag: string;
  parkX: number;
  parkZ: number;
  arenaX: number;
  arenaZ: number;
  cover: CoverDef[];
  enemies: EnemySpawnDef[];
}

const CONTRACTS: ContractDef[] = [
  {
    title: 'Alleyway Snitch',
    location: '5th & Mercer',
    briefing: '"He sold your plate to the Syndicate. Park by the crimson beacon and finish it."',
    payout: 150,
    weirdnessGain: 2,
    ratingTag: 'NO WITNESSES',
    parkX: 0,
    parkZ: 28,
    arenaX: 0,
    arenaZ: 48,
    cover: [
      { x: -4.2, z: 42.5, w: 2.4, h: 1.25, d: 1.3, kind: 'crate' },
      { x: 4.5, z: 44.5, w: 2.8, h: 1.35, d: 1.5, kind: 'dumpster' },
      { x: -2.0, z: 51.5, w: 2.5, h: 1.25, d: 1.25, kind: 'crate' },
      { x: 5.2, z: 53.0, w: 2.2, h: 1.2, d: 1.2, kind: 'crate' },
    ],
    enemies: [
      { x: -3.8, z: 46.5, hp: 70 },
      { x: 3.8, z: 47.2, hp: 70 },
      { x: 0.2, z: 52.2, hp: 80 },
      { x: 6.2, z: 49.5, hp: 65, isFlanker: true },
    ],
  },
  {
    title: 'Neon Corner Ambush',
    location: 'Velvet Crossroads',
    briefing: '"Five shooters waiting in the rain. Use the dumpsters—don\'t drop your stars."',
    payout: 250,
    weirdnessGain: 2,
    ratingTag: 'CLEAN HIT',
    parkX: 30,
    parkZ: 48,
    arenaX: 48,
    arenaZ: 48,
    cover: [
      { x: 41.5, z: 44.2, w: 1.4, h: 1.25, d: 2.4, kind: 'crate' },
      { x: 42.5, z: 52.0, w: 1.5, h: 1.35, d: 2.8, kind: 'dumpster' },
      { x: 48.0, z: 46.5, w: 2.0, h: 1.25, d: 1.4, kind: 'crate' },
      { x: 52.5, z: 43.2, w: 2.6, h: 1.35, d: 1.5, kind: 'dumpster' },
      { x: 53.0, z: 52.8, w: 2.2, h: 1.25, d: 1.4, kind: 'crate' },
      { x: 55.2, z: 48.0, w: 1.4, h: 1.25, d: 2.5, kind: 'crate' },
    ],
    enemies: [
      { x: 45.2, z: 43.5, hp: 75 },
      { x: 45.8, z: 53.2, hp: 75 },
      { x: 50.8, z: 45.0, hp: 80, isFlanker: true },
      { x: 51.5, z: 51.4, hp: 80 },
      { x: 54.0, z: 48.0, hp: 90, isFlanker: true },
    ],
  },
  {
    title: 'Syndicate Captain',
    location: 'Midnight Plaza',
    briefing: '"The Captain himself. Four guards and a steel vest. Ends tonight."',
    payout: 500,
    weirdnessGain: 3,
    ratingTag: '5★ HITMAN',
    parkX: -30,
    parkZ: 0,
    arenaX: -48,
    arenaZ: 0,
    cover: [
      { x: -41.5, z: -3.8, w: 1.4, h: 1.25, d: 2.6, kind: 'crate' },
      { x: -41.5, z: 4.0, w: 1.5, h: 1.35, d: 2.8, kind: 'dumpster' },
      { x: -47.5, z: -5.2, w: 2.4, h: 1.25, d: 1.4, kind: 'crate' },
      { x: -47.5, z: 5.2, w: 2.4, h: 1.25, d: 1.4, kind: 'crate' },
      { x: -53.2, z: -2.8, w: 1.5, h: 1.35, d: 2.8, kind: 'dumpster' },
      { x: -53.2, z: 2.8, w: 1.5, h: 1.35, d: 2.8, kind: 'dumpster' },
    ],
    enemies: [
      { x: -45.5, z: -5.8, hp: 85 },
      { x: -45.5, z: 5.8, hp: 85 },
      { x: -51.5, z: -5.2, hp: 90, isFlanker: true },
      { x: -51.5, z: 5.2, hp: 90, isFlanker: true },
      { x: -52.0, z: 0.0, hp: 260, isBoss: true },
    ],
  },
];

interface Mobster {
  group: THREE.Group;
  muzzleGlint: THREE.Mesh;
  muzzleWorld: THREE.Vector3;
  hpBarFill?: THREE.Mesh;
  hpBarGroup?: THREE.Group;
  x: number;
  z: number;
  hp: number;
  maxHp: number;
  alive: boolean;
  isBoss: boolean;
  isFlanker: boolean;
  strafeDir: number;
  strafeTimer: number;
  fireCooldown: number;
  telegraphTimer: number;
  deathTilt: number;
  flashTimer: number;
  bodyMat: THREE.MeshStandardMaterial;
}

interface Tracer {
  mesh: THREE.Mesh;
  life: number;
  maxLife: number;
  mat: THREE.MeshBasicMaterial;
}

interface CashPickup {
  mesh: THREE.Mesh;
  x: number;
  z: number;
  value: number;
  collected: boolean;
  phase: number;
}

export interface Act2Dependencies {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  canvas: HTMLCanvasElement;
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

function createCrimsonBeamMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(0xff2e44) },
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
        float fresnel = pow(max(abs(dot(vNormalView, vViewDir)), 0.001), 1.8);
        float verticalFade = pow(max(1.0 - vUv.y, 0.001), 2.1);
        float pulse = 0.72 + 0.28 * sin(uTime * 4.2 + vUv.y * 6.0);
        float alpha = clamp(fresnel * verticalFade * pulse * 0.24, 0.0, 1.0);
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });
}

function rayIntersectsAABB(
  ox: number,
  oy: number,
  oz: number,
  dx: number,
  dy: number,
  dz: number,
  box: BuildingAABB,
  maxDist: number
): number | null {
  const invX = Math.abs(dx) > 1e-6 ? 1 / dx : 1e9;
  const invY = Math.abs(dy) > 1e-6 ? 1 / dy : 1e9;
  const invZ = Math.abs(dz) > 1e-6 ? 1 / dz : 1e9;

  const t1x = (box.minX - ox) * invX;
  const t2x = (box.maxX - ox) * invX;
  const t1y = (0 - oy) * invY;
  const t2y = (box.height - oy) * invY;
  const t1z = (box.minZ - oz) * invZ;
  const t2z = (box.maxZ - oz) * invZ;

  const tmin = Math.max(Math.min(t1x, t2x), Math.min(t1y, t2y), Math.min(t1z, t2z));
  const tmax = Math.min(Math.max(t1x, t2x), Math.max(t1y, t2y), Math.max(t1z, t2z));
  if (tmax >= 0 && tmin <= tmax && tmin <= maxDist) {
    return tmin >= 0 ? tmin : 0;
  }
  return null;
}

export class Act2Hitman implements ActController {
  readonly id = 'ACT2_HITMAN' as const;

  private readonly deps: Act2Dependencies;
  private readonly worldGroup = new THREE.Group();
  private readonly arenaGroup = new THREE.Group();
  private readonly tracerGroup = new THREE.Group();
  private readonly pickupGroup = new THREE.Group();

  // Crimson contract beacon
  private readonly beaconGroup = new THREE.Group();
  private readonly beaconBeamMat: THREE.ShaderMaterial;
  private readonly beaconOuterRing: THREE.Mesh;
  private readonly beaconOuterMat: THREE.MeshBasicMaterial;
  private readonly beaconInnerRing: THREE.Mesh;
  private readonly beaconInnerMat: THREE.MeshBasicMaterial;
  private readonly beaconLight: THREE.PointLight;

  // First-person Tommy Gun viewmodel
  private readonly weaponRoot = new THREE.Group();
  private readonly muzzleFlashMesh: THREE.Mesh;
  private readonly muzzleLight: THREE.PointLight;
  private readonly muzzleTipAnchor = new THREE.Object3D();

  // Active state
  private phase: Act2Phase = 'DRIVING';
  private contractIndex = 0;
  private contractCleared = false;
  private enemies: Mobster[] = [];
  private coverAABBs: BuildingAABB[] = [];
  private allSolidAABBs: BuildingAABB[] = [];
  private tracers: Tracer[] = [];
  private cashPickups: CashPickup[] = [];
  private barrels: Array<{ mesh: THREE.Mesh; x: number; z: number; exploded: boolean }> = [];
  private hitstopTimer = 0;

  // Player FPS state
  private playerX = 0;
  private playerZ = 0;
  private playerYaw = 0;
  private playerPitch = 0;
  private hp = 100;
  private readonly maxHp = 100;
  private ammo = 24;
  private readonly maxAmmo = 24;
  private fireCooldown = 0;
  private reloadTimer = 0;
  private bobPhase = 0;
  private swayX = 0;
  private swayY = 0;
  private recoilKick = 0;
  private recoilPitch = 0;
  private muzzleFlashTimer = 0;
  private fpsShakeTrauma = 0;
  private animTime = 0;
  private smokeTimer = 0;
  private lightUpdateTimer = 0;
  private ratingPenaltyCooldown = 0;
  private completeDelayTimer = -1;
  private readonly nearestLamps: Array<{ anchor: StreetlightAnchor; distSq: number }> = [];

  private readonly tmpOrigin = new THREE.Vector3();
  private readonly tmpDir = new THREE.Vector3();
  private readonly tmpEnd = new THREE.Vector3();

  private readonly onKeyEBound = () => this.handleInteract();
  private readonly onKeyFBound = () => this.startReload();
  private readonly onCanvasMouseDownBound = (e: MouseEvent) => this.handleCanvasMouseDown(e);
  private unbindE: (() => void) | null = null;
  private unbindF: (() => void) | null = null;

  constructor(deps: Act2Dependencies) {
    this.deps = deps;

    this.worldGroup.visible = false;
    this.worldGroup.add(this.arenaGroup);
    this.worldGroup.add(this.tracerGroup);
    this.worldGroup.add(this.pickupGroup);

    // Crimson contract zone beacon
    this.beaconBeamMat = createCrimsonBeamMaterial();
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.65, 1.5, 18, 24, 1, true),
      this.beaconBeamMat
    );
    beam.position.y = 9;
    this.beaconGroup.add(beam);

    this.beaconOuterMat = new THREE.MeshBasicMaterial({
      color: 0xff2e44,
      transparent: true,
      opacity: 0.62,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.beaconOuterRing = new THREE.Mesh(
      new THREE.RingGeometry(4.1, 4.55, 40),
      this.beaconOuterMat
    );
    this.beaconOuterRing.rotation.x = -Math.PI / 2;
    this.beaconOuterRing.position.y = 0.08;
    this.beaconGroup.add(this.beaconOuterRing);

    this.beaconInnerMat = new THREE.MeshBasicMaterial({
      color: 0xff6b7a,
      transparent: true,
      opacity: 0.32,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.beaconInnerRing = new THREE.Mesh(
      new THREE.RingGeometry(2.9, 3.08, 40),
      this.beaconInnerMat
    );
    this.beaconInnerRing.rotation.x = -Math.PI / 2;
    this.beaconInnerRing.position.y = 0.085;
    this.beaconGroup.add(this.beaconInnerRing);

    this.beaconLight = new THREE.PointLight(0xff2e44, 14, 20, 1.7);
    this.beaconLight.position.y = 2.6;
    this.beaconGroup.add(this.beaconLight);

    this.worldGroup.add(this.beaconGroup);
    this.deps.scene.add(this.worldGroup);

    // Build stylized first-person Tommy Gun viewmodel attached to camera
    const { muzzleFlash, muzzleLight } = this.buildTommyGunViewmodel();
    this.muzzleFlashMesh = muzzleFlash;
    this.muzzleLight = muzzleLight;
    this.weaponRoot.visible = false;
    this.deps.camera.add(this.weaponRoot);
  }

  private buildTommyGunViewmodel(): {
    muzzleFlash: THREE.Mesh;
    muzzleLight: THREE.PointLight;
  } {
    const steelMat = new THREE.MeshStandardMaterial({
      color: 0x262c38,
      roughness: 0.32,
      metalness: 0.82,
    });
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x161922,
      roughness: 0.45,
      metalness: 0.72,
    });
    const walnutMat = new THREE.MeshStandardMaterial({
      color: 0x5c341d,
      roughness: 0.62,
      metalness: 0.08,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xd4a44a,
      roughness: 0.35,
      metalness: 0.8,
    });

    // Receiver body
    const receiver = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.095, 0.42), steelMat);
    receiver.position.set(0, 0, -0.1);
    this.weaponRoot.add(receiver);

    // Finned barrel
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.46, 10), darkMetalMat);
    barrel.rotation.x = Math.PI / 2;
    barrel.position.set(0, 0.012, -0.5);
    this.weaponRoot.add(barrel);

    // Cooling fins collar
    for (let i = 0; i < 6; i++) {
      const fin = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.012, 10), steelMat);
      fin.rotation.x = Math.PI / 2;
      fin.position.set(0, 0.012, -0.34 - i * 0.026);
      this.weaponRoot.add(fin);
    }

    // Muzzle compensator
    const comp = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.075, 10), steelMat);
    comp.rotation.x = Math.PI / 2;
    comp.position.set(0, 0.012, -0.74);
    this.weaponRoot.add(comp);

    // Classic Chicago drum magazine
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.072, 16), darkMetalMat);
    drum.rotation.x = Math.PI / 2;
    drum.position.set(0, -0.11, -0.2);
    this.weaponRoot.add(drum);

    const drumCenter = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.078, 12), brassMat);
    drumCenter.rotation.x = Math.PI / 2;
    drumCenter.position.set(0, -0.11, -0.2);
    this.weaponRoot.add(drumCenter);

    // Walnut stock & vertical foregrip
    const stock = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.11, 0.28), walnutMat);
    stock.position.set(0, -0.04, 0.2);
    stock.rotation.x = -0.14;
    this.weaponRoot.add(stock);

    const foregrip = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.135, 0.055), walnutMat);
    foregrip.position.set(0, -0.095, -0.46);
    foregrip.rotation.x = 0.2;
    this.weaponRoot.add(foregrip);

    // Front iron sight & rear notch
    const frontSight = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.036, 0.018), brassMat);
    frontSight.position.set(0, 0.052, -0.71);
    this.weaponRoot.add(frontSight);

    const rearSight = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.025, 0.022), steelMat);
    rearSight.position.set(0, 0.058, 0.06);
    this.weaponRoot.add(rearSight);

    // Muzzle flash star + warm PointLight
    const flashGeo = new THREE.OctahedronGeometry(0.14, 0);
    const flashMat = new THREE.MeshBasicMaterial({
      color: 0xffd26a,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const muzzleFlash = new THREE.Mesh(flashGeo, flashMat);
    muzzleFlash.scale.set(0.95, 0.95, 2.2);
    muzzleFlash.position.set(0, 0.012, -0.82);
    muzzleFlash.visible = false;
    this.weaponRoot.add(muzzleFlash);

    const muzzleLight = new THREE.PointLight(0xffb84d, 0, 8.5, 2.0);
    muzzleLight.position.set(0, 0.04, -0.9);
    this.weaponRoot.add(muzzleLight);

    this.muzzleTipAnchor.position.set(0, 0.012, -0.8);
    this.weaponRoot.add(this.muzzleTipAnchor);

    this.weaponRoot.position.set(0.28, -0.26, -0.46);
    return { muzzleFlash, muzzleLight };
  }

  enter(): void {
    this.worldGroup.visible = true;
    this.unbindE = this.deps.input.onKeyPress('KeyE', this.onKeyEBound);
    this.unbindF = this.deps.input.onKeyPress('KeyF', this.onKeyFBound);
    this.deps.canvas.addEventListener('mousedown', this.onCanvasMouseDownBound);
    this.reset();
    this.deps.hud.showDialogue(
      'Act II · The Setup',
      CONTRACTS[0].briefing
    );
    this.deps.hud.showToast('Drive to the crimson contract beacon', 'warn');
  }

  exit(): void {
    this.worldGroup.visible = false;
    this.weaponRoot.visible = false;
    this.deps.input.exitPointerLock();
    this.deps.audio.updateVehicleAudio(0, 0, 0, false);
    this.deps.audio.updateShootoutTension(false, 0);
    this.unbindE?.();
    this.unbindF?.();
    this.unbindE = null;
    this.unbindF = null;
    this.deps.canvas.removeEventListener('mousedown', this.onCanvasMouseDownBound);
    this.clearDynamicEntities();
  }

  reset(): void {
    this.clearDynamicEntities();
    this.contractIndex = 0;
    this.contractCleared = false;
    this.phase = 'DRIVING';
    this.hp = this.maxHp;
    this.ammo = this.maxAmmo;
    this.fireCooldown = 0;
    this.reloadTimer = 0;
    this.muzzleFlashTimer = 0;
    this.recoilKick = 0;
    this.recoilPitch = 0;
    this.fpsShakeTrauma = 0;
    this.completeDelayTimer = -1;
    this.ratingPenaltyCooldown = 0;

    this.deps.input.exitPointerLock();
    this.weaponRoot.visible = false;
    this.deps.camera.fov = 56;
    this.deps.camera.updateProjectionMatrix();
    this.deps.particles.clear();
    this.deps.taxi.reset(0, 0, 0);
    this.deps.taxi.setOccupied(false);
    this.deps.cameraRig.snapBehind(this.deps.taxi.root.position, this.deps.taxi.heading);
    this.deps.hud.setFlatlinedVisible(false);

    this.setupContract(0);
    this.updateStreetlightPool();
  }

  getSnapshot(): Act2Snapshot {
    const contract = CONTRACTS[Math.min(this.contractIndex, CONTRACTS.length - 1)];
    const taxiPos = this.deps.taxi.root.position;
    const isDriving = this.phase === 'DRIVING';

    const targetX = isDriving
      ? contract.parkX
      : this.contractCleared
        ? taxiPos.x
        : contract.arenaX;
    const targetZ = isDriving
      ? contract.parkZ
      : this.contractCleared
        ? taxiPos.z
        : contract.arenaZ;

    const refX = isDriving ? taxiPos.x : this.playerX;
    const refZ = isDriving ? taxiPos.z : this.playerZ;
    const distance = Math.hypot(refX - targetX, refZ - targetZ);

    const canExit =
      isDriving &&
      Math.hypot(taxiPos.x - contract.parkX, taxiPos.z - contract.parkZ) <= 9.5 &&
      this.deps.taxi.getSpeedMs() < 12.5;

    const canEnter =
      this.phase === 'ON_FOOT' &&
      this.contractCleared &&
      Math.hypot(this.playerX - taxiPos.x, this.playerZ - taxiPos.z) <= 6.2;

    const promptText = canExit
      ? 'PRESS [E] TO EXIT CAB'
      : canEnter
        ? 'PRESS [E] TO RETURN TO CAB'
        : '';

    let targetsRemaining = 0;
    for (const e of this.enemies) {
      if (e.alive) targetsRemaining++;
    }

    return {
      phase: this.phase,
      contractIndex: this.contractIndex,
      totalContracts: CONTRACTS.length,
      contractTitle: contract.title,
      contractLocation: contract.location,
      targetX,
      targetZ,
      distance,
      hp: Math.ceil(this.hp),
      maxHp: this.maxHp,
      ammo: this.ammo,
      maxAmmo: this.maxAmmo,
      isReloading: this.reloadTimer > 0,
      targetsRemaining,
      contractCleared: this.contractCleared,
      canToggleCab: canExit || canEnter,
      promptText,
      speedKmh: this.deps.taxi.getSpeedKmh(),
      driftIntensity: this.deps.taxi.driftIntensity,
      taxiHeading: this.deps.taxi.heading,
      taxiX: taxiPos.x,
      taxiZ: taxiPos.z,
      boostCharge: this.deps.taxi.boostCharge,
      isBoosting: this.deps.taxi.isBoosting,
      overdriveRemaining: this.deps.gameState.overdriveRemaining,
    };
  }

  private clearDynamicEntities(): void {
    this.arenaGroup.clear();
    this.tracerGroup.clear();
    this.pickupGroup.clear();
    this.enemies.length = 0;
    this.coverAABBs.length = 0;
    this.tracers.length = 0;
    this.cashPickups.length = 0;
    this.barrels.length = 0;
    this.rebuildSolidAABBs();
  }

  private rebuildSolidAABBs(): void {
    this.allSolidAABBs = [...this.deps.city.aabbs, ...this.coverAABBs];
  }

  private setupContract(index: number): void {
    this.clearDynamicEntities();
    this.contractIndex = index;
    this.contractCleared = false;
    const contract = CONTRACTS[index];

    this.beaconGroup.position.set(contract.parkX, 0, contract.parkZ);
    this.beaconGroup.visible = true;

    // Build low cover props (dumpsters & crates)
    const crateMat = new THREE.MeshStandardMaterial({
      color: 0x5d4129,
      roughness: 0.78,
      metalness: 0.08,
    });
    const crateTrimMat = new THREE.MeshStandardMaterial({
      color: 0x3b2818,
      roughness: 0.82,
      metalness: 0.1,
    });
    const dumpsterMat = new THREE.MeshStandardMaterial({
      color: 0x26413c,
      roughness: 0.56,
      metalness: 0.45,
    });
    const dumpsterLidMat = new THREE.MeshStandardMaterial({
      color: 0x161920,
      roughness: 0.7,
      metalness: 0.25,
    });

    for (const c of contract.cover) {
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(c.w, c.h, c.d),
        c.kind === 'dumpster' ? dumpsterMat : crateMat
      );
      box.position.set(c.x, c.h * 0.5, c.z);
      box.castShadow = true;
      box.receiveShadow = true;
      this.arenaGroup.add(box);

      const cap = new THREE.Mesh(
        new THREE.BoxGeometry(c.w + 0.1, 0.12, c.d + 0.1),
        c.kind === 'dumpster' ? dumpsterLidMat : crateTrimMat
      );
      cap.position.set(c.x, c.h + 0.04, c.z);
      this.arenaGroup.add(cap);

      this.coverAABBs.push({
        minX: c.x - c.w * 0.5,
        maxX: c.x + c.w * 0.5,
        minZ: c.z - c.d * 0.5,
        maxZ: c.z + c.d * 0.5,
        height: c.h,
      });
    }
    this.rebuildSolidAABBs();

    // Spawn noir mobster silhouettes
    for (const def of contract.enemies) {
      this.spawnMobster(def);
    }

    // Spawn 3 exploding red hazard barrels around the arena
    const barrelGeo = new THREE.CylinderGeometry(0.46, 0.48, 1.15, 12);
    const barrelMat = new THREE.MeshStandardMaterial({
      color: 0xcc2228,
      emissive: new THREE.Color(0x5a0808),
      emissiveIntensity: 0.45,
      roughness: 0.42,
      metalness: 0.35,
    });
    const bandGeo = new THREE.CylinderGeometry(0.49, 0.49, 0.16, 12);
    const bandMat = new THREE.MeshBasicMaterial({ color: 0xffd24a });
    const bOffsets: Array<[number, number]> = [
      [contract.arenaX - 3.2, contract.arenaZ - 1.5],
      [contract.arenaX + 3.2, contract.arenaZ - 0.8],
      [contract.arenaX + 0.5, contract.arenaZ + 2.8],
    ];
    for (const [bx, bz] of bOffsets) {
      const b = new THREE.Mesh(barrelGeo, barrelMat);
      b.position.set(bx, 0.58, bz);
      b.castShadow = true;
      const band = new THREE.Mesh(bandGeo, bandMat);
      band.position.y = 0.08;
      b.add(band);
      this.arenaGroup.add(b);
      this.barrels.push({ mesh: b, x: bx, z: bz, exploded: false });
    }
  }

  private spawnMobster(def: EnemySpawnDef): void {
    const group = new THREE.Group();
    const scale = def.isBoss ? 1.24 : 1.0;

    const coatMat = new THREE.MeshStandardMaterial({
      color: def.isBoss ? 0x3b1520 : 0x181c26,
      roughness: 0.62,
      metalness: 0.18,
    });
    const rimMat = new THREE.MeshStandardMaterial({
      color: def.isBoss ? 0x6b2835 : 0x2a3142,
      emissive: new THREE.Color(def.isBoss ? 0x3a0c16 : 0x0b101b),
      emissiveIntensity: 0.45,
      roughness: 0.55,
    });
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0xff2e44 });
    const gunMat = new THREE.MeshStandardMaterial({
      color: 0x1c2028,
      roughness: 0.35,
      metalness: 0.8,
    });

    const coat = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.44, 1.38, 10),
      coatMat
    );
    coat.position.y = 0.69;
    coat.castShadow = true;
    group.add(coat);

    const shoulders = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.24, 0.34), rimMat);
    shoulders.position.y = 1.28;
    shoulders.castShadow = true;
    group.add(shoulders);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 10), coatMat);
    head.position.y = 1.56;
    group.add(head);

    // Glowing crimson eyes so mobsters pop in midnight rain
    const eyeGeo = new THREE.SphereGeometry(0.036, 6, 6);
    const eyeL = new THREE.Mesh(eyeGeo, eyeMat);
    eyeL.position.set(0.075, 1.58, 0.17);
    group.add(eyeL);
    const eyeR = new THREE.Mesh(eyeGeo, eyeMat);
    eyeR.position.set(-0.075, 1.58, 0.17);
    group.add(eyeR);

    // Fedora
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.045, 12), rimMat);
    brim.position.y = 1.69;
    group.add(brim);

    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.18, 10), coatMat);
    crown.position.y = 1.79;
    group.add(crown);

    // Submachine gun silhouette + telegraph muzzle glint
    const gun = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.11, 0.68), gunMat);
    gun.position.set(-0.34, 1.18, 0.34);
    group.add(gun);

    const muzzleGlint = new THREE.Mesh(
      new THREE.SphereGeometry(0.12, 8, 8),
      new THREE.MeshBasicMaterial({
        color: 0xffaa33,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
      })
    );
    muzzleGlint.position.set(-0.34, 1.18, 0.72);
    muzzleGlint.visible = false;
    group.add(muzzleGlint);

    // Floating 3D HP bar above armored Boss Mobster
    let hpBarGroup: THREE.Group | undefined;
    let hpBarFill: THREE.Mesh | undefined;
    if (def.isBoss) {
      hpBarGroup = new THREE.Group();
      hpBarGroup.position.set(0, 2.25, 0);

      const bg = new THREE.Mesh(
        new THREE.PlaneGeometry(1.35, 0.16),
        new THREE.MeshBasicMaterial({ color: 0x0b0e16, side: THREE.DoubleSide })
      );
      hpBarGroup.add(bg);

      hpBarFill = new THREE.Mesh(
        new THREE.PlaneGeometry(1.26, 0.1),
        new THREE.MeshBasicMaterial({ color: 0xff2e44, side: THREE.DoubleSide })
      );
      hpBarFill.position.z = 0.01;
      hpBarGroup.add(hpBarFill);
      group.add(hpBarGroup);
    }

    group.scale.setScalar(scale);
    group.position.set(def.x, 0, def.z);
    this.arenaGroup.add(group);

    this.enemies.push({
      group,
      muzzleGlint,
      muzzleWorld: new THREE.Vector3(),
      hpBarFill,
      hpBarGroup,
      x: def.x,
      z: def.z,
      hp: def.hp,
      maxHp: def.hp,
      alive: true,
      isBoss: Boolean(def.isBoss),
      isFlanker: Boolean(def.isFlanker),
      strafeDir: Math.random() > 0.5 ? 1 : -1,
      strafeTimer: 1.0 + Math.random() * 1.5,
      fireCooldown: 0.9 + Math.random() * 1.1,
      telegraphTimer: 0,
      deathTilt: 0,
      flashTimer: 0,
      bodyMat: coatMat,
    });
  }

  private handleInteract(): void {
    if (this.deps.gameState.state !== 'ACT2_HITMAN' || this.phase === 'DEAD') return;
    const contract = CONTRACTS[this.contractIndex];
    const taxiPos = this.deps.taxi.root.position;

    if (this.phase === 'DRIVING') {
      const dist = Math.hypot(taxiPos.x - contract.parkX, taxiPos.z - contract.parkZ);
      if (dist <= 9.5 && this.deps.taxi.getSpeedMs() < 12.5) {
        this.exitCab();
      }
    } else if (this.phase === 'ON_FOOT' && this.contractCleared) {
      const dist = Math.hypot(this.playerX - taxiPos.x, this.playerZ - taxiPos.z);
      if (dist <= 6.2) {
        this.returnToCab();
      }
    }
  }

  private exitCab(): void {
    const contract = CONTRACTS[this.contractIndex];
    const taxi = this.deps.taxi;
    taxi.vx = 0;
    taxi.vz = 0;
    taxi.forwardSpeed = 0;
    taxi.lateralSpeed = 0;
    taxi.driftIntensity = 0;

    // Spawn player outside driver door (+left) and resolve clear of any wall/cover
    const lx = Math.cos(taxi.heading);
    const lz = -Math.sin(taxi.heading);
    this.playerX = taxi.root.position.x + lx * 2.5;
    this.playerZ = taxi.root.position.z + lz * 2.5;
    this.resolveCircleCollisions(0.55);

    // Face directly toward contract arena center
    const dx = contract.arenaX - this.playerX;
    const dz = contract.arenaZ - this.playerZ;
    this.playerYaw = Math.atan2(-dx, -dz);
    this.playerPitch = 0;
    this.deps.camera.rotation.order = 'YXZ';
    this.deps.camera.fov = 66;
    this.deps.camera.updateProjectionMatrix();

    this.phase = 'ON_FOOT';
    this.beaconGroup.visible = false;
    this.weaponRoot.visible = true;
    this.deps.input.consumeMouseDelta();
    this.deps.input.requestPointerLock(this.deps.canvas);
    this.deps.hud.showToast(`Eliminate all targets · Left Click Shoot · F Reload`, 'warn');
  }

  private returnToCab(): void {
    this.deps.input.exitPointerLock();
    this.weaponRoot.visible = false;
    this.phase = 'DRIVING';
    this.deps.camera.fov = 56;
    this.deps.camera.updateProjectionMatrix();
    this.deps.cameraRig.snapBehind(this.deps.taxi.root.position, this.deps.taxi.heading);

    // Advance contract or finish Act 2
    if (this.contractIndex + 1 >= CONTRACTS.length) {
      this.deps.hud.showToast('All contracts cleared — something watches from above...', 'gold');
      this.deps.gameState.triggerNextActTeaser();
      return;
    }

    this.setupContract(this.contractIndex + 1);
    const next = CONTRACTS[this.contractIndex];
    this.deps.hud.showDialogue(`Contract ${this.contractIndex + 1} · ${next.title}`, next.briefing);
    this.deps.hud.showToast(`Head to ${next.location} (crimson beacon)`, 'warn');
  }

  private handleCanvasMouseDown(e: MouseEvent): void {
    if (this.deps.gameState.state !== 'ACT2_HITMAN' || this.phase !== 'ON_FOOT') return;
    if (e.button !== 0) return;

    this.deps.audio.unlock();
    if (!this.deps.input.isPointerLocked()) {
      this.deps.input.requestPointerLock(this.deps.canvas);
    }
    this.tryFire();
  }

  private startReload(): void {
    if (this.deps.gameState.state !== 'ACT2_HITMAN' || this.phase !== 'ON_FOOT') return;
    if (this.reloadTimer > 0 || this.ammo >= this.maxAmmo) return;
    this.reloadTimer = 1.25;
    this.deps.audio.playReload();
    this.deps.hud.showToast('Reloading...', 'info');
  }

  private tryFire(): void {
    if (this.phase !== 'ON_FOOT' || this.reloadTimer > 0 || this.fireCooldown > 0) return;
    if (this.ammo <= 0) {
      this.startReload();
      return;
    }

    const overdrive = this.deps.gameState.overdriveRemaining > 0;
    if (!overdrive) this.ammo--;
    this.fireCooldown = overdrive ? 0.058 : 0.11;
    this.muzzleFlashTimer = 0.05;
    this.recoilKick = Math.min(0.12, this.recoilKick + (overdrive ? 0.048 : 0.072));
    this.recoilPitch += (overdrive ? 0.011 : 0.018) + (Math.random() - 0.5) * 0.004;
    this.fpsShakeTrauma = Math.min(0.7, this.fpsShakeTrauma + 0.25);
    this.deps.audio.playGunshot();

    // Brass shell ejection spark right off weapon receiver
    const rightX = Math.cos(this.playerYaw);
    const rightZ = -Math.sin(this.playerYaw);
    const tracerOriginTmp = this.muzzleTipAnchor.getWorldPosition(new THREE.Vector3());
    this.deps.particles.emitShellSpark(
      tracerOriginTmp.x - this.tmpDir.x * 0.2,
      tracerOriginTmp.y - 0.04,
      tracerOriginTmp.z - this.tmpDir.z * 0.2,
      rightX,
      rightZ
    );

    if (!overdrive && this.ammo === 0) {
      this.startReload();
    }

    // Center crosshair ray from camera
    this.tmpOrigin.copy(this.deps.camera.position);
    this.deps.camera.getWorldDirection(this.tmpDir);

    let maxDist = 90;
    for (const box of this.allSolidAABBs) {
      const hitT = rayIntersectsAABB(
        this.tmpOrigin.x,
        this.tmpOrigin.y,
        this.tmpOrigin.z,
        this.tmpDir.x,
        this.tmpDir.y,
        this.tmpDir.z,
        box,
        maxDist
      );
      if (hitT !== null && hitT < maxDist) {
        maxDist = hitT;
      }
    }

    // Test hit against living mobsters (cylinder + head sphere)
    let hitEnemy: Mobster | null = null;
    let bestEnemyT = maxDist;
    let isHeadshot = false;

    for (const e of this.enemies) {
      if (!e.alive) continue;
      const scale = e.isBoss ? 1.24 : 1.0;
      const radius = 0.52 * scale;
      const hMax = 1.92 * scale;

      const ox = this.tmpOrigin.x - e.x;
      const oz = this.tmpOrigin.z - e.z;
      const a = this.tmpDir.x * this.tmpDir.x + this.tmpDir.z * this.tmpDir.z;
      if (a < 1e-6) continue;
      const b = 2 * (ox * this.tmpDir.x + oz * this.tmpDir.z);
      const c = ox * ox + oz * oz - radius * radius;
      const disc = b * b - 4 * a * c;
      if (disc < 0) continue;

      const t = (-b - Math.sqrt(disc)) / (2 * a);
      if (t < 0 || t >= bestEnemyT) continue;
      const hitY = this.tmpOrigin.y + this.tmpDir.y * t;
      if (hitY >= 0 && hitY <= hMax) {
        bestEnemyT = t;
        hitEnemy = e;
        isHeadshot = hitY >= 1.38 * scale;
      }
    }

    // Check exploding red hazard barrels
    let hitBarrel: { mesh: THREE.Mesh; x: number; z: number; exploded: boolean } | null = null;
    for (const br of this.barrels) {
      if (br.exploded) continue;
      const ocX = this.tmpOrigin.x - br.x;
      const ocY = this.tmpOrigin.y - 0.6;
      const ocZ = this.tmpOrigin.z - br.z;
      const b = ocX * this.tmpDir.x + ocY * this.tmpDir.y + ocZ * this.tmpDir.z;
      const c = ocX * ocX + ocY * ocY + ocZ * ocZ - 0.72 * 0.72;
      const disc = b * b - c;
      if (disc >= 0) {
        const t = -b - Math.sqrt(disc);
        if (t >= 0 && t < bestEnemyT) {
          bestEnemyT = t;
          hitBarrel = br;
          hitEnemy = null;
        }
      }
    }

    const tracerStart = this.muzzleTipAnchor.getWorldPosition(new THREE.Vector3());
    if (hitBarrel) {
      this.tmpEnd.copy(this.tmpOrigin).addScaledVector(this.tmpDir, bestEnemyT);
      this.detonateBarrel(hitBarrel);
    } else if (hitEnemy) {
      this.tmpEnd.copy(this.tmpOrigin).addScaledVector(this.tmpDir, bestEnemyT);
      const damage = isHeadshot ? 58 : 30;
      this.damageMobster(hitEnemy, damage, this.tmpEnd, -this.tmpDir.x, -this.tmpDir.z, isHeadshot);
    } else {
      this.tmpEnd.copy(this.tmpOrigin).addScaledVector(this.tmpDir, maxDist);
      this.deps.cityChaos.hitPropByRay(
        this.tmpOrigin.x,
        this.tmpOrigin.y,
        this.tmpOrigin.z,
        this.tmpDir.x,
        this.tmpDir.y,
        this.tmpDir.z,
        maxDist
      );
      if (maxDist < 89.5) {
        this.deps.particles.emitCollisionSparks(
          this.tmpEnd.x,
          Math.max(0.15, this.tmpEnd.y - 0.55),
          this.tmpEnd.z,
          -this.tmpDir.x,
          -this.tmpDir.z
        );
      }
    }

    this.spawnTracer(tracerStart, this.tmpEnd, overdrive ? 0x35e6ff : 0xffe066, 0.085, overdrive ? 0.032 : 0.024);
  }

  private detonateBarrel(br: { mesh: THREE.Mesh; x: number; z: number; exploded: boolean }): void {
    br.exploded = true;
    br.mesh.visible = false;
    this.hitstopTimer = 0.062;
    this.fpsShakeTrauma = Math.min(1, this.fpsShakeTrauma + 0.72);
    this.deps.audio.playExplosion();
    this.deps.particles.emitPlasmaBurst(br.x, 0.9, br.z, 1.0, 0.52, 0.14, 34);
    this.deps.gameState.addComboScore('BOOM', 300, 'crimson');

    const hitPos = new THREE.Vector3(br.x, 1.0, br.z);
    for (const e of this.enemies) {
      if (!e.alive) continue;
      const dist = Math.hypot(e.x - br.x, e.z - br.z);
      if (dist < 7.8) {
        const nx = dist > 0.01 ? (br.x - e.x) / dist : 1;
        const nz = dist > 0.01 ? (br.z - e.z) / dist : 0;
        this.damageMobster(e, 120, hitPos, nx, nz, false);
      }
    }
  }

  private damageMobster(
    enemy: Mobster,
    damage: number,
    hitPos: THREE.Vector3,
    nx: number,
    nz: number,
    isHeadshot = false
  ): void {
    enemy.hp -= damage;
    enemy.flashTimer = 0.09;
    // Punchy knockback push along bullet travel
    enemy.x -= nx * 0.45;
    enemy.z -= nz * 0.45;
    enemy.group.position.set(enemy.x, 0, enemy.z);

    this.deps.particles.emitBloodBurst(hitPos.x, hitPos.y, hitPos.z, nx, nz);
    this.deps.audio.playHitMarker();

    if (enemy.hpBarFill) {
      const ratio = Math.max(0, enemy.hp / enemy.maxHp);
      enemy.hpBarFill.scale.x = Math.max(0.001, ratio);
      enemy.hpBarFill.position.x = -(1 - ratio) * 0.63;
    }

    const killed = enemy.hp <= 0;
    this.deps.hud.triggerHitMarker(killed);

    if (killed && enemy.alive) {
      enemy.alive = false;
      enemy.muzzleGlint.visible = false;
      if (enemy.hpBarGroup) enemy.hpBarGroup.visible = false;
      this.hitstopTimer = Math.max(this.hitstopTimer, 0.042);
      this.fpsShakeTrauma = Math.min(0.85, this.fpsShakeTrauma + 0.28);

      const label = enemy.isBoss ? 'OVERKILL' : isHeadshot ? 'HEADSHOT' : 'KILL';
      const pts = enemy.isBoss ? 500 : isHeadshot ? 300 : 200;
      this.deps.gameState.addComboScore(label, pts, enemy.isBoss ? 'crimson' : 'gold');
      this.deps.audio.playComboUp(this.deps.gameState.combo);

      // Drop bobbing cash pickup + chance for Repair/Ammo/Overdrive power-up
      this.spawnCashPickup(enemy.x, enemy.z, enemy.isBoss ? 120 : 35);
      if (Math.random() < 0.45 || enemy.isBoss) {
        this.deps.cityChaos.spawnPickup(enemy.x + 0.6, enemy.z + 0.4);
      }

      const remaining = this.enemies.filter((m) => m.alive).length;
      if (remaining === 0) {
        this.onContractCleared();
      }
    }
  }

  private onContractCleared(): void {
    this.contractCleared = true;
    const contract = CONTRACTS[this.contractIndex];

    this.deps.gameState.addCash(contract.payout);
    this.deps.gameState.contractsCompleted = this.contractIndex + 1;
    this.deps.gameState.incrementWeirdness(contract.weirdnessGain);
    this.deps.gameState.ratingTag = contract.ratingTag;
    this.hp = Math.min(this.maxHp, this.hp + 35);
    this.deps.audio.playDropoff();

    this.deps.hud.flashRating('boost');
    this.deps.hud.showToast(
      `Contract clear · +$${contract.payout} · ${contract.ratingTag} · Return to cab [E]`,
      'gold'
    );
  }

  private spawnCashPickup(x: number, z: number, value: number): void {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.14, 0.24),
      new THREE.MeshStandardMaterial({
        color: 0x56f28d,
        emissive: new THREE.Color(0x22c55e),
        emissiveIntensity: 1.5,
        roughness: 0.3,
      })
    );
    mesh.position.set(x, 0.45, z);
    this.pickupGroup.add(mesh);
    this.cashPickups.push({ mesh, x, z, value, collected: false, phase: Math.random() * Math.PI * 2 });
  }

  private spawnTracer(
    start: THREE.Vector3,
    end: THREE.Vector3,
    hexColor: number,
    maxLife: number,
    radius: number
  ): void {
    const dir = new THREE.Vector3().subVectors(end, start);
    const len = dir.length();
    if (len < 0.1) return;

    const mat = new THREE.MeshBasicMaterial({
      color: hexColor,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const geo = new THREE.CylinderGeometry(radius, radius, len, 5, 1, true);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(start).addScaledVector(dir, 0.5);
    mesh.quaternion.setFromUnitVectors(THREE.Object3D.DEFAULT_UP, dir.normalize());
    this.tracerGroup.add(mesh);

    this.tracers.push({ mesh, life: 0, maxLife, mat });
  }

  update(rawDt: number): void {
    this.animTime += rawDt;
    this.deps.gameState.tickCombo(rawDt);
    this.beaconBeamMat.uniforms.uTime.value = this.animTime;

    if (this.hitstopTimer > 0) {
      this.hitstopTimer -= rawDt;
      this.deps.hud.updateAct2(this.getSnapshot());
      return;
    }
    const dt = rawDt;

    const pulse = Math.sin(this.animTime * 3.8);
    this.beaconOuterRing.scale.setScalar(0.95 + pulse * 0.06);
    this.beaconOuterMat.opacity = 0.48 + pulse * 0.16;
    this.beaconInnerRing.scale.setScalar(0.93 + Math.sin(this.animTime * 3.8 + 1.2) * 0.07);

    this.updateTracers(dt);
    this.updateCashPickups(dt);

    if (this.phase === 'DRIVING') {
      this.updateDrivingPhase(dt);
    } else if (this.phase === 'ON_FOOT') {
      this.updateOnFootPhase(dt);
    } else {
      this.deps.audio.updateVehicleAudio(0, 0, 0, false);
      this.deps.audio.updateShootoutTension(false, dt);
    }

    if (this.completeDelayTimer > 0) {
      this.completeDelayTimer -= dt;
      if (this.completeDelayTimer <= 0) {
        this.deps.gameState.triggerNextActTeaser();
      }
    }

    this.deps.hud.updateAct2(this.getSnapshot());
  }

  private updateDrivingPhase(dt: number): void {
    const { input, taxi, cityChaos, particles, audio, cameraRig, hud, gameState } = this.deps;
    audio.updateShootoutTension(false, dt);

    const driveInput = input.getDriveInput();
    const res = taxi.update(dt, driveInput, this.allSolidAABBs);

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
    const c = CONTRACTS[this.contractIndex];
    cityChaos.updateNavChevron(taxi.root.position, c.parkX, c.parkZ, 0xff2e44, this.animTime, true);

    if (this.ratingPenaltyCooldown > 0) {
      this.ratingPenaltyCooldown -= dt;
    }

    for (const col of res.collisions) {
      particles.emitCollisionSparks(col.point.x, 0.2, col.point.z, col.normal.x, col.normal.z);
      audio.playCollision(col.impactSpeed);
      cameraRig.addShake(Math.min(1, col.impactSpeed / 18));
      if (col.impactSpeed > 6.8 && this.ratingPenaltyCooldown <= 0) {
        const applied = gameState.adjustRating(-0.15);
        this.ratingPenaltyCooldown = 1.0;
        if (applied < 0) {
          hud.flashRating('hurt');
        }
      }
    }

    if (res.driftIntensity > 0.16 && res.speedMs > 4.0) {
      this.smokeTimer += dt;
      while (this.smokeTimer >= 0.028) {
        this.smokeTimer -= 0.028;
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

    this.lightUpdateTimer -= dt;
    if (this.lightUpdateTimer <= 0) {
      this.lightUpdateTimer = 0.12;
      this.updateStreetlightPool();
    }

    const spec = taxi.getVehicleSpec();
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
  }

  private updateOnFootPhase(dt: number): void {
    const { input, camera, audio, cityChaos, gameState, hud } = this.deps;
    audio.updateVehicleAudio(0, 0, 0, false);
    audio.updateShootoutTension(!this.contractCleared, dt);
    cityChaos.updateNavChevron(this.deps.taxi.root.position, 0, 0, 0xff2e44, this.animTime, false);
    cityChaos.updateOnFoot(dt, this.playerX, this.playerZ, (kind: PowerupKind) => {
      if (kind === 'REPAIR') {
        this.hp = Math.min(this.maxHp, this.hp + 35);
        hud.showToast('REPAIR +35 HP', 'gold');
      } else if (kind === 'AMMO') {
        this.ammo = this.maxAmmo;
        this.reloadTimer = 0;
        hud.showToast('AMMO REFILLED!', 'gold');
      } else {
        gameState.overdriveRemaining = 7.0;
        hud.showToast('OVERDRIVE! 2x FIRE RATE', 'info');
      }
    });

    // Mouse look
    const { dx, dy } = input.consumeMouseDelta();
    const sens = 0.0022;
    this.playerYaw -= dx * sens;
    this.playerPitch = Math.max(-0.85, Math.min(0.85, this.playerPitch - dy * sens));

    // Movement relative to yaw (forward = -sin(yaw), -cos(yaw))
    const moveF = (input.isKeyDown('KeyW') || input.isKeyDown('ArrowUp') ? 1 : 0) -
      (input.isKeyDown('KeyS') || input.isKeyDown('ArrowDown') ? 1 : 0);
    const moveR = (input.isKeyDown('KeyD') || input.isKeyDown('ArrowRight') ? 1 : 0) -
      (input.isKeyDown('KeyA') || input.isKeyDown('ArrowLeft') ? 1 : 0);
    const sprinting = input.isKeyDown('ShiftLeft') || input.isKeyDown('ShiftRight');
    const speed = sprinting ? 9.2 : 5.6;

    let mvx = -Math.sin(this.playerYaw) * moveF + Math.cos(this.playerYaw) * moveR;
    let mvz = -Math.cos(this.playerYaw) * moveF - Math.sin(this.playerYaw) * moveR;
    const mvLen = Math.hypot(mvx, mvz);
    if (mvLen > 1e-4) {
      mvx = (mvx / mvLen) * speed;
      mvz = (mvz / mvLen) * speed;
      this.bobPhase += dt * (sprinting ? 13 : 8.5);
    }

    this.playerX += mvx * dt;
    this.playerZ += mvz * dt;
    this.resolveCircleCollisions(0.55);

    // Update timers
    if (this.fireCooldown > 0) this.fireCooldown -= dt;
    if (this.reloadTimer > 0) {
      this.reloadTimer -= dt;
      if (this.reloadTimer <= 0) {
        this.ammo = this.maxAmmo;
      }
    }
    if (input.isMouseButtonDown(0)) {
      this.tryFire();
    }

    // Muzzle flash decay
    if (this.muzzleFlashTimer > 0) {
      this.muzzleFlashTimer -= dt;
      this.muzzleFlashMesh.visible = true;
      this.muzzleFlashMesh.rotation.z = Math.random() * Math.PI;
      this.muzzleLight.intensity = 9.0;
    } else {
      this.muzzleFlashMesh.visible = false;
      this.muzzleLight.intensity = 0;
    }

    // Smooth recoil & viewmodel bob/sway
    this.recoilKick *= Math.exp(-16 * dt);
    this.recoilPitch *= Math.exp(-12 * dt);
    this.swayX += (-dx * 0.0005 - this.swayX) * (1 - Math.exp(-12 * dt));
    this.swayY += (dy * 0.0004 - this.swayY) * (1 - Math.exp(-12 * dt));

    const bobX = mvLen > 1e-4 ? Math.cos(this.bobPhase * 0.5) * 0.012 : 0;
    const bobY = mvLen > 1e-4 ? Math.abs(Math.sin(this.bobPhase)) * 0.018 : 0;
    const reloadTilt = this.reloadTimer > 0 ? Math.sin((1 - this.reloadTimer / 1.25) * Math.PI) : 0;

    this.weaponRoot.position.set(
      0.28 + bobX + this.swayX,
      -0.26 - bobY + this.swayY - reloadTilt * 0.14,
      -0.46 + this.recoilKick
    );
    this.weaponRoot.rotation.set(
      this.recoilKick * 1.4 - reloadTilt * 0.65,
      this.swayX * 2.0,
      reloadTilt * 0.35
    );

    // Camera transform + micro screen-shake
    let shakeX = 0;
    let shakeY = 0;
    if (this.fpsShakeTrauma > 0.001) {
      const m = this.fpsShakeTrauma * this.fpsShakeTrauma * 0.12;
      shakeX = (Math.random() * 2 - 1) * m;
      shakeY = (Math.random() * 2 - 1) * m;
      this.fpsShakeTrauma = Math.max(0, this.fpsShakeTrauma - dt * 3.8);
    }

    camera.position.set(this.playerX + shakeX, 1.65 + bobY * 0.6 + shakeY, this.playerZ);
    camera.rotation.order = 'YXZ';
    camera.rotation.y = this.playerYaw;
    camera.rotation.x = this.playerPitch + this.recoilPitch;
    camera.rotation.z = 0;

    // Update streetlight pool near player
    this.lightUpdateTimer -= dt;
    if (this.lightUpdateTimer <= 0) {
      this.lightUpdateTimer = 0.2;
      this.updateStreetlightPoolAt(this.playerX, this.playerZ);
    }

    // Enemy tactical AI
    this.updateEnemies(dt);
  }

  private updateEnemies(dt: number): void {
    const camPos = this.deps.camera.position;

    for (const e of this.enemies) {
      if (e.flashTimer > 0) {
        e.flashTimer -= dt;
        e.bodyMat.emissive.setHex(e.flashTimer > 0 ? 0xff4444 : e.isBoss ? 0x3a0c16 : 0x000000);
      }

      if (!e.alive) {
        if (e.deathTilt < Math.PI / 2 - 0.05) {
          e.deathTilt = Math.min(Math.PI / 2 - 0.05, e.deathTilt + dt * 4.5);
          e.group.rotation.x = -e.deathTilt;
          e.group.position.y = Math.sin(e.deathTilt) * 0.2;
        }
        continue;
      }

      const dx = this.playerX - e.x;
      const dz = this.playerZ - e.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 0.01) {
        e.group.rotation.y = Math.atan2(dx, dz);
      }

      if (e.hpBarGroup) {
        e.hpBarGroup.lookAt(camPos);
      }

      // Tactical strafing + gentle flank closing
      e.strafeTimer -= dt;
      if (e.strafeTimer <= 0) {
        e.strafeDir *= -1;
        e.strafeTimer = 1.2 + Math.random() * 1.4;
      }
      const strafeSpeed = e.isFlanker ? 3.2 : e.isBoss ? 1.8 : 2.1;
      const nx = dist > 0.01 ? dx / dist : 0;
      const nz = dist > 0.01 ? dz / dist : 1;
      const tx = -nz * e.strafeDir;
      const tz = nx * e.strafeDir;

      const prevX = e.x;
      const prevZ = e.z;
      e.x += tx * strafeSpeed * dt;
      e.z += tz * strafeSpeed * dt;
      if (e.isFlanker && dist > 11) {
        e.x += nx * 2.2 * dt;
        e.z += nz * 2.2 * dt;
      }

      // Prevent enemies from walking through walls/cover
      for (const box of this.allSolidAABBs) {
        const cx = Math.max(box.minX, Math.min(e.x, box.maxX));
        const cz = Math.max(box.minZ, Math.min(e.z, box.maxZ));
        const bx = e.x - cx;
        const bz = e.z - cz;
        if (bx * bx + bz * bz < 0.65 * 0.65) {
          e.x = prevX;
          e.z = prevZ;
          e.strafeDir *= -1;
          break;
        }
      }
      e.group.position.set(e.x, 0, e.z);

      // Combat telegraph + fire orange tracer toward player (blocked by cover/buildings!)
      if (this.phase === 'ON_FOOT' && dist < 34) {
        if (e.telegraphTimer > 0) {
          e.telegraphTimer -= dt;
          e.muzzleGlint.visible = true;
          if (e.telegraphTimer <= 0) {
            e.muzzleGlint.visible = false;
            this.enemyFire(e);
            e.fireCooldown = e.isBoss ? 0.68 : 1.35 + Math.random() * 0.9;
          }
        } else {
          e.fireCooldown -= dt;
          if (e.fireCooldown <= 0 && this.hasLineOfSight(e.x, 1.35, e.z, this.playerX, 1.35, this.playerZ)) {
            e.telegraphTimer = 0.32;
          }
        }
      }
    }
  }

  private hasLineOfSight(
    x1: number,
    y1: number,
    z1: number,
    x2: number,
    y2: number,
    z2: number
  ): boolean {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dz = z2 - z1;
    const dist = Math.hypot(dx, dy, dz);
    if (dist < 0.1) return true;
    const ndx = dx / dist;
    const ndy = dy / dist;
    const ndz = dz / dist;

    for (const box of this.allSolidAABBs) {
      const hitT = rayIntersectsAABB(x1, y1, z1, ndx, ndy, ndz, box, dist - 0.3);
      if (hitT !== null) return false;
    }
    return true;
  }

  private enemyFire(enemy: Mobster): void {
    enemy.muzzleGlint.getWorldPosition(enemy.muzzleWorld);
    this.deps.audio.playEnemyShot();

    const spread = enemy.isBoss ? 0.05 : 0.095;
    const tx = this.playerX + (Math.random() - 0.5) * spread * 14;
    const ty = 1.25 + (Math.random() - 0.5) * 0.6;
    const tz = this.playerZ + (Math.random() - 0.5) * spread * 14;

    const dx = tx - enemy.muzzleWorld.x;
    const dy = ty - enemy.muzzleWorld.y;
    const dz = tz - enemy.muzzleWorld.z;
    const dist = Math.hypot(dx, dy, dz);
    if (dist < 0.1) return;

    const ndx = dx / dist;
    const ndy = dy / dist;
    const ndz = dz / dist;

    let hitDist = dist;
    let blocked = false;
    for (const box of this.allSolidAABBs) {
      const t = rayIntersectsAABB(
        enemy.muzzleWorld.x,
        enemy.muzzleWorld.y,
        enemy.muzzleWorld.z,
        ndx,
        ndy,
        ndz,
        box,
        hitDist
      );
      if (t !== null && t < hitDist) {
        hitDist = t;
        blocked = true;
      }
    }

    const end = new THREE.Vector3(
      enemy.muzzleWorld.x + ndx * hitDist,
      enemy.muzzleWorld.y + ndy * hitDist,
      enemy.muzzleWorld.z + ndz * hitDist
    );
    this.spawnTracer(enemy.muzzleWorld, end, 0xff7722, 0.12, 0.022);

    if (!blocked && Math.hypot(end.x - this.playerX, end.z - this.playerZ) < 1.15) {
      this.damagePlayer(enemy.isBoss ? 14 : 8);
    }
  }

  private damagePlayer(amount: number): void {
    if (this.phase !== 'ON_FOOT') return;
    this.hp = Math.max(0, this.hp - amount);
    this.fpsShakeTrauma = Math.min(1, this.fpsShakeTrauma + 0.42);
    this.deps.audio.playPlayerDamage();
    this.deps.hud.flashDamage();

    if (this.hp <= 0) {
      this.phase = 'DEAD';
      this.weaponRoot.visible = false;
      this.deps.input.exitPointerLock();
      this.deps.hud.setFlatlinedVisible(true);
    }
  }

  private resolveCircleCollisions(radius: number): void {
    const solids = [...this.allSolidAABBs, this.deps.taxi.getTaxiAABB()];
    for (let iter = 0; iter < 3; iter++) {
      for (const box of solids) {
        const cx = Math.max(box.minX, Math.min(this.playerX, box.maxX));
        const cz = Math.max(box.minZ, Math.min(this.playerZ, box.maxZ));
        const dx = this.playerX - cx;
        const dz = this.playerZ - cz;
        const dSq = dx * dx + dz * dz;
        if (dSq >= radius * radius) continue;

        if (dSq > 1e-6) {
          const d = Math.sqrt(dSq);
          const pen = radius - d;
          this.playerX += (dx / d) * pen;
          this.playerZ += (dz / d) * pen;
        } else {
          this.playerX += radius;
        }
      }
    }
  }

  private updateTracers(dt: number): void {
    for (let i = this.tracers.length - 1; i >= 0; i--) {
      const tr = this.tracers[i];
      tr.life += dt;
      if (tr.life >= tr.maxLife) {
        this.tracerGroup.remove(tr.mesh);
        tr.mesh.geometry.dispose();
        tr.mat.dispose();
        this.tracers.splice(i, 1);
      } else {
        tr.mat.opacity = (1 - tr.life / tr.maxLife) * 0.92;
      }
    }
  }

  private updateCashPickups(dt: number): void {
    for (const p of this.cashPickups) {
      if (p.collected) continue;
      p.phase += dt * 3.5;
      p.mesh.position.y = 0.48 + Math.sin(p.phase) * 0.14;
      p.mesh.rotation.y += dt * 1.8;

      if (this.phase === 'ON_FOOT' && Math.hypot(this.playerX - p.x, this.playerZ - p.z) < 2.2) {
        p.collected = true;
        p.mesh.visible = false;
        this.deps.gameState.addCash(p.value);
        this.deps.audio.playCashPickup();
        this.deps.hud.showToast(`+$${p.value} cash drop`, 'gold');
      }
    }
  }

  private updateStreetlightPool(): void {
    const pos = this.deps.taxi.root.position;
    this.updateStreetlightPoolAt(pos.x, pos.z);
  }

  private updateStreetlightPoolAt(tx: number, tz: number): void {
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
