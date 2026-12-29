import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import type { StreetlightAnchor } from './Neighborhood';

export interface HighwaySample {
  pos: THREE.Vector3;
  tan: THREE.Vector3;
  right: THREE.Vector3;
  s: number;
  isBridge: boolean;
}

export interface ScenicHighwayData {
  group: THREE.Group;
  streetlights: StreetlightAnchor[];
  grandLoop: Array<{ x: number; z: number }>;
  overlookSpot: { x: number; z: number; heading: number };
  isOnHighway: (x: number, z: number) => boolean;
  constrainCar: (pos: THREE.Vector3, vel: { vx: number; vz: number }) => void;
  getZoneName: (x: number, z: number) => string;
  update: (elapsed: number, fogDensity: number) => void;
}

const ROAD_WIDTH = 16;
const HALF_ROAD = ROAD_WIDTH * 0.5;
const NUM_SAMPLES = 280;

function createRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function hash2(x: number, z: number): number {
  const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function noise2(x: number, z: number): number {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uz = fz * fz * (3 - 2 * fz);
  const a = hash2(ix, iz);
  const b = hash2(ix + 1, iz);
  const c = hash2(ix, iz + 1);
  const d = hash2(ix + 1, iz + 1);
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
}

function fbm2(x: number, z: number): number {
  let v = 0;
  let amp = 0.5;
  let fx = x;
  let fz = z;
  for (let i = 0; i < 4; i++) {
    v += amp * noise2(fx, fz);
    fx = fx * 2.02 + 13.7;
    fz = fz * 2.04 - 7.3;
    amp *= 0.5;
  }
  return v;
}

function createHighwayRoadTextures(): {
  albedo: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
} {
  const w = 512;
  const h = 512;
  const rng = createRng(9901);

  const ac = document.createElement('canvas');
  ac.width = w;
  ac.height = h;
  const actx = ac.getContext('2d')!;

  const rc = document.createElement('canvas');
  rc.width = w;
  rc.height = h;
  const rctx = rc.getContext('2d')!;

  const bc = document.createElement('canvas');
  bc.width = w;
  bc.height = h;
  const bctx = bc.getContext('2d')!;

  // Damp midnight slate asphalt base
  actx.fillStyle = '#1b2230';
  actx.fillRect(0, 0, w, h);
  rctx.fillStyle = '#929292';
  rctx.fillRect(0, 0, w, h);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, w, h);

  // Asphalt aggregate speckle
  for (let i = 0; i < 9500; i++) {
    const x = rng() * w;
    const y = rng() * h;
    const v = 20 + Math.floor(rng() * 26);
    actx.fillStyle = `rgb(${v},${v + 5},${v + 12})`;
    actx.fillRect(x, y, 2, 2);
    const bv = 96 + Math.floor(rng() * 64);
    bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bctx.fillRect(x, y, 2, 2);
  }

  // Subtle dark tire wear tracks in each lane
  for (const lx of [0.18, 0.34, 0.66, 0.82]) {
    actx.fillStyle = 'rgba(10, 14, 22, 0.34)';
    actx.fillRect(lx * w - 16, 0, 32, h);
    rctx.fillStyle = 'rgba(42, 42, 42, 0.55)';
    rctx.fillRect(lx * w - 16, 0, 32, h);
  }

  // Glossy wet rain puddle streaks catching headlights & sodium lamps
  for (let i = 0; i < 16; i++) {
    const px = rng() * w;
    const py = rng() * h;
    const rx = 28 + rng() * 54;
    const ry = 46 + rng() * 90;
    const grad = rctx.createRadialGradient(px, py, 6, px, py, Math.max(rx, ry));
    grad.addColorStop(0, 'rgba(10,10,10,0.92)');
    grad.addColorStop(0.6, 'rgba(26,26,26,0.72)');
    grad.addColorStop(1, 'rgba(146,146,146,0)');
    rctx.save();
    rctx.translate(px, py);
    rctx.scale(rx / Math.max(rx, ry), ry / Math.max(rx, ry));
    rctx.translate(-px, -py);
    rctx.fillStyle = grad;
    rctx.beginPath();
    rctx.arc(px, py, Math.max(rx, ry), 0, Math.PI * 2);
    rctx.fill();
    rctx.restore();
  }

  // Double amber-yellow centerline
  actx.fillStyle = '#c89b3c';
  actx.fillRect(w * 0.5 - 8, 0, 5, h);
  actx.fillRect(w * 0.5 + 3, 0, 5, h);

  // Dashed lane markings on outer 2-lane side feels
  actx.fillStyle = 'rgba(210, 220, 236, 0.42)';
  for (let y = 16; y < h; y += 128) {
    actx.fillRect(w * 0.25 - 2, y, 4, 52);
    actx.fillRect(w * 0.75 - 2, y, 4, 52);
  }

  // Crisp weathered shoulder edge lines
  actx.fillStyle = 'rgba(222, 230, 244, 0.78)';
  actx.fillRect(20, 0, 6, h);
  actx.fillRect(w - 26, 0, 6, h);

  const wrap = (c: HTMLCanvasElement, srgb: boolean) => {
    const tex = new THREE.CanvasTexture(c);
    if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = 8;
    return tex;
  };
  return {
    albedo: wrap(ac, true),
    roughness: wrap(rc, false),
    bump: wrap(bc, false),
  };
}

