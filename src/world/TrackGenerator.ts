import * as THREE from 'three';
import type { StreetlightAnchor } from './CityGenerator';

export type TrackId = 'midnight_circuit' | 'harbor_touge';

export interface TrackMeta {
  id: TrackId;
  name: string;
  subtitle: string;
  width: number;
  accentHex: string;
  lengthHint: string;
}

export const TRACK_LIST: TrackMeta[] = [
  {
    id: 'midnight_circuit',
    name: 'Midnight Circuit',
    subtitle: 'Fast GP loop · Chicanes · Neon grandstands',
    width: 17,
    accentHex: '#35e6ff',
    lengthHint: '1.1 KM',
  },
  {
    id: 'harbor_touge',
    name: 'Harbor Touge',
    subtitle: 'Drifty piers · Hairpins · Boost bridges',
    width: 13.5,
    accentHex: '#ff3da6',
    lengthHint: '1.0 KM',
  },
];

export interface TrackSample {
  u: number;
  point: THREE.Vector3;
  tangent: THREE.Vector3;
  right: THREE.Vector3;
  heading: number;
  curvature: number;
}

export interface BoostPad {
  u: number;
  x: number;
  z: number;
  mesh: THREE.Mesh;
}

export interface RaceTrackData {
  id: TrackId;
  meta: TrackMeta;
  group: THREE.Group;
  curve: THREE.CatmullRomCurve3;
  totalLength: number;
  halfWidth: number;
  samples: TrackSample[];
  boostPads: BoostPad[];
  lamps: StreetlightAnchor[];
  minimapPoints: Array<{ x: number; y: number }>;
  worldToMinimap: (x: number, z: number) => { x: number; y: number };
  dispose: () => void;
}

function createTrackAsphaltTexture(accentHex: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#181e2a';
  ctx.fillRect(0, 0, c.width, c.height);

  // Subtle wet aggregate noise
  for (let i = 0; i < 6500; i++) {
    const x = Math.random() * c.width;
    const y = Math.random() * c.height;
    const v = 18 + Math.floor(Math.random() * 24);
    ctx.fillStyle = `rgb(${v},${v + 4},${v + 12})`;
    ctx.fillRect(x, y, 2, 2);
  }

  // Wet racing-line sheen patches
  const grad = ctx.createLinearGradient(0, 0, c.width, 0);
  grad.addColorStop(0, 'rgba(0,0,0,0.35)');
  grad.addColorStop(0.25, 'rgba(60,85,120,0.14)');
  grad.addColorStop(0.5, 'rgba(10,14,22,0.08)');
  grad.addColorStop(0.75, 'rgba(60,85,120,0.14)');
  grad.addColorStop(1, 'rgba(0,0,0,0.35)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, c.width, c.height);

  // Edge solid white/accent shoulder lines
  ctx.fillStyle = 'rgba(220,232,250,0.68)';
  ctx.fillRect(10, 0, 5, c.height);
  ctx.fillRect(c.width - 15, 0, 5, c.height);

  // Subtle dashed center line
  ctx.fillStyle = accentHex;
  ctx.globalAlpha = 0.42;
  for (let y = 0; y < c.height; y += 64) {
    ctx.fillRect(c.width / 2 - 2, y + 8, 4, 30);
  }
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 46);
  return tex;
}

function createCurbTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  for (let y = 0; y < c.height; y += 32) {
    ctx.fillStyle = (y / 32) % 2 === 0 ? '#e62e3d' : '#edf2f7';
    ctx.fillRect(0, y, c.width, 32);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 88);
  return tex;
}

function createCheckeredBannerTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext('2d')!;
  const sz = 16;
  for (let x = 0; x < c.width; x += sz) {
    for (let y = 0; y < c.height; y += sz) {
      ctx.fillStyle = ((x / sz) + (y / sz)) % 2 === 0 ? '#0d1018' : '#f8fafc';
      ctx.fillRect(x, y, sz, sz);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildStripGeometry(
  samples: TrackSample[],
  offsetLeft: number,
  offsetRight: number,
  yLeft: number,
  yRight: number,
  vRepeatScale = 1
): THREE.BufferGeometry {
  const n = samples.length;
  const positions = new Float32Array((n + 1) * 2 * 3);
  const uvs = new Float32Array((n + 1) * 2 * 2);
  const indices: number[] = [];

  for (let i = 0; i <= n; i++) {
    const s = samples[i % n];
    const plx = s.point.x - s.right.x * offsetLeft;
    const plz = s.point.z - s.right.z * offsetLeft;
    const prx = s.point.x + s.right.x * offsetRight;
    const prz = s.point.z + s.right.z * offsetRight;

    const vi = i * 2;
    positions[vi * 3] = plx;
    positions[vi * 3 + 1] = yLeft;
    positions[vi * 3 + 2] = plz;

    positions[(vi + 1) * 3] = prx;
    positions[(vi + 1) * 3 + 1] = yRight;
    positions[(vi + 1) * 3 + 2] = prz;

    const v = (i / n) * vRepeatScale;
    uvs[vi * 2] = 0;
    uvs[vi * 2 + 1] = v;
    uvs[(vi + 1) * 2] = 1;
    uvs[(vi + 1) * 2 + 1] = v;

    if (i < n) {
      const a = vi;
      const b = vi + 1;
      const c = vi + 2;
      const d = vi + 3;
      indices.push(a, b, c, b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function buildWallGeometry(
  samples: TrackSample[],
  offsetFromCenter: number,
  height: number,
  yBase = 0
): THREE.BufferGeometry {
  const n = samples.length;
  const positions = new Float32Array((n + 1) * 2 * 3);
  const indices: number[] = [];

  for (let i = 0; i <= n; i++) {
    const s = samples[i % n];
    const px = s.point.x + s.right.x * offsetFromCenter;
    const pz = s.point.z + s.right.z * offsetFromCenter;
    const vi = i * 2;
    positions[vi * 3] = px;
    positions[vi * 3 + 1] = yBase;
    positions[vi * 3 + 2] = pz;

    positions[(vi + 1) * 3] = px;
    positions[(vi + 1) * 3 + 1] = yBase + height;
    positions[(vi + 1) * 3 + 2] = pz;

    if (i < n) {
      const a = vi;
      const b = vi + 1;
      const c = vi + 2;
      const d = vi + 3;
      indices.push(a, b, c, b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function buildArch(
  sample: TrackSample,
  halfWidth: number,
  colorHex: number,
  isFinish: boolean,
  checkerTex?: THREE.CanvasTexture
): THREE.Group {
  const g = new THREE.Group();
  const pillarMat = new THREE.MeshStandardMaterial({
    color: 0x1e2636,
    roughness: 0.45,
    metalness: 0.72,
  });
  const neonMat = new THREE.MeshBasicMaterial({ color: colorHex });
  const span = halfWidth * 2 + 2.8;
  const h = isFinish ? 7.6 : 6.4;

  for (const side of [-1, 1]) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.7, h, 0.7), pillarMat);
    p.position.set(side * (halfWidth + 1.4), h / 2, 0);
    g.add(p);
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.18, h - 0.6, 0.8), neonMat);
    strip.position.set(side * (halfWidth + 1.0), h / 2, 0);
    g.add(strip);
  }

  const topMat = isFinish && checkerTex
    ? new THREE.MeshStandardMaterial({ map: checkerTex, roughness: 0.45 })
    : pillarMat;
  const beam = new THREE.Mesh(
    new THREE.BoxGeometry(span, isFinish ? 1.5 : 0.65, isFinish ? 1.2 : 0.55),
    topMat
  );
  beam.position.set(0, h, 0);
  g.add(beam);

  const glowBar = new THREE.Mesh(new THREE.BoxGeometry(span - 0.6, 0.16, 1.32), neonMat);
  glowBar.position.set(0, h - (isFinish ? 0.8 : 0.36), 0);
  g.add(glowBar);

  g.position.set(sample.point.x, 0, sample.point.z);
  g.rotation.y = sample.heading;
  return g;
}

function getControlPoints(id: TrackId): THREE.Vector3[] {
  if (id === 'harbor_touge') {
    // Technical drifty harbor piers & S-curve bridges (closed non-intersecting loop)
    return [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0, 75),
      new THREE.Vector3(24, 0, 125),
      new THREE.Vector3(82, 0, 130),
      new THREE.Vector3(110, 0, 96),
      new THREE.Vector3(78, 0, 56),
      new THREE.Vector3(118, 0, 12),
      new THREE.Vector3(132, 0, -58),
      new THREE.Vector3(96, 0, -118),
      new THREE.Vector3(34, 0, -124),
      new THREE.Vector3(-12, 0, -86),
      new THREE.Vector3(-32, 0, -138),
      new THREE.Vector3(-92, 0, -130),
      new THREE.Vector3(-118, 0, -72),
      new THREE.Vector3(-76, 0, -28),
      new THREE.Vector3(-106, 0, 34),
      new THREE.Vector3(-72, 0, 92),
      new THREE.Vector3(-24, 0, 54),
      new THREE.Vector3(-4, 0, -40),
    ];
  }

  // Midnight Circuit — balanced GP loop (Monza/Suzuka inspired)
  return [
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0, 0, 110),
    new THREE.Vector3(22, 0, 168),
    new THREE.Vector3(98, 0, 174),
    new THREE.Vector3(156, 0, 126),
    new THREE.Vector3(148, 0, 48),
    new THREE.Vector3(96, 0, 8),
    new THREE.Vector3(128, 0, -52),
    new THREE.Vector3(146, 0, -128),
    new THREE.Vector3(82, 0, -172),
    new THREE.Vector3(-6, 0, -158),
    new THREE.Vector3(-68, 0, -122),
    new THREE.Vector3(-128, 0, -142),
    new THREE.Vector3(-164, 0, -82),
    new THREE.Vector3(-136, 0, -8),
    new THREE.Vector3(-96, 0, 44),
    new THREE.Vector3(-112, 0, 112),
    new THREE.Vector3(-66, 0, 150),
    new THREE.Vector3(-18, 0, 82),
    new THREE.Vector3(-4, 0, -58),
  ];
}

export function buildRaceTrack(id: TrackId): RaceTrackData {
  const meta = TRACK_LIST.find((t) => t.id === id) ?? TRACK_LIST[0];
  const halfWidth = meta.width * 0.5;
  const group = new THREE.Group();
  const isHarbor = id === 'harbor_touge';

  const pts = getControlPoints(id);
  const curve = new THREE.CatmullRomCurve3(pts, true, 'catmullrom', 0.45);
  const totalLength = curve.getLength();

  const sampleCount = 260;
  const samples: TrackSample[] = [];
  for (let i = 0; i < sampleCount; i++) {
    const u = i / sampleCount;
    const point = curve.getPointAt(u);
    point.y = 0;
    const tangent = curve.getTangentAt(u).setY(0).normalize();
    const right = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
    const heading = Math.atan2(tangent.x, tangent.z);
    samples.push({ u, point, tangent, right, heading, curvature: 0 });
  }
  for (let i = 0; i < sampleCount; i++) {
    const prev = samples[(i - 2 + sampleCount) % sampleCount];
    const next = samples[(i + 2) % sampleCount];
    let diff = next.heading - prev.heading;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    samples[i].curvature = Math.abs(diff);
  }

  // Minimap bounding box normalization
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (const s of samples) {
    if (s.point.x < minX) minX = s.point.x;
    if (s.point.x > maxX) maxX = s.point.x;
    if (s.point.z < minZ) minZ = s.point.z;
    if (s.point.z > maxZ) maxZ = s.point.z;
  }
  const spanX = Math.max(1, maxX - minX);
  const spanZ = Math.max(1, maxZ - minZ);
  const span = Math.max(spanX, spanZ);
  const pad = 0.1;
  const worldToMinimap = (x: number, z: number) => ({
    x: pad + ((x - minX) / span + (span - spanX) / (2 * span)) * (1 - pad * 2),
    y: pad + ((z - minZ) / span + (span - spanZ) / (2 * span)) * (1 - pad * 2),
  });
  const minimapPoints: Array<{ x: number; y: number }> = [];
  for (let i = 0; i < sampleCount; i += 2) {
    minimapPoints.push(worldToMinimap(samples[i].point.x, samples[i].point.z));
  }

  // 1. Ground / Harbor water backdrop
  const basePlaneMat = isHarbor
    ? new THREE.MeshPhysicalMaterial({
        color: 0x071324,
        roughness: 0.16,
        metalness: 0.72,
        clearcoat: 1.0,
        clearcoatRoughness: 0.18,
      })
    : new THREE.MeshStandardMaterial({
        color: 0x0b101c,
        roughness: 0.9,
        metalness: 0.08,
      });
  const basePlane = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), basePlaneMat);
  basePlane.rotation.x = -Math.PI / 2;
  basePlane.position.y = isHarbor ? -0.35 : -0.18;
  basePlane.receiveShadow = true;
  group.add(basePlane);

  // 2. Wet asphalt ribbon
  const asphaltTex = createTrackAsphaltTexture(meta.accentHex);
  const asphaltMat = new THREE.MeshPhysicalMaterial({
    map: asphaltTex,
    roughness: 0.28,
    metalness: 0.2,
    clearcoat: 0.75,
    clearcoatRoughness: 0.26,
    side: THREE.DoubleSide,
  });
  const asphaltMesh = new THREE.Mesh(
    buildStripGeometry(samples, halfWidth, halfWidth, 0.02, 0.02, 1),
    asphaltMat
  );
  asphaltMesh.receiveShadow = true;
  group.add(asphaltMesh);

  // 3. Painted red/white curbs along both track edges
  const curbTex = createCurbTexture();
  const curbMat = new THREE.MeshStandardMaterial({
    map: curbTex,
    roughness: 0.52,
    side: THREE.DoubleSide,
  });
  group.add(
    new THREE.Mesh(buildStripGeometry(samples, halfWidth + 1.15, -halfWidth, 0.08, 0.03, 1), curbMat)
  );
  group.add(
    new THREE.Mesh(buildStripGeometry(samples, -halfWidth, halfWidth + 1.15, 0.03, 0.08, 1), curbMat)
  );

  // 4. Concrete lower barrier walls + glowing neon top rails
  const barrierMat = new THREE.MeshStandardMaterial({
    color: 0x1b2333,
    roughness: 0.65,
    metalness: 0.28,
    side: THREE.DoubleSide,
  });
  const railColorA = isHarbor ? 0xff3da6 : 0x35e6ff;
  const railColorB = isHarbor ? 0x35e6ff : 0xf5b942;
  const railMatA = new THREE.MeshBasicMaterial({ color: railColorA, side: THREE.DoubleSide });
  const railMatB = new THREE.MeshBasicMaterial({ color: railColorB, side: THREE.DoubleSide });

  const wallOffset = halfWidth + 1.25;
  group.add(new THREE.Mesh(buildWallGeometry(samples, -wallOffset, 0.95, 0), barrierMat));
  group.add(new THREE.Mesh(buildWallGeometry(samples, wallOffset, 0.95, 0), barrierMat));
  group.add(new THREE.Mesh(buildWallGeometry(samples, -wallOffset, 0.16, 0.96), railMatA));
  group.add(new THREE.Mesh(buildWallGeometry(samples, wallOffset, 0.16, 0.96), railMatB));

  // 5. Start/Finish line + Gantry + 6 Checkpoint arches
  const checkerTex = createCheckeredBannerTexture();
  const finishLine = new THREE.Mesh(
    new THREE.PlaneGeometry(halfWidth * 2, 3.2),
    new THREE.MeshBasicMaterial({ map: checkerTex, side: THREE.DoubleSide })
  );
  finishLine.rotation.x = -Math.PI / 2;
  finishLine.rotation.z = -samples[0].heading;
  finishLine.position.set(samples[0].point.x, 0.045, samples[0].point.z);
  group.add(finishLine);

  group.add(buildArch(samples[0], halfWidth, isHarbor ? 0xff3da6 : 0xf5b942, true, checkerTex));
  for (let k = 1; k <= 6; k++) {
    const idx = Math.floor((k / 7) * sampleCount);
    group.add(buildArch(samples[idx], halfWidth, k % 2 === 0 ? railColorA : railColorB, false));
  }

  // 6. Trackside streetlights (instanced poles + glowing bulbs + pooled light anchors)
  const lamps: StreetlightAnchor[] = [];
  const poleCount = Math.floor(sampleCount / 10);
  const poleGeo = new THREE.CylinderGeometry(0.11, 0.15, 7.2, 6);
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x1e2636, roughness: 0.5, metalness: 0.7 });
  const bulbGeo = new THREE.BoxGeometry(0.95, 0.18, 0.36);
  const bulbMat = new THREE.MeshBasicMaterial({ color: isHarbor ? 0x62f5ff : 0xffcc70 });
  const poles = new THREE.InstancedMesh(poleGeo, poleMat, poleCount * 2);
  const bulbs = new THREE.InstancedMesh(bulbGeo, bulbMat, poleCount * 2);
  const dummy = new THREE.Object3D();
  let lampIdx = 0;

  for (let i = 0; i < poleCount; i++) {
    const s = samples[i * 10];
    for (const side of [-1, 1]) {
      const px = s.point.x + s.right.x * side * (halfWidth + 2.4);
      const pz = s.point.z + s.right.z * side * (halfWidth + 2.4);
      dummy.position.set(px, 3.6, pz);
      dummy.rotation.set(0, s.heading, 0);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      poles.setMatrixAt(lampIdx, dummy.matrix);

      dummy.position.set(
        s.point.x + s.right.x * side * (halfWidth + 1.5),
        7.1,
        s.point.z + s.right.z * side * (halfWidth + 1.5)
      );
      dummy.updateMatrix();
      bulbs.setMatrixAt(lampIdx, dummy.matrix);

      if (side === 1) {
        lamps.push({ x: px, y: 6.4, z: pz });
      }
      lampIdx++;
    }
  }
  poles.instanceMatrix.needsUpdate = true;
  bulbs.instanceMatrix.needsUpdate = true;
  group.add(poles, bulbs);

  // 7. Track-specific scenery (neon grandstands vs harbor pylons/containers)
  if (!isHarbor) {
    const standMat = new THREE.MeshStandardMaterial({ color: 0x161c2a, roughness: 0.7 });
    const glowTrimMat = new THREE.MeshBasicMaterial({ color: 0x35e6ff });
    for (const side of [-1, 1]) {
      const gs = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(10, 9.5, 44), standMat);
      body.position.y = 4.75;
      gs.add(body);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(11.5, 0.5, 45), glowTrimMat);
      roof.position.y = 9.75;
      gs.add(roof);
      gs.position.set(side * (halfWidth + 10.5), 0, 12);
      group.add(gs);
    }
  } else {
    // Harbor dockside cargo containers & glowing cranes
    const containerColors = [0x8b2635, 0x1d4ed8, 0x0f766e, 0xb45309];
    for (let i = 0; i < 14; i++) {
      const s = samples[(i * 18 + 8) % sampleCount];
      const side = i % 2 === 0 ? 1 : -1;
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(4.2, 4.2, 11.5),
        new THREE.MeshStandardMaterial({
          color: containerColors[i % containerColors.length],
          roughness: 0.65,
          metalness: 0.3,
        })
      );
      box.position.set(
        s.point.x + s.right.x * side * (halfWidth + 6.5),
        2.1,
        s.point.z + s.right.z * side * (halfWidth + 6.5)
      );
      box.rotation.y = s.heading;
      group.add(box);
    }
  }

  // 8. Corner chevron markers at sharp bends
  const chevronMat = new THREE.MeshBasicMaterial({ color: isHarbor ? 0xff3da6 : 0xf5b942 });
  for (let i = 0; i < sampleCount; i += 6) {
    const s = samples[i];
    if (s.curvature < 0.22) continue;
    const prev = samples[(i - 2 + sampleCount) % sampleCount];
    const next = samples[(i + 2) % sampleCount];
    let diff = next.heading - prev.heading;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    const outSide = diff > 0 ? -1 : 1;
    const sign = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.1, 0.25), chevronMat);
    sign.position.set(
      s.point.x + s.right.x * outSide * (halfWidth + 2.0),
      1.65,
      s.point.z + s.right.z * outSide * (halfWidth + 2.0)
    );
    sign.rotation.y = s.heading;
    group.add(sign);
  }

  // 9. Animated Turbo Boost Pads on asphalt
  const boostUs = isHarbor ? [0.16, 0.42, 0.66, 0.87] : [0.22, 0.55, 0.82];
  const boostPads: BoostPad[] = [];
  const padGeo = new THREE.PlaneGeometry(4.4, 9.0);
  const padMat = new THREE.MeshBasicMaterial({
    color: isHarbor ? 0xff3da6 : 0x35e6ff,
    transparent: true,
    opacity: 0.78,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  for (const u of boostUs) {
    const s = samples[Math.floor(u * sampleCount) % sampleCount];
    const mesh = new THREE.Mesh(padGeo, padMat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.rotation.z = -s.heading;
    mesh.position.set(s.point.x, 0.06, s.point.z);
    group.add(mesh);
    boostPads.push({ u, x: s.point.x, z: s.point.z, mesh });
  }

  const dispose = () => {
    group.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const m of mats) m.dispose();
      }
    });
    asphaltTex.dispose();
    curbTex.dispose();
    checkerTex.dispose();
  };

  return {
    id,
    meta,
    group,
    curve,
    totalLength,
    halfWidth,
    samples,
    boostPads,
    lamps,
    minimapPoints,
    worldToMinimap,
    dispose,
  };
}
