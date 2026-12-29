import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import type { DriveInput } from '../core/InputManager';
import type { CarModelId } from '../core/HubStore';
import type { BuildingAABB } from '../world/Neighborhood';

export interface CarCatalogItem {
  id: CarModelId;
  name: string;
  subtitle: string;
  url: string;
  targetLength: number;
  yawOffset: number;
  maxSpeedMs: number;
  accel: number;
  steerRate: number;
  accentHex: string;
}

export const CAR_CATALOG: CarCatalogItem[] = [
  {
    id: 'yellow_cab',
    name: 'Yellow Cab',
    subtitle: 'Classic rainy night cruiser',
    url: `${import.meta.env.BASE_URL}models/taxi.glb`,
    targetLength: 4.65,
    yawOffset: 0,
    maxSpeedMs: 28,
    accel: 14,
    steerRate: 2.2,
    accentHex: '#f5b942',
  },
  {
    id: 'porsche_911',
    name: 'Porsche 911 Turbo S',
    subtitle: 'Twin-turbo flat-6 · Crisp handling',
    url: `${import.meta.env.BASE_URL}models/cars/porsche-911-turbo-s.glb`,
    targetLength: 4.54,
    yawOffset: 0,
    maxSpeedMs: 35,
    accel: 17.5,
    steerRate: 2.4,
    accentHex: '#cfd6de',
  },
  {
    id: 'ferrari_458',
    name: 'Ferrari 458 Italia',
    subtitle: 'Mid-engine V8 · Sculpted silhouette',
    url: `${import.meta.env.BASE_URL}models/cars/ferrari-458.glb`,
    targetLength: 4.55,
    yawOffset: Math.PI,
    maxSpeedMs: 36,
    accel: 18,
    steerRate: 2.42,
    accentHex: '#e04f4f',
  },
  {
    id: 'xiaomi_su7',
    name: 'Xiaomi SU7 Max',
    subtitle: 'Quiet electric saloon · Smooth glide',
    url: `${import.meta.env.BASE_URL}models/cars/xiaomi-su7-max.glb`,
    targetLength: 4.82,
    yawOffset: 0,
    maxSpeedMs: 33,
    accel: 17,
    steerRate: 2.28,
    accentHex: '#4ea8c4',
  },
  {
    id: 'amg_g63',
    name: 'Mercedes-AMG G63',
    subtitle: 'Heavy rain-night presence',
    url: `${import.meta.env.BASE_URL}models/cars/amg-g63.glb`,
    targetLength: 4.66,
    yawOffset: 0,
    maxSpeedMs: 29,
    accel: 14,
    steerRate: 2.05,
    accentHex: '#8ca196',
  },
];

function normalizeAngle(a: number): number {
  let r = a;
  while (r > Math.PI) r -= Math.PI * 2;
  while (r < -Math.PI) r += Math.PI * 2;
  return r;
}

function buildFallbackCab(): THREE.Group {
  const g = new THREE.Group();
  const paint = new THREE.MeshPhysicalMaterial({
    color: 0xe6ac22,
    roughness: 0.34,
    metalness: 0.32,
    clearcoat: 0.7,
    clearcoatRoughness: 0.22,
  });
  const glass = new THREE.MeshStandardMaterial({ color: 0x101826, roughness: 0.12, metalness: 0.8 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x151820, roughness: 0.82 });

  const body = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.7, 4.4), paint);
  body.position.set(0, 0.72, 0);
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);

  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.62, 2.15), paint);
  cabin.position.set(0, 1.32, -0.15);
  cabin.castShadow = true;
  g.add(cabin);

  const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.42, 0.08), glass);
  windshield.position.set(0, 1.34, 0.94);
  windshield.rotation.x = -0.22;
  g.add(windshield);

  const sign = new THREE.Mesh(
    new THREE.BoxGeometry(0.66, 0.22, 0.24),
    new THREE.MeshStandardMaterial({
      color: 0xffd269,
      emissive: new THREE.Color(0xffb833),
      emissiveIntensity: 1.9,
    })
  );
  sign.position.set(0, 1.76, 0.15);
  g.add(sign);

  const wheelGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.26, 14);
  for (const [wx, wz] of [[-0.92, 1.35], [0.92, 1.35], [-0.92, -1.35], [0.92, -1.35]]) {
    const w = new THREE.Mesh(wheelGeo, dark);
    w.rotation.z = Math.PI / 2;
    w.position.set(wx, 0.38, wz);
    g.add(w);
  }
  return g;
}

export class CarController {
  readonly root = new THREE.Group();
  private readonly bodyPivot = new THREE.Group();
  private readonly modelHolder = new THREE.Group();
  private readonly fallbackCab: THREE.Group;