function createGantrySignTexture(line1: string, line2: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 192;
  const ctx = c.getContext('2d')!;

  // Interstate night emerald-green reflective backing
  ctx.fillStyle = '#0e3c2f';
  ctx.fillRect(0, 0, c.width, c.height);

  ctx.strokeStyle = '#e7f0ea';
  ctx.lineWidth = 8;
  ctx.strokeRect(12, 12, c.width - 24, c.height - 24);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#f4f8f5';
  ctx.font = 'bold 50px system-ui, -apple-system, sans-serif';
  ctx.fillText(line1, c.width / 2, 74);

  ctx.fillStyle = '#ffda88';
  ctx.font = '600 30px system-ui, -apple-system, sans-serif';
  ctx.fillText(line2, c.width / 2, 134);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function buildRibbonGeometry(
  samples: HighwaySample[],
  offsetLeft: number,
  offsetRight: number,
  y: number,
  tileLength = 24
): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i < samples.length; i++) {
    const smp = samples[i];
    const lx = smp.pos.x + smp.right.x * offsetLeft;
    const lz = smp.pos.z + smp.right.z * offsetLeft;
    const rx = smp.pos.x + smp.right.x * offsetRight;
    const rz = smp.pos.z + smp.right.z * offsetRight;
    positions.push(lx, y, lz, rx, y, rz);
    const v = smp.s / tileLength;
    uvs.push(0, v, 1, v);

    if (i < samples.length - 1) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      // Right-hand CCW winding so face normal points +Y (upward)
      indices.push(a, b, c, b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function buildWallRibbonGeometry(
  samples: HighwaySample[],
  offset: number,
  yBottom: number,
  yTop: number
): THREE.BufferGeometry {
  const positions: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i < samples.length; i++) {
    const smp = samples[i];
    const px = smp.pos.x + smp.right.x * offset;
    const pz = smp.pos.z + smp.right.z * offset;
    positions.push(px, yBottom, pz, px, yTop, pz);
    if (i < samples.length - 1) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, b, c, b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function buildGantry(
  sample: HighwaySample,
  line1: string,
  line2: string,
  steelMat: THREE.Material
): THREE.Group {
  const g = new THREE.Group();
  const heading = Math.atan2(sample.tan.x, sample.tan.z);
  g.position.set(sample.pos.x, 0, sample.pos.z);
  g.rotation.y = heading;

  const span = ROAD_WIDTH + 3.2;
  const h = 7.8;

  for (const sx of [-span * 0.5, span * 0.5]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.3, h, 8), steelMat);
    leg.position.set(sx, h * 0.5, 0);
    leg.castShadow = true;
    g.add(leg);
  }
  const beam = new THREE.Mesh(new THREE.BoxGeometry(span + 0.6, 0.38, 0.42), steelMat);
  beam.position.set(0, h - 0.6, 0);
  g.add(beam);

  const tex = createGantrySignTexture(line1, line2);
  const signMat = new THREE.MeshStandardMaterial({
    map: tex,
    emissive: new THREE.Color(0xffffff),
    emissiveMap: tex,
    emissiveIntensity: 0.78,
    roughness: 0.3,
  });
  const backing = new THREE.Mesh(new THREE.BoxGeometry(9.6, 2.4, 0.24), steelMat);
  backing.position.set(0, h - 0.55, 0);
  g.add(backing);

  const faceFront = new THREE.Mesh(new THREE.PlaneGeometry(9.3, 2.2), signMat);
  faceFront.position.set(0, h - 0.55, -0.14);
  faceFront.rotation.y = Math.PI;
  g.add(faceFront);

  const faceBack = new THREE.Mesh(new THREE.PlaneGeometry(9.3, 2.2), signMat);
  faceBack.position.set(0, h - 0.55, 0.14);
  g.add(faceBack);

  return g;
}

function buildBridgeTower(
  sample: HighwaySample,
  steelMat: THREE.Material,
  beaconMat: THREE.Material,
  warmMat: THREE.Material,
  beacons: THREE.Mesh[]
): THREE.Group {
  const g = new THREE.Group();
  const heading = Math.atan2(sample.tan.x, sample.tan.z);
  g.position.set(sample.pos.x, 0, sample.pos.z);
  g.rotation.y = heading;

  const towerH = 42;
  const sideX = HALF_ROAD + 1.5;

  for (const sx of [-sideX, sideX]) {
    // Sleek tapered main pylon rising from beneath the bay water
    const pylon = new THREE.Mesh(new THREE.BoxGeometry(1.5, towerH + 6, 2.1), steelMat);
    pylon.position.set(sx, (towerH - 6) * 0.5, 0);
    pylon.castShadow = true;
    g.add(pylon);

    // Subtle warm uplight strip on tower face
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.18, 12, 0.18), warmMat);
    strip.position.set(sx * 0.91, 8.5, 0);
    g.add(strip);

    // Red aviation warning beacon at apex
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.38, 10, 10), beaconMat);
    beacon.position.set(sx, towerH + 0.5, 0);
    g.add(beacon);
    beacons.push(beacon);
  }

  // Twin crossbeams tying the twin pylons together overhead
  for (const by of [14, 34]) {
    const cross = new THREE.Mesh(new THREE.BoxGeometry(sideX * 2 + 1.2, 1.4, 1.6), steelMat);
    cross.position.set(0, by, 0);
    g.add(cross);
  }

  // Diagonal stay cables fanning down to both sides of the bridge deck
  const cableMat = new THREE.LineBasicMaterial({
    color: 0x8ea9cc,
    transparent: true,
    opacity: 0.72,
  });
  const cableVerts: number[] = [];
  for (const sx of [-sideX, sideX]) {
    for (let i = 1; i <= 6; i++) {
      const anchorY = 21 + i * 3.1;
      const deckZ = i * 9.5;
      cableVerts.push(sx, anchorY, 0, sx * 0.96, 0.75, deckZ);
      cableVerts.push(sx, anchorY, 0, sx * 0.96, 0.75, -deckZ);
    }
  }
  const cGeo = new THREE.BufferGeometry();
  cGeo.setAttribute('position', new THREE.Float32BufferAttribute(cableVerts, 3));
  g.add(new THREE.LineSegments(cGeo, cableMat));

  return g;
}

