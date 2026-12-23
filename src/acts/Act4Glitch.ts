import * as THREE from 'three';
import type { ActController, GameStateManager } from '../core/GameState';
import type { InputManager } from '../core/InputManager';
import type { AudioEngine } from '../core/AudioEngine';
import type { CameraRig } from '../core/CameraRig';
import type { BuildingAABB, CityData, StreetlightAnchor } from '../world/CityGenerator';
import type { ParticleSystem } from '../world/ParticleSystem';
import type { Taxi } from '../entities/Taxi';
import type { HUD } from '../ui/HUD';

export type Act4Mode = 'DRIVING' | 'ON_FOOT' | 'DEAD' | 'FINALE';
export type Act4Stage = 'STAGE1_SWARM' | 'STAGE2_CORE';

export interface Act4Snapshot {
  mode: Act4Mode;
  stage: Act4Stage;
  hp: number;
  maxHp: number;
  ammo: number;
  maxAmmo: number;
  isReloading: boolean;
  dronesRemaining: number;
  nodesRemaining: number;
  coreHp: number;
  coreMaxHp: number;
  coreExposed: boolean;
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
}

export interface Act4Dependencies {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  canvas: HTMLCanvasElement;
  gameState: GameStateManager;
  input: InputManager;
  audio: AudioEngine;
  cameraRig: CameraRig;
  city: CityData;
  particles: ParticleSystem;
  taxi: Taxi;
  hud: HUD;
  streetLightPool: THREE.PointLight[];
  onAtmosphereChange: (slopMix: number, glitch: number, fovBreath: number, rollRad: number) => void;
}

interface GlitchDrone {
  group: THREE.Group;
  bodyMat: THREE.MeshStandardMaterial;
  x: number;
  z: number;
  hp: number;
  alive: boolean;
  strafeDir: number;
  strafeTimer: number;
  fireCooldown: number;
  flashTimer: number;
  deathTilt: number;
}

interface PopupPanel {
  mesh: THREE.Mesh;
  x: number;
  y: number;
  z: number;
  alive: boolean;
  phase: number;
}

interface HallucinationNode {
  mesh: THREE.Mesh;
  mat: THREE.MeshStandardMaterial;
  tether: THREE.Mesh;
  angle: number;
  x: number;
  y: number;
  z: number;
  hp: number;
  alive: boolean;
  flashTimer: number;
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

interface ConfettiPiece {
  mesh: THREE.Mesh;
  vx: number;
  vy: number;
  vz: number;
  rx: number;
  ry: number;
}

const CORE_HOME = { x: 0, y: 7.5, z: 14 };

function createSlopTextTexture(
  title: string,
  sub: string,
  bgHex: string,
  borderHex: string,
  textHex: string
): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 192;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, c.width, c.height);

  ctx.strokeStyle = borderHex;
  ctx.lineWidth = 10;
  ctx.strokeRect(8, 8, c.width - 16, c.height - 16);

  // Subtle glitch stripe bars
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.fillRect(0, 42, c.width, 8);
  ctx.fillRect(0, 128, c.width, 6);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = textHex;
  ctx.font = 'bold 48px "Impact", "Arial Black", sans-serif';
  ctx.fillText(title, c.width / 2, sub ? 78 : 96);

  if (sub) {
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 26px "Consolas", monospace';
    ctx.fillText(sub, c.width / 2, 134);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createGlitchPortalMat(colorA: number, colorB: number): THREE.ShaderMaterial {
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
        float swirl = sin(a * 6.0 + r * 16.0 - uTime * 6.0) * 0.5 + 0.5;
        float ring = exp(-pow(max(abs(r - 0.72), 0.001) / 0.14, 2.0));
        vec3 col = mix(uColorA, uColorB, swirl);
        float alpha = clamp((smoothstep(0.95, 0.12, r) * (0.42 + 0.48 * swirl) + ring * 0.85) * smoothstep(1.0, 0.8, r), 0.0, 1.0);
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

function buildSixFingerThumbsUp(): THREE.Group {
  const g = new THREE.Group();
  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xffd24a,
    emissive: new THREE.Color(0x663b00),
    emissiveIntensity: 0.45,
    roughness: 0.35,
    metalness: 0.2,
  });
  // Slightly chunky palm
  const palm = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.85, 0.72), skinMat);
  g.add(palm);
  // Giant enthusiastic thumb
  const thumb = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 1.65, 8), skinMat);
  thumb.position.set(-0.78, 1.55, 0);
  thumb.rotation.z = 0.22;
  g.add(thumb);
  // Curled 6 fingers (deliberate AI-slop anatomy!)
  for (let i = 0; i < 6; i++) {
    const fy = -0.68 + i * 0.28;
    const finger = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.92, 6), skinMat);
    finger.rotation.z = Math.PI / 2;
    finger.position.set(0.98, fy, 0.12 + (i % 2) * 0.08);
    g.add(finger);
  }
  // Glowing cuff
  const cuff = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 0.55, 0.9),
    new THREE.MeshBasicMaterial({ color: 0xff2ea6 })
  );
  cuff.position.set(-0.1, -1.2, 0);
  g.add(cuff);
  return g;
}

function buildFloatingTaxiClone(): THREE.Group {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0xf5c028,
    emissive: new THREE.Color(0x4a3000),
    emissiveIntensity: 0.35,
    roughness: 0.32,
  });
  const wireMat = new THREE.MeshBasicMaterial({ color: 0x35e6ff, wireframe: true });
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.72, 4.1), bodyMat);
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.62, 1.9), bodyMat);
  cabin.position.set(0, 0.62, -0.15);
  const shell = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.45, 4.3), wireMat);
  shell.position.y = 0.3;
  g.add(body, cabin, shell);
  return g;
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
  if (tmax >= 0 && tmin <= tmax && tmin <= maxDist) return tmin >= 0 ? tmin : 0;
  return null;
}

export class Act4Glitch implements ActController {
  readonly id = 'ACT4_GLITCH' as const;

