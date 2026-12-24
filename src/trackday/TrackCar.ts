import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import type { DriveInput } from '../core/InputManager';
import type { TrackPBRBundle } from './PBRTextures';
import type { TougeSample } from './TrackBuilder';

export type PaintFinish = 'gloss' | 'metallic' | 'satin' | 'pearl';
export type HandlingPreset = 'grip' | 'drift';
export type EngineSoundType = 'v8' | 'flat6' | 'i6' | 'v10' | 'rotary';

export interface CarPhysicsSpec {
  power: number;
  weightKg: number;
  maxSpeedMs: number;
  accel: number;
  boostAccel: number;
  grip: number;
  driftGrip: number;
  redlineRpm: number;
  gearRatios: number[];
}

export interface CarManifestEntry {
  id: string;
  name: string;
  subtitle: string;
  file: string;
  drivetrain: 'RWD' | 'AWD';
  soundType: EngineSoundType;
  targetLength: number;
  yawOffset: number;
  defaultColor: string;
  defaultFinish: PaintFinish;
  paintHint?: string;
  physics: CarPhysicsSpec;
}

export const CURATED_COLORS: Array<{ name: string; hex: string }> = [
  { name: 'Rosso Corsa', hex: '#c81d25' },
  { name: 'Nardo Grey', hex: '#828b96' },
  { name: 'GT Silver', hex: '#cfd6de' },
  { name: 'Arancio', hex: '#e56b1f' },
  { name: 'Midnight Blue', hex: '#1e3a8a' },
  { name: 'British Green', hex: '#1b4332' },
  { name: 'Pearl White', hex: '#eaeef2' },
  { name: 'Obsidian', hex: '#161a22' },
];

export const PAINT_FINISHES: Array<{ id: PaintFinish; label: string }> = [
  { id: 'gloss', label: 'Gloss' },
  { id: 'metallic', label: 'Metallic' },
  { id: 'satin', label: 'Satin' },
  { id: 'pearl', label: 'Pearl' },
];

export interface TrackCarUpdateResult {
  speedMs: number;
  speedKmh: number;
  forwardSpeed: number;
  lateralSpeed: number;
  driftIntensity: number;
  gear: number;
  rpmNorm: number; // 0..1
  rpmDisplay: number;
  isBoosting: boolean;
  isBraking: boolean;
  upshifted: boolean;
  backfire: boolean;
  inTunnel: boolean;
  trackU: number;
  sampleIdx: number;
  wallImpact: number;
  rearLeftWorld: THREE.Vector3;
  rearRightWorld: THREE.Vector3;
}

interface LoadedCarRig {
  entry: CarManifestEntry;
  group: THREE.Group;
  paintMats: THREE.MeshPhysicalMaterial[];
  tailMats: THREE.MeshStandardMaterial[];
  wheelNodes: THREE.Object3D[];
  frontWheelParents: THREE.Object3D[];
  rearZ: number;
  halfWidth: number;
  length: number;
  height: number;
  tailZ: number;
}

function createFresnelHeadlightMat(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(0xfff1cc) },
      uOpacity: { value: 0.14 },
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
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        float fresnel = pow(max(abs(dot(vNormalView, vViewDir)), 0.001), 2.8);
        float lenFade = smoothstep(0.0, 0.74, vUv.y) * smoothstep(1.0, 0.86, vUv.y);
        float alpha = clamp(fresnel * lenFade * uOpacity, 0.0, 1.0);
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
}

export class TrackCar {
  readonly root = new THREE.Group();
  readonly bodyPivot = new THREE.Group();
  readonly modelHolder = new THREE.Group();
  readonly skidGroup = new THREE.Group();

  private readonly loader: GLTFLoader;
  private readonly dracoLoader: DRACOLoader;
  private readonly carCache = new Map<string, LoadedCarRig>();
  private manifest: CarManifestEntry[] = [];
  private activeRig: LoadedCarRig | null = null;
  private activeEntry: CarManifestEntry | null = null;

  public paintColor = '#c81d25';
  public paintFinish: PaintFinish = 'gloss';
  public handling: HandlingPreset = 'grip';

