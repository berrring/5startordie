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

export type Act3Mode = 'DRIVING' | 'ON_FOOT' | 'DEAD' | 'VICTORY';
export type Act3Stage = 'INVASION' | 'BOSS';

export interface Act3Snapshot {
  mode: Act3Mode;
  stage: Act3Stage;
  hp: number;
  maxHp: number;
  ammo: number;
  maxAmmo: number;
  isReloading: boolean;
  pylonsRemaining: number;
  ufoHp: number;
  ufoMaxHp: number;
  bossName: string;
  bossHp: number;
  bossMaxHp: number;
  enemiesRemaining: number;
  canToggleCab: boolean;
  promptText: string;
  speedKmh: number;
  driftIntensity: number;
  taxiHeading: number;
  taxiX: number;
  taxiZ: number;
  targetX: number;
  targetZ: number;
  distance: number;
  boostCharge: number;
  isBoosting: boolean;
  overdriveRemaining: number;
}

export interface Act3Dependencies {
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
  onAtmosphereChange: (alienMix: number, lightning: number, glitch: number) => void;
}

interface AlienPylon {
  group: THREE.Group;
  ring: THREE.Mesh;
  tether: THREE.Mesh;
  coreMat: THREE.MeshStandardMaterial;
  x: number;
  z: number;
  hp: number;
  maxHp: number;
  alive: boolean;
  flashTimer: number;
}

interface Minion {
  group: THREE.Group;
  bodyMat: THREE.MeshStandardMaterial;
  muzzleGlint: THREE.Mesh;
  x: number;
  z: number;
  hp: number;
  alive: boolean;
  strafeDir: number;
  strafeTimer: number;
  fireCooldown: number;
  telegraphTimer: number;
  flashTimer: number;
  deathTilt: number;
}

interface OrbitalLaser {
  targetRing: THREE.Mesh;
  targetMat: THREE.MeshBasicMaterial;
  beam: THREE.Mesh;
  beamMat: THREE.ShaderMaterial;
  x: number;
  z: number;
  sweepVx: number;
  sweepVz: number;
  phase: 'TELEGRAPH' | 'FIRE';
  timer: number;
  damageTick: number;
}

interface ShockwaveRing {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  x: number;
  z: number;
  radius: number;
  maxRadius: number;
  hitPlayer: boolean;
}

interface Tracer {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  life: number;
  maxLife: number;
}

interface CashBill {
  mesh: THREE.Mesh;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  collected: boolean;
  age: number;
}

interface HazardBarrel {
  mesh: THREE.Mesh;
  x: number;
  z: number;
  hp: number;
  alive: boolean;
}

const UFO_HOME = { x: 0, y: 17.5, z: 8 };
const PYLON_COORDS: Array<{ x: number; z: number }> = [
  { x: -9.5, z: 8 },
  { x: 9.5, z: 8 },
  { x: 0, z: 22 },
];

function createFresnelBeamMat(hexColor: number, opacity: number): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(hexColor) },
      uOpacity: { value: opacity },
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
      uniform float uOpacity;
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        float fresnel = pow(max(abs(dot(vNormalView, vViewDir)), 0.001), 2.2);
        float vertical = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.72, vUv.y);
        float pulse = 0.8 + 0.2 * sin(uTime * 5.0 + vUv.y * 12.0);
        float alpha = clamp(fresnel * vertical * pulse * uOpacity, 0.0, 1.0);
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });
}

function createPortalMaterial(colorA: number, colorB: number): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color(colorA) },
      uColorB: { value: new THREE.Color(colorB) },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      varying vec2 vUv;
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        float a = atan(p.y, p.x);
        float swirl = sin(a * 5.0 + r * 14.0 - uTime * 5.2) * 0.5 + 0.5;
        float ring = exp(-pow(max(abs(r - 0.74), 0.001) / 0.14, 2.0));
        float inner = smoothstep(0.92, 0.12, r);
        vec3 col = mix(uColorA, uColorB, swirl * 0.75 + ring * 0.25);
        col += vec3(1.0, 0.85, 0.65) * ring * 0.7;
        float alpha = clamp((inner * (0.45 + 0.45 * swirl) + ring * 0.85) * smoothstep(1.0, 0.78, r), 0.0, 1.0);
        if (alpha < 0.02) discard;
        gl_FragColor = vec4(col, alpha);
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

export class Act3Ufo implements ActController {
  readonly id = 'ACT3_UFO' as const;

  private readonly deps: Act3Dependencies;
  private readonly worldGroup = new THREE.Group();
  private readonly dynamicGroup = new THREE.Group();
  private readonly tracerGroup = new THREE.Group();

  // Mothership UFO
  private readonly ufoGroup = new THREE.Group();
  private readonly ufoSpinRing = new THREE.Group();
  private readonly ufoCoreMesh: THREE.Mesh;
  private readonly ufoCoreMat: THREE.MeshStandardMaterial;
  private readonly ufoTractorMat: THREE.ShaderMaterial;
  private readonly ufoLight: THREE.PointLight;
  private ufoHp = 360;
  private readonly ufoMaxHp = 360;
  private ufoCoreFlash = 0;

  // Phase 2 Multiverse Portals + Boss "DON CORLEONE PRIME"
  private readonly portalGroup = new THREE.Group();
  private readonly portalMats: THREE.ShaderMaterial[] = [];
  private readonly bossGroup = new THREE.Group();
  private readonly bossCoatMat: THREE.MeshStandardMaterial;
  private readonly bossMuzzleGlint: THREE.Mesh;
  private bossX = 0;
  private bossZ = 18;
  private bossHp = 560;
  private readonly bossMaxHp = 560;
  private bossAlive = false;
  private bossFlash = 0;
  private bossFireCooldown = 1.6;
  private bossTelegraph = 0;
  private bossSummonCooldown = 6.5;
  private bossShockwaveCooldown = 5.0;
  private bossStrafeDir = 1;
  private bossDeathTilt = 0;

  // First-person Tommy Gun viewmodel
  private readonly weaponRoot = new THREE.Group();
  private readonly muzzleFlashMesh: THREE.Mesh;
  private readonly muzzleLight: THREE.PointLight;
  private readonly muzzleTipAnchor = new THREE.Object3D();

  // Entities
  private pylons: AlienPylon[] = [];
  private minions: Minion[] = [];
  private lasers: OrbitalLaser[] = [];
  private shockwaves: ShockwaveRing[] = [];
  private tracers: Tracer[] = [];
  private cashBills: CashBill[] = [];
  private barrels: HazardBarrel[] = [];
  private hitstopTimer = 0;

  // Act state
  private mode: Act3Mode = 'DRIVING';
  private stage: Act3Stage = 'INVASION';
  private alienMix = 0;
  private lightning = 0;
  private lightningTimer = 3.0;
  private glitchIntensity = 0;
  private victoryTimer = -1;
  private laserCooldown = 2.8;
  private ratingGagTimer = 4.0;
  private ratingGagIndex = 0;
  private elapsed = 0;

  // Player state
  private playerX = 0;
  private playerZ = -20;
  private playerYaw = Math.PI;
  private playerPitch = 0;
  private hp = 100;
  private readonly maxHp = 100;
  private ammo = 24;
  private readonly maxAmmo = 24;
  private fireCooldown = 0;
  private reloadTimer = 0;
  private muzzleFlashTimer = 0;
  private bobPhase = 0;
  private swayX = 0;
  private swayY = 0;
  private recoilKick = 0;
  private recoilPitch = 0;
  private fpsShakeTrauma = 0;
  private smokeTimer = 0;
  private lightUpdateTimer = 0;
  private readonly nearestLamps: Array<{ anchor: StreetlightAnchor; distSq: number }> = [];

  private readonly tmpOrigin = new THREE.Vector3();
  private readonly tmpDir = new THREE.Vector3();
  private readonly tmpEnd = new THREE.Vector3();

  private readonly onKeyEBound = () => this.handleInteract();
  private readonly onKeyFBound = () => this.startReload();
  private readonly onCanvasMouseDownBound = (e: MouseEvent) => this.handleCanvasMouseDown(e);
  private unbindE: (() => void) | null = null;
  private unbindF: (() => void) | null = null;