  private readonly deps: Act4Dependencies;
  private readonly worldGroup = new THREE.Group();
  private readonly propsGroup = new THREE.Group();
  private readonly dynamicGroup = new THREE.Group();
  private readonly tracerGroup = new THREE.Group();
  private readonly finaleGroup = new THREE.Group();

  // Floating AI-slop animated props
  private readonly floatingHands: THREE.Group[] = [];
  private readonly floatingCabs: THREE.Group[] = [];
  private readonly wireRings: THREE.Mesh[] = [];
  private readonly portalMats: THREE.ShaderMaterial[] = [];

  // Stage 2: Algorithm / Prompt Core
  private readonly coreGroup = new THREE.Group();
  private readonly coreMesh: THREE.Mesh;
  private readonly coreCage: THREE.Mesh;
  private readonly coreMat: THREE.MeshStandardMaterial;
  private readonly coreLight: THREE.PointLight;
  private coreHp = 480;
  private readonly coreMaxHp = 480;
  private coreFlash = 0;
  private coreShockwaveCd = 4.6;
  private coreSummonCd = 6.5;

  // First-person Tommy Gun viewmodel
  private readonly weaponRoot = new THREE.Group();
  private readonly muzzleFlashMesh: THREE.Mesh;
  private readonly muzzleLight: THREE.PointLight;
  private readonly muzzleTipAnchor = new THREE.Object3D();

  // Dynamic entities
  private drones: GlitchDrone[] = [];
  private popups: PopupPanel[] = [];
  private nodes: HallucinationNode[] = [];
  private shockwaves: ShockwaveRing[] = [];
  private tracers: Tracer[] = [];
  private confetti: ConfettiPiece[] = [];

  // State
  private mode: Act4Mode = 'DRIVING';
  private stage: Act4Stage = 'STAGE1_SWARM';
  private elapsed = 0;
  private slopMix = 0;
  private glitchLevel = 0.25;
  private finaleTimer = -1;
  private gagTimer = 3.2;
  private gagIndex = 0;

  // Player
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

  constructor(deps: Act4Dependencies) {
    this.deps = deps;

    this.worldGroup.visible = false;
    this.worldGroup.add(this.propsGroup, this.dynamicGroup, this.tracerGroup, this.finaleGroup);

    // ================= 1. ABSURD FLOATING AI-SLOP PROPS =================
    const handL = buildSixFingerThumbsUp();
    handL.position.set(-10.5, 8.2, 6.0);
    this.propsGroup.add(handL);
    this.floatingHands.push(handL);

    const handR = buildSixFingerThumbsUp();
    handR.position.set(10.5, 9.4, 15.0);
    handR.scale.x = -1;
    this.propsGroup.add(handR);
    this.floatingHands.push(handR);

    // Garbled fake AI-slop billboards elevated cleanly above road lanes
    const billboards = [
      { text: 'DELVERABLE!', sub: 'Q4 SYNERGY 8K HDR', x: -11, y: 12.2, z: 20, ry: 0.35, bg: '#260822', b: '#ff3da6', fg: '#ffd24a' },
      { text: '5 STARS SYNERGY', sub: 'MANDATORY ENTHUSIASM', x: 11.5, y: 12.8, z: 10, ry: -0.45, bg: '#071f2b', b: '#35e6ff', fg: '#35e6ff' },
      { text: 'PROMPT: TAXI COOL 8K', sub: 'REALISTIC RAIN NO HANDS', x: 0, y: 14.5, z: 26, ry: 0, bg: '#211805', b: '#ffd24a', fg: '#ff52a2' },
      { text: 'TRENDNG DRIVER #1', sub: 'NO REFUNDS GENERATED', x: -14, y: 6.2, z: -2, ry: 0.85, bg: '#160b2e', b: '#a855f7', fg: '#4aff9d' },
    ];
    for (const bb of billboards) {
      const tex = createSlopTextTexture(bb.text, bb.sub, bb.bg, bb.b, bb.fg);
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(7.2, 2.7, 0.28),
        new THREE.MeshBasicMaterial({ map: tex })
      );
      mesh.position.set(bb.x, bb.y, bb.z);
      mesh.rotation.y = bb.ry;
      this.propsGroup.add(mesh);
    }

    // Glitching floating taxi clones
    const cloneCoords = [
      { x: -8.5, y: 6.8, z: -8, rx: 0.25, rz: 2.9 },
      { x: 9.0, y: 7.5, z: 2, rx: -0.3, rz: 0.5 },
      { x: 3.5, y: 10.6, z: 21, rx: 0.15, rz: -0.4 },
    ];
    for (const cc of cloneCoords) {
      const cab = buildFloatingTaxiClone();
      cab.position.set(cc.x, cc.y, cc.z);
      cab.rotation.set(cc.rx, Math.random() * Math.PI, cc.rz);
      this.propsGroup.add(cab);
      this.floatingCabs.push(cab);
    }

    // Morphing wireframe rings / torus knots
    const wireColors = [0x35e6ff, 0xff3da6, 0xffd24a];
    for (let i = 0; i < 3; i++) {
      const geo = i === 1
        ? new THREE.TorusKnotGeometry(2.6, 0.25, 48, 8)
        : new THREE.TorusGeometry(5.5 + i * 2.2, 0.18, 8, 28);
      const ring = new THREE.Mesh(
        geo,
        new THREE.MeshBasicMaterial({ color: wireColors[i], wireframe: true, transparent: true, opacity: 0.65 })
      );
      ring.position.set(0, 12.5 + i * 1.6, 12);
      this.propsGroup.add(ring);
      this.wireRings.push(ring);
    }