  private readonly loader: GLTFLoader;
  private readonly dracoLoader: DRACOLoader;
  private readonly cache = new Map<CarModelId, THREE.Group>();
  private loadingId: CarModelId | null = null;
  private currentId: CarModelId = 'yellow_cab';

  private readonly headSpots: THREE.SpotLight[] = [];
  private readonly headCones: THREE.Mesh[] = [];
  private readonly headConeMat: THREE.ShaderMaterial;
  private readonly headLenses: THREE.Mesh[] = [];
  private readonly tailGlowLight: THREE.PointLight;
  private readonly tailHalos: THREE.Sprite[] = [];
  private headlightsOn = true;

  public heading = Math.PI / 2;
  public vx = 0;
  public vz = 0;
  public forwardSpeed = 0;
  public lateralSpeed = 0;
  private steerVisual = 0;
  private rollVisual = 0;
  private pitchVisual = 0;
  private idleTime = 0;
  private autopilotIdx = 0;

  constructor() {
    this.root.add(this.bodyPivot);
    this.bodyPivot.add(this.modelHolder);

    this.fallbackCab = buildFallbackCab();
    this.modelHolder.add(this.fallbackCab);

    this.dracoLoader = new DRACOLoader();
    this.dracoLoader.setDecoderPath(`${import.meta.env.BASE_URL}draco/gltf/`);
    this.loader = new GLTFLoader();
    this.loader.setDRACOLoader(this.dracoLoader);
    this.loader.setMeshoptDecoder(MeshoptDecoder);

    // Warm headlights + gentle Fresnel beam cones
    this.headConeMat = new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color(0xffe6ba) },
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
          float fresnel = pow(max(abs(dot(vNormalView, vViewDir)), 0.001), 2.5);
          float lengthFade = smoothstep(0.0, 0.62, vUv.y) * smoothstep(1.0, 0.88, vUv.y);
          float alpha = clamp(fresnel * lengthFade * uOpacity, 0.0, 1.0);
          gl_FragColor = vec4(uColor, alpha);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    const lensMat = new THREE.MeshStandardMaterial({
      color: 0xfff5db,
      emissive: new THREE.Color(0xffdfa0),
      emissiveIntensity: 2.8,
      roughness: 0.1,
    });
    const coneGeo = new THREE.ConeGeometry(2.1, 13.0, 18, 1, true);
    const lensGeo = new THREE.CircleGeometry(0.12, 10);

    for (const side of [-1, 1]) {
      const hx = side * 0.68;
      const lens = new THREE.Mesh(lensGeo, lensMat);
      lens.position.set(hx, 0.72, 2.24);
      this.bodyPivot.add(lens);
      this.headLenses.push(lens);

      const spot = new THREE.SpotLight(0xffe6ba, 32, 54, 0.54, 0.88, 1.5);
      spot.position.set(hx, 0.78, 2.2);
      const target = new THREE.Object3D();
      target.position.set(hx * 0.55, -0.3, 19);
      this.bodyPivot.add(target);
      spot.target = target;
      this.bodyPivot.add(spot);
      this.headSpots.push(spot);

      const cone = new THREE.Mesh(coneGeo, this.headConeMat);
      cone.rotation.x = -Math.PI / 2 + 0.05;
      cone.position.set(hx, 0.48, 8.7);
      this.bodyPivot.add(cone);
      this.headCones.push(cone);
    }