  constructor(deps: Act3Dependencies) {
    this.deps = deps;

    this.worldGroup.visible = false;
    this.worldGroup.add(this.dynamicGroup);
    this.worldGroup.add(this.tracerGroup);
    this.worldGroup.add(this.portalGroup);

    // ================= MOTHERSHIP UFO =================
    const hullMat = new THREE.MeshStandardMaterial({
      color: 0x3b4859,
      roughness: 0.28,
      metalness: 0.85,
      envMapIntensity: 1.4,
    });
    const saucerBase = new THREE.Mesh(
      new THREE.CylinderGeometry(7.8, 12.2, 2.3, 32),
      hullMat
    );
    saucerBase.castShadow = true;
    this.ufoGroup.add(saucerBase);

    const saucerLip = new THREE.Mesh(
      new THREE.TorusGeometry(11.8, 0.55, 10, 32),
      hullMat
    );
    saucerLip.rotation.x = Math.PI / 2;
    saucerLip.position.y = -0.95;
    this.ufoGroup.add(saucerLip);

    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(5.2, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshPhysicalMaterial({
        color: 0x203b32,
        emissive: new THREE.Color(0x0a3822),
        emissiveIntensity: 0.85,
        roughness: 0.14,
        metalness: 0.3,
        clearcoat: 1.0,
      })
    );
    dome.position.y = 1.1;
    this.ufoGroup.add(dome);

    // 16 spinning emerald & magenta rim lights
    const rimGeo = new THREE.SphereGeometry(0.45, 8, 8);
    const emeraldMat = new THREE.MeshBasicMaterial({ color: 0x28ff99 });
    const magentaMat = new THREE.MeshBasicMaterial({ color: 0xff3da6 });
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const bulb = new THREE.Mesh(rimGeo, i % 2 === 0 ? emeraldMat : magentaMat);
      bulb.position.set(Math.cos(a) * 11.4, -0.78, Math.sin(a) * 11.4);
      this.ufoSpinRing.add(bulb);
    }
    this.ufoGroup.add(this.ufoSpinRing);

    // Shootable glowing cyan plasma core underneath saucer
    this.ufoCoreMat = new THREE.MeshStandardMaterial({
      color: 0x70f8ff,
      emissive: new THREE.Color(0x2beeff),
      emissiveIntensity: 2.2,
      roughness: 0.2,
    });
    this.ufoCoreMesh = new THREE.Mesh(new THREE.SphereGeometry(2.35, 16, 12), this.ufoCoreMat);
    this.ufoCoreMesh.position.y = -1.75;
    this.ufoGroup.add(this.ufoCoreMesh);

    // Soft Fresnel volumetric tractor beam cone (zero hard edges!)
    this.ufoTractorMat = createFresnelBeamMat(0x28ff99, 0.22);
    const tractor = new THREE.Mesh(
      new THREE.CylinderGeometry(2.6, 8.8, 17.5, 28, 1, true),
      this.ufoTractorMat
    );
    tractor.position.y = -10.0;
    this.ufoGroup.add(tractor);

    this.ufoLight = new THREE.PointLight(0x28ff99, 28, 42, 1.5);
    this.ufoLight.position.y = -3.0;
    this.ufoGroup.add(this.ufoLight);

    this.ufoGroup.position.set(UFO_HOME.x, UFO_HOME.y, UFO_HOME.z);
    this.worldGroup.add(this.ufoGroup);

    // ================= BOSS: DON CORLEONE PRIME =================
    this.bossCoatMat = new THREE.MeshStandardMaterial({
      color: 0x201526,
      roughness: 0.56,
      metalness: 0.25,
    });
    const bossTrimMat = new THREE.MeshStandardMaterial({
      color: 0x4f1e36,
      emissive: new THREE.Color(0x280a16),
      emissiveIntensity: 0.5,
      roughness: 0.45,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xf5b942,
      roughness: 0.28,
      metalness: 0.85,
    });