    // Distorted spawn portals
    const portalCoords = [
      { x: -9.5, y: 2.2, z: 12, cA: 0xff2ea6, cB: 0x35e6ff },
      { x: 9.5, y: 2.2, z: 12, cA: 0xffd24a, cB: 0x9b3dff },
    ];
    for (const pc of portalCoords) {
      const pm = createGlitchPortalMat(pc.cA, pc.cB);
      this.portalMats.push(pm);
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 4.4), pm);
      mesh.position.set(pc.x, pc.y, pc.z);
      this.propsGroup.add(mesh);
    }

    // ================= 2. STAGE 2: THE PROMPT CORE =================
    this.coreMat = new THREE.MeshStandardMaterial({
      color: 0xff4fa3,
      emissive: new THREE.Color(0xff2ea6),
      emissiveIntensity: 1.85,
      roughness: 0.18,
      metalness: 0.65,
    });
    this.coreMesh = new THREE.Mesh(new THREE.IcosahedronGeometry(2.1, 1), this.coreMat);
    this.coreGroup.add(this.coreMesh);

    this.coreCage = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.95, 0),
      new THREE.MeshBasicMaterial({ color: 0x35e6ff, wireframe: true })
    );
    this.coreGroup.add(this.coreCage);

    this.coreLight = new THREE.PointLight(0xff3da6, 26, 36, 1.5);
    this.coreGroup.add(this.coreLight);
    this.coreGroup.position.set(CORE_HOME.x, CORE_HOME.y, CORE_HOME.z);
    this.coreGroup.visible = false;
    this.worldGroup.add(this.coreGroup);

    this.deps.scene.add(this.worldGroup);

    // ================= 3. FPS TOMMY GUN VIEWMODEL =================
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

    const muzzleFlash = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.14, 0),
      new THREE.MeshBasicMaterial({
        color: 0x35e6ff,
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

    const muzzleLight = new THREE.PointLight(0x35e6ff, 0, 8.5, 2.0);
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
    this.deps.audio.playDistortedChime();
    this.deps.audio.playErrorBeep();
    this.deps.hud.showDialogue(
      'Act IV · AI-Slop Apocalypse',
      '"The city has been fine-tuned too far. Exit [E] and purge the T-posing passengers & the Prompt Core!"'
    );
    this.deps.hud.showToast('WARNING: REALITY HALLUCINATING — PRESS [E] TO FIGHT', 'warn');
  }

  exit(): void {
    this.worldGroup.visible = false;
    this.weaponRoot.visible = false;
    this.deps.input.exitPointerLock();
    this.deps.audio.updateVehicleAudio(0, 0, 0, false);
    this.deps.audio.updateGlitchStutter(false, 0);
    this.deps.onAtmosphereChange(0, 0, 0, 0);
    this.deps.hud.setCookieSpamVisible(false);
    this.unbindE?.();
    this.unbindF?.();
    this.unbindE = null;
    this.unbindF = null;
    this.deps.canvas.removeEventListener('mousedown', this.onCanvasMouseDownBound);
    this.clearDynamic();
  }

  reset(): void {
    this.clearDynamic();
    this.mode = 'DRIVING';
    this.stage = 'STAGE1_SWARM';
    this.slopMix = 0.65;
    this.glitchLevel = 0.22;
    this.finaleTimer = -1;
    this.coreGroup.visible = false;
    this.coreHp = this.coreMaxHp;
    this.coreFlash = 0;
    this.coreShockwaveCd = 4.6;
    this.coreSummonCd = 6.5;

    this.hp = this.maxHp;
    this.ammo = this.maxAmmo;
    this.fireCooldown = 0;
    this.reloadTimer = 0;
    this.muzzleFlashTimer = 0;
    this.recoilKick = 0;
    this.recoilPitch = 0;
    this.fpsShakeTrauma = 0;

    this.deps.gameState.ratingOverride = 'NaN \u2605';
    this.deps.gameState.ratingTag = 'RATE US 5 STARS OR ELSE';
    this.deps.gameState.weirdness = 999;
    this.deps.hud.setFlatlinedVisible(false);
    this.deps.hud.setCookieSpamVisible(true);

    this.deps.input.exitPointerLock();
    this.weaponRoot.visible = false;
    this.deps.camera.fov = 58;
    this.deps.camera.rotation.z = 0;
    this.deps.camera.updateProjectionMatrix();
    this.deps.particles.clear();
    this.deps.taxi.reset(0, -24, 0);
    this.deps.taxi.setOccupied(false);
    this.deps.cameraRig.snapBehind(this.deps.taxi.root.position, this.deps.taxi.heading);

    // Stage 1: Spawn 6 glitched T-posing 6-fingered passenger drones + 3 shootable pop-ups
    const spawns = [
      { x: -6.5, z: 10 },
      { x: 6.5, z: 10 },
      { x: -3.5, z: 15 },
      { x: 3.5, z: 15 },
      { x: 0, z: 19 },
      { x: 0, z: 8 },
    ];
    for (const s of spawns) {
      this.spawnGlitchDrone(s.x, s.z);
    }

    const popupDefs = [
      { title: 'ACCEPT 4,291', sub: 'COOKIES? [SHOOT TO CLOSE]', x: -5.5, y: 3.1, z: 4.5, bg: '#1e1030', b: '#ff3da6', fg: '#ffd24a' },
      { title: 'UPGRADE TO', sub: '5★ PRO+ ($99.99/SEC)', x: 5.5, y: 3.3, z: 4.5, bg: '#082430', b: '#35e6ff', fg: '#4aff9d' },
      { title: 'VERIFY HUMAN', sub: 'SELECT ALL TAXIS (0/9)', x: 0, y: 4.2, z: 10.5, bg: '#2c1905', b: '#ffd24a', fg: '#ff6b7a' },
    ];
    for (const pd of popupDefs) {
      const tex = createSlopTextTexture(pd.title, pd.sub, pd.bg, pd.b, pd.fg);
      const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(3.4, 1.35),
        new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide })
      );
      mesh.position.set(pd.x, pd.y, pd.z);
      this.dynamicGroup.add(mesh);
      this.popups.push({ mesh, x: pd.x, y: pd.y, z: pd.z, alive: true, phase: Math.random() * 6.28 });
    }

    this.deps.onAtmosphereChange(this.slopMix, this.glitchLevel, 0, 0);
    this.updateStreetlightPool();
  }

  private clearDynamic(): void {
    this.dynamicGroup.clear();
    this.tracerGroup.clear();
    this.finaleGroup.clear();
    this.drones.length = 0;
    this.popups.length = 0;
    this.nodes.length = 0;
    this.shockwaves.length = 0;
    this.tracers.length = 0;
    this.confetti.length = 0;
  }

  private spawnGlitchDrone(x: number, z: number): void {
    const group = new THREE.Group();
    const colors = [0xff2ea6, 0x35e6ff, 0xffd24a];
    const tint = colors[Math.floor(Math.random() * colors.length)];
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x201528,
      emissive: new THREE.Color(tint),
      emissiveIntensity: 0.42,
      roughness: 0.45,
    });
    const wireMat = new THREE.MeshBasicMaterial({ color: tint, wireframe: true });

    // Rigid T-posing torso + outstretched arms with 6 splayed fingers each!
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.35, 0.36), bodyMat);
    torso.position.y = 1.05;
    group.add(torso);

    const arms = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.2, 0.2), bodyMat);
    arms.position.y = 1.48;
    group.add(arms);

    for (const side of [-1, 1]) {
      for (let f = 0; f < 6; f++) {
        const finger = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 0.04), new THREE.MeshBasicMaterial({ color: 0xffd24a }));
        finger.position.set(side * 1.15, 1.34 + f * 0.055, (f - 2.5) * 0.035);
        group.add(finger);
      }
    }

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.42), bodyMat);
    head.position.y = 1.96;
    group.add(head);

    const halo = new THREE.Mesh(new THREE.BoxGeometry(0.9, 2.2, 0.6), wireMat);
    halo.position.y = 1.12;
    group.add(halo);

    group.position.set(x, 0, z);
    this.dynamicGroup.add(group);

    this.drones.push({
      group,
      bodyMat,
      x,
      z,
      hp: 60,
      alive: true,
      strafeDir: Math.random() > 0.5 ? 1 : -1,
      strafeTimer: 1.0 + Math.random() * 1.4,
      fireCooldown: 1.4 + Math.random() * 1.4,
      flashTimer: 0,
      deathTilt: 0,
    });
  }

  private enterStage2Core(): void {
    if (this.stage === 'STAGE2_CORE') return;
    this.stage = 'STAGE2_CORE';
    this.coreGroup.visible = true;
    this.coreHp = this.coreMaxHp;
    this.deps.audio.playBossSting();
    this.deps.particles.emitPlasmaBurst(CORE_HOME.x, CORE_HOME.y, CORE_HOME.z, 1.0, 0.25, 0.85, 30);

    // Spawn 3 orbiting Hallucination Nodes tethered to the Prompt Core
    const nodeColors = [0x35e6ff, 0xff3da6, 0xffd24a];
    for (let i = 0; i < 3; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: nodeColors[i],
        emissive: new THREE.Color(nodeColors[i]),
        emissiveIntensity: 2.0,
        roughness: 0.2,
      });
      const mesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.95, 0), mat);
      this.dynamicGroup.add(mesh);

      const tether = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.08, 1, 6, 1, true),
        new THREE.MeshBasicMaterial({
          color: nodeColors[i],
          transparent: true,
          opacity: 0.6,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      this.dynamicGroup.add(tether);

      this.nodes.push({
        mesh,
        mat,
        tether,
        angle: (i / 3) * Math.PI * 2,
        x: CORE_HOME.x,
        y: CORE_HOME.y - 2.2,
        z: CORE_HOME.z,
        hp: 110,
        alive: true,
        flashTimer: 0,
      });
    }

    this.deps.hud.showDialogue(
      'THE PROMPT CORE',
      '"ERROR: TOO MANY FINGERS DETECTED. Destroy the 3 orbiting Hallucination Nodes to expose the Core!"'
    );
    this.deps.hud.showToast('STAGE 2: DESTROY THE 3 HALLUCINATION NODES', 'warn');
  }

  private triggerFinale(): void {
    this.mode = 'FINALE';
    this.finaleTimer = 2.6;
    this.coreGroup.visible = false;
    this.weaponRoot.visible = false;
    this.deps.input.exitPointerLock();
    this.deps.hud.setCookieSpamVisible(false);
    this.deps.audio.playBrokenFanfare();
    this.deps.gameState.addCash(5000);
    this.deps.gameState.weirdness = 999;

    this.deps.particles.emitPlasmaBurst(CORE_HOME.x, CORE_HOME.y, CORE_HOME.z, 1.0, 0.85, 0.2, 48);
    this.deps.particles.emitPlasmaBurst(CORE_HOME.x, CORE_HOME.y, CORE_HOME.z, 0.2, 0.95, 1.0, 42);

    // Slow-mo confetti of green dollars & golden 3D stars
    const dollarGeo = new THREE.BoxGeometry(0.65, 0.08, 0.34);
    const dollarMat = new THREE.MeshBasicMaterial({ color: 0x38ff7a });
    const starGeo = new THREE.OctahedronGeometry(0.45, 0);
    const starMat = new THREE.MeshBasicMaterial({ color: 0xffd24a });

    for (let i = 0; i < 64; i++) {
      const isStar = i % 2 === 0;
      const mesh = new THREE.Mesh(isStar ? starGeo : dollarGeo, isStar ? starMat : dollarMat);
      mesh.position.set(CORE_HOME.x, CORE_HOME.y, CORE_HOME.z);
      this.finaleGroup.add(mesh);
      const a = Math.random() * Math.PI * 2;
      const spd = 4 + Math.random() * 14;
      this.confetti.push({
        mesh,
        vx: Math.cos(a) * spd,
        vy: 3 + Math.random() * 11,
        vz: Math.sin(a) * spd,
        rx: (Math.random() - 0.5) * 6,
        ry: (Math.random() - 0.5) * 6,
      });
    }

    // Floating meme banners
    const banners = [
      { t: 'GENERATED IN 0.04s', y: 6.2, x: -4.5, bg: '#160926', b: '#35e6ff', fg: '#ffd24a' },
      { t: 'NO REFUNDS', y: 4.8, x: 4.8, bg: '#260814', b: '#ff3da6', fg: '#ffffff' },
      { t: '5.00 ★ SYNERGY', y: 8.0, x: 0, bg: '#211904', b: '#ffd24a', fg: '#38ff7a' },
    ];
    for (const bn of banners) {
      const tex = createSlopTextTexture(bn.t, '', bn.bg, bn.b, bn.fg);
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(5.6, 1.8),
        new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide })
      );
      m.position.set(bn.x, bn.y, 12);
      this.finaleGroup.add(m);
    }

    this.deps.hud.showToast('CORE SHATTERED · GENERATED IN 0.04s · NO REFUNDS', 'gold');
  }

  getSnapshot(): Act4Snapshot {
    const tp = this.deps.taxi.root.position;
    const isDriving = this.mode === 'DRIVING';
    const refX = isDriving ? tp.x : this.playerX;
    const refZ = isDriving ? tp.z : this.playerZ;
    const nodesRemaining = this.nodes.filter((n) => n.alive).length;
    const coreExposed = this.stage === 'STAGE2_CORE' && nodesRemaining === 0;
    const canExit = isDriving && this.deps.taxi.getSpeedMs() < 14.0;
    const canEnter = this.mode === 'ON_FOOT' && Math.hypot(this.playerX - tp.x, this.playerZ - tp.z) <= 6.8;

    return {
      mode: this.mode,
      stage: this.stage,
      hp: Math.ceil(this.hp),
      maxHp: this.maxHp,
      ammo: this.ammo,
      maxAmmo: this.maxAmmo,
      isReloading: this.reloadTimer > 0,
      dronesRemaining: this.drones.filter((d) => d.alive).length,
      nodesRemaining,
      coreHp: Math.ceil(Math.max(0, this.coreHp)),
      coreMaxHp: this.coreMaxHp,
      coreExposed,
      canToggleCab: canExit || canEnter,
      promptText: canExit
        ? 'PRESS [E] TO EXIT CAB & PURGE'
        : canEnter
          ? 'PRESS [E] TO RETURN TO CAB'
          : '',
      speedKmh: this.deps.taxi.getSpeedKmh(),
      driftIntensity: this.deps.taxi.driftIntensity,
      taxiHeading: this.deps.taxi.heading,
      taxiX: tp.x,
      taxiZ: tp.z,
      targetX: CORE_HOME.x,
      targetZ: CORE_HOME.z,
      distance: Math.hypot(refX - CORE_HOME.x, refZ - CORE_HOME.z),
    };
  }

  private handleInteract(): void {
    if (this.deps.gameState.state !== 'ACT4_GLITCH') return;
    if (this.mode === 'DEAD' || this.mode === 'FINALE') return;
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

    this.playerYaw = Math.atan2(-(CORE_HOME.x - this.playerX), -(CORE_HOME.z - this.playerZ));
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
    this.deps.camera.rotation.z = 0;
    this.deps.camera.updateProjectionMatrix();
    this.deps.cameraRig.snapBehind(this.deps.taxi.root.position, this.deps.taxi.heading);
  }

  private handleCanvasMouseDown(e: MouseEvent): void {
    if (this.deps.gameState.state !== 'ACT4_GLITCH' || this.mode !== 'ON_FOOT' || e.button !== 0) return;
    this.deps.audio.unlock();
    if (!this.deps.input.isPointerLocked()) {
      this.deps.input.requestPointerLock(this.deps.canvas);
    }
    this.tryFire();
  }

  private startReload(): void {
    if (this.deps.gameState.state !== 'ACT4_GLITCH' || this.mode !== 'ON_FOOT') return;
    if (this.reloadTimer > 0 || this.ammo >= this.maxAmmo) return;
    this.reloadTimer = 1.15;
    this.deps.audio.playReload();
    this.deps.hud.showToast('Reloading...', 'info');
  }

  private tryFire(): void {
    if (this.mode !== 'ON_FOOT' || this.reloadTimer > 0 || this.fireCooldown > 0) return;
    if (this.ammo <= 0) {
      this.startReload();
      return;
    }

    this.ammo--;
    this.fireCooldown = 0.11;
    this.muzzleFlashTimer = 0.048;
    this.recoilKick = Math.min(0.11, this.recoilKick + 0.068);
    this.recoilPitch += 0.017;
    this.fpsShakeTrauma = Math.min(0.65, this.fpsShakeTrauma + 0.22);
    this.deps.audio.playGunshot();
    if (this.ammo === 0) this.startReload();

    this.tmpOrigin.copy(this.deps.camera.position);
    this.deps.camera.getWorldDirection(this.tmpDir);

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

    let bestT = maxDist;
    let hitKind: 'NONE' | 'DRONE' | 'POPUP' | 'NODE' | 'CORE' = 'NONE';
    let hitDrone: GlitchDrone | null = null;
    let hitPopup: PopupPanel | null = null;
    let hitNode: HallucinationNode | null = null;

    // 1. Check T-posing glitch drones
    for (const d of this.drones) {
      if (!d.alive) continue;
      const ox = this.tmpOrigin.x - d.x;
      const oz = this.tmpOrigin.z - d.z;
      const a = this.tmpDir.x * this.tmpDir.x + this.tmpDir.z * this.tmpDir.z;
      if (a < 1e-6) continue;
      const b = 2 * (ox * this.tmpDir.x + oz * this.tmpDir.z);
      const c = ox * ox + oz * oz - 0.85 * 0.85;
      const disc = b * b - 4 * a * c;
      if (disc < 0) continue;
      const t = (-b - Math.sqrt(disc)) / (2 * a);
      const hy = this.tmpOrigin.y + this.tmpDir.y * t;
      if (t >= 0 && t < bestT && hy >= 0 && hy <= 2.3) {
        bestT = t;
        hitKind = 'DRONE';
        hitDrone = d;
      }
    }

    // 2. Check shootable 3D holographic pop-up panels
    for (const p of this.popups) {
      if (!p.alive) continue;
      const ocX = this.tmpOrigin.x - p.x;
      const ocY = this.tmpOrigin.y - p.y;
      const ocZ = this.tmpOrigin.z - p.z;
      const b = ocX * this.tmpDir.x + ocY * this.tmpDir.y + ocZ * this.tmpDir.z;
      const c = ocX * ocX + ocY * ocY + ocZ * ocZ - 1.55 * 1.55;
      const disc = b * b - c;
      if (disc >= 0) {
        const t = -b - Math.sqrt(disc);
        if (t >= 0 && t < bestT) {
          bestT = t;
          hitKind = 'POPUP';
          hitPopup = p;
        }
      }
    }

    // 3. Check orbiting Hallucination Nodes
    for (const n of this.nodes) {
      if (!n.alive) continue;
      const ocX = this.tmpOrigin.x - n.x;
      const ocY = this.tmpOrigin.y - n.y;
      const ocZ = this.tmpOrigin.z - n.z;
      const b = ocX * this.tmpDir.x + ocY * this.tmpDir.y + ocZ * this.tmpDir.z;
      const c = ocX * ocX + ocY * ocY + ocZ * ocZ - 1.35 * 1.35;
      const disc = b * b - c;
      if (disc >= 0) {
        const t = -b - Math.sqrt(disc);
        if (t >= 0 && t < bestT) {
          bestT = t;
          hitKind = 'NODE';
          hitNode = n;
        }
      }
    }

    // 4. Check Prompt Core
    if (this.stage === 'STAGE2_CORE' && this.coreGroup.visible) {
      const cy = this.coreGroup.position.y;
      const ocX = this.tmpOrigin.x - CORE_HOME.x;
      const ocY = this.tmpOrigin.y - cy;
      const ocZ = this.tmpOrigin.z - CORE_HOME.z;
      const b = ocX * this.tmpDir.x + ocY * this.tmpDir.y + ocZ * this.tmpDir.z;
      const c = ocX * ocX + ocY * ocY + ocZ * ocZ - 2.9 * 2.9;
      const disc = b * b - c;
      if (disc >= 0) {
        const t = -b - Math.sqrt(disc);
        if (t >= 0 && t < bestT) {
          bestT = t;
          hitKind = 'CORE';
        }
      }
    }

    const tracerStart = this.muzzleTipAnchor.getWorldPosition(new THREE.Vector3());
    this.tmpEnd.copy(this.tmpOrigin).addScaledVector(this.tmpDir, bestT);

    if (hitKind === 'DRONE' && hitDrone) {
      hitDrone.hp -= 30;
      hitDrone.flashTimer = 0.08;
      this.deps.audio.playHitMarker();
      this.deps.particles.emitPlasmaBurst(this.tmpEnd.x, this.tmpEnd.y, this.tmpEnd.z, 1.0, 0.25, 0.85, 8);
      this.deps.hud.triggerHitMarker(hitDrone.hp <= 0);
      if (hitDrone.hp <= 0) {
        hitDrone.alive = false;
        this.deps.audio.playDistortedChime();
        this.deps.gameState.addCash(75);
        if (this.stage === 'STAGE1_SWARM' && this.drones.every((d) => !d.alive)) {
          this.enterStage2Core();
        }
      }
    } else if (hitKind === 'POPUP' && hitPopup) {
      hitPopup.alive = false;
      hitPopup.mesh.visible = false;
      this.deps.audio.playErrorBeep();
      this.deps.particles.emitPlasmaBurst(hitPopup.x, hitPopup.y, hitPopup.z, 0.2, 0.95, 1.0, 14);
      this.deps.gameState.addCash(50);
      this.deps.hud.triggerHitMarker(true);
      this.deps.hud.showToast('POP-UP TERMINATED · +$50', 'gold');
    } else if (hitKind === 'NODE' && hitNode) {
      hitNode.hp -= 30;
      hitNode.flashTimer = 0.09;
      this.deps.audio.playHitMarker();
      this.deps.particles.emitPlasmaBurst(this.tmpEnd.x, this.tmpEnd.y, this.tmpEnd.z, 0.25, 0.95, 1.0, 10);
      this.deps.hud.triggerHitMarker(hitNode.hp <= 0);
      if (hitNode.hp <= 0) {
        hitNode.alive = false;
        hitNode.mesh.visible = false;
        hitNode.tether.visible = false;
        this.deps.audio.playDistortedChime();
        this.deps.audio.playExplosion();
        this.deps.particles.emitPlasmaBurst(hitNode.x, hitNode.y, hitNode.z, 1.0, 0.85, 0.2, 20);
        if (this.nodes.every((n) => !n.alive)) {
          this.deps.hud.showToast('PROMPT CORE EXPOSED — FIRE AT WILL!', 'gold');
        }
      }
    } else if (hitKind === 'CORE') {
      const shielded = this.nodes.some((n) => n.alive);
      if (shielded) {
        this.deps.audio.playErrorBeep();
        this.deps.hud.showToast(`SHIELDED — DESTROY ${this.nodes.filter((n) => n.alive).length} ORBITING NODES FIRST`, 'warn');
      } else {
        this.coreHp -= 32;
        this.coreFlash = 0.09;
        this.deps.audio.playHitMarker();
        this.deps.particles.emitPlasmaBurst(this.tmpEnd.x, this.tmpEnd.y, this.tmpEnd.z, 1.0, 0.72, 0.25, 10);
        this.deps.hud.triggerHitMarker(this.coreHp <= 0);
        if (this.coreHp <= 0) this.triggerFinale();
      }
    } else if (bestT < 94) {
      this.deps.particles.emitCollisionSparks(this.tmpEnd.x, Math.max(0.15, this.tmpEnd.y - 0.4), this.tmpEnd.z, -this.tmpDir.x, -this.tmpDir.z);
    }

    const tracerCol = Math.random() > 0.5 ? 0x35e6ff : 0xff4fa3;
    this.spawnTracer(tracerStart, this.tmpEnd, tracerCol, 0.085, 0.026);
  }

  private spawnShockwave(x: number, z: number): void {
    const mat = new THREE.MeshBasicMaterial({
      color: Math.random() > 0.5 ? 0xff2ea6 : 0x35e6ff,
      transparent: true,
      opacity: 0.82,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(new THREE.RingGeometry(0.85, 1.25, 36), mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, 0.09, z);
    this.dynamicGroup.add(mesh);
    this.shockwaves.push({ mesh, mat, x, z, radius: 1.2, maxRadius: 26, hitPlayer: false });
  }

  private spawnTracer(start: THREE.Vector3, end: THREE.Vector3, hexColor: number, maxLife: number, radius: number): void {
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
    const timeScale = this.mode === 'FINALE' ? 0.35 : 1.0;
    const dt = rawDt * timeScale;
    this.elapsed += rawDt;

    this.slopMix = Math.min(1, this.slopMix + rawDt * 0.6);
    const baseGlitch = this.mode === 'FINALE' ? 0.82 : this.stage === 'STAGE2_CORE' ? 0.34 : 0.2;
    const spike = Math.sin(this.elapsed * 13.7) * Math.sin(this.elapsed * 4.3) > 0.88 ? 0.28 : 0;
    this.glitchLevel = Math.min(1, baseGlitch + spike);

    const fovBreath = Math.sin(this.elapsed * 1.65) * 2.2;
    const rollRad = Math.sin(this.elapsed * 1.15) * 0.028;
    this.deps.onAtmosphereChange(this.slopMix, this.glitchLevel, fovBreath, rollRad);
    this.deps.audio.updateGlitchStutter(this.mode === 'DRIVING' || this.mode === 'ON_FOOT', rawDt);

    // Absurd shifting rating gags
    this.gagTimer -= rawDt;
    if (this.gagTimer <= 0 && this.mode !== 'FINALE') {
      this.gagTimer = 3.2;
      const gags = [
        ['NaN \u2605', 'RATE US 5 STARS OR ELSE'],
        ['4.999999 \u2605', 'SYNERGY: 404%'],
        ['\u221e \u2605', 'GENERATED IN 0.04s'],
        ['0.00 \u2605', 'ALGORITHM ANGRY'],
      ];
      this.gagIndex = (this.gagIndex + 1) % gags.length;
      this.deps.gameState.ratingOverride = gags[this.gagIndex][0];
      this.deps.gameState.ratingTag = gags[this.gagIndex][1];
    }

    // Animate AI-slop floating world props
    this.floatingHands.forEach((h, i) => {
      h.position.y = (i === 0 ? 8.2 : 9.4) + Math.sin(this.elapsed * 1.9 + i * 2) * 0.9;
      h.rotation.y += dt * (i === 0 ? 0.65 : -0.55);
    });
    this.floatingCabs.forEach((c, i) => {
      c.rotation.x += dt * (0.4 + i * 0.2);
      c.rotation.y += dt * (0.6 - i * 0.15);
      c.position.y += Math.sin(this.elapsed * 3.1 + i) * 0.015;
    });
    this.wireRings.forEach((r, i) => {
      r.rotation.x += dt * (0.5 + i * 0.25);
      r.rotation.y += dt * (0.7 - i * 0.18);
      const s = 0.92 + Math.sin(this.elapsed * 2.2 + i) * 0.14;
      r.scale.setScalar(s);
    });
    for (const pm of this.portalMats) {
      pm.uniforms.uTime.value = this.elapsed;
    }

    // Pop-ups float gently
    for (const p of this.popups) {
      if (!p.alive) continue;
      p.phase += dt * 2.6;
      p.mesh.position.y = p.y + Math.sin(p.phase) * 0.24;
      p.mesh.lookAt(this.deps.camera.position);
    }

    // Stage 2 Core & orbiting Hallucination Nodes
    if (this.coreGroup.visible) {
      this.coreGroup.position.y = CORE_HOME.y + Math.sin(this.elapsed * 1.8) * 0.65;
      this.coreMesh.rotation.x += dt * 0.9;
      this.coreMesh.rotation.y += dt * 1.3;
      this.coreCage.rotation.y -= dt * 1.1;
      if (this.coreFlash > 0) {
        this.coreFlash -= dt;
        this.coreMat.emissive.setHex(this.coreFlash > 0 ? 0xffffff : 0xff2ea6);
      }

      for (const n of this.nodes) {
        if (!n.alive) continue;
        n.angle += dt * 1.05;
        n.x = CORE_HOME.x + Math.cos(n.angle) * 6.8;
        n.y = this.coreGroup.position.y - 2.4 + Math.sin(this.elapsed * 2.5 + n.angle) * 0.6;
        n.z = CORE_HOME.z + Math.sin(n.angle) * 6.8;
        n.mesh.position.set(n.x, n.y, n.z);
        n.mesh.rotation.y += dt * 2.4;
        if (n.flashTimer > 0) {
          n.flashTimer -= dt;
          n.mat.emissive.setHex(n.flashTimer > 0 ? 0xffffff : 0x35e6ff);
        }

        const start = new THREE.Vector3(n.x, n.y, n.z);
        const end = new THREE.Vector3(CORE_HOME.x, this.coreGroup.position.y, CORE_HOME.z);
        const dir = new THREE.Vector3().subVectors(end, start);
        n.tether.scale.set(1, dir.length(), 1);
        n.tether.position.copy(start).addScaledVector(dir, 0.5);
        n.tether.quaternion.setFromUnitVectors(THREE.Object3D.DEFAULT_UP, dir.normalize());
      }

      if (this.mode === 'DRIVING' || this.mode === 'ON_FOOT') {
        this.coreShockwaveCd -= dt;
        if (this.coreShockwaveCd <= 0) {
          this.coreShockwaveCd = 4.8;
          this.spawnShockwave(CORE_HOME.x, CORE_HOME.z);
          this.deps.audio.playDistortedChime();
        }
        this.coreSummonCd -= dt;
        if (this.coreSummonCd <= 0 && this.drones.filter((d) => d.alive).length < 2) {
          this.coreSummonCd = 7.2;
          const sx = Math.random() > 0.5 ? -9.5 : 9.5;
          this.spawnGlitchDrone(sx, 12);
          this.deps.audio.playPortalWhoosh();
        }
      }
    }

    this.updateDrones(dt);
    this.updateShockwaves(dt);
    this.updateTracers(rawDt);

    if (this.mode === 'FINALE') {
      for (const cf of this.confetti) {
        cf.vy -= 6.5 * dt;
        cf.mesh.position.x += cf.vx * dt;
        cf.mesh.position.y += cf.vy * dt;
        cf.mesh.position.z += cf.vz * dt;
        cf.mesh.rotation.x += cf.rx * dt;
        cf.mesh.rotation.y += cf.ry * dt;
      }
      this.finaleTimer -= rawDt;
      if (this.finaleTimer <= 0) {
        this.deps.gameState.setState('ENDING');
      }
    } else if (this.mode === 'DRIVING') {
      this.updateDriving(dt);
    } else if (this.mode === 'ON_FOOT') {
      this.updateOnFoot(dt);
    } else {
      this.deps.audio.updateVehicleAudio(0, 0, 0, false);
    }

    this.deps.hud.updateAct4(this.getSnapshot());
  }

  private updateDriving(dt: number): void {
    const { input, taxi, city, particles, audio, cameraRig } = this.deps;
    const driveInput = input.getDriveInput();
    const res = taxi.update(dt, driveInput, city.aabbs);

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
      this.lightUpdateTimer = 0.16;
      this.updateStreetlightPool();
    }

    audio.updateVehicleAudio(res.speedKmh, Math.max(driveInput.throttle, driveInput.brake), res.driftIntensity, true);
    cameraRig.updateChase(dt, taxi.root.position, taxi.heading, res.speedMs);
  }

  private updateOnFoot(dt: number): void {
    const { input, camera, audio } = this.deps;
    audio.updateVehicleAudio(0, 0, 0, false);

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
    const reloadTilt = this.reloadTimer > 0 ? Math.sin((1 - this.reloadTimer / 1.15) * Math.PI) : 0;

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

    this.lightUpdateTimer -= dt;
    if (this.lightUpdateTimer <= 0) {
      this.lightUpdateTimer = 0.2;
      this.updateStreetlightPoolAt(this.playerX, this.playerZ);
    }
  }

  private updateDrones(dt: number): void {
    const px = this.mode === 'DRIVING' ? this.deps.taxi.root.position.x : this.playerX;
    const pz = this.mode === 'DRIVING' ? this.deps.taxi.root.position.z : this.playerZ;

    for (const d of this.drones) {
      if (d.flashTimer > 0) {
        d.flashTimer -= dt;
        d.bodyMat.emissiveIntensity = d.flashTimer > 0 ? 2.5 : 0.42;
      }
      if (!d.alive) {
        if (d.deathTilt < Math.PI / 2 - 0.05) {
          d.deathTilt += dt * 4.0;
          d.group.rotation.x = -d.deathTilt;
        }
        continue;
      }

      const dx = px - d.x;
      const dz = pz - d.z;
      const dist = Math.hypot(dx, dz);
      d.group.rotation.y = Math.atan2(dx, dz);
      d.strafeTimer -= dt;
      if (d.strafeTimer <= 0) {
        d.strafeDir *= -1;
        d.strafeTimer = 1.1 + Math.random() * 1.4;
      }
      const nx = dist > 0.01 ? dx / dist : 0;
      const nz = dist > 0.01 ? dz / dist : 1;
      d.x += -nz * d.strafeDir * 2.4 * dt;
      d.z += nx * d.strafeDir * 2.4 * dt;
      d.x = Math.max(-14, Math.min(14, d.x));
      d.z = Math.max(-24, Math.min(26, d.z));
      d.group.position.set(d.x, Math.sin(this.elapsed * 6 + d.x) * 0.14, d.z);

      if (this.mode === 'ON_FOOT' && dist < 34) {
        d.fireCooldown -= dt;
        if (d.fireCooldown <= 0) {
          d.fireCooldown = 1.85 + Math.random() * 1.1;
          this.deps.audio.playEnemyShot();
          const end = new THREE.Vector3(px + (Math.random() - 0.5) * 1.8, 1.35, pz + (Math.random() - 0.5) * 1.8);
          this.spawnTracer(new THREE.Vector3(d.x, 1.4, d.z), end, Math.random() > 0.5 ? 0xff3da6 : 0x35e6ff, 0.14, 0.024);
          if (Math.hypot(end.x - px, end.z - pz) < 1.1) this.damagePlayer(6);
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
      sw.mat.opacity = Math.max(0, (1 - sw.radius / sw.maxRadius) * 0.82);
      if (!sw.hitPlayer && Math.abs(Math.hypot(px - sw.x, pz - sw.z) - sw.radius) < 1.15) {
        sw.hitPlayer = true;
        this.damagePlayer(10);
      }
      if (sw.radius >= sw.maxRadius) {
        this.dynamicGroup.remove(sw.mesh);
        sw.mesh.geometry.dispose();
        sw.mat.dispose();
        this.shockwaves.splice(i, 1);
      }
    }
  }

  private damagePlayer(amount: number): void {
    if (this.mode !== 'DRIVING' && this.mode !== 'ON_FOOT') return;
    this.hp = Math.max(0, this.hp - amount);
    this.fpsShakeTrauma = Math.min(1, this.fpsShakeTrauma + 0.36);
    this.deps.cameraRig.addShake(0.26);
    this.deps.audio.playPlayerDamage();
    this.deps.hud.flashDamage();

    if (this.hp <= 0) {
      this.mode = 'DEAD';
      this.weaponRoot.visible = false;
      this.deps.input.exitPointerLock();
      this.deps.hud.setFlatlinedVisible(true, 'ACT 4');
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