export function buildScenicHighway(): ScenicHighwayData {
  const group = new THREE.Group();
  const streetlights: StreetlightAnchor[] = [];
  const beacons: THREE.Mesh[] = [];
  const rng = createRng(7742);

  // ================= 1. CURVED COASTAL HIGHWAY SPINE =================
  const controlPoints = [
    new THREE.Vector3(64, 0, 0),
    new THREE.Vector3(96, 0, 0),
    new THREE.Vector3(154, 0, -14),
    new THREE.Vector3(212, 0, -64),
    new THREE.Vector3(222, 0, -138),
    new THREE.Vector3(172, 0, -206),
    new THREE.Vector3(92, 0, -238),
    new THREE.Vector3(0, 0, -242),
    new THREE.Vector3(-92, 0, -232),
    new THREE.Vector3(-174, 0, -194),
    new THREE.Vector3(-220, 0, -126),
    new THREE.Vector3(-204, 0, -56),
    new THREE.Vector3(-146, 0, -12),
    new THREE.Vector3(-96, 0, 0),
    new THREE.Vector3(-64, 0, 0),
  ];

  const curve = new THREE.CatmullRomCurve3(controlPoints, false, 'catmullrom', 0.45);
  const totalLen = curve.getLength();
  const samples: HighwaySample[] = [];
  let accumS = 0;

  for (let i = 0; i <= NUM_SAMPLES; i++) {
    const t = i / NUM_SAMPLES;
    const pos = curve.getPointAt(t);
    const tan = curve.getTangentAt(t).normalize();
    const right = new THREE.Vector3(-tan.z, 0, tan.x).normalize();
    if (i > 0) accumS += pos.distanceTo(samples[i - 1].pos);
    const isBridge = pos.z < -215 && Math.abs(pos.x) < 126;
    samples.push({ pos, tan, right, s: accumS, isBridge });
  }
  void totalLen;

  // Quick nearest-sample helper
  const findNearestSample = (x: number, z: number): { sample: HighwaySample; distSq: number } => {
    let best = samples[0];
    let bestD = Infinity;
    for (let i = 0; i < samples.length; i++) {
      const p = samples[i].pos;
      const d = (x - p.x) ** 2 + (z - p.z) ** 2;
      if (d < bestD) {
        bestD = d;
        best = samples[i];
      }
    }
    return { sample: best, distSq: bestD };
  };

  // ================= 2. WET REFLECTIVE HIGHWAY DECK & BRIDGE SLAB =================
  const roadTex = createHighwayRoadTextures();
  const roadMat = new THREE.MeshPhysicalMaterial({
    map: roadTex.albedo,
    roughnessMap: roadTex.roughness,
    bumpMap: roadTex.bump,
    bumpScale: 0.04,
    roughness: 0.92,
    metalness: 0.16,
    clearcoat: 1.0,
    clearcoatRoughness: 0.14,
    envMapIntensity: 1.35,
  });

  const roadMesh = new THREE.Mesh(
    buildRibbonGeometry(samples, -HALF_ROAD, HALF_ROAD, 0.015, 22),
    roadMat
  );
  roadMesh.receiveShadow = true;
  group.add(roadMesh);

  // Solid dark concrete deck skirt & piers underneath the bay bridge
  const concreteMat = new THREE.MeshStandardMaterial({
    color: 0x202734,
    roughness: 0.78,
    metalness: 0.12,
    side: THREE.DoubleSide,
  });
  const deckUnder = new THREE.Mesh(
    buildRibbonGeometry(samples, -(HALF_ROAD + 1.0), HALF_ROAD + 1.0, -0.55, 24),
    concreteMat
  );
  group.add(deckUnder);

  const leftSkirt = new THREE.Mesh(
    buildWallRibbonGeometry(samples, -HALF_ROAD - 0.85, -0.65, 0.08),
    concreteMat
  );
  const rightSkirt = new THREE.Mesh(
    buildWallRibbonGeometry(samples, HALF_ROAD + 0.85, -0.65, 0.08),
    concreteMat
  );
  group.add(leftSkirt, rightSkirt);

  // Concrete bridge piers descending into water
  const bridgePiers: THREE.Matrix4[] = [];
  const tmpM = new THREE.Matrix4();
  const tmpQ = new THREE.Quaternion();
  const tmpP = new THREE.Vector3();
  const tmpS = new THREE.Vector3(1, 1, 1);
  for (let i = 0; i < samples.length; i += 14) {
    const smp = samples[i];
    if (!smp.isBridge) continue;
    tmpP.set(smp.pos.x, -2.5, smp.pos.z);
    tmpQ.setFromAxisAngle(THREE.Object3D.DEFAULT_UP, Math.atan2(smp.tan.x, smp.tan.z));
    tmpS.set(1, 1, 1);
    tmpM.compose(tmpP, tmpQ, tmpS);
    bridgePiers.push(tmpM.clone());
  }
  if (bridgePiers.length > 0) {
    const pierGeo = new THREE.BoxGeometry(11.5, 4.4, 2.2);
    const pierIm = new THREE.InstancedMesh(pierGeo, concreteMat, bridgePiers.length);
    bridgePiers.forEach((m, idx) => pierIm.setMatrixAt(idx, m));
    pierIm.instanceMatrix.needsUpdate = true;
    group.add(pierIm);
  }

  // ================= 3. GUARDRAILS, POSTS & REFLECTOR CAT'S-EYES =================
  const steelMat = new THREE.MeshStandardMaterial({
    color: 0x3b4454,
    roughness: 0.42,
    metalness: 0.78,
  });
  const darkIronMat = new THREE.MeshStandardMaterial({
    color: 0x1b2029,
    roughness: 0.44,
    metalness: 0.82,
  });

  // Only start guardrails past the neighborhood portals so Main St blends smoothly
  const railSamples = samples.slice(4, samples.length - 4);
  for (const offset of [-(HALF_ROAD + 0.15), HALF_ROAD + 0.15]) {
    const rail = new THREE.Mesh(
      buildWallRibbonGeometry(railSamples, offset, 0.56, 0.84),
      steelMat
    );
    rail.material.side = THREE.DoubleSide;
    group.add(rail);
  }

  const postMats: THREE.Matrix4[] = [];
  const amberRefMats: THREE.Matrix4[] = [];
  const whiteRefMats: THREE.Matrix4[] = [];

  for (let i = 4; i < samples.length - 4; i += 3) {
    const smp = samples[i];
    const yaw = Math.atan2(smp.tan.x, smp.tan.z);
    for (const side of [-1, 1]) {
      const off = side * (HALF_ROAD + 0.2);
      const px = smp.pos.x + smp.right.x * off;
      const pz = smp.pos.z + smp.right.z * off;
      tmpP.set(px, 0.45, pz);
      tmpQ.setFromAxisAngle(THREE.Object3D.DEFAULT_UP, yaw);
      tmpS.set(1, 1, 1);
      tmpM.compose(tmpP, tmpQ, tmpS);
      postMats.push(tmpM.clone());

      // Glowing reflector stud every other post
      if (i % 6 === 0) {
        tmpP.set(
          smp.pos.x + smp.right.x * side * (HALF_ROAD - 0.04),
          0.74,
          smp.pos.z + smp.right.z * side * (HALF_ROAD - 0.04)
        );
        tmpM.compose(tmpP, tmpQ, tmpS);
        if (side > 0) amberRefMats.push(tmpM.clone());
        else whiteRefMats.push(tmpM.clone());
      }
    }
  }

  const postIm = new THREE.InstancedMesh(new THREE.BoxGeometry(0.14, 0.9, 0.14), darkIronMat, postMats.length);
  postMats.forEach((m, idx) => postIm.setMatrixAt(idx, m));
  postIm.instanceMatrix.needsUpdate = true;
  group.add(postIm);

  const refGeo = new THREE.BoxGeometry(0.14, 0.14, 0.28);
  const amberRefIm = new THREE.InstancedMesh(
    refGeo,
    new THREE.MeshBasicMaterial({ color: 0xffb347 }),
    amberRefMats.length
  );
  amberRefMats.forEach((m, idx) => amberRefIm.setMatrixAt(idx, m));
  amberRefIm.instanceMatrix.needsUpdate = true;
  group.add(amberRefIm);

  const whiteRefIm = new THREE.InstancedMesh(
    refGeo,
    new THREE.MeshBasicMaterial({ color: 0xbce3ff }),
    whiteRefMats.length
  );
  whiteRefMats.forEach((m, idx) => whiteRefIm.setMatrixAt(idx, m));
  whiteRefIm.instanceMatrix.needsUpdate = true;
  group.add(whiteRefIm);

  // ================= 4. ARCHED HIGHWAY STREETLAMPS =================
  const poleGeo = new THREE.CylinderGeometry(0.11, 0.18, 8.2, 7);
  const armGeo = new THREE.BoxGeometry(2.6, 0.14, 0.14);
  const bulbGeo = new THREE.SphereGeometry(0.24, 10, 10);
  const bulbMat = new THREE.MeshStandardMaterial({
    color: 0xffdb94,
    emissive: new THREE.Color(0xffb84d),
    emissiveIntensity: 2.35,
    roughness: 0.15,
  });
  const coneGeo = new THREE.ConeGeometry(3.8, 8.0, 20, 1, true);
  const coneMat = new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(0xffc96b) },
      uOpacity: { value: 0.052 },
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
        float verticalFade = smoothstep(0.0, 0.55, vUv.y) * smoothstep(1.0, 0.8, vUv.y);
        float alpha = clamp(fresnel * verticalFade * (0.35 + 0.65 * vUv.y) * uOpacity, 0.0, 1.0);
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  let lampIdx = 0;
  for (let i = 10; i < samples.length - 10; i += 10) {
    const smp = samples[i];
    const side = lampIdx % 2 === 0 ? 1 : -1;
    lampIdx++;
    const baseOff = side * (HALF_ROAD + 0.9);
    const lx = smp.pos.x + smp.right.x * baseOff;
    const lz = smp.pos.z + smp.right.z * baseOff;
    const yaw = Math.atan2(smp.tan.x, smp.tan.z);

    const lamp = new THREE.Group();
    lamp.position.set(lx, 0, lz);
    lamp.rotation.y = yaw;

    const pole = new THREE.Mesh(poleGeo, darkIronMat);
    pole.position.y = 4.1;
    lamp.add(pole);

    const arm = new THREE.Mesh(armGeo, darkIronMat);
    arm.position.set(-side * 1.3, 8.1, 0);
    lamp.add(arm);

    const bulb = new THREE.Mesh(bulbGeo, bulbMat);
    bulb.position.set(-side * 2.45, 7.9, 0);
    lamp.add(bulb);

    const cone = new THREE.Mesh(coneGeo, coneMat);
    cone.position.set(-side * 2.45, 3.85, 0);
    lamp.add(cone);

    group.add(lamp);

    const worldBulbX = smp.pos.x + smp.right.x * side * (HALF_ROAD - 1.55);
    const worldBulbZ = smp.pos.z + smp.right.z * side * (HALF_ROAD - 1.55);
    streetlights.push({ x: worldBulbX, y: 7.4, z: worldBulbZ });
  }

  // ================= 5. OVERHEAD HIGHWAY GANTRY SIGNS =================
  group.add(buildGantry(samples[8], 'PACIFIC HWY 99', 'SCENIC LOOP · BAY BRIDGE ↑', darkIronMat));
  group.add(buildGantry(samples[samples.length - 9], 'EXIT 1 · NIGHT BLOCK', 'MAIN ST · DOWNTOWN ↑', darkIronMat));

  // ================= 6. CABLE-STAYED BAY BRIDGE TOWERS =================
  const beaconMat = new THREE.MeshBasicMaterial({ color: 0xff3b47 });
  const towerWarmMat = new THREE.MeshBasicMaterial({ color: 0xffc66b });
  let towerA = samples[0];
  let towerB = samples[0];
  let bestA = Infinity;
  let bestB = Infinity;
  for (const smp of samples) {
    if (!smp.isBridge) continue;
    const dA = Math.abs(smp.pos.x - 54);
    const dB = Math.abs(smp.pos.x + 54);
    if (dA < bestA) { bestA = dA; towerA = smp; }
    if (dB < bestB) { bestB = dB; towerB = smp; }
  }
  group.add(buildBridgeTower(towerA, steelMat, beaconMat, towerWarmMat, beacons));
  group.add(buildBridgeTower(towerB, steelMat, beaconMat, towerWarmMat, beacons));

  // ================= 7. MOONLIT RAINY BAY WATER =================
  const waterMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uFogColor: { value: new THREE.Color(0x142035) },
      uFogDensity: { value: 0.0048 },
      uMoonDir: { value: new THREE.Vector3(0.42, 0.54, -0.38).normalize() },
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform vec3 uMoonDir;
      varying vec3 vWorldPos;

      float wave(vec2 p) {
        return sin(p.x * 0.14 + uTime * 1.1) * 0.5
             + sin(p.y * 0.19 - uTime * 0.9) * 0.35
             + sin((p.x + p.y) * 0.09 + uTime * 0.65) * 0.25;
      }

      void main() {
        vec2 p = vWorldPos.xz;
        float e = 0.6;
        float h0 = wave(p);
        float hx = wave(p + vec2(e, 0.0));
        float hz = wave(p + vec2(0.0, e));
        vec3 n = normalize(vec3((h0 - hx) * 0.42, 1.0, (h0 - hz) * 0.42));

        vec3 viewVec = cameraPosition - vWorldPos;
        float dist = length(viewVec);
        vec3 v = viewVec / max(dist, 0.001);

        float fres = pow(1.0 - max(dot(n, v), 0.0), 3.6);
        vec3 deepCol = vec3(0.032, 0.058, 0.112);
        vec3 skyRefl = vec3(0.11, 0.17, 0.28);
        vec3 col = mix(deepCol, skyRefl, fres * 0.85);

        // Soft cool moonlight reflection shimmer across ripples
        vec3 halfV = normalize(uMoonDir + v);
        float spec = pow(max(dot(n, halfV), 0.0), 68.0);
        col += vec3(0.68, 0.82, 1.0) * spec * 0.85;

        // Warm sodium reflection pool beneath bridge center
        float bridgeDist = abs(vWorldPos.z + 240.0);
        float bridgeGlow = exp(-bridgeDist * 0.035) * smoothstep(140.0, 20.0, abs(vWorldPos.x));
        col += vec3(0.95, 0.62, 0.28) * bridgeGlow * (0.09 + 0.05 * h0);

        // Subtle cyan reflection back toward Night Block
        float cityDist = length(vWorldPos.xz - vec2(0.0, -48.0));
        col += vec3(0.18, 0.48, 0.66) * exp(-cityDist * 0.015) * 0.18;

        // Match exponential scene fog
        float fogFactor = 1.0 - exp(-(uFogDensity * dist) * (uFogDensity * dist));
        col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });

  const water = new THREE.Mesh(new THREE.PlaneGeometry(540, 290), waterMat);
  water.rotation.x = -Math.PI / 2;
  water.position.set(0, -1.85, -196);
  group.add(water);

  // ================= 8. MISTY PACIFIC NORTHWEST MOUNTAINS & CLIFFS =================
  const terrW = 760;
  const terrD = 540;
  const terrGeo = new THREE.PlaneGeometry(terrW, terrD, 118, 86);
  terrGeo.rotateX(-Math.PI / 2);
  terrGeo.translate(0, 0, -125);

  const posAttr = terrGeo.attributes.position as THREE.BufferAttribute;
  const colors = new Float32Array(posAttr.count * 3);
  const cTmp = new THREE.Color();

  const evalTerrainHeight = (x: number, z: number): number => {
    // Keep neighborhood interior cleanly flat & buried slightly below city asphalt
    if (Math.abs(x) < 74 && z > -54 && z < 56) {
      return -2.4;
    }

    // Carve northern coastal bay basin cleanly below water
    const inBay = z < -54 && z > -296 && Math.abs(x) < 170;
    const distRoad = Math.sqrt(findNearestSample(x, z).distSq);

    // Gentle valley right beside road shoulder
    const roadClear = THREE.MathUtils.smoothstep(distRoad, 11.5, 42);
    const cityClear = THREE.MathUtils.smoothstep(Math.max(Math.abs(x) - 72, Math.abs(z) - 52), 0, 26);

    const n1 = fbm2(x * 0.0085, z * 0.0085);
    const n2 = fbm2(x * 0.024 + 5.1, z * 0.024 - 2.7);
    let h = Math.pow(n1, 1.35) * 68 + n2 * 14 - 4;

    // Dramatic outer mountain ring enclosing the highway horizon
    const radial = Math.hypot(x * 0.92, z + 110);
    const outerLift = THREE.MathUtils.smoothstep(radial, 200, 325) * 64;
    h += outerLift;

    // Carve bay water basin cleanly
    if (inBay) {
      const bayEdge = Math.min(1, Math.min(170 - Math.abs(x), z + 296, -54 - z) / 38);
      h = THREE.MathUtils.lerp(h, -7.5, bayEdge);
    }

    // Keep northern scenic bay backdrop open behind the bridge before distant peaks rise
    if (z < -265) {
      h = Math.max(h, THREE.MathUtils.smoothstep(-z, 265, 345) * (28 + n1 * 48));
    }

    h = Math.min(h, Math.max(-2.6, h * roadClear * cityClear - 0.6));
    if (distRoad < 11.5) return -2.2;
    return h;
  };

  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const z = posAttr.getZ(i);
    const y = evalTerrainHeight(x, z);
    posAttr.setY(i, y);

    // Wet midnight Pacific Northwest basalt / pine-moss / misty slate coloring
    if (y < -1.0) {
      cTmp.setHex(0x101928);
    } else if (y < 14) {
      cTmp.setHex(0x213634); // readable moonlit pine-moss floor
    } else if (y < 42) {
      cTmp.setHex(0x2c3c52); // wet basalt cliff catching moonlight
    } else {
      cTmp.setHex(0x3a4e6b); // misty high slate ridge
    }
    colors[i * 3] = cTmp.r;
    colors[i * 3 + 1] = cTmp.g;
    colors[i * 3 + 2] = cTmp.b;
  }

  terrGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  terrGeo.computeVertexNormals();

  const terrMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.86,
    metalness: 0.12,
  });
  const terrain = new THREE.Mesh(terrGeo, terrMat);
  terrain.receiveShadow = true;
  group.add(terrain);

  // ================= 9. OPEN-SOURCE CC0 QUATERNIUS TREES & BOULDERS =================
  const loadInstancedNature = async () => {
    const loader = new GLTFLoader();
    const natureFiles = [
      { file: 'PineTree_1.glb', kind: 'tree', count: 65, scaleMin: 2.3, scaleMax: 4.1 },
      { file: 'PineTree_3.glb', kind: 'tree', count: 65, scaleMin: 2.2, scaleMax: 3.9 },
      { file: 'PineTree_5.glb', kind: 'tree', count: 55, scaleMin: 2.4, scaleMax: 4.0 },
      { file: 'CommonTree_3.glb', kind: 'tree', count: 35, scaleMin: 2.0, scaleMax: 3.1 },
      { file: 'Rock_1.glb', kind: 'rock', count: 40, scaleMin: 1.5, scaleMax: 3.4 },
      { file: 'Rock_4.glb', kind: 'rock', count: 40, scaleMin: 1.6, scaleMax: 3.6 },
      { file: 'Rock_Moss_4.glb', kind: 'rock', count: 35, scaleMin: 1.4, scaleMax: 3.0 },
    ] as const;

    // Precompute valid placement spots strictly outside highway, bay & neighborhood,
    // raycasting directly onto the actual terrain mesh so zero trees/rocks ever float!
    terrain.updateMatrixWorld(true);
    const raycaster = new THREE.Raycaster();
    const rayOrigin = new THREE.Vector3();
    const rayDown = new THREE.Vector3(0, -1, 0);

    const generateSpots = (count: number, minRoadDist: number, maxRoadDist: number, sink: number) => {
      const spots: Array<{ x: number; y: number; z: number; yaw: number; s: number }> = [];
      let guard = 0;
      while (spots.length < count && guard < count * 28) {
        guard++;
        const x = (rng() - 0.5) * 560;
        const z = -295 + rng() * 380;
        if (Math.abs(x) < 76 && z > -56 && z < 56) continue;
        if (z < -58 && z > -265 && Math.abs(x) < 162) continue;

        const nearest = findNearestSample(x, z);
        const roadDist = Math.sqrt(nearest.distSq);
        if (roadDist < minRoadDist || roadDist > maxRoadDist) continue;

        rayOrigin.set(x, 180, z);
        raycaster.set(rayOrigin, rayDown);
        const hits = raycaster.intersectObject(terrain, false);
        if (hits.length === 0) continue;
        const y = hits[0].point.y;
        if (y < -0.3 || y > 44) continue;

        spots.push({ x, y: y - sink, z, yaw: rng() * Math.PI * 2, s: rng() });
      }
      return spots;
    };

    const regradeMaterial = (m: THREE.Material, kind: 'tree' | 'rock'): THREE.Material => {
      if (!(m instanceof THREE.MeshStandardMaterial)) return m;
      const name = (m.name || '').toLowerCase();
      const c = m.color.clone();

      if (kind === 'rock') {
        if (name.includes('moss') || name.includes('green') || c.g > c.r * 1.15) {
          c.setHex(0x1f362c); // wet dark forest moss
        } else {
          c.setHex(0x28313f); // wet dark basalt rock
        }
        return new THREE.MeshStandardMaterial({
          color: c,
          roughness: 0.62,
          metalness: 0.12,
        });
      }

      // Trees: dark wet midnight pine spruce vs damp bark
      if (name.includes('bark') || name.includes('wood') || name.includes('trunk') || (c.r > c.g && c.b < 0.25)) {
        c.setHex(0x1d1712);
      } else {
        c.setHex(0x122624); // cool Pacific Northwest midnight evergreen
      }
      return new THREE.MeshStandardMaterial({
        color: c,
        roughness: 0.72,
        metalness: 0.06,
      });
    };

    await Promise.all(
      natureFiles.map(async (def) => {
        try {
          const url = `${import.meta.env.BASE_URL}models/nature/${def.file}`;
          const gltf = await loader.loadAsync(url);
          const root = gltf.scene;

          const box = new THREE.Box3().setFromObject(root);
          const center = box.getCenter(new THREE.Vector3());
          const yOff = -box.min.y;

          const meshParts: Array<{ geo: THREE.BufferGeometry; mat: THREE.Material }> = [];
          root.updateMatrixWorld(true);
          root.traverse((obj) => {
            if (!(obj instanceof THREE.Mesh)) return;
            const geo = obj.geometry.clone();
            geo.applyMatrix4(obj.matrixWorld);
            geo.translate(-center.x, yOff, -center.z);
            const rawMat = Array.isArray(obj.material) ? obj.material[0] : obj.material;
            meshParts.push({ geo, mat: regradeMaterial(rawMat, def.kind) });
          });

          const spots =
            def.kind === 'tree'
              ? generateSpots(def.count, 13.0, 86, 1.05)
              : generateSpots(def.count, 11.2, 52, 0.75);
          if (spots.length === 0) return;

          for (const part of meshParts) {
            const im = new THREE.InstancedMesh(part.geo, part.mat, spots.length);
            im.castShadow = false;
            im.receiveShadow = true;
            for (let i = 0; i < spots.length; i++) {
              const sp = spots[i];
              const sc = def.scaleMin + sp.s * (def.scaleMax - def.scaleMin);
              tmpP.set(sp.x, sp.y, sp.z);
              tmpQ.setFromAxisAngle(THREE.Object3D.DEFAULT_UP, sp.yaw);
              tmpS.set(sc, sc * (def.kind === 'tree' ? 0.92 + rng() * 0.22 : 0.78 + rng() * 0.35), sc);
              tmpM.compose(tmpP, tmpQ, tmpS);
              im.setMatrixAt(i, tmpM);
            }
            im.instanceMatrix.needsUpdate = true;
            group.add(im);
          }
        } catch (err) {
          console.warn(`Failed to load nature asset ${def.file}`, err);
        }
      })
    );
  };
  void loadInstancedNature();

  // ================= 10. CONTAINMENT, ZONES & GRAND AUTOPILOT LOOP =================
  const isOnHighway = (x: number, z: number): boolean => Math.abs(x) > 68 || z < -46;

  const constrainCar = (pos: THREE.Vector3, vel: { vx: number; vz: number }): void => {
    if (!isOnHighway(pos.x, pos.z)) return;
    const { sample } = findNearestSample(pos.x, pos.z);
    const dx = pos.x - sample.pos.x;
    const dz = pos.z - sample.pos.z;
    const lat = dx * sample.right.x + dz * sample.right.z;
    const maxLat = HALF_ROAD - 1.15;

    if (Math.abs(lat) > maxLat) {
      const sign = Math.sign(lat);
      const excess = Math.abs(lat) - maxLat;
      pos.x -= sample.right.x * sign * excess;
      pos.z -= sample.right.z * sign * excess;

      // Smooth tangential guardrail slide
      const vn = vel.vx * (sample.right.x * sign) + vel.vz * (sample.right.z * sign);
      if (vn > 0) {
        const vt = vel.vx * sample.tan.x + vel.vz * sample.tan.z;
        vel.vx = sample.tan.x * vt * 0.94 - sample.right.x * sign * vn * 0.06;
        vel.vz = sample.tan.z * vt * 0.94 - sample.right.z * sign * vn * 0.06;
      }
    }
  };

  const getZoneName = (x: number, z: number): string => {
    if (z < -215 && Math.abs(x) < 120) return 'BAY BRIDGE';
    if (x > 130 && z < -120) return 'SCENIC OVERLOOK';
    if (x > 68 && z >= -120) return 'EAST COASTAL RIDGE';
    if (x < -130 && z < -120) return 'PINE CANYON';
    if (x < -68) return 'WEST APPROACH';
    return 'PACIFIC HWY 99';
  };

  // Scenic overlook jump spot approaching the cable-stayed bay bridge
  const overlookSample = samples.find((s) => s.pos.z < -228 && s.pos.x > 65) ?? samples[Math.floor(samples.length * 0.4)];
  const overlookSpot = {
    x: overlookSample.pos.x,
    z: overlookSample.pos.z,
    heading: Math.atan2(overlookSample.tan.x, overlookSample.tan.z),
  };

  // Grand loop: Main St East -> Scenic Highway -> Main St West -> Main St East
  const grandLoop: Array<{ x: number; z: number }> = [];
  for (let i = 0; i < samples.length; i += 4) {
    grandLoop.push({ x: samples[i].pos.x, z: samples[i].pos.z });
  }
  for (let x = -56; x <= 56; x += 8) {
    grandLoop.push({ x, z: 0 });
  }

  const update = (elapsed: number, fogDensity: number): void => {
    waterMat.uniforms.uTime.value = elapsed;
    waterMat.uniforms.uFogDensity.value = fogDensity;
    const pulse = 0.55 + 0.45 * Math.sin(elapsed * 2.4);
    beaconMat.color.setRGB(1.0, 0.22 * pulse, 0.26 * pulse);
  };

  return {
    group,
    streetlights,
    grandLoop,
    overlookSpot,
    isOnHighway,
    constrainCar,
    getZoneName,
    update,
  };
}