    // Soft crimson tail glow halos
    const hc = document.createElement('canvas');
    hc.width = hc.height = 64;
    const hctx = hc.getContext('2d')!;
    const hg = hctx.createRadialGradient(32, 32, 2, 32, 32, 32);
    hg.addColorStop(0, 'rgba(255,68,78,0.92)');
    hg.addColorStop(0.35, 'rgba(255,24,38,0.42)');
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
          opacity: 0.58,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      sp.position.set(side * 0.68, 0.74, -2.26);
      sp.scale.set(0.7, 0.4, 1);
      this.bodyPivot.add(sp);
      this.tailHalos.push(sp);
    }

    this.tailGlowLight = new THREE.PointLight(0xff2232, 1.5, 6.8, 2.0);
    this.tailGlowLight.position.set(0, 0.36, -3.0);
    this.bodyPivot.add(this.tailGlowLight);
  }

  getCarId(): CarModelId {
    return this.currentId;
  }

  getSpec(): CarCatalogItem {
    return CAR_CATALOG.find((c) => c.id === this.currentId) ?? CAR_CATALOG[0];
  }

  setHeadlights(on: boolean): void {
    this.headlightsOn = on;
    for (const s of this.headSpots) s.visible = on;
    for (const c of this.headCones) c.visible = on;
    for (const l of this.headLenses) l.visible = on;
  }

  isHeadlightsOn(): boolean {
    return this.headlightsOn;
  }

  async setCar(id: CarModelId): Promise<void> {
    this.currentId = id;
    this.loadingId = id;
    const item = CAR_CATALOG.find((c) => c.id === id) ?? CAR_CATALOG[0];

    const cached = this.cache.get(id);
    if (cached) {
      this.mountModel(cached);
      return;
    }

    try {
      const gltf = await this.loader.loadAsync(item.url);
      const model = gltf.scene;

      const rawBox = new THREE.Box3().setFromObject(model);
      const rawSize = rawBox.getSize(new THREE.Vector3());
      if (rawSize.x > rawSize.z) {
        model.rotation.y += Math.PI / 2;
      }
      model.rotation.y += item.yawOffset;
      model.updateMatrixWorld(true);

      const orientedBox = new THREE.Box3().setFromObject(model);
      const orientedSize = orientedBox.getSize(new THREE.Vector3());
      const scale = Math.min(
        item.targetLength / Math.max(0.01, orientedSize.z),
        2.25 / Math.max(0.01, orientedSize.x)
      );
      model.scale.setScalar(scale);
      model.updateMatrixWorld(true);

      const scaledBox = new THREE.Box3().setFromObject(model);
      const center = scaledBox.getCenter(new THREE.Vector3());
      model.position.set(-center.x, -scaledBox.min.y, -center.z);

      const wrap = new THREE.Group();
      wrap.add(model);
      wrap.traverse((obj) => {
        if (!(obj instanceof THREE.Mesh)) return;
        obj.castShadow = true;
        obj.receiveShadow = true;
        const upgrade = (m: THREE.Material): THREE.Material => {
          if (m instanceof THREE.MeshStandardMaterial) {
            return new THREE.MeshPhysicalMaterial({
              color: m.color.clone(),
              map: m.map,
              normalMap: m.normalMap,
              roughnessMap: m.roughnessMap,
              metalnessMap: m.metalnessMap,
              emissive: m.emissive.clone(),
              emissiveMap: m.emissiveMap,
              emissiveIntensity: m.emissiveIntensity,
              roughness: Math.min(m.roughness, 0.52),
              metalness: Math.min(m.metalness, 0.45),
              clearcoat: 0.68,
              clearcoatRoughness: 0.24,
              envMapIntensity: 0.85,
              transparent: m.transparent,
              opacity: m.opacity,
            });
          }
          return m;
        };
        if (Array.isArray(obj.material)) obj.material = obj.material.map(upgrade);
        else if (obj.material) obj.material = upgrade(obj.material);
      });

      this.cache.set(id, wrap);
      if (this.loadingId === id) {
        this.mountModel(wrap);
      }
    } catch (err) {
      console.warn(`Failed to load car model ${item.url}`, err);
      if (this.loadingId === id && this.currentId === 'yellow_cab') {
        this.mountModel(this.fallbackCab);
      }
    }
  }

  private mountModel(group: THREE.Group): void {
    this.modelHolder.clear();
    this.modelHolder.add(group);
    const box = new THREE.Box3().setFromObject(group);
    const size = box.getSize(new THREE.Vector3());
    const frontX = Math.min(0.76, size.x * 0.34);
    const frontY = Math.max(0.56, size.y * 0.42);
    const frontZ = box.max.z - 0.04;

    for (let i = 0; i < this.headSpots.length; i++) {
      const side = i === 0 ? -1 : 1;
      this.headLenses[i].position.set(side * frontX, frontY, frontZ + 0.02);
      this.headSpots[i].position.set(side * frontX, frontY + 0.04, frontZ);
      this.headCones[i].position.set(side * frontX, frontY - 0.24, frontZ + 6.5);
    }

    const rearX = Math.min(0.76, size.x * 0.34);
    const rearY = Math.max(0.56, size.y * 0.4);
    const rearZ = box.min.z - 0.05;
    for (let i = 0; i < this.tailHalos.length; i++) {
      const side = i === 0 ? -1 : 1;
      this.tailHalos[i].position.set(side * rearX, rearY, rearZ);
    }
    this.tailGlowLight.position.set(0, 0.35, box.min.z - 0.75);
  }

  placeAt(x: number, z: number, heading: number): void {
    this.root.position.set(x, 0, z);
    this.heading = heading;
    this.root.rotation.y = heading;
    this.vx = 0;
    this.vz = 0;
    this.forwardSpeed = 0;
    this.lateralSpeed = 0;
    this.steerVisual = 0;
    this.rollVisual = 0;
    this.pitchVisual = 0;
    this.bodyPivot.rotation.set(0, 0, 0);
  }

  getSpeedMs(): number {
    return Math.hypot(this.vx, this.vz);
  }

  getSpeedKmh(): number {
    return this.getSpeedMs() * 3.6;
  }

  smoothBrake(
    dt: number,
    aabbs: BuildingAABB[],
    extraConstrain?: (pos: THREE.Vector3, vel: { vx: number; vz: number }) => void
  ): void {
    const damp = Math.exp(-5.2 * dt);
    this.vx *= damp;
    this.vz *= damp;
    if (Math.hypot(this.vx, this.vz) < 0.08) {
      this.vx = 0;
      this.vz = 0;
    }
    this.stepPhysics(dt, { throttle: 0, brake: 0, steer: 0, handbrake: false }, aabbs, true, extraConstrain);
  }

  updateDrive(
    dt: number,
    input: DriveInput,
    aabbs: BuildingAABB[],
    extraConstrain?: (pos: THREE.Vector3, vel: { vx: number; vz: number }) => void
  ): void {
    this.stepPhysics(dt, input, aabbs, false, extraConstrain);
  }

  updateAutopilot(
    dt: number,
    loop: Array<{ x: number; z: number }>,
    aabbs: BuildingAABB[],
    extraConstrain?: (pos: THREE.Vector3, vel: { vx: number; vz: number }) => void,
    cruiseSpeed = 8.8
  ): void {
    if (loop.length === 0) return;

    // Pick closest point forward along loop for smooth pure-pursuit cruising
    const pos = this.root.position;
    let closestIdx = this.autopilotIdx;
    let bestDist = Infinity;
    for (let i = 0; i < loop.length; i++) {
      const dx = loop[i].x - pos.x;
      const dz = loop[i].z - pos.z;
      const d = dx * dx + dz * dz;
      if (d < bestDist) {
        bestDist = d;
        closestIdx = i;
      }
    }
    this.autopilotIdx = closestIdx;
    const lookIdx = (closestIdx + 2) % loop.length;
    const target = loop[lookIdx];
    const desiredHeading = Math.atan2(target.x - pos.x, target.z - pos.z);
    const err = normalizeAngle(desiredHeading - this.heading);
    const steer = Math.max(-1, Math.min(1, err * 1.4));

    const speed = this.getSpeedMs();
    const targetSpeed = cruiseSpeed - Math.abs(steer) * 2.2;
    const throttle = speed < targetSpeed ? 0.58 : 0;
    const brake = speed > targetSpeed + 2.0 ? 0.3 : 0;

    this.stepPhysics(dt, { throttle, brake, steer, handbrake: false }, aabbs, false, extraConstrain);
  }

  private stepPhysics(
    dt: number,
    input: DriveInput,
    aabbs: BuildingAABB[],
    coastingOnly: boolean,
    extraConstrain?: (pos: THREE.Vector3, vel: { vx: number; vz: number }) => void
  ): void {
    this.idleTime += dt;
    const spec = this.getSpec();

    const sinH = Math.sin(this.heading);
    const cosH = Math.cos(this.heading);
    let vForward = this.vx * sinH + this.vz * cosH;
    let vLateral = this.vx * cosH - this.vz * sinH;
    const speedBefore = Math.hypot(this.vx, this.vz);

    const steerBlend = 1 - Math.exp(-8.5 * dt);
    this.steerVisual += (input.steer - this.steerVisual) * steerBlend;

    if (!coastingOnly) {
      const steerAuthority = Math.min(1, Math.abs(vForward) / 3.8) * (vForward >= -0.2 ? 1 : -1);
      const damp = 1 / (1 + speedBefore * 0.015);
      this.heading += spec.steerRate * this.steerVisual * steerAuthority * damp * dt;
    }

    const nSin = Math.sin(this.heading);
    const nCos = Math.cos(this.heading);
    vForward = this.vx * nSin + this.vz * nCos;
    vLateral = this.vx * nCos - this.vz * nSin;

    if (!coastingOnly) {
      let accel = 0;
      if (input.throttle > 0) {
        accel = vForward < -0.5 ? 20 : spec.accel * input.throttle;
      } else if (input.brake > 0) {
        accel = vForward > 0.5 ? -22 * input.brake : -9.5 * input.brake;
      } else if (input.handbrake) {
        accel = vForward > 0 ? -15 : 15;
        if (Math.abs(vForward) < 0.35) vForward = 0;
      } else {
        vForward *= Math.exp(-1.15 * dt);
        if (Math.abs(vForward) < 0.06) vForward = 0;
      }
      vForward = Math.max(-8.5, Math.min(spec.maxSpeedMs, vForward + accel * dt));
    }

    // Smooth high grip so cruising feels cozy & planted
    vLateral *= Math.exp(-(input.handbrake ? 3.8 : 9.2) * dt);

    this.vx = nSin * vForward + nCos * vLateral;
    this.vz = nCos * vForward - nSin * vLateral;
    this.root.position.x += this.vx * dt;
    this.root.position.z += this.vz * dt;

    this.resolveCollisions(aabbs);
    if (extraConstrain) {
      const vel = { vx: this.vx, vz: this.vz };
      extraConstrain(this.root.position, vel);
      this.vx = vel.vx;
      this.vz = vel.vz;
    }

    this.forwardSpeed = this.vx * nSin + this.vz * nCos;
    this.lateralSpeed = this.vx * nCos - this.vz * nSin;
    this.root.rotation.y = this.heading;

    // Gentle body roll / pitch
    const speedFactor = Math.min(1, Math.abs(this.forwardSpeed) / 14);
    const targetRoll = this.steerVisual * speedFactor * 0.065;
    const isBraking = (input.brake > 0 && this.forwardSpeed > 0.5) || coastingOnly;
    const targetPitch = isBraking && Math.abs(this.forwardSpeed) > 0.6
      ? 0.035
      : input.throttle > 0
        ? -0.025 * input.throttle
        : 0;
    const bodyBlend = 1 - Math.exp(-8.5 * dt);
    this.rollVisual += (targetRoll - this.rollVisual) * bodyBlend;
    this.pitchVisual += (targetPitch - this.pitchVisual) * bodyBlend;
    this.bodyPivot.rotation.z = this.rollVisual;
    this.bodyPivot.rotation.x = this.pitchVisual;
    this.bodyPivot.position.y = Math.sin(this.idleTime * 18) * 0.004;

    // Tail glow response
    const brakingFlare = isBraking && Math.abs(this.forwardSpeed) > 0.4 ? 1 : 0;
    this.tailGlowLight.intensity = brakingFlare ? 3.2 : 1.4;
    for (const h of this.tailHalos) {
      (h.material as THREE.SpriteMaterial).opacity = brakingFlare ? 0.88 : 0.52;
    }

    // Headlight cone gentle breathing
    if (this.headlightsOn && this.headConeMat.uniforms?.uOpacity) {
      this.headConeMat.uniforms.uOpacity.value = 0.095 + Math.sin(this.idleTime * 7) * 0.004;
    }
  }

  private resolveCollisions(aabbs: BuildingAABB[]): void {
    const offsets = [-1.1, 0, 1.1];
    const radius = 1.15;
    const sinH = Math.sin(this.heading);
    const cosH = Math.cos(this.heading);

    for (let iter = 0; iter < 3; iter++) {
      for (const offset of offsets) {
        const sx = this.root.position.x + sinH * offset;
        const sz = this.root.position.z + cosH * offset;

        for (const box of aabbs) {
          const cx = Math.max(box.minX, Math.min(sx, box.maxX));
          const cz = Math.max(box.minZ, Math.min(sz, box.maxZ));
          const dx = sx - cx;
          const dz = sz - cz;
          const distSq = dx * dx + dz * dz;
          if (distSq >= radius * radius) continue;

          let nx = 0;
          let nz = 0;
          let pen = 0;
          if (distSq > 1e-6) {
            const dist = Math.sqrt(distSq);
            nx = dx / dist;
            nz = dz / dist;
            pen = radius - dist;
          } else {
            const dl = sx - box.minX;
            const dr = box.maxX - sx;
            const dt = sz - box.minZ;
            const db = box.maxZ - sz;
            const m = Math.min(dl, dr, dt, db);
            if (m === dl) { nx = -1; pen = dl + radius; }
            else if (m === dr) { nx = 1; pen = dr + radius; }
            else if (m === dt) { nz = -1; pen = dt + radius; }
            else { nz = 1; pen = db + radius; }
          }

          this.root.position.x += nx * pen;
          this.root.position.z += nz * pen;

          // Forgiving soft wall slide
          const vn = this.vx * nx + this.vz * nz;
          if (vn < 0) {
            const tx = -nz;
            const tz = nx;
            const vt = this.vx * tx + this.vz * tz;
            this.vx = nx * (-vn * 0.08) + tx * (vt * 0.92);
            this.vz = nz * (-vn * 0.08) + tz * (vt * 0.92);
          }
        }
      }
    }
  }
}