    const bCoat = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.96, 2.55, 12), this.bossCoatMat);
    bCoat.position.y = 1.28;
    bCoat.castShadow = true;
    this.bossGroup.add(bCoat);

    const bShoulders = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.55, 0.78), bossTrimMat);
    bShoulders.position.y = 2.4;
    bShoulders.castShadow = true;
    this.bossGroup.add(bShoulders);

    const bHead = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 12), this.bossCoatMat);
    bHead.position.y = 2.98;
    this.bossGroup.add(bHead);

    // Glowing amber eyes + lit cigar ember
    const amberEyeMat = new THREE.MeshBasicMaterial({ color: 0xffc83b });
    for (const sx of [-0.15, 0.15]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 8), amberEyeMat);
      eye.position.set(sx, 3.02, 0.35);
      this.bossGroup.add(eye);
    }
    const cigar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.035, 0.035, 0.34, 8),
      new THREE.MeshStandardMaterial({ color: 0x5c341d, roughness: 0.8 })
    );
    cigar.rotation.x = Math.PI / 2;
    cigar.position.set(0.18, 2.84, 0.44);
    this.bossGroup.add(cigar);
    const ember = new THREE.Mesh(
      new THREE.SphereGeometry(0.055, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xff5a22 })
    );
    ember.position.set(0.18, 2.84, 0.62);
    this.bossGroup.add(ember);

    // Oversized wide fedora
    const bBrim = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.09, 16), bossTrimMat);
    bBrim.position.y = 3.24;
    this.bossGroup.add(bBrim);
    const bCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.52, 0.42, 12), this.bossCoatMat);
    bCrown.position.y = 3.46;
    this.bossGroup.add(bCrown);
    const bBand = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.49, 0.09, 12), goldMat);
    bBand.position.y = 3.31;
    this.bossGroup.add(bBand);

    // Oversized golden-steel Tommy Gun
    const bGun = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.28, 1.85), goldMat);
    bGun.position.set(-0.78, 2.05, 0.88);
    this.bossGroup.add(bGun);
    const bDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.18, 12), bossTrimMat);
    bDrum.rotation.x = Math.PI / 2;
    bDrum.position.set(-0.78, 1.78, 0.95);
    this.bossGroup.add(bDrum);

    this.bossMuzzleGlint = new THREE.Mesh(
      new THREE.SphereGeometry(0.26, 8, 8),
      new THREE.MeshBasicMaterial({
        color: 0xffc83b,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
      })
    );
    this.bossMuzzleGlint.position.set(-0.78, 2.05, 1.85);
    this.bossMuzzleGlint.visible = false;
    this.bossGroup.add(this.bossMuzzleGlint);

    this.bossGroup.visible = false;
    this.worldGroup.add(this.bossGroup);

    // ================= MULTIVERSE PORTALS =================
    const portalDefs = [
      { x: 0, y: 2.6, z: 19.5, r: 3.1, cA: 0xff2ea6, cB: 0x35e6ff },
      { x: -12, y: 2.1, z: 12.0, r: 2.2, cA: 0x28ff99, cB: 0x8b3dff },
      { x: 12, y: 2.1, z: 12.0, r: 2.2, cA: 0xffaa22, cB: 0xff2e8a },
    ];
    for (const pd of portalDefs) {
      const mat = createPortalMaterial(pd.cA, pd.cB);
      this.portalMats.push(mat);
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(pd.r * 2, pd.r * 2), mat);
      mesh.position.set(pd.x, pd.y, pd.z);
      this.portalGroup.add(mesh);
    }
    this.portalGroup.visible = false;

    this.deps.scene.add(this.worldGroup);

    // ================= FIRST-PERSON TOMMY GUN VIEWMODEL =================
    const { muzzleFlash, muzzleLight } = this.buildTommyGun();
    this.muzzleFlashMesh = muzzleFlash;
    this.muzzleLight = muzzleLight;
    this.weaponRoot.visible = false;
    this.deps.camera.add(this.weaponRoot);
  }

  private buildTommyGun(): { muzzleFlash: THREE.Mesh; muzzleLight: THREE.PointLight } {
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x262c38, roughness: 0.32, metalness: 0.82 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x161922, roughness: 0.45, metalness: 0.72 });
    const walnutMat = new THREE.MeshStandardMaterial({ color: 0x5c341d, roughness: 0.62, metalness: 0.08 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xd4a44a, roughness: 0.35, metalness: 0.8 });

    const receiver = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.095, 0.42), steelMat);
    receiver.position.set(0, 0, -0.1);
    this.weaponRoot.add(receiver);

    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.46, 10), darkMat);
    barrel.rotation.x = Math.PI / 2;
    barrel.position.set(0, 0.012, -0.5);
    this.weaponRoot.add(barrel);

    for (let i = 0; i < 6; i++) {
      const fin = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.012, 10), steelMat);
      fin.rotation.x = Math.PI / 2;
      fin.position.set(0, 0.012, -0.34 - i * 0.026);
      this.weaponRoot.add(fin);
    }

    const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.072, 16), darkMat);
    drum.rotation.x = Math.PI / 2;
    drum.position.set(0, -0.11, -0.2);
    this.weaponRoot.add(drum);

    const drumCenter = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.078, 12), brassMat);
    drumCenter.rotation.x = Math.PI / 2;
    drumCenter.position.set(0, -0.11, -0.2);
    this.weaponRoot.add(drumCenter);

    const foregrip = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.135, 0.055), walnutMat);
    foregrip.position.set(0, -0.095, -0.46);
    foregrip.rotation.x = 0.2;
    this.weaponRoot.add(foregrip);

    const frontSight = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.036, 0.018), brassMat);
    frontSight.position.set(0, 0.052, -0.71);
    this.weaponRoot.add(frontSight);

    const muzzleFlash = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.14, 0),
      new THREE.MeshBasicMaterial({
        color: 0xffd26a,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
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
    this.deps.audio.playAlienHorn();
    this.deps.hud.showDialogue(
      'Act III · First Contact',
      '"The sky just tore open over 5th & Mercer. Exit the cab [E] and shatter the 3 cyan pylons!"'
    );
    this.deps.hud.showToast('FIRST CONTACT — Dodge orbital lasers or press [E] to fight', 'warn');
  }

  exit(): void {
    this.worldGroup.visible = false;
    this.weaponRoot.visible = false;
    this.deps.input.exitPointerLock();
    this.deps.audio.updateVehicleAudio(0, 0, 0, false);
    this.deps.audio.updateUfoHum(false, 0);
    this.deps.onAtmosphereChange(0, 0, 0);
    this.unbindE?.();
    this.unbindF?.();
    this.unbindE = null;
    this.unbindF = null;
    this.deps.canvas.removeEventListener('mousedown', this.onCanvasMouseDownBound);
    this.clearEntities();
  }

  reset(): void {
    this.clearEntities();
    this.mode = 'DRIVING';
    this.stage = 'INVASION';
    this.alienMix = 0.35;
    this.lightning = 0;
    this.lightningTimer = 2.8;
    this.glitchIntensity = 0;
    this.victoryTimer = -1;
    this.laserCooldown = 2.6;
    this.ufoHp = this.ufoMaxHp;
    this.ufoCoreFlash = 0;
    this.ufoGroup.visible = true;
    this.ufoGroup.position.set(UFO_HOME.x, UFO_HOME.y, UFO_HOME.z);

    this.portalGroup.visible = false;
    this.bossGroup.visible = false;
    this.bossAlive = false;
    this.bossHp = this.bossMaxHp;
    this.bossDeathTilt = 0;
    this.bossFlash = 0;
    this.bossTelegraph = 0;
    this.bossFireCooldown = 1.6;
    this.bossSummonCooldown = 6.5;
    this.bossShockwaveCooldown = 5.0;

    this.hp = this.maxHp;
    this.ammo = this.maxAmmo;
    this.fireCooldown = 0;
    this.reloadTimer = 0;
    this.muzzleFlashTimer = 0;
    this.recoilKick = 0;
    this.recoilPitch = 0;
    this.fpsShakeTrauma = 0;

    this.deps.gameState.ratingOverride = '6.66 \u2605';
    this.deps.gameState.ratingTag = 'REALITY: 12%';
    this.deps.hud.setFlatlinedVisible(false);

    this.deps.input.exitPointerLock();
    this.weaponRoot.visible = false;
    this.deps.camera.fov = 58;
    this.deps.camera.updateProjectionMatrix();
    this.deps.particles.clear();
    this.deps.cityChaos.reset();
    this.hitstopTimer = 0;
    this.deps.taxi.reset(0, -24, 0); // face +Z straight toward hovering Mothership UFO!
    this.deps.taxi.setOccupied(false);
    this.deps.cameraRig.snapBehind(this.deps.taxi.root.position, this.deps.taxi.heading);

    // Spawn 3 glowing cyan alien pylons + 3 alien-tinted syndicate thugs + 4 explosive hazard barrels
    for (const pc of PYLON_COORDS) {
      this.spawnPylon(pc.x, pc.z);
    }
    this.spawnBarrel(-7.2, 5.0);
    this.spawnBarrel(7.2, 5.0);
    this.spawnBarrel(-6.5, 16.0);
    this.spawnBarrel(6.5, 16.0);
    this.spawnMinion(-5.5, 13.5, true);
    this.spawnMinion(5.5, 13.5, true);
    this.spawnMinion(0, 17.0, true);

    this.deps.onAtmosphereChange(this.alienMix, 0, 0);
    this.updateStreetlightPool();
  }

  private clearEntities(): void {
    this.dynamicGroup.clear();
    this.tracerGroup.clear();
    this.pylons.length = 0;
    this.minions.length = 0;
    this.lasers.length = 0;
    this.shockwaves.length = 0;
    this.tracers.length = 0;
    this.cashBills.length = 0;
    this.barrels.length = 0;
  }

  private spawnBarrel(x: number, z: number): void {
    const barrelMat = new THREE.MeshStandardMaterial({
      color: 0xcc2222,
      emissive: new THREE.Color(0x550808),
      emissiveIntensity: 0.7,
      roughness: 0.45,
      metalness: 0.35,
    });
    const bandMat = new THREE.MeshBasicMaterial({ color: 0xffd24a });
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 1.18, 12), barrelMat);
    mesh.position.set(x, 0.59, z);
    mesh.castShadow = true;
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.14, 12), bandMat);
    band.position.y = 0.18;
    mesh.add(band);
    this.dynamicGroup.add(mesh);
    this.barrels.push({ mesh, x, z, hp: 20, alive: true });
  }

  private detonateBarrel(b: HazardBarrel): void {
    if (!b.alive) return;
    b.alive = false;
    b.mesh.visible = false;
    this.hitstopTimer = Math.max(this.hitstopTimer, 0.065);
    this.fpsShakeTrauma = Math.min(1, this.fpsShakeTrauma + 0.58);
    this.deps.cameraRig.addShake(0.62);
    this.deps.audio.playExplosion();
    this.deps.particles.emitPlasmaBurst(b.x, 1.1, b.z, 1.0, 0.48, 0.12, 32);
    this.deps.gameState.addComboScore('BOOM', 300, 'crimson');
    this.deps.hud.showToast('BARREL DETONATED!', 'gold');

    const radius = 7.8;
    for (const m of this.minions) {
      if (!m.alive) continue;
      const d = Math.hypot(m.x - b.x, m.z - b.z);
      if (d <= radius) {
        m.hp -= 120;
        m.flashTimer = 0.12;
        if (d > 0.05) {
          m.x += ((m.x - b.x) / d) * 1.4;
          m.z += ((m.z - b.z) / d) * 1.4;
          m.group.position.set(m.x, 0, m.z);
        }
        if (m.hp <= 0) {
          m.alive = false;
          m.muzzleGlint.visible = false;
          this.spawnCashBill(m.x, 1.0, m.z);
          this.deps.cityChaos.spawnPickup(m.x + 0.4, m.z);
          this.deps.gameState.addComboScore('OVERKILL', 250, 'gold');
        }
      }
    }
    for (const p of this.pylons) {
      if (!p.alive) continue;
      if (Math.hypot(p.x - b.x, p.z - b.z) <= radius + 1.0) {
        p.hp -= 95;
        p.flashTimer = 0.14;
        if (p.hp <= 0) {
          p.alive = false;
          p.group.visible = false;
          p.tether.visible = false;
          this.ufoHp -= 120;
          this.deps.particles.emitPlasmaBurst(p.x, 2.4, p.z, 0.2, 0.95, 1.0, 22);
          this.deps.gameState.addCash(125);
          this.deps.cityChaos.spawnPickup(p.x, p.z);
          this.deps.hud.showToast('Pylon shattered! UFO shields dropping!', 'gold');
          if (this.ufoHp <= 0 || this.pylons.every((py) => !py.alive)) {
            this.triggerPhase2Boss();
          }
        }
      }
    }
    if (this.bossAlive && Math.hypot(this.bossX - b.x, this.bossZ - b.z) <= radius + 1.0) {
      this.bossHp -= 110;
      this.bossFlash = 0.14;
      if (this.bossHp <= 0) this.triggerVictoryClimax();
    }
  }

  private spawnPylon(x: number, z: number): void {
    const group = new THREE.Group();
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x56f0ff,
      emissive: new THREE.Color(0x1ee6ff),
      emissiveIntensity: 2.1,
      roughness: 0.2,
    });
    const baseMat = new THREE.MeshStandardMaterial({ color: 0x262e3d, roughness: 0.45, metalness: 0.78 });

    const base = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.35, 0.7, 6), baseMat);
    base.position.y = 0.35;
    group.add(base);

    const obelisk = new THREE.Mesh(new THREE.OctahedronGeometry(0.95, 0), coreMat);
    obelisk.scale.set(0.75, 2.25, 0.75);
    obelisk.position.y = 2.6;
    group.add(obelisk);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.35, 0.08, 8, 24),
      new THREE.MeshBasicMaterial({ color: 0x70f8ff })
    );
    ring.position.y = 2.6;
    group.add(ring);

    // Energy tether up to Mothership UFO
    const start = new THREE.Vector3(x, 3.8, z);
    const end = new THREE.Vector3(UFO_HOME.x, UFO_HOME.y - 1.8, UFO_HOME.z);
    const dir = new THREE.Vector3().subVectors(end, start);
    const tether = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, dir.length(), 6, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0x35e6ff,
        transparent: true,
        opacity: 0.48,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    tether.position.copy(start).addScaledVector(dir, 0.5);
    tether.quaternion.setFromUnitVectors(THREE.Object3D.DEFAULT_UP, dir.normalize());
    this.dynamicGroup.add(tether);

    group.position.set(x, 0, z);
    this.dynamicGroup.add(group);

    this.pylons.push({
      group,
      ring,
      tether,
      coreMat,
      x,
      z,
      hp: 120,
      maxHp: 120,
      alive: true,
      flashTimer: 0,
    });
  }

  private spawnMinion(x: number, z: number, alienTint: boolean): void {
    const group = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({
      color: alienTint ? 0x162b26 : 0x261724,
      emissive: new THREE.Color(alienTint ? 0x093022 : 0x240b1c),
      emissiveIntensity: 0.45,
      roughness: 0.55,
    });
    const eyeMat = new THREE.MeshBasicMaterial({ color: alienTint ? 0x28ff99 : 0xff3da6 });

    const coat = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.44, 1.38, 8), bodyMat);
    coat.position.y = 0.69;
    coat.castShadow = true;
    group.add(coat);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 8), bodyMat);
    head.position.y = 1.56;
    group.add(head);

    for (const sx of [-0.075, 0.075]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.038, 6, 6), eyeMat);
      eye.position.set(sx, 1.58, 0.17);
      group.add(eye);
    }

    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.045, 10), bodyMat);
    brim.position.y = 1.69;
    group.add(brim);

    const muzzleGlint = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 6, 6),
      new THREE.MeshBasicMaterial({
        color: alienTint ? 0x28ff99 : 0xff55aa,
        blending: THREE.AdditiveBlending,
      })
    );
    muzzleGlint.position.set(-0.3, 1.18, 0.55);
    muzzleGlint.visible = false;
    group.add(muzzleGlint);

    group.position.set(x, 0, z);
    this.dynamicGroup.add(group);

    this.minions.push({
      group,
      bodyMat,
      muzzleGlint,
      x,
      z,
      hp: 65,
      alive: true,
      strafeDir: Math.random() > 0.5 ? 1 : -1,
      strafeTimer: 1.0 + Math.random() * 1.4,
      fireCooldown: 1.2 + Math.random() * 1.2,
      telegraphTimer: 0,
      flashTimer: 0,
      deathTilt: 0,
    });
  }

  private triggerPhase2Boss(): void {
    if (this.stage === 'BOSS') return;
    this.stage = 'BOSS';
    this.deps.audio.playPortalWhoosh();
    this.deps.audio.playBossSting();
    this.portalGroup.visible = true;

    this.bossX = 0;
    this.bossZ = 18;
    this.bossHp = this.bossMaxHp;
    this.bossAlive = true;
    this.bossDeathTilt = 0;
    this.bossGroup.position.set(this.bossX, 0, this.bossZ);
    this.bossGroup.rotation.set(0, Math.PI, 0);
    this.bossGroup.visible = true;

    this.deps.particles.emitPlasmaBurst(0, 2.6, 18, 1.0, 0.25, 0.85, 28);
    this.deps.gameState.ratingTag = 'FEDORA DETECTED';
    this.deps.hud.showDialogue(
      'Don Corleone Prime',
      '"You drove through MY rift without a five-star rating. Make him an offer he can\'t survive."'
    );
    this.deps.hud.showToast('BOSS: DON CORLEONE PRIME', 'warn');
  }

  private triggerVictoryClimax(): void {
    this.bossAlive = false;
    this.mode = 'VICTORY';
    this.victoryTimer = 2.4;
    this.ufoGroup.visible = false;
    this.portalGroup.visible = false;
    this.weaponRoot.visible = false;
    this.deps.input.exitPointerLock();
    this.deps.audio.playExplosion();
    this.deps.particles.emitPlasmaBurst(UFO_HOME.x, UFO_HOME.y - 3, UFO_HOME.z, 0.2, 1.0, 0.65, 42);
    this.deps.particles.emitPlasmaBurst(this.bossX, 2.2, this.bossZ, 1.0, 0.65, 0.2, 30);
    this.deps.gameState.addCash(1000);
    this.deps.gameState.weirdness = 999;
    this.deps.gameState.ratingOverride = '99999 \u2605';
    this.deps.gameState.ratingTag = 'REALITY: 0%';
    this.deps.hud.showToast('MOTHERSHIP DESTROYED — REALITY COLLAPSING...', 'gold');
  }

  getSnapshot(): Act3Snapshot {
    const taxiPos = this.deps.taxi.root.position;
    const isDriving = this.mode === 'DRIVING';
    const refX = isDriving ? taxiPos.x : this.playerX;
    const refZ = isDriving ? taxiPos.z : this.playerZ;
    const targetX = this.stage === 'BOSS' ? this.bossX : UFO_HOME.x;
    const targetZ = this.stage === 'BOSS' ? this.bossZ : UFO_HOME.z;

    const canExit = isDriving && this.deps.taxi.getSpeedMs() < 14.0;
    const canEnter =
      this.mode === 'ON_FOOT' &&
      Math.hypot(this.playerX - taxiPos.x, this.playerZ - taxiPos.z) <= 6.8;

    const promptText = canExit
      ? 'PRESS [E] TO EXIT CAB & FIGHT'
      : canEnter
        ? 'PRESS [E] TO RETURN TO CAB'
        : '';

    return {
      mode: this.mode,
      stage: this.stage,
      hp: Math.ceil(this.hp),
      maxHp: this.maxHp,
      ammo: this.ammo,
      maxAmmo: this.maxAmmo,
      isReloading: this.reloadTimer > 0,
      pylonsRemaining: this.pylons.filter((p) => p.alive).length,
      ufoHp: Math.ceil(Math.max(0, this.ufoHp)),
      ufoMaxHp: this.ufoMaxHp,
      bossName: 'DON CORLEONE PRIME',
      bossHp: Math.ceil(Math.max(0, this.bossHp)),
      bossMaxHp: this.bossMaxHp,
      enemiesRemaining: this.minions.filter((m) => m.alive).length,
      canToggleCab: canExit || canEnter,
      promptText,
      speedKmh: this.deps.taxi.getSpeedKmh(),
      driftIntensity: this.deps.taxi.driftIntensity,
      taxiHeading: this.deps.taxi.heading,
      taxiX: taxiPos.x,
      taxiZ: taxiPos.z,
      targetX,
      targetZ,
      distance: Math.hypot(refX - targetX, refZ - targetZ),
      boostCharge: this.deps.taxi.boostCharge,
      isBoosting: this.deps.taxi.isBoosting,
      overdriveRemaining: this.deps.gameState.overdriveRemaining,
    };
  }

  private handleInteract(): void {
    if (this.deps.gameState.state !== 'ACT3_UFO') return;
    if (this.mode === 'DEAD' || this.mode === 'VICTORY') return;
    if (this.mode === 'DRIVING') {
      if (this.deps.taxi.getSpeedMs() < 14.0) this.exitCab();
    } else if (this.mode === 'ON_FOOT') {
      const tp = this.deps.taxi.root.position;
      if (Math.hypot(this.playerX - tp.x, this.playerZ - tp.z) <= 6.8) {
        this.returnToCab();
      }
    }
  }

  private exitCab(): void {
    const taxi = this.deps.taxi;
    taxi.vx = 0;
    taxi.vz = 0;
    taxi.forwardSpeed = 0;
    taxi.lateralSpeed = 0;
    taxi.driftIntensity = 0;

    const lx = Math.cos(taxi.heading);
    const lz = -Math.sin(taxi.heading);
    this.playerX = taxi.root.position.x + lx * 2.5;
    this.playerZ = taxi.root.position.z + lz * 2.5;
    this.resolvePlayerCollisions(0.55);

    const tx = this.stage === 'BOSS' ? this.bossX : UFO_HOME.x;
    const tz = this.stage === 'BOSS' ? this.bossZ : UFO_HOME.z;
    this.playerYaw = Math.atan2(-(tx - this.playerX), -(tz - this.playerZ));
    this.playerPitch = 0.08;
    this.deps.camera.rotation.order = 'YXZ';
    this.deps.camera.fov = 68;
    this.deps.camera.updateProjectionMatrix();

    this.mode = 'ON_FOOT';
    this.weaponRoot.visible = true;
    this.deps.input.consumeMouseDelta();
    this.deps.input.requestPointerLock(this.deps.canvas);
  }

  private returnToCab(): void {
    this.deps.input.exitPointerLock();
    this.weaponRoot.visible = false;
    this.mode = 'DRIVING';
    this.deps.camera.fov = 58;
    this.deps.camera.updateProjectionMatrix();
    this.deps.cameraRig.snapBehind(this.deps.taxi.root.position, this.deps.taxi.heading);
  }

  private handleCanvasMouseDown(e: MouseEvent): void {
    if (this.deps.gameState.state !== 'ACT3_UFO' || this.mode !== 'ON_FOOT' || e.button !== 0) return;
    this.deps.audio.unlock();
    if (!this.deps.input.isPointerLocked()) {
      this.deps.input.requestPointerLock(this.deps.canvas);
    }
    this.tryFire();
  }

  private startReload(): void {
    if (this.deps.gameState.state !== 'ACT3_UFO' || this.mode !== 'ON_FOOT') return;
    if (this.reloadTimer > 0 || this.ammo >= this.maxAmmo) return;
    this.reloadTimer = 1.2;
    this.deps.audio.playReload();
    this.deps.hud.showToast('Reloading...', 'info');
  }

  private tryFire(): void {
    if (this.mode !== 'ON_FOOT' || this.reloadTimer > 0 || this.fireCooldown > 0) return;
    const overdrive = this.deps.gameState.overdriveRemaining > 0;
    if (!overdrive && this.ammo <= 0) {
      this.startReload();
      return;
    }

    if (!overdrive) this.ammo--;
    this.fireCooldown = overdrive ? 0.055 : 0.11;
    this.muzzleFlashTimer = 0.048;
    this.recoilKick = Math.min(0.12, this.recoilKick + (overdrive ? 0.046 : 0.068));
    this.recoilPitch += overdrive ? 0.01 : 0.017;
    this.fpsShakeTrauma = Math.min(0.7, this.fpsShakeTrauma + (overdrive ? 0.14 : 0.22));
    this.deps.audio.playGunshot();
    if (!overdrive && this.ammo === 0) this.startReload();

    this.tmpOrigin.copy(this.deps.camera.position);
    this.deps.camera.getWorldDirection(this.tmpDir);

    // Brass shell casing spark ejecting right of camera
    const rightX = Math.cos(this.playerYaw);
    const rightZ = -Math.sin(this.playerYaw);
    this.deps.particles.emitShellSpark(
      this.playerX + rightX * 0.34,
      1.48,
      this.playerZ + rightZ * 0.34,
      rightX,
      rightZ
    );

    let maxDist = 95;
    for (const box of this.deps.city.aabbs) {
      const t = rayIntersectsAABB(
        this.tmpOrigin.x,
        this.tmpOrigin.y,
        this.tmpOrigin.z,
        this.tmpDir.x,
        this.tmpDir.y,
        this.tmpDir.z,
        box,
        maxDist
      );
      if (t !== null && t < maxDist) maxDist = t;
    }

    // 1. Check Boss "DON CORLEONE PRIME"
    let hitHandled = false;
    let bestT = maxDist;
    let hitKind: 'NONE' | 'BOSS' | 'PYLON' | 'MINION' | 'UFO' | 'BARREL' = 'NONE';
    let hitPylon: AlienPylon | null = null;
    let hitMinion: Minion | null = null;
    let hitBarrel: HazardBarrel | null = null;

    // 0. Check explosive red hazard barrels
    for (const br of this.barrels) {
      if (!br.alive) continue;
      const ox = this.tmpOrigin.x - br.x;
      const oz = this.tmpOrigin.z - br.z;
      const a = this.tmpDir.x * this.tmpDir.x + this.tmpDir.z * this.tmpDir.z;
      if (a < 1e-6) continue;
      const b = 2 * (ox * this.tmpDir.x + oz * this.tmpDir.z);
      const c = ox * ox + oz * oz - 0.68 * 0.68;
      const disc = b * b - 4 * a * c;
      if (disc < 0) continue;
      const t = (-b - Math.sqrt(disc)) / (2 * a);
      const hy = this.tmpOrigin.y + this.tmpDir.y * t;
      if (t >= 0 && t < bestT && hy >= 0 && hy <= 1.35) {
        bestT = t;
        hitKind = 'BARREL';
        hitBarrel = br;
      }
    }

    if (this.bossAlive) {
      const ox = this.tmpOrigin.x - this.bossX;
      const oz = this.tmpOrigin.z - this.bossZ;
      const a = this.tmpDir.x * this.tmpDir.x + this.tmpDir.z * this.tmpDir.z;
      if (a > 1e-6) {
        const b = 2 * (ox * this.tmpDir.x + oz * this.tmpDir.z);
        const c = ox * ox + oz * oz - 1.15 * 1.15;
        const disc = b * b - 4 * a * c;
        if (disc >= 0) {
          const t = (-b - Math.sqrt(disc)) / (2 * a);
          const hy = this.tmpOrigin.y + this.tmpDir.y * t;
          if (t >= 0 && t < bestT && hy >= 0 && hy <= 3.7) {
            bestT = t;
            hitKind = 'BOSS';
          }
        }
      }
    }

    // 2. Check cyan alien pylons
    for (const p of this.pylons) {
      if (!p.alive) continue;
      const ox = this.tmpOrigin.x - p.x;
      const oz = this.tmpOrigin.z - p.z;
      const a = this.tmpDir.x * this.tmpDir.x + this.tmpDir.z * this.tmpDir.z;
      if (a < 1e-6) continue;
      const b = 2 * (ox * this.tmpDir.x + oz * this.tmpDir.z);
      const c = ox * ox + oz * oz - 1.2 * 1.2;
      const disc = b * b - 4 * a * c;
      if (disc < 0) continue;
      const t = (-b - Math.sqrt(disc)) / (2 * a);
      const hy = this.tmpOrigin.y + this.tmpDir.y * t;
      if (t >= 0 && t < bestT && hy >= 0 && hy <= 4.8) {
        bestT = t;
        hitKind = 'PYLON';
        hitPylon = p;
      }
    }

    // 3. Check minions
    for (const m of this.minions) {
      if (!m.alive) continue;
      const ox = this.tmpOrigin.x - m.x;
      const oz = this.tmpOrigin.z - m.z;
      const a = this.tmpDir.x * this.tmpDir.x + this.tmpDir.z * this.tmpDir.z;
      if (a < 1e-6) continue;
      const b = 2 * (ox * this.tmpDir.x + oz * this.tmpDir.z);
      const c = ox * ox + oz * oz - 0.56 * 0.56;
      const disc = b * b - 4 * a * c;
      if (disc < 0) continue;
      const t = (-b - Math.sqrt(disc)) / (2 * a);
      const hy = this.tmpOrigin.y + this.tmpDir.y * t;
      if (t >= 0 && t < bestT && hy >= 0 && hy <= 1.95) {
        bestT = t;
        hitKind = 'MINION';
        hitMinion = m;
      }
    }

    // 4. Check glowing underside UFO core directly
    if (this.stage === 'INVASION' && this.ufoGroup.visible) {
      const cx = this.ufoGroup.position.x;
      const cy = this.ufoGroup.position.y - 1.75;
      const cz = this.ufoGroup.position.z;
      const ocX = this.tmpOrigin.x - cx;
      const ocY = this.tmpOrigin.y - cy;
      const ocZ = this.tmpOrigin.z - cz;
      const b = ocX * this.tmpDir.x + ocY * this.tmpDir.y + ocZ * this.tmpDir.z;
      const c = ocX * ocX + ocY * ocY + ocZ * ocZ - 3.2 * 3.2;
      const disc = b * b - c;
      if (disc >= 0) {
        const t = -b - Math.sqrt(disc);
        if (t >= 0 && t < bestT) {
          bestT = t;
          hitKind = 'UFO';
        }
      }
    }

    const tracerStart = this.muzzleTipAnchor.getWorldPosition(new THREE.Vector3());
    this.tmpEnd.copy(this.tmpOrigin).addScaledVector(this.tmpDir, bestT);

    if (hitKind === 'BARREL' && hitBarrel) {
      hitBarrel.hp -= 26;
      this.deps.audio.playHitMarker();
      this.deps.hud.triggerHitMarker(hitBarrel.hp <= 0);
      this.deps.particles.emitCollisionSparks(this.tmpEnd.x, this.tmpEnd.y, this.tmpEnd.z, -this.tmpDir.x, -this.tmpDir.z);
      hitHandled = true;
      if (hitBarrel.hp <= 0) this.detonateBarrel(hitBarrel);
    } else if (hitKind === 'BOSS' && this.bossAlive) {
      this.bossHp -= overdrive ? 34 : 28;
      this.bossFlash = 0.08;
      this.deps.audio.playHitMarker();
      this.deps.particles.emitPlasmaBurst(this.tmpEnd.x, this.tmpEnd.y, this.tmpEnd.z, 1.0, 0.72, 0.2, 8);
      if (Math.random() < 0.45) this.spawnCashBill(this.bossX, 2.2, this.bossZ);
      this.deps.hud.triggerHitMarker(this.bossHp <= 0);
      hitHandled = true;
      if (this.bossHp <= 0) {
        this.hitstopTimer = Math.max(this.hitstopTimer, 0.065);
        this.deps.gameState.addComboScore('OVERKILL', 500, 'gold');
        this.triggerVictoryClimax();
      }
    } else if (hitKind === 'PYLON' && hitPylon) {
      hitPylon.hp -= overdrive ? 38 : 32;
      hitPylon.flashTimer = 0.09;
      this.deps.audio.playHitMarker();
      this.deps.particles.emitPlasmaBurst(this.tmpEnd.x, this.tmpEnd.y, this.tmpEnd.z, 0.22, 0.94, 1.0, 9);
      this.deps.hud.triggerHitMarker(hitPylon.hp <= 0);
      hitHandled = true;
      if (hitPylon.hp <= 0) {
        hitPylon.alive = false;
        hitPylon.group.visible = false;
        hitPylon.tether.visible = false;
        this.ufoHp -= 120;
        this.hitstopTimer = Math.max(this.hitstopTimer, 0.065);
        this.deps.audio.playExplosion();
        this.deps.particles.emitPlasmaBurst(hitPylon.x, 2.4, hitPylon.z, 0.2, 0.95, 1.0, 22);
        this.deps.gameState.addCash(125);
        this.deps.gameState.addComboScore('SHATTERED', 400, 'cyan');
        this.deps.cityChaos.spawnPickup(hitPylon.x, hitPylon.z);
        this.deps.hud.showToast('Pylon shattered! UFO shields dropping!', 'gold');
        if (this.ufoHp <= 0 || this.pylons.every((p) => !p.alive)) {
          this.triggerPhase2Boss();
        }
      }
    } else if (hitKind === 'MINION' && hitMinion) {
      hitMinion.hp -= 30;
      hitMinion.flashTimer = 0.08;
      // Knockback impulse away from shot direction
      hitMinion.x += this.tmpDir.x * 0.42;
      hitMinion.z += this.tmpDir.z * 0.42;
      hitMinion.group.position.set(hitMinion.x, 0, hitMinion.z);
      this.deps.audio.playHitMarker();
      this.deps.particles.emitPlasmaBurst(this.tmpEnd.x, this.tmpEnd.y, this.tmpEnd.z, 0.2, 1.0, 0.6, 8);
      this.deps.hud.triggerHitMarker(hitMinion.hp <= 0);
      hitHandled = true;
      if (hitMinion.hp <= 0) {
        hitMinion.alive = false;
        hitMinion.muzzleGlint.visible = false;
        this.hitstopTimer = Math.max(this.hitstopTimer, 0.042);
        this.deps.gameState.addComboScore('OVERKILL', 250, 'gold');
        this.spawnCashBill(hitMinion.x, 1.0, hitMinion.z);
        if (Math.random() < 0.42) this.deps.cityChaos.spawnPickup(hitMinion.x + 0.5, hitMinion.z);
      }
    } else if (hitKind === 'UFO') {
      this.ufoHp -= 22;
      this.ufoCoreFlash = 0.1;
      this.deps.audio.playHitMarker();
      this.deps.particles.emitPlasmaBurst(this.tmpEnd.x, this.tmpEnd.y, this.tmpEnd.z, 0.35, 0.95, 1.0, 10);
      this.deps.hud.triggerHitMarker(this.ufoHp <= 0);
      hitHandled = true;
      if (this.ufoHp <= 0) this.triggerPhase2Boss();
    }

    if (!hitHandled) {
      this.deps.cityChaos.hitPropByRay(
        this.tmpOrigin.x,
        this.tmpOrigin.y,
        this.tmpOrigin.z,
        this.tmpDir.x,
        this.tmpDir.y,
        this.tmpDir.z,
        bestT
      );
      if (bestT < 94) {
        this.deps.particles.emitCollisionSparks(
          this.tmpEnd.x,
          Math.max(0.15, this.tmpEnd.y - 0.4),
          this.tmpEnd.z,
          -this.tmpDir.x,
          -this.tmpDir.z
        );
      }
    }

    this.spawnTracer(tracerStart, this.tmpEnd, overdrive ? 0x35e6ff : 0xffe066, 0.085, overdrive ? 0.032 : 0.024);
  }

  private spawnCashBill(x: number, y: number, z: number): void {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.08, 0.24),
      new THREE.MeshBasicMaterial({ color: 0x4cff88 })
    );
    mesh.position.set(x, y, z);
    this.dynamicGroup.add(mesh);
    const a = Math.random() * Math.PI * 2;
    this.cashBills.push({
      mesh,
      x,
      y,
      z,
      vx: Math.cos(a) * (2.5 + Math.random() * 4),
      vy: 3.5 + Math.random() * 3.5,
      vz: Math.sin(a) * (2.5 + Math.random() * 4),
      collected: false,
      age: 0,
    });
  }

  private spawnOrbitalLaser(): void {
    const focus = this.mode === 'DRIVING' ? this.deps.taxi.root.position : new THREE.Vector3(this.playerX, 0, this.playerZ);
    const lx = focus.x + (Math.random() - 0.5) * 9;
    const lz = focus.z + (Math.random() - 0.5) * 9;

    const targetMat = new THREE.MeshBasicMaterial({
      color: 0xff2e44,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const targetRing = new THREE.Mesh(new THREE.RingGeometry(2.1, 2.75, 28), targetMat);
    targetRing.rotation.x = -Math.PI / 2;
    targetRing.position.set(lx, 0.06, lz);
    this.dynamicGroup.add(targetRing);

    const beamMat = createFresnelBeamMat(0xff2e66, 0.85);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.5, 26, 20, 1, true), beamMat);
    beam.position.set(lx, 13, lz);
    beam.visible = false;
    this.dynamicGroup.add(beam);

    this.deps.audio.playLaserCharge();
    this.lasers.push({
      targetRing,
      targetMat,
      beam,
      beamMat,
      x: lx,
      z: lz,
      sweepVx: (Math.random() - 0.5) * 3.2,
      sweepVz: (Math.random() - 0.5) * 3.2,
      phase: 'TELEGRAPH',
      timer: 1.35,
      damageTick: 0,
    });
  }

  private spawnShockwave(x: number, z: number): void {
    const mat = new THREE.MeshBasicMaterial({
      color: 0xffaa22,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(new THREE.RingGeometry(0.85, 1.25, 36), mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, 0.09, z);
    this.dynamicGroup.add(mesh);
    this.shockwaves.push({ mesh, mat, x, z, radius: 1.2, maxRadius: 24, hitPlayer: false });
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
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, 5, 1, true), mat);
    mesh.position.copy(start).addScaledVector(dir, 0.5);
    mesh.quaternion.setFromUnitVectors(THREE.Object3D.DEFAULT_UP, dir.normalize());
    this.tracerGroup.add(mesh);
    this.tracers.push({ mesh, mat, life: 0, maxLife });
  }

  update(rawDt: number): void {
    if (this.hitstopTimer > 0) {
      this.hitstopTimer -= rawDt;
      this.deps.hud.updateAct3(this.getSnapshot());
      return;
    }
    const dt = rawDt;
    this.elapsed += dt;
    this.deps.gameState.tickCombo(dt);

    // Smoothly ramp toxic alien sky + storm lightning
    this.alienMix = Math.min(1, this.alienMix + dt * 0.45);
    this.lightningTimer -= dt;
    if (this.lightningTimer <= 0) {
      this.lightning = 1.0;
      this.lightningTimer = 3.2 + Math.random() * 4.5;
    }
    this.lightning *= Math.exp(-5.5 * dt);

    // Surreal rating gag rotation
    this.ratingGagTimer -= dt;
    if (this.ratingGagTimer <= 0 && this.mode !== 'VICTORY') {
      this.ratingGagTimer = 4.2;
      const gags = [
        ['6.66 \u2605', 'REALITY: 12%'],
        ['4.99 \u2605', 'FEDORA DETECTED'],
        ['ERROR \u2605', 'ALIEN SURGE FEE'],
      ];
      this.ratingGagIndex = (this.ratingGagIndex + 1) % gags.length;
      this.deps.gameState.ratingOverride = gags[this.ratingGagIndex][0];
      this.deps.gameState.ratingTag = gags[this.ratingGagIndex][1];
    }

    if (this.mode === 'VICTORY') {
      this.glitchIntensity = Math.min(1, this.glitchIntensity + dt * 1.1);
      this.victoryTimer -= dt;
      if (this.victoryTimer <= 0) {
        this.deps.gameState.triggerNextActTeaser();
      }
    }

    this.deps.onAtmosphereChange(this.alienMix, this.lightning, this.glitchIntensity);
    this.deps.audio.updateUfoHum(this.mode !== 'VICTORY' && this.mode !== 'DEAD', dt);

    // Rotate Mothership UFO & animate pylons + portals
    if (this.ufoGroup.visible) {
      this.ufoSpinRing.rotation.y += dt * 1.15;
      this.ufoGroup.position.y = UFO_HOME.y + Math.sin(this.elapsed * 1.3) * 0.75;
      this.ufoTractorMat.uniforms.uTime.value = this.elapsed;
      if (this.ufoCoreFlash > 0) {
        this.ufoCoreFlash -= dt;
        this.ufoCoreMat.emissive.setHex(this.ufoCoreFlash > 0 ? 0xffffff : 0x2beeff);
      }
    }
    for (const p of this.pylons) {
      if (!p.alive) continue;
      p.ring.rotation.y += dt * 2.4;
      p.ring.rotation.x = Math.sin(this.elapsed * 2 + p.x) * 0.35;
      if (p.flashTimer > 0) {
        p.flashTimer -= dt;
        p.coreMat.emissive.setHex(p.flashTimer > 0 ? 0xffffff : 0x1ee6ff);
      }
    }
    if (this.portalGroup.visible) {
      for (const pm of this.portalMats) {
        pm.uniforms.uTime.value = this.elapsed;
      }
    }

    // Periodic orbital laser strikes
    if (this.mode === 'DRIVING' || this.mode === 'ON_FOOT') {
      this.laserCooldown -= dt;
      if (this.laserCooldown <= 0 && this.lasers.length < 2) {
        this.spawnOrbitalLaser();
        this.laserCooldown = this.stage === 'BOSS' ? 3.8 : 3.2;
      }
    }

    this.updateLasers(dt);
    this.updateShockwaves(dt);
    this.updateTracers(dt);
    this.updateCashBills(dt);
    this.updateMinions(dt);
    if (this.bossGroup.visible) this.updateBoss(dt);

    if (this.mode === 'DRIVING') {
      this.updateDriving(dt);
    } else if (this.mode === 'ON_FOOT') {
      this.updateOnFoot(dt);
    } else {
      this.deps.audio.updateVehicleAudio(0, 0, 0, false);
    }

    this.deps.hud.updateAct3(this.getSnapshot());
  }

  private updateDriving(dt: number): void {
    const { input, taxi, city, cityChaos, particles, audio, cameraRig, gameState } = this.deps;
    const driveInput = input.getDriveInput();
    const res = taxi.update(dt, driveInput, city.aabbs);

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

    cityChaos.updateDriving(dt, taxi, res.isBoosting, (kind: PowerupKind) => {
      if (kind === 'REPAIR') this.hp = Math.min(this.maxHp, this.hp + 25);
      if (kind === 'AMMO') this.ammo = this.maxAmmo;
      if (kind === 'OVERDRIVE') gameState.overdriveRemaining = 7.0;
    });
    const tx = this.stage === 'BOSS' ? this.bossX : UFO_HOME.x;
    const tz = this.stage === 'BOSS' ? this.bossZ : UFO_HOME.z;
    cityChaos.updateNavChevron(taxi.root.position, tx, tz, 0x28ff99, this.elapsed, this.mode === 'DRIVING');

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
    }

    this.lightUpdateTimer -= dt;
    if (this.lightUpdateTimer <= 0) {
      this.lightUpdateTimer = 0.14;
      this.updateStreetlightPool();
    }

    const spec = taxi.getVehicleSpec();
    audio.updateVehicleAudio(res.speedKmh, Math.max(driveInput.throttle, driveInput.brake), res.driftIntensity, true, res.isBoosting, res.rpm, spec.enginePitchScale, taxi.vehicleId);
    cameraRig.updateChase(dt, taxi.root.position, taxi.heading, res.speedMs, res.isBoosting, taxi.vx, taxi.vz);
  }

  private updateOnFoot(dt: number): void {
    const { input, camera, audio, cityChaos, gameState, hud } = this.deps;
    audio.updateVehicleAudio(0, 0, 0, false);
    cityChaos.updateNavChevron(this.deps.taxi.root.position, 0, 0, 0x28ff99, this.elapsed, false);
    cityChaos.updateOnFoot(dt, this.playerX, this.playerZ, (kind: PowerupKind) => {
      if (kind === 'REPAIR') {
        this.hp = Math.min(this.maxHp, this.hp + 30);
        hud.showToast('REPAIR +30 HP', 'gold');
      } else if (kind === 'AMMO') {
        this.ammo = this.maxAmmo;
        this.reloadTimer = 0;
        hud.showToast('AMMO FULL', 'info');
      } else if (kind === 'OVERDRIVE') {
        gameState.overdriveRemaining = 7.0;
        this.ammo = this.maxAmmo;
        this.reloadTimer = 0;
        hud.showToast('OVERDRIVE! 2X FIRE RATE', 'info');
      }
    });

    const { dx, dy } = input.consumeMouseDelta();
    const sens = 0.0022;
    this.playerYaw -= dx * sens;
    this.playerPitch = Math.max(-0.8, Math.min(0.95, this.playerPitch - dy * sens));

    const moveF = (input.isKeyDown('KeyW') || input.isKeyDown('ArrowUp') ? 1 : 0) -
      (input.isKeyDown('KeyS') || input.isKeyDown('ArrowDown') ? 1 : 0);
    const moveR = (input.isKeyDown('KeyD') || input.isKeyDown('ArrowRight') ? 1 : 0) -
      (input.isKeyDown('KeyA') || input.isKeyDown('ArrowLeft') ? 1 : 0);
    const sprinting = input.isKeyDown('ShiftLeft') || input.isKeyDown('ShiftRight');
    const speed = sprinting ? 9.4 : 5.8;

    let mvx = -Math.sin(this.playerYaw) * moveF + Math.cos(this.playerYaw) * moveR;
    let mvz = -Math.cos(this.playerYaw) * moveF - Math.sin(this.playerYaw) * moveR;
    const len = Math.hypot(mvx, mvz);
    if (len > 1e-4) {
      mvx = (mvx / len) * speed;
      mvz = (mvz / len) * speed;
      this.bobPhase += dt * (sprinting ? 13 : 8.5);
    }

    this.playerX += mvx * dt;
    this.playerZ += mvz * dt;
    this.resolvePlayerCollisions(0.55);

    if (this.fireCooldown > 0) this.fireCooldown -= dt;
    if (this.reloadTimer > 0) {
      this.reloadTimer -= dt;
      if (this.reloadTimer <= 0) this.ammo = this.maxAmmo;
    }
    if (input.isMouseButtonDown(0)) this.tryFire();

    if (this.muzzleFlashTimer > 0) {
      this.muzzleFlashTimer -= dt;
      this.muzzleFlashMesh.visible = true;
      this.muzzleFlashMesh.rotation.z = Math.random() * Math.PI;
      this.muzzleLight.intensity = 9.0;
    } else {
      this.muzzleFlashMesh.visible = false;
      this.muzzleLight.intensity = 0;
    }

    this.recoilKick *= Math.exp(-16 * dt);
    this.recoilPitch *= Math.exp(-12 * dt);
    this.swayX += (-dx * 0.0005 - this.swayX) * (1 - Math.exp(-12 * dt));
    this.swayY += (dy * 0.0004 - this.swayY) * (1 - Math.exp(-12 * dt));

    const bobX = len > 1e-4 ? Math.cos(this.bobPhase * 0.5) * 0.012 : 0;
    const bobY = len > 1e-4 ? Math.abs(Math.sin(this.bobPhase)) * 0.018 : 0;
    const reloadTilt = this.reloadTimer > 0 ? Math.sin((1 - this.reloadTimer / 1.2) * Math.PI) : 0;

    this.weaponRoot.position.set(0.28 + bobX + this.swayX, -0.26 - bobY + this.swayY - reloadTilt * 0.14, -0.46 + this.recoilKick);
    this.weaponRoot.rotation.set(this.recoilKick * 1.4 - reloadTilt * 0.65, this.swayX * 2.0, reloadTilt * 0.35);

    let sx = 0;
    let sy = 0;
    if (this.fpsShakeTrauma > 0.001) {
      const m = this.fpsShakeTrauma * this.fpsShakeTrauma * 0.14;
      sx = (Math.random() * 2 - 1) * m;
      sy = (Math.random() * 2 - 1) * m;
      this.fpsShakeTrauma = Math.max(0, this.fpsShakeTrauma - dt * 3.8);
    }

    camera.position.set(this.playerX + sx, 1.65 + bobY * 0.6 + sy, this.playerZ);
    camera.rotation.order = 'YXZ';
    camera.rotation.y = this.playerYaw;
    camera.rotation.x = this.playerPitch + this.recoilPitch;
    camera.rotation.z = 0;

    this.lightUpdateTimer -= dt;
    if (this.lightUpdateTimer <= 0) {
      this.lightUpdateTimer = 0.2;
      this.updateStreetlightPoolAt(this.playerX, this.playerZ);
    }
  }

  private updateLasers(dt: number): void {
    const px = this.mode === 'DRIVING' ? this.deps.taxi.root.position.x : this.playerX;
    const pz = this.mode === 'DRIVING' ? this.deps.taxi.root.position.z : this.playerZ;

    for (let i = this.lasers.length - 1; i >= 0; i--) {
      const l = this.lasers[i];
      l.timer -= dt;
      l.beamMat.uniforms.uTime.value = this.elapsed;

      if (l.phase === 'TELEGRAPH') {
        const s = 0.8 + Math.sin(this.elapsed * 18) * 0.14;
        l.targetRing.scale.setScalar(s);
        if (l.timer <= 0) {
          l.phase = 'FIRE';
          l.timer = 0.85;
          l.beam.visible = true;
          this.deps.audio.playLaserZap();
          this.deps.cameraRig.addShake(0.32);
          this.fpsShakeTrauma = Math.max(this.fpsShakeTrauma, 0.35);
          this.deps.particles.emitPlasmaBurst(l.x, 0.6, l.z, 1.0, 0.22, 0.45, 16);
        }
      } else {
        l.x += l.sweepVx * dt;
        l.z += l.sweepVz * dt;
        l.targetRing.position.set(l.x, 0.06, l.z);
        l.beam.position.set(l.x, 13, l.z);
        l.damageTick -= dt;
        if (l.damageTick <= 0 && Math.hypot(px - l.x, pz - l.z) < 2.8) {
          l.damageTick = 0.35;
          this.damagePlayer(10);
        }
        if (l.timer <= 0) {
          this.dynamicGroup.remove(l.targetRing);
          this.dynamicGroup.remove(l.beam);
          l.targetRing.geometry.dispose();
          l.targetMat.dispose();
          l.beam.geometry.dispose();
          l.beamMat.dispose();
          this.lasers.splice(i, 1);
        }
      }
    }
  }

  private updateShockwaves(dt: number): void {
    const px = this.mode === 'DRIVING' ? this.deps.taxi.root.position.x : this.playerX;
    const pz = this.mode === 'DRIVING' ? this.deps.taxi.root.position.z : this.playerZ;

    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const sw = this.shockwaves[i];
      sw.radius += dt * 13.5;
      sw.mesh.scale.setScalar(sw.radius);
      sw.mat.opacity = Math.max(0, (1 - sw.radius / sw.maxRadius) * 0.85);
      if (!sw.hitPlayer && Math.abs(Math.hypot(px - sw.x, pz - sw.z) - sw.radius) < 1.15) {
        sw.hitPlayer = true;
        this.damagePlayer(12);
      }
      if (sw.radius >= sw.maxRadius) {
        this.dynamicGroup.remove(sw.mesh);
        sw.mesh.geometry.dispose();
        sw.mat.dispose();
        this.shockwaves.splice(i, 1);
      }
    }
  }

  private updateBoss(dt: number): void {
    if (!this.bossAlive) {
      if (this.bossDeathTilt < Math.PI / 2 - 0.05) {
        this.bossDeathTilt += dt * 2.8;
        this.bossGroup.rotation.x = -this.bossDeathTilt;
      }
      return;
    }

    const px = this.mode === 'DRIVING' ? this.deps.taxi.root.position.x : this.playerX;
    const pz = this.mode === 'DRIVING' ? this.deps.taxi.root.position.z : this.playerZ;
    this.bossGroup.rotation.y = Math.atan2(px - this.bossX, pz - this.bossZ);

    this.bossX += this.bossStrafeDir * 2.6 * dt;
    if (Math.abs(this.bossX) > 7.5) this.bossStrafeDir *= -1;
    this.bossGroup.position.set(this.bossX, 0, this.bossZ);

    if (this.bossFlash > 0) {
      this.bossFlash -= dt;
      this.bossCoatMat.emissive.setHex(this.bossFlash > 0 ? 0xffbb33 : 0x000000);
    }

    if (this.mode !== 'DRIVING' && this.mode !== 'ON_FOOT') return;

    // Fan volley attack
    if (this.bossTelegraph > 0) {
      this.bossTelegraph -= dt;
      this.bossMuzzleGlint.visible = true;
      if (this.bossTelegraph <= 0) {
        this.bossMuzzleGlint.visible = false;
        this.bossFireVolley(px, pz);
        this.bossFireCooldown = 2.0;
      }
    } else {
      this.bossFireCooldown -= dt;
      if (this.bossFireCooldown <= 0) this.bossTelegraph = 0.4;
    }

    // Shockwave ring attack
    this.bossShockwaveCooldown -= dt;
    if (this.bossShockwaveCooldown <= 0) {
      this.bossShockwaveCooldown = 5.4;
      this.spawnShockwave(this.bossX, this.bossZ);
      this.deps.audio.playLaserZap();
    }

    // Summon minions through side portals
    this.bossSummonCooldown -= dt;
    if (this.bossSummonCooldown <= 0 && this.minions.filter((m) => m.alive).length < 3) {
      this.bossSummonCooldown = 7.5;
      const sx = Math.random() > 0.5 ? -10.5 : 10.5;
      this.spawnMinion(sx, 12, false);
      this.deps.particles.emitPlasmaBurst(sx, 1.5, 12, 1.0, 0.25, 0.85, 12);
      this.deps.audio.playPortalWhoosh();
    }
  }

  private bossFireVolley(tx: number, tz: number): void {
    this.deps.audio.playEnemyShot();
    const start = new THREE.Vector3(this.bossX, 2.05, this.bossZ);
    const baseAngle = Math.atan2(tx - this.bossX, tz - this.bossZ);
    for (let i = -2; i <= 2; i++) {
      const a = baseAngle + i * 0.12;
      const end = new THREE.Vector3(this.bossX + Math.sin(a) * 38, 1.2, this.bossZ + Math.cos(a) * 38);
      this.spawnTracer(start, end, 0xffaa22, 0.16, 0.036);
    }
    if (Math.hypot(tx - this.bossX, tz - this.bossZ) < 28 && Math.random() < 0.55) {
      this.damagePlayer(9);
    }
  }

  private updateMinions(dt: number): void {
    const px = this.mode === 'DRIVING' ? this.deps.taxi.root.position.x : this.playerX;
    const pz = this.mode === 'DRIVING' ? this.deps.taxi.root.position.z : this.playerZ;

    for (const m of this.minions) {
      if (m.flashTimer > 0) {
        m.flashTimer -= dt;
        m.bodyMat.emissive.setHex(m.flashTimer > 0 ? 0xffffff : 0x093022);
      }
      if (!m.alive) {
        if (m.deathTilt < Math.PI / 2 - 0.05) {
          m.deathTilt += dt * 4.2;
          m.group.rotation.x = -m.deathTilt;
        }
        continue;
      }

      const dx = px - m.x;
      const dz = pz - m.z;
      const dist = Math.hypot(dx, dz);
      m.group.rotation.y = Math.atan2(dx, dz);

      m.strafeTimer -= dt;
      if (m.strafeTimer <= 0) {
        m.strafeDir *= -1;
        m.strafeTimer = 1.2 + Math.random() * 1.3;
      }
      const nx = dist > 0.01 ? dx / dist : 0;
      const nz = dist > 0.01 ? dz / dist : 1;
      m.x += -nz * m.strafeDir * 2.2 * dt;
      m.z += nx * m.strafeDir * 2.2 * dt;
      m.x = Math.max(-14, Math.min(14, m.x));
      m.z = Math.max(-28, Math.min(28, m.z));
      m.group.position.set(m.x, 0, m.z);

      if (this.mode === 'ON_FOOT' && dist < 34) {
        if (m.telegraphTimer > 0) {
          m.telegraphTimer -= dt;
          m.muzzleGlint.visible = true;
          if (m.telegraphTimer <= 0) {
            m.muzzleGlint.visible = false;
            this.deps.audio.playEnemyShot();
            const end = new THREE.Vector3(
              px + (Math.random() - 0.5) * 1.6,
              1.35,
              pz + (Math.random() - 0.5) * 1.6
            );
            this.spawnTracer(new THREE.Vector3(m.x, 1.2, m.z), end, 0x28ff99, 0.12, 0.022);
            if (Math.hypot(end.x - px, end.z - pz) < 1.1) this.damagePlayer(6);
            m.fireCooldown = 1.6 + Math.random() * 1.0;
          }
        } else {
          m.fireCooldown -= dt;
          if (m.fireCooldown <= 0) m.telegraphTimer = 0.34;
        }
      }
    }
  }

  private damagePlayer(amount: number): void {
    if (this.mode !== 'DRIVING' && this.mode !== 'ON_FOOT') return;
    this.hp = Math.max(0, this.hp - amount);
    this.fpsShakeTrauma = Math.min(1, this.fpsShakeTrauma + 0.38);
    this.deps.cameraRig.addShake(0.28);
    this.deps.audio.playPlayerDamage();
    this.deps.hud.flashDamage();

    if (this.hp <= 0) {
      this.mode = 'DEAD';
      this.weaponRoot.visible = false;
      this.deps.input.exitPointerLock();
      this.deps.hud.setFlatlinedVisible(true, 'ACT 3');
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

  private updateCashBills(dt: number): void {
    const px = this.mode === 'DRIVING' ? this.deps.taxi.root.position.x : this.playerX;
    const pz = this.mode === 'DRIVING' ? this.deps.taxi.root.position.z : this.playerZ;
    for (const c of this.cashBills) {
      if (c.collected) continue;
      c.age += dt;
      if (c.y > 0.35) {
        c.vy -= 9.5 * dt;
        c.x += c.vx * dt;
        c.y = Math.max(0.35, c.y + c.vy * dt);
        c.z += c.vz * dt;
      }
      c.mesh.position.set(c.x, c.y + Math.sin(c.age * 4) * 0.06, c.z);
      c.mesh.rotation.y += dt * 3;
      if (Math.hypot(px - c.x, pz - c.z) < 2.6) {
        c.collected = true;
        c.mesh.visible = false;
        this.deps.gameState.addCash(15);
        this.deps.audio.playCashPickup();
      }
    }
  }

  private resolvePlayerCollisions(radius: number): void {
    const solids = [...this.deps.city.aabbs, this.deps.taxi.getTaxiAABB()];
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

  private updateStreetlightPool(): void {
    const p = this.deps.taxi.root.position;
    this.updateStreetlightPoolAt(p.x, p.z);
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
      if (item) pool[i].position.set(item.anchor.x, item.anchor.y, item.anchor.z);
    }
  }
}