  // Grounding contact shadow decal + lights + backfire flames
  private readonly contactShadow: THREE.Mesh;
  private readonly headSpots: THREE.SpotLight[] = [];
  private readonly headCones: THREE.Mesh[] = [];
  private readonly headConeMat: THREE.ShaderMaterial;
  private readonly tailHalos: THREE.Sprite[] = [];
  private readonly tailGlowLight: THREE.PointLight;
  private readonly backfireFlames: THREE.Mesh[] = [];
  private backfireTimer = 0;

  // Persistent asphalt skid mark ring buffer
  private readonly maxSkids = 220;
  private readonly skidMesh: THREE.InstancedMesh;
  private skidHead = 0;
  private skidTimer = 0;
  private readonly skidDummy = new THREE.Object3D();

  // Physics state
  public heading = 0;
  public vx = 0;
  public vz = 0;
  public forwardSpeed = 0;
  public lateralSpeed = 0;
  public driftIntensity = 0;
  public gear = 1;
  public rpmNorm = 0.2;
  public isBoosting = false;
  public trackU = 0;
  public sampleIdx = 0;

  private prevGear = 1;
  private prevThrottle = 0;
  private steerVisual = 0;
  private rollVisual = 0;
  private pitchVisual = 0;
  private roadSlope = 0;
  private readonly rearLeftLocal = new THREE.Vector3(0.85, 0.08, -1.35);
  private readonly rearRightLocal = new THREE.Vector3(-0.85, 0.08, -1.35);
  private readonly rearLeftWorld = new THREE.Vector3();
  private readonly rearRightWorld = new THREE.Vector3();
  private loadingId = '';

  constructor(pbr: TrackPBRBundle) {
    this.root.add(this.bodyPivot);
    this.bodyPivot.add(this.modelHolder);

    // Local Draco + Meshopt decoders (100% offline, zero external CDN)
    this.dracoLoader = new DRACOLoader();
    this.dracoLoader.setDecoderPath(`${import.meta.env.BASE_URL}draco/gltf/`);
    this.loader = new GLTFLoader();
    this.loader.setDRACOLoader(this.dracoLoader);
    this.loader.setMeshoptDecoder(MeshoptDecoder);

    // Contact AO shadow decal planted flush beneath the car
    const aoGeo = new THREE.PlaneGeometry(2.65, 5.25);
    aoGeo.rotateX(-Math.PI / 2);
    this.contactShadow = new THREE.Mesh(
      aoGeo,
      new THREE.MeshBasicMaterial({
        map: pbr.contactAoMap,
        transparent: true,
        opacity: 0.92,
        depthWrite: false,
      })
    );
    this.contactShadow.position.y = 0.032;
    this.root.add(this.contactShadow);

    // Headlight SpotLights + soft Fresnel cones
    this.headConeMat = createFresnelHeadlightMat();
    const coneGeo = new THREE.ConeGeometry(2.3, 15.0, 18, 1, true);
    for (const side of [-1, 1]) {
      const hx = side * 0.72;
      const spot = new THREE.SpotLight(0xfff1d2, 26, 62, 0.54, 0.85, 1.5);
      spot.position.set(hx, 0.78, 2.15);
      const target = new THREE.Object3D();
      target.position.set(hx * 0.6, -0.35, 22);
      this.bodyPivot.add(target);
      spot.target = target;
      this.bodyPivot.add(spot);
      this.headSpots.push(spot);

      const cone = new THREE.Mesh(coneGeo, this.headConeMat);
      cone.rotation.x = -Math.PI / 2 + 0.05;
      cone.position.set(hx, 0.5, 9.6);
      this.bodyPivot.add(cone);
      this.headCones.push(cone);
    }

    // Rear taillight/brake halo sprites + subtle road bounce
    const hc = document.createElement('canvas');
    hc.width = hc.height = 64;
    const hctx = hc.getContext('2d')!;
    const hg = hctx.createRadialGradient(32, 32, 2, 32, 32, 32);
    hg.addColorStop(0, 'rgba(255,60,72,0.95)');
    hg.addColorStop(0.4, 'rgba(255,24,38,0.4)');
    hg.addColorStop(1, 'rgba(255,16,28,0)');
    hctx.fillStyle = hg;
    hctx.fillRect(0, 0, 64, 64);
    const haloTex = new THREE.CanvasTexture(hc);
    haloTex.colorSpace = THREE.SRGBColorSpace;
    for (const side of [-1, 1]) {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: haloTex,
          transparent: true,
          opacity: 0.6,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      sp.position.set(side * 0.73, 0.82, -2.28);
      sp.scale.set(0.68, 0.42, 1);
      this.bodyPivot.add(sp);
      this.tailHalos.push(sp);
    }

    this.tailGlowLight = new THREE.PointLight(0xff2030, 1.8, 7.5, 2.0);
    this.tailGlowLight.position.set(0, 0.36, -3.1);
    this.bodyPivot.add(this.tailGlowLight);

    // Exhaust backfire pops / flame flashes
    const flameGeo = new THREE.ConeGeometry(0.14, 0.95, 8, 1, true);
    const flameMat = new THREE.MeshBasicMaterial({
      color: 0xffaa33,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    for (const sx of [-0.46, 0.46]) {
      const f = new THREE.Mesh(flameGeo, flameMat);
      f.rotation.x = Math.PI / 2;
      f.position.set(sx, 0.32, -2.72);
      f.visible = false;
      this.bodyPivot.add(f);
      this.backfireFlames.push(f);
    }

    // Persistent asphalt skid mark ring buffer
    const skidGeo = new THREE.PlaneGeometry(0.32, 0.92);
    skidGeo.rotateX(-Math.PI / 2);
    const skidMat = new THREE.MeshBasicMaterial({
      color: 0x090b0e,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
    });
    this.skidMesh = new THREE.InstancedMesh(skidGeo, skidMat, this.maxSkids);
    this.skidMesh.frustumCulled = false;
    this.skidDummy.scale.setScalar(0);
    this.skidDummy.updateMatrix();
    for (let i = 0; i < this.maxSkids; i++) {
      this.skidMesh.setMatrixAt(i, this.skidDummy.matrix);
    }
    this.skidMesh.instanceMatrix.needsUpdate = true;
    this.skidGroup.add(this.skidMesh);
  }

  async loadManifest(): Promise<CarManifestEntry[]> {
    if (this.manifest.length > 0) return this.manifest;
    try {
      const res = await fetch(`${import.meta.env.BASE_URL}models/cars/manifest.json`);
      if (!res.ok) return [];
      const data = (await res.json()) as CarManifestEntry[];
      if (Array.isArray(data)) this.manifest = data;
    } catch {
      this.manifest = [];
    }
    return this.manifest;
  }

  getManifest(): CarManifestEntry[] {
    return this.manifest;
  }

  getActiveEntry(): CarManifestEntry | null {
    return this.activeEntry;
  }

  async selectCar(id: string): Promise<CarManifestEntry | null> {
    if (this.manifest.length === 0) await this.loadManifest();
    const entry = this.manifest.find((c) => c.id === id) ?? this.manifest[0];
    if (!entry) return null;

    this.activeEntry = entry;
    this.loadingId = entry.id;

    let rig = this.carCache.get(entry.id);
    if (!rig) {
      rig = await this.loadCarRig(entry);
      if (!rig) return entry;
      this.carCache.set(entry.id, rig);
    }

    if (this.loadingId !== entry.id) return entry;

    this.modelHolder.clear();
    this.modelHolder.add(rig.group);
    this.activeRig = rig;
    this.rearLeftLocal.set(rig.halfWidth, 0.08, rig.rearZ);
    this.rearRightLocal.set(-rig.halfWidth, 0.08, rig.rearZ);
    this.contactShadow.scale.set(
      Math.max(0.85, (rig.halfWidth * 2.5) / 2.65),
      1,
      Math.max(0.85, (rig.length * 1.12) / 5.25)
    );
    const sides = [-1, 1];
    for (let i = 0; i < this.tailHalos.length; i++) {
      this.tailHalos[i].position.set(
        sides[i] * rig.halfWidth * 0.72,
        Math.max(0.55, rig.height * 0.54),
        rig.tailZ - 0.04
      );
    }
    this.tailGlowLight.position.set(0, 0.36, rig.tailZ - 0.75);
    this.applyPaint(this.paintColor, this.paintFinish);
    return entry;
  }

  private loadCarRig(entry: CarManifestEntry): Promise<LoadedCarRig | undefined> {
    const url = `${import.meta.env.BASE_URL}models/cars/${entry.file}`;
    const hintRe = entry.paintHint ? new RegExp(entry.paintHint, 'i') : /body|paint|exterior/i;

    return new Promise((resolve) => {
      this.loader.load(
        url,
        (gltf) => {
          const model = gltf.scene;
          const wrap = new THREE.Group();

          // Align longest horizontal axis with +Z, apply per-car yawOffset
          const b0 = new THREE.Box3().setFromObject(model);
          const s0 = b0.getSize(new THREE.Vector3());
          if (s0.x > s0.z) model.rotation.y += Math.PI / 2;
          model.rotation.y += entry.yawOffset;
          model.updateMatrixWorld(true);

          // Scale uniformly so car length matches targetLength (~4.55-4.82m)
          const b1 = new THREE.Box3().setFromObject(model);
          const s1 = b1.getSize(new THREE.Vector3());
          const scale = entry.targetLength / Math.max(0.01, s1.z);
          model.scale.setScalar(scale);
          model.updateMatrixWorld(true);

          // Center X/Z and ground exact min.y = 0
          const b2 = new THREE.Box3().setFromObject(model);
          const c2 = b2.getCenter(new THREE.Vector3());
          model.position.set(-c2.x, -b2.min.y, -c2.z);
          wrap.add(model);
          wrap.updateMatrixWorld(true);

          const finalBox = new THREE.Box3().setFromObject(wrap);
          const finalSize = finalBox.getSize(new THREE.Vector3());

          // Upgrade materials + collect paint, taillight & wheel nodes
          const paintMats: THREE.MeshPhysicalMaterial[] = [];
          const tailMats: THREE.MeshStandardMaterial[] = [];
          const wheelNodes: THREE.Object3D[] = [];
          const frontWheelParents: THREE.Object3D[] = [];

          model.traverse((obj) => {
            if (
              /^(wheel|rim|tyre|tire)/i.test(obj.name) ||
              /_wheel_|wheel_(fl|fr|rl|rr)/i.test(obj.name)
            ) {
              if (!/steering|steer|caliper|brake|disc|disk|hub/i.test(obj.name)) {
                wheelNodes.push(obj);
                if (/_fl|_fr|front/i.test(obj.name)) {
                  frontWheelParents.push(obj);
                }
              }
            }

            if (obj instanceof THREE.Mesh) {
              obj.castShadow = true;
              obj.receiveShadow = true;
              const origMats = Array.isArray(obj.material) ? obj.material : [obj.material];
              const upgraded = origMats.map((m) => {
                if (!(m instanceof THREE.MeshStandardMaterial)) return m;
                const mName = m.name || '';
                const oName = obj.name || '';
                const isGlass = /glass|window|windshield|windscreen|lens/i.test(`${mName} ${oName}`);
                if (/tail|brake.?light|rear.?light|red.?light|stop.?lamp/i.test(`${mName} ${oName}`) && !/disc|disk|caliper|pad/i.test(`${mName} ${oName}`)) {
                  const tm = m.clone();
                  tm.color.setHex(0xff1e2c);
                  tm.emissive.setHex(0xff1424);
                  tm.emissiveIntensity = 2.4;
                  tm.roughness = 0.2;
                  tailMats.push(tm);
                  return tm;
                }
                if (isGlass) {
                  return new THREE.MeshPhysicalMaterial({
                    color: 0x0e1826,
                    roughness: 0.06,
                    metalness: 0.25,
                    transmission: 0.0,
                    transparent: true,
                    opacity: 0.62,
                    clearcoat: 1.0,
                    clearcoatRoughness: 0.04,
                    envMapIntensity: 1.45,
                  });
                }
                const isPaint = hintRe.test(`${mName} ${oName}`) && !/glass|tire|tyre|wheel|rim|interior|seat|carbon|chrome|brake|light|lamp|grille/i.test(`${mName} ${oName}`);
                if (isPaint) {
                  const pm = new THREE.MeshPhysicalMaterial({
                    color: m.color.clone(),
                    map: m.map ?? null,
                    roughness: 0.18,
                    metalness: 0.45,
                    clearcoat: 1.0,
                    clearcoatRoughness: 0.08,
                    envMapIntensity: 1.25,
                  });
                  paintMats.push(pm);
                  return pm;
                }
                m.envMapIntensity = 1.1;
                return m;
              });
              obj.material = Array.isArray(obj.material) ? upgraded : upgraded[0];
            }
          });

          // Fallback: if no material matched hint, pick largest painted mesh's material
          if (paintMats.length === 0) {
            let best: THREE.Mesh | null = null;
            let bestArea = 0;
            model.traverse((obj) => {
              if (obj instanceof THREE.Mesh && obj.geometry) {
                const pos = obj.geometry.getAttribute('position');
                if (pos && pos.count > bestArea && !/glass|tire|wheel|interior|brake|window/i.test(obj.name)) {
                  bestArea = pos.count;
                  best = obj;
                }
              }
            });
            if (best) {
              const mesh = best as THREE.Mesh;
              const srcMat = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
              if (srcMat instanceof THREE.MeshStandardMaterial) {
                const pm = new THREE.MeshPhysicalMaterial({
                  color: srcMat.color.clone(),
                  roughness: 0.18,
                  metalness: 0.45,
                  clearcoat: 1.0,
                  clearcoatRoughness: 0.08,
                  envMapIntensity: 1.25,
                });
                mesh.material = pm;
                paintMats.push(pm);
              }
            }
          }

          resolve({
            entry,
            group: wrap,
            paintMats,
            tailMats,
            wheelNodes,
            frontWheelParents,
            rearZ: finalBox.min.z + finalSize.z * 0.22,
            halfWidth: Math.max(0.75, finalSize.x * 0.43),
            length: finalSize.z,
            height: finalSize.y,
            tailZ: finalBox.min.z,
          });
        },
        undefined,
        (err) => {
          console.warn(`[TrackCar] Failed to load ${url}:`, err);
          resolve(undefined);
        }
      );
    });
  }

  applyPaint(colorHex: string, finish: PaintFinish): void {
    this.paintColor = colorHex;
    this.paintFinish = finish;
    if (!this.activeRig) return;

    const col = new THREE.Color(colorHex);
    const cfg =
      finish === 'gloss'
        ? { roughness: 0.14, metalness: 0.25, clearcoat: 1.0, ccRough: 0.05, env: 1.3 }
        : finish === 'metallic'
          ? { roughness: 0.22, metalness: 0.78, clearcoat: 1.0, ccRough: 0.08, env: 1.45 }
          : finish === 'satin'
            ? { roughness: 0.42, metalness: 0.45, clearcoat: 0.35, ccRough: 0.32, env: 1.05 }
            : { roughness: 0.18, metalness: 0.58, clearcoat: 1.0, ccRough: 0.06, env: 1.55 };

    for (const pm of this.activeRig.paintMats) {
      pm.color.copy(col);
      pm.roughness = cfg.roughness;
      pm.metalness = cfg.metalness;
      pm.clearcoat = cfg.clearcoat;
      pm.clearcoatRoughness = cfg.ccRough;
      pm.envMapIntensity = cfg.env;
      pm.needsUpdate = true;
    }
  }

  clearSkidMarks(): void {
    this.skidHead = 0;
    this.skidDummy.scale.setScalar(0);
    this.skidDummy.updateMatrix();
    for (let i = 0; i < this.maxSkids; i++) {
      this.skidMesh.setMatrixAt(i, this.skidDummy.matrix);
    }
    this.skidMesh.instanceMatrix.needsUpdate = true;
  }

  resetToSample(s: TougeSample, idx: number): void {
    this.root.position.copy(s.point);
    this.heading = s.heading;
    this.roadSlope = s.slope;
    this.root.rotation.y = this.heading;
    this.vx = 0;
    this.vz = 0;
    this.forwardSpeed = 0;
    this.lateralSpeed = 0;
    this.driftIntensity = 0;
    this.gear = 1;
    this.prevGear = 1;
    this.rpmNorm = 0.2;
    this.isBoosting = false;
    this.steerVisual = 0;
    this.rollVisual = 0;
    this.pitchVisual = 0;
    this.backfireTimer = 0;
    this.sampleIdx = idx;
    this.trackU = s.u;
    this.bodyPivot.rotation.set(-s.slope, 0, 0);
    for (const f of this.backfireFlames) f.visible = false;
  }

  update(
    dt: number,
    input: DriveInput,
    samples: TougeSample[],
    halfWidth: number,
    lightsOn: boolean,
    steerSens = 1.0
  ): TrackCarUpdateResult {
    const phys = this.activeEntry?.physics ?? {
      power: 570,
      weightKg: 1380,
      maxSpeedMs: 86,
      accel: 28,
      boostAccel: 56,
      grip: 10.2,
      driftGrip: 2.6,
      redlineRpm: 9000,
      gearRatios: [3.08, 2.19, 1.63, 1.29, 1.03, 0.84],
    };

    const driftMode = this.handling === 'drift';
    this.isBoosting = input.boost && input.throttle > 0;

    // 1. Decompose world velocity into current car basis
    const sinH = Math.sin(this.heading);
    const cosH = Math.cos(this.heading);
    let vForward = this.vx * sinH + this.vz * cosH;
    const speedBefore = Math.hypot(this.vx, this.vz);

    // 2. Smooth progressive steering + counter-steer drift feel
    const steerSmooth = 1 - Math.exp((driftMode ? -9.5 : -11.5) * dt);
    this.steerVisual += (input.steer - this.steerVisual) * steerSmooth;
    const steerAuth = Math.min(1, Math.abs(vForward) / 4.5) * (vForward >= -0.2 ? 1 : -1);
    const damp = 1 / (1 + speedBefore * (driftMode ? 0.0085 : 0.011));
    const baseYaw = driftMode ? 2.85 : 2.48;
    const yawRate =
      (input.handbrake ? baseYaw * 1.38 : baseYaw) *
      steerSens *
      this.steerVisual *
      steerAuth *
      damp;
    this.heading += yawRate * dt;

    // 3. Re-project existing world velocity onto NEW forward/left vectors for real slip angle
    const nSin = Math.sin(this.heading);
    const nCos = Math.cos(this.heading);
    vForward = this.vx * nSin + this.vz * nCos;
    let vLateral = this.vx * nCos - this.vz * nSin;

    // 4. Per-car acceleration, slope gravity, drag & braking
    const maxFwd = phys.maxSpeedMs * (this.isBoosting ? 1.16 : 1.0);
    const speedRatio = Math.min(1, Math.max(0, vForward / phys.maxSpeedMs));
    const torque = 1.05 - 0.36 * speedRatio * speedRatio;
    const weightFactor = 1550 / Math.max(1100, phys.weightKg);
    const slopeAccel = -Math.sin(this.roadSlope) * 6.5;

    let accel = slopeAccel;
    if (this.isBoosting) {
      accel += phys.boostAccel * weightFactor;
    } else if (input.throttle > 0) {
      accel += vForward < -0.5 ? 46 : phys.accel * torque * weightFactor * input.throttle;
    } else if (input.brake > 0) {
      accel += vForward > 0.6 ? -42 * input.brake : -16 * input.brake;
    } else {
      vForward *= Math.exp(-0.68 * dt);
      if (Math.abs(vForward) < 0.08) vForward = 0;
    }
    if (input.handbrake) {
      vForward += vForward > 0 ? -5.8 * dt : 5.8 * dt;
    }
    vForward = Math.max(-14, Math.min(maxFwd, vForward + accel * dt));

    // 5. Lateral grip (Grip vs Drift presets)
    const gripNormal = driftMode ? phys.grip * 0.62 : phys.grip;
    const gripDrift = driftMode ? phys.driftGrip * 0.85 : phys.driftGrip;
    vLateral *= Math.exp(-(input.handbrake ? gripDrift : gripNormal) * dt);
    if (input.handbrake && Math.abs(vForward) > 6 && Math.abs(this.steerVisual) > 0.1) {
      vLateral -= this.steerVisual * (driftMode ? 7.2 : 4.8) * dt;
    }
    vLateral = Math.max(-22, Math.min(22, vLateral));

    this.vx = nSin * vForward + nCos * vLateral;
    this.vz = nCos * vForward - nSin * vLateral;
    this.root.position.x += this.vx * dt;
    this.root.position.z += this.vz * dt;

    // 6. Nearest 3D spline lookup, elevation grounding & smooth guardrail sliding
    const n = samples.length;
    let bestIdx = this.sampleIdx;
    let bestDistSq = Infinity;
    for (let d = -20; d <= 20; d++) {
      const idx = (this.sampleIdx + d + n) % n;
      const sp = samples[idx];
      const dx = this.root.position.x - sp.point.x;
      const dz = this.root.position.z - sp.point.z;
      const ds = dx * dx + dz * dz;
      if (ds < bestDistSq) {
        bestDistSq = ds;
        bestIdx = idx;
      }
    }
    this.sampleIdx = bestIdx;
    const s = samples[bestIdx];
    this.trackU = s.u;
    this.root.position.y = s.point.y;
    this.roadSlope += (s.slope - this.roadSlope) * (1 - Math.exp(-8 * dt));

    let wallImpact = 0;
    const rx = this.root.position.x - s.point.x;
    const rz = this.root.position.z - s.point.z;
    const lateral = rx * s.right.x + rz * s.right.z;
    const maxLat = halfWidth - 1.15;
    if (Math.abs(lateral) > maxLat) {
      const sign = Math.sign(lateral);
      const along = rx * s.tangent.x + rz * s.tangent.z;
      this.root.position.x = s.point.x + s.tangent.x * along + s.right.x * sign * maxLat;
      this.root.position.z = s.point.z + s.tangent.z * along + s.right.z * sign * maxLat;
      const vn = (this.vx * s.right.x + this.vz * s.right.z) * sign;
      if (vn > 0) {
        wallImpact = vn;
        this.vx -= s.right.x * sign * vn * 1.12;
        this.vz -= s.right.z * sign * vn * 1.12;
        this.vx *= 0.94;
        this.vz *= 0.94;
      }
    }

    this.forwardSpeed = this.vx * nSin + this.vz * nCos;
    this.lateralSpeed = this.vx * nCos - this.vz * nSin;

    // 7. 6-speed gearbox & RPM + exhaust backfire detection
    const normGear = Math.min(1, Math.max(0, Math.abs(this.forwardSpeed) / phys.maxSpeedMs));
    const gIdx = Math.min(6, Math.max(1, Math.floor(normGear * 5.85) + 1));
    this.gear = this.forwardSpeed < -0.5 ? 1 : gIdx;
    const bandLow = (this.gear - 1) / 5.85;
    const bandPos = Math.min(1, Math.max(0, (normGear - bandLow) * 5.85));
    const targetRpm = Math.min(1, 0.2 + bandPos * 0.76 + (this.isBoosting ? 0.12 : 0));
    this.rpmNorm += (targetRpm - this.rpmNorm) * (1 - Math.exp(-11 * dt));

    const upshifted = this.gear > this.prevGear && input.throttle > 0.2 && this.forwardSpeed > 10;
    const liftOff = this.prevThrottle > 0.6 && input.throttle < 0.1 && this.rpmNorm > 0.68;
    const backfire = upshifted || liftOff;
    if (backfire) this.backfireTimer = 0.14;
    this.prevGear = this.gear;
    this.prevThrottle = input.throttle;

    // 8. Drift intensity & visual wheel/body dynamics
    const speedNorm = Math.min(1, Math.hypot(this.vx, this.vz) / 14);
    this.driftIntensity = Math.min(
      1,
      ((input.handbrake && speedNorm > 0.3 ? 0.5 : 0) + Math.min(1, Math.abs(this.lateralSpeed) / 7.2)) * speedNorm
    );

    this.root.rotation.y = this.heading;
    const isBraking = (input.brake > 0 && this.forwardSpeed > 0.8) || (input.handbrake && this.forwardSpeed > 2);
    const targetRoll = (this.steerVisual * speedNorm * 0.085 + (this.lateralSpeed / 18) * 0.055);
    const targetPitch =
      -this.roadSlope +
      (this.isBoosting ? -0.052 : isBraking ? 0.058 : input.throttle > 0 ? -0.032 * input.throttle : 0);
    const bb = 1 - Math.exp(-10 * dt);
    this.rollVisual += (targetRoll - this.rollVisual) * bb;
    this.pitchVisual += (targetPitch - this.pitchVisual) * bb;
    this.bodyPivot.rotation.z = this.rollVisual;
    this.bodyPivot.rotation.x = this.pitchVisual;

    if (this.activeRig) {
      const spinDelta = (this.forwardSpeed * dt) / 0.36;
      for (const w of this.activeRig.wheelNodes) {
        w.rotation.x += spinDelta;
      }
      for (const fw of this.activeRig.frontWheelParents) {
        fw.rotation.y = this.steerVisual * 0.36;
      }
    }

    // Headlights auto-on in Night/Dusk/Tunnel
    const showLights = lightsOn || s.inTunnel;
    for (const sp of this.headSpots) {
      sp.intensity = showLights ? (s.inTunnel ? 30 : 22) : 0;
    }
    this.headConeMat.uniforms.uOpacity.value = showLights ? (s.inTunnel ? 0.095 : 0.075) : 0;
    for (const h of this.tailHalos) {
      const sm = h.material as THREE.SpriteMaterial;
      sm.opacity = isBraking ? 0.96 : showLights ? 0.65 : 0.28;
      h.scale.set(isBraking ? 0.92 : 0.64, isBraking ? 0.54 : 0.38, 1);
    }
    if (this.activeRig) {
      for (const tm of this.activeRig.tailMats) {
        tm.emissiveIntensity = isBraking ? 4.2 : showLights ? 2.1 : 0.65;
      }
    }
    this.tailGlowLight.intensity = isBraking ? 4.4 : showLights ? 1.65 : 0.2;

    // Backfire flame burst
    if (this.backfireTimer > 0) this.backfireTimer -= dt;
    for (const f of this.backfireFlames) {
      const active = this.backfireTimer > 0 || this.isBoosting;
      f.visible = active;
      if (active) {
        f.scale.set(0.8 + Math.random() * 0.4, 0.7 + Math.random() * 0.7, 0.8 + Math.random() * 0.4);
        (f.material as THREE.MeshBasicMaterial).color.setHex(
          this.isBoosting ? 0x35e6ff : Math.random() > 0.4 ? 0xffa62b : 0xff4511
        );
      }
    }

    // Update rear tire world anchors & persistent skid marks
    this.rearLeftWorld
      .copy(this.rearLeftLocal)
      .applyAxisAngle(THREE.Object3D.DEFAULT_UP, this.heading)
      .add(this.root.position);
    this.rearRightWorld
      .copy(this.rearRightLocal)
      .applyAxisAngle(THREE.Object3D.DEFAULT_UP, this.heading)
      .add(this.root.position);

    if ((this.driftIntensity > 0.24 || isBraking) && this.forwardSpeed > 6) {
      this.skidTimer += dt;
      while (this.skidTimer >= 0.032) {
        this.skidTimer -= 0.032;
        for (const p of [this.rearLeftWorld, this.rearRightWorld]) {
          this.skidDummy.position.set(p.x, s.point.y + 0.036, p.z);
          this.skidDummy.rotation.set(-s.slope, this.heading, 0);
          this.skidDummy.scale.set(1, 1, 1);
          this.skidDummy.updateMatrix();
          this.skidMesh.setMatrixAt(this.skidHead, this.skidDummy.matrix);
          this.skidHead = (this.skidHead + 1) % this.maxSkids;
        }
        this.skidMesh.instanceMatrix.needsUpdate = true;
      }
    }

    return {
      speedMs: Math.hypot(this.vx, this.vz),
      speedKmh: Math.hypot(this.vx, this.vz) * 3.6,
      forwardSpeed: this.forwardSpeed,
      lateralSpeed: this.lateralSpeed,
      driftIntensity: this.driftIntensity,
      gear: this.gear,
      rpmNorm: this.rpmNorm,
      rpmDisplay: Math.round(1100 + this.rpmNorm * (phys.redlineRpm - 1100)),
      isBoosting: this.isBoosting,
      isBraking,
      upshifted,
      backfire,
      inTunnel: s.inTunnel,
      trackU: s.u,
      sampleIdx: bestIdx,
      wallImpact,
      rearLeftWorld: this.rearLeftWorld,
      rearRightWorld: this.rearRightWorld,
    };
  }

  dispose(): void {
    this.dracoLoader.dispose();
    for (const rig of this.carCache.values()) {
      rig.group.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
        }
      });
    }
    this.carCache.clear();
  }
}
