import * as THREE from 'three';
import type { TrackDefinition } from './TrackDefinition';
import type { TrackPBRBundle } from './PBRTextures';

export interface TougeSample {
  u: number;
  point: THREE.Vector3;
  tangent: THREE.Vector3;
  right: THREE.Vector3;
  up: THREE.Vector3;
  heading: number;
  slope: number;
  curvature: number;
  signedCurvature: number;
  inTunnel: boolean;
}

export interface LampAnchor {
  x: number;
  y: number;
  z: number;
  inTunnel: boolean;
}

export interface TrackBuildResult {
  def: TrackDefinition;
  group: THREE.Group;
  samples: TougeSample[];
  totalLength: number;
  halfWidth: number;
  lamps: LampAnchor[];
  asphaltMat: THREE.MeshPhysicalMaterial;
  lampBulbMat: THREE.MeshBasicMaterial;
  tunnelStripMat: THREE.MeshBasicMaterial;
  minimapSvgPath: string;
  worldToMinimap: (x: number, z: number) => { x: number; y: number };
  updateMist: (dt: number) => void;
  dispose: () => void;
}

interface MistPuff {
  sprite: THREE.Sprite;
  mat: THREE.SpriteMaterial;
  baseX: number;
  baseY: number;
  baseZ: number;
  phase: number;
  speed: number;
  driftAmp: number;
}

function rng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function buildRibbon(
  samples: TougeSample[],
  offL: number,
  offR: number,
  yOffL: number,
  yOffR: number,
  closed = true,
  uRepeat = 1
): THREE.BufferGeometry {
  const n = samples.length;
  const count = closed ? n + 1 : n;
  const pos = new Float32Array(count * 2 * 3);
  const uvs = new Float32Array(count * 2 * 2);
  const idx: number[] = [];

  for (let i = 0; i < count; i++) {
    const s = samples[i % n];
    const vi = i * 2;
    pos[vi * 3] = s.point.x + s.right.x * offL;
    pos[vi * 3 + 1] = s.point.y + yOffL;
    pos[vi * 3 + 2] = s.point.z + s.right.z * offL;

    pos[(vi + 1) * 3] = s.point.x + s.right.x * offR;
    pos[(vi + 1) * 3 + 1] = s.point.y + yOffR;
    pos[(vi + 1) * 3 + 2] = s.point.z + s.right.z * offR;

    const v = (i / Math.max(1, n)) * uRepeat;
    uvs[vi * 2] = 0;
    uvs[vi * 2 + 1] = v;
    uvs[(vi + 1) * 2] = 1;
    uvs[(vi + 1) * 2 + 1] = v;

    if (i < count - 1) {
      const a = vi, b = vi + 1, c = vi + 2, d = vi + 3;
      idx.push(a, b, c, b, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function buildVerticalWall(
  samples: TougeSample[],
  offset: number,
  yBot: number,
  yTop: number,
  closed = true,
  uvScale = 1
): THREE.BufferGeometry {
  const n = samples.length;
  const count = closed ? n + 1 : n;
  const pos = new Float32Array(count * 2 * 3);
  const uvs = new Float32Array(count * 2 * 2);
  const idx: number[] = [];

  for (let i = 0; i < count; i++) {
    const s = samples[i % n];
    const px = s.point.x + s.right.x * offset;
    const pz = s.point.z + s.right.z * offset;
    const vi = i * 2;
    pos[vi * 3] = px;
    pos[vi * 3 + 1] = s.point.y + yBot;
    pos[vi * 3 + 2] = pz;

    pos[(vi + 1) * 3] = px;
    pos[(vi + 1) * 3 + 1] = s.point.y + yTop;
    pos[(vi + 1) * 3 + 2] = pz;

    const u = (i / Math.max(1, n)) * uvScale;
    uvs[vi * 2] = u;
    uvs[vi * 2 + 1] = 0;
    uvs[(vi + 1) * 2] = u;
    uvs[(vi + 1) * 2 + 1] = 1;

    if (i < count - 1) {
      const a = vi, b = vi + 1, c = vi + 2, d = vi + 3;
      idx.push(a, b, c, b, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function buildTunnelShell(
  tunnelSamples: TougeSample[],
  halfSpan: number,
  height: number,
  mat: THREE.Material
): THREE.Mesh {
  const n = tunnelSamples.length;
  const arcSegs = 8;
  const pos: number[] = [];
  const uvs: number[] = [];
  const idx: number[] = [];

  for (let i = 0; i < n; i++) {
    const s = tunnelSamples[i];
    for (let j = 0; j <= arcSegs; j++) {
      const t = j / arcSegs;
      const angle = Math.PI * (1 - t); // left -> arch top -> right
      const lat = Math.cos(angle) * halfSpan;
      const ly = Math.sin(angle) * height;
      pos.push(
        s.point.x + s.right.x * lat,
        s.point.y + ly - 0.1,
        s.point.z + s.right.z * lat
      );
      uvs.push(i / Math.max(1, n - 1), t);
    }
  }

  const row = arcSegs + 1;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < arcSegs; j++) {
      const a = i * row + j;
      const b = a + 1;
      const c = (i + 1) * row + j;
      const d = c + 1;
      idx.push(a, b, c, b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  return mesh;
}

function buildGantry(
  s: TougeSample,
  halfWidth: number,
  label: string,
  accentHex: string,
  isStart: boolean
): THREE.Group {
  const g = new THREE.Group();
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x202630, roughness: 0.42, metalness: 0.78 });
  const span = halfWidth * 2 + 2.8;
  const h = isStart ? 7.8 : 6.6;

  for (const side of [-1, 1]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.62, h, 0.62), steelMat);
    leg.position.set(side * (halfWidth + 1.35), h / 2, 0);
    leg.castShadow = true;
    g.add(leg);
  }

  // Banner canvas texture
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 96;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#11151d';
  ctx.fillRect(0, 0, c.width, c.height);
  if (isStart) {
    for (let x = 0; x < 64; x += 16) {
      for (let y = 0; y < 96; y += 16) {
        ctx.fillStyle = ((x / 16) + (y / 16)) % 2 === 0 ? '#eef2f6' : '#11151d';
        ctx.fillRect(x, y, 16, 16);
        ctx.fillRect(c.width - 64 + x, y, 16, 16);
      }
    }
  }
  ctx.fillStyle = accentHex;
  ctx.fillRect(0, c.height - 6, c.width, 6);
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 34px "Consolas", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, c.width / 2, c.height / 2 - 2);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;

  const board = new THREE.Mesh(
    new THREE.BoxGeometry(span, isStart ? 1.55 : 1.05, 0.72),
    new THREE.MeshStandardMaterial({
      map: tex,
      emissive: new THREE.Color(0x222832),
      emissiveMap: tex,
      emissiveIntensity: 0.7,
      roughness: 0.4,
    })
  );
  board.position.set(0, h, 0);
  g.add(board);

  g.position.copy(s.point);
  g.rotation.y = s.heading;
  return g;
}

export function buildHakoneTrack(
  def: TrackDefinition,
  pbr: TrackPBRBundle
): TrackBuildResult {
  const group = new THREE.Group();
  const halfWidth = def.roadWidth * 0.5;
  const r = rng(202607);

  const curvePts = def.controlPoints.map(([x, y, z]) => new THREE.Vector3(x, y, z));
  const curve = new THREE.CatmullRomCurve3(curvePts, true, 'catmullrom', 0.42);
  const totalLength = curve.getLength();
  const n = def.sampleCount;

  const samples: TougeSample[] = [];
  for (let i = 0; i < n; i++) {
    const u = i / n;
    const point = curve.getPointAt(u);
    const tangent = curve.getTangentAt(u).normalize();
    const flatTan = new THREE.Vector3(tangent.x, 0, tangent.z).normalize();
    const right = new THREE.Vector3(-flatTan.z, 0, flatTan.x).normalize();
    const up = new THREE.Vector3().crossVectors(right, tangent).normalize();
    const heading = Math.atan2(flatTan.x, flatTan.z);
    const slope = Math.asin(Math.max(-0.5, Math.min(0.5, tangent.y)));
    const inTunnel = u >= def.tunnel.uStart && u <= def.tunnel.uEnd;
    samples.push({ u, point, tangent, right, up, heading, slope, curvature: 0, signedCurvature: 0, inTunnel });
  }
  for (let i = 0; i < n; i++) {
    const prev = samples[(i - 3 + n) % n];
    const next = samples[(i + 3) % n];
    let diff = next.heading - prev.heading;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    samples[i].signedCurvature = diff;
    samples[i].curvature = Math.abs(diff);
  }

  // Minimap normalization + SVG path
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (const s of samples) {
    if (s.point.x < minX) minX = s.point.x;
    if (s.point.x > maxX) maxX = s.point.x;
    if (s.point.z < minZ) minZ = s.point.z;
    if (s.point.z > maxZ) maxZ = s.point.z;
  }
  const span = Math.max(maxX - minX, maxZ - minZ, 1);
  const pad = 10;
  const mapSize = 128;
  const worldToMinimap = (x: number, z: number) => ({
    x: pad + ((x - minX) / span + (span - (maxX - minX)) / (2 * span)) * (mapSize - pad * 2),
    y: pad + ((z - minZ) / span + (span - (maxZ - minZ)) / (2 * span)) * (mapSize - pad * 2),
  });
  const pathParts: string[] = [];
  for (let i = 0; i < n; i += 3) {
    const p = worldToMinimap(samples[i].point.x, samples[i].point.z);
    pathParts.push(`${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`);
  }
  pathParts.push('Z');
  const minimapSvgPath = pathParts.join(' ');

  // 1. VALLEY FLOOR & DISTANT GLOWING CITY SKYLINE BELOW
  const valleyMat = new THREE.MeshStandardMaterial({ color: 0x0b111b, roughness: 0.94, metalness: 0.04 });
  const valley = new THREE.Mesh(new THREE.PlaneGeometry(1400, 1400), valleyMat);
  valley.rotation.x = -Math.PI / 2;
  valley.position.y = -28;
  group.add(valley);

  // Subtle dark harbor water bay off the cliffside straight
  const bayWater = new THREE.Mesh(
    new THREE.PlaneGeometry(700, 700),
    new THREE.MeshPhysicalMaterial({ color: 0x071222, roughness: 0.14, metalness: 0.72, clearcoat: 1.0 })
  );
  bayWater.rotation.x = -Math.PI / 2;
  bayWater.position.set(-280, -24, 60);
  group.add(bayWater);

  // Distant glowing city skyline towers in the valley below the observation deck
  const twC = document.createElement('canvas');
  twC.width = 128;
  twC.height = 256;
  const twCtx = twC.getContext('2d')!;
  twCtx.fillStyle = '#0f141e';
  twCtx.fillRect(0, 0, 128, 256);
  for (let y = 10; y < 246; y += 10) {
    for (let x = 8; x < 120; x += 12) {
      if (r() > 0.42) {
        twCtx.fillStyle = r() > 0.25 ? 'rgba(255,214,148,0.78)' : 'rgba(155,210,255,0.68)';
        twCtx.fillRect(x, y, 7, 4);
      }
    }
  }
  const twTex = new THREE.CanvasTexture(twC);
  twTex.colorSpace = THREE.SRGBColorSpace;
  const towerGeo = new THREE.BoxGeometry(1, 1, 1);
  const towerMat = new THREE.MeshStandardMaterial({
    map: twTex,
    emissive: new THREE.Color(0xffffff),
    emissiveMap: twTex,
    emissiveIntensity: 0.55,
    roughness: 0.72,
  });
  const towers = new THREE.InstancedMesh(towerGeo, towerMat, 56);
  const winBulbGeo = new THREE.BoxGeometry(0.45, 0.45, 0.45);
  const winBulbMat = new THREE.MeshBasicMaterial({ color: 0xffc66e });
  const winLights = new THREE.InstancedMesh(winBulbGeo, winBulbMat, 112);
  const d = new THREE.Object3D();
  for (let i = 0; i < 56; i++) {
    let tx = 0;
    let tz = 0;
    let valid = false;
    for (let attempt = 0; attempt < 18; attempt++) {
      const a = r() * Math.PI * 2;
      const rad = 410 + r() * 230;
      const cx = Math.cos(a) * rad + 20;
      const cz = Math.sin(a) * rad - 10;
      let tooClose = false;
      for (let j = 0; j < n; j += 6) {
        const sp = samples[j].point;
        if ((cx - sp.x) * (cx - sp.x) + (cz - sp.z) * (cz - sp.z) < 115 * 115) {
          tooClose = true;
          break;
        }
      }
      if (!tooClose) {
        tx = cx;
        tz = cz;
        valid = true;
        break;
      }
    }
    if (!valid) continue;
    const th = 22 + r() * 62;
    const tw = 14 + r() * 18;
    d.position.set(tx, -28 + th / 2, tz);
    d.rotation.set(0, r() * Math.PI, 0);
    d.scale.set(tw, th, tw);
    d.updateMatrix();
    towers.setMatrixAt(i, d.matrix);

    d.position.set(tx, -28 + th + 0.6, tz);
    d.scale.set(tw * 0.22, 0.9, tw * 0.22);
    d.updateMatrix();
    winLights.setMatrixAt(i * 2, d.matrix);
    d.position.set(tx + tw * 0.26, -28 + th * 0.68, tz + tw * 0.26);
    d.scale.set(2.2, 0.8, 0.8);
    d.updateMatrix();
    winLights.setMatrixAt(i * 2 + 1, d.matrix);
  }
  towers.instanceMatrix.needsUpdate = true;
  winLights.instanceMatrix.needsUpdate = true;
  group.add(towers, winLights);

  // 2. WET PBR ASPHALT RIBBON
  const asphaltMat = new THREE.MeshPhysicalMaterial({
    map: pbr.asphaltMap,
    roughnessMap: pbr.asphaltRough,
    bumpMap: pbr.asphaltBump,
    bumpScale: 0.04,
    roughness: 0.72,
    metalness: 0.14,
    clearcoat: 0.85,
    clearcoatRoughness: 0.22,
    side: THREE.DoubleSide,
  });
  const asphalt = new THREE.Mesh(
    buildRibbon(samples, -halfWidth, halfWidth, 0, 0, true, 1),
    asphaltMat
  );
  asphalt.receiveShadow = true;
  group.add(asphalt);

  // 3. PAINTED RED/WHITE RUMBLE KERBS
  const kerbMat = new THREE.MeshStandardMaterial({
    map: pbr.kerbMap,
    bumpMap: pbr.kerbBump,
    bumpScale: 0.05,
    roughness: 0.56,
    side: THREE.DoubleSide,
  });
  group.add(new THREE.Mesh(buildRibbon(samples, -halfWidth - 1.05, -halfWidth, 0.06, 0.01, true, 1), kerbMat));
  group.add(new THREE.Mesh(buildRibbon(samples, halfWidth, halfWidth + 1.05, 0.01, 0.06, true, 1), kerbMat));

  // 4. GALVANIZED STEEL W-BEAM GUARDRAILS + INSTANCED POSTS
  const railMat = new THREE.MeshStandardMaterial({
    map: pbr.guardrailMap,
    bumpMap: pbr.guardrailBump,
    bumpScale: 0.08,
    roughness: 0.42,
    metalness: 0.76,
    side: THREE.DoubleSide,
  });
  const railOff = halfWidth + 1.15;
  group.add(new THREE.Mesh(buildVerticalWall(samples, -railOff, 0.36, 0.88, true, 1), railMat));
  group.add(new THREE.Mesh(buildVerticalWall(samples, railOff, 0.36, 0.88, true, 1), railMat));

  const postGeo = new THREE.BoxGeometry(0.16, 1.05, 0.16);
  const postMat = new THREE.MeshStandardMaterial({ color: 0x3b4250, roughness: 0.55, metalness: 0.72 });
  const posts = new THREE.InstancedMesh(postGeo, postMat, Math.floor(n / 2) * 2);
  let postIdx = 0;
  for (let i = 0; i < n; i += 2) {
    const s = samples[i];
    for (const side of [-1, 1]) {
      d.position.set(
        s.point.x + s.right.x * side * (railOff + 0.08),
        s.point.y + 0.42,
        s.point.z + s.right.z * side * (railOff + 0.08)
      );
      d.rotation.set(0, s.heading, 0);
      d.scale.setScalar(1);
      d.updateMatrix();
      if (postIdx < posts.count) posts.setMatrixAt(postIdx++, d.matrix);
    }
  }
  posts.count = postIdx;
  posts.instanceMatrix.needsUpdate = true;
  group.add(posts);

  // 5. LAYERED ROCKY CANYON CLIFF EMBANKMENTS & RETAINING WALLS (no void planes!)
  const rockMat = new THREE.MeshStandardMaterial({
    map: pbr.rockMap,
    bumpMap: pbr.rockBump,
    bumpScale: 0.45,
    roughness: 0.86,
    metalness: 0.05,
    side: THREE.DoubleSide,
  });
  // Craggy undulating canyon walls (narrow enough to never collide across turns)
  const leftCliffGeo = buildRibbon(samples, -railOff - 28, -railOff, 22, 0.0, true, 1);
  const rightCliffGeo = buildRibbon(samples, railOff, railOff + 32, 0.0, -28, true, 1);
  for (const [geo, isOuter] of [[leftCliffGeo, false], [rightCliffGeo, true]] as const) {
    const pos = geo.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const edgeVertex = isOuter ? i % 2 === 1 : i % 2 === 0;
      if (edgeVertex) {
        const yJitter = Math.sin(i * 0.19) * 3.8 + Math.cos(i * 0.47) * 2.1;
        pos.setY(i, pos.getY(i) + yJitter);
      }
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
  }
  group.add(new THREE.Mesh(leftCliffGeo, rockMat));
  group.add(new THREE.Mesh(rightCliffGeo, rockMat));
  // Roadbed concrete retaining wall underneath outer edge
  const retainMat = new THREE.MeshStandardMaterial({ color: 0x2c323b, roughness: 0.82, side: THREE.DoubleSide });
  group.add(new THREE.Mesh(buildVerticalWall(samples, railOff + 0.25, -10.0, 0.0, true, 12), retainMat));
  group.add(new THREE.Mesh(buildVerticalWall(samples, -railOff - 0.25, -10.0, 0.0, true, 12), retainMat));

  // 6. ILLUMINATED CONCRETE HIGHWAY TUNNEL
  const tunnelSamples = samples.filter((s) => s.inTunnel);
  const tunnelMat = new THREE.MeshStandardMaterial({
    map: pbr.tunnelMap,
    bumpMap: pbr.tunnelBump,
    bumpScale: 0.14,
    emissive: new THREE.Color(0x28211a),
    emissiveIntensity: 0.65,
    roughness: 0.72,
    metalness: 0.12,
    side: THREE.DoubleSide,
  });
  const tunnelStripMat = new THREE.MeshBasicMaterial({ color: 0xffd594 });

  if (tunnelSamples.length > 2) {
    group.add(buildTunnelShell(tunnelSamples, halfWidth + 1.45, 7.8, tunnelMat));

    // Portal framing arches at entry & exit
    for (const ps of [tunnelSamples[0], tunnelSamples[tunnelSamples.length - 1]]) {
      const portal = buildGantry(ps, halfWidth + 0.3, 'HAKONE TUNNEL', '#ffbf66', true);
      group.add(portal);
    }

    // Instanced structural concrete ribs + glowing overhead LED light strips
    const ribStep = 4;
    const ribCount = Math.floor(tunnelSamples.length / ribStep);
    const ribGeo = new THREE.TorusGeometry(halfWidth + 1.35, 0.34, 6, 18, Math.PI);
    const ribMat = new THREE.MeshStandardMaterial({ color: 0x272c35, roughness: 0.8 });
    const ribs = new THREE.InstancedMesh(ribGeo, ribMat, ribCount);
    const stripGeo = new THREE.BoxGeometry(0.45, 0.16, 4.4);
    const strips = new THREE.InstancedMesh(stripGeo, tunnelStripMat, ribCount * 2);
    let ri = 0;
    let si = 0;
    for (let i = 0; i < tunnelSamples.length; i += ribStep) {
      const ts = tunnelSamples[i];
      d.position.set(ts.point.x, ts.point.y, ts.point.z);
      d.rotation.set(0, ts.heading, 0);
      d.scale.set(1, 7.8 / (halfWidth + 1.35), 1);
      d.updateMatrix();
      ribs.setMatrixAt(ri++, d.matrix);

      for (const side of [-1, 1]) {
        d.position.set(
          ts.point.x + ts.right.x * side * 3.8,
          ts.point.y + 7.05,
          ts.point.z + ts.right.z * side * 3.8
        );
        d.rotation.set(ts.slope, ts.heading, 0);
        d.scale.set(1, 1, 1);
        d.updateMatrix();
        strips.setMatrixAt(si++, d.matrix);
      }
    }
    ribs.count = ri;
    strips.count = si;
    ribs.instanceMatrix.needsUpdate = true;
    strips.instanceMatrix.needsUpdate = true;
    group.add(ribs, strips);
  }

  // 7. START/FINISH GANTRY & SECTOR ARCHES
  group.add(buildGantry(samples[0], halfWidth, 'HAKONE TOUGE · START', '#35e6ff', true));
  group.add(buildGantry(samples[Math.floor(def.sectors[0] * n)], halfWidth, 'SECTOR 1', '#f5b942', false));
  group.add(buildGantry(samples[Math.floor(def.sectors[1] * n)], halfWidth, 'SECTOR 2', '#f5b942', false));

  // Painted Start/Finish checkered line on road (matte rain-darkened paint, never blooms)
  const flC = document.createElement('canvas');
  flC.width = 256;
  flC.height = 64;
  const fctx = flC.getContext('2d')!;
  for (let x = 0; x < 256; x += 16) {
    for (let y = 0; y < 64; y += 16) {
      fctx.fillStyle = ((x / 16) + (y / 16)) % 2 === 0 ? '#9aa3b0' : '#181d26';
      fctx.fillRect(x, y, 16, 16);
    }
  }
  const flTex = new THREE.CanvasTexture(flC);
  flTex.colorSpace = THREE.SRGBColorSpace;
  const finishLine = new THREE.Mesh(
    new THREE.PlaneGeometry(def.roadWidth, 2.8),
    new THREE.MeshStandardMaterial({
      map: flTex,
      roughness: 0.72,
      metalness: 0.04,
      transparent: true,
      opacity: 0.9,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      side: THREE.DoubleSide,
    })
  );
  finishLine.receiveShadow = true;
  finishLine.rotation.x = -Math.PI / 2;
  finishLine.rotation.z = -samples[0].heading;
  finishLine.position.set(samples[0].point.x, samples[0].point.y + 0.012, samples[0].point.z);
  group.add(finishLine);

  // 8. OBSERVATION DECK overlooking the city skyline + ROADSIDE VENDING MACHINES
  const obsSample = samples[Math.floor(def.observationDeckU * n) % n];
  const deckGroup = new THREE.Group();
  const deckMat = new THREE.MeshStandardMaterial({ color: 0x262c38, roughness: 0.72 });
  const deckFloor = new THREE.Mesh(new THREE.BoxGeometry(10, 0.8, 28), deckMat);
  deckFloor.position.set(halfWidth + 5.6, -0.35, 0);
  deckGroup.add(deckFloor);
  const deckRail = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 1.05, 28),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.75, roughness: 0.35 })
  );
  deckRail.position.set(halfWidth + 10.4, 0.55, 0);
  deckGroup.add(deckRail);
  // Warm observation shelter canopy
  const roof = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.25, 11), deckMat);
  roof.position.set(halfWidth + 6.5, 3.2, 0);
  deckGroup.add(roof);
  deckGroup.position.copy(obsSample.point);
  deckGroup.rotation.y = obsSample.heading;
  group.add(deckGroup);

  const vmBodyMat = new THREE.MeshStandardMaterial({ color: 0x223047, roughness: 0.4 });
  const vmGlowMat = new THREE.MeshBasicMaterial({ color: 0xffe4b5 });
  for (const vu of def.vendingUs) {
    const vs = samples[Math.floor(vu * n) % n];
    const vm = new THREE.Group();
    const box = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.05, 0.9), vmBodyMat);
    box.position.y = 1.02;
    vm.add(box);
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 1.2), vmGlowMat);
    panel.position.set(-0.56, 1.15, 0);
    panel.rotation.y = -Math.PI / 2;
    vm.add(panel);
    vm.position.set(
      vs.point.x + vs.right.x * (halfWidth + 2.3),
      vs.point.y,
      vs.point.z + vs.right.z * (halfWidth + 2.3)
    );
    vm.rotation.y = vs.heading;
    group.add(vm);
  }

  // 9. REFLECTIVE YELLOW/BLACK CORNER CHEVRONS AT SHARP TURNS
  const chevMat = new THREE.MeshBasicMaterial({ color: 0xf5b942 });
  const chevBackMat = new THREE.MeshStandardMaterial({ color: 0x11151d, roughness: 0.6 });
  for (let i = 0; i < n; i += 6) {
    const s = samples[i];
    if (s.inTunnel || s.curvature < 0.2) continue;
    const outSide = s.signedCurvature > 0 ? -1 : 1;
    const sign = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.95, 0.14), chevBackMat);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.62, 0.16), chevMat);
    sign.add(stripe);
    sign.position.set(
      s.point.x + s.right.x * outSide * (railOff + 0.35),
      s.point.y + 1.55,
      s.point.z + s.right.z * outSide * (railOff + 0.35)
    );
    sign.rotation.y = s.heading;
    group.add(sign);
  }

  // 10. STREETLAMPS (instanced poles + horizontal arms + bulbs + anchors)
  const lamps: LampAnchor[] = [];
  const lampPts = samples.filter((_, i) => i % 8 === 0);
  const poleGeo = new THREE.CylinderGeometry(0.09, 0.13, 6.8, 6);
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x252c36, roughness: 0.5, metalness: 0.72 });
  const armLen = railOff + 0.8 - (halfWidth - 0.1) + 0.15;
  const armGeo = new THREE.BoxGeometry(armLen, 0.11, 0.12);
  const bulbGeo = new THREE.BoxGeometry(0.9, 0.14, 0.32);
  const lampBulbMat = new THREE.MeshBasicMaterial({ color: 0xffca7a });
  const poles = new THREE.InstancedMesh(poleGeo, poleMat, lampPts.length);
  const arms = new THREE.InstancedMesh(armGeo, poleMat, lampPts.length);
  const bulbs = new THREE.InstancedMesh(bulbGeo, lampBulbMat, lampPts.length);
  let li = 0;
  for (const s of lampPts) {
    if (s.inTunnel) {
      lamps.push({ x: s.point.x, y: s.point.y + 6.3, z: s.point.z, inTunnel: true });
      continue;
    }
    const side = -1;
    const poleOff = side * (railOff + 0.8);
    const bulbOff = side * (halfWidth - 0.1);
    const px = s.point.x + s.right.x * poleOff;
    const pz = s.point.z + s.right.z * poleOff;
    d.position.set(px, s.point.y + 3.4, pz);
    d.rotation.set(0, s.heading, 0);
    d.scale.setScalar(1);
    d.updateMatrix();
    poles.setMatrixAt(li, d.matrix);

    const midOff = (poleOff + bulbOff) * 0.5;
    d.position.set(
      s.point.x + s.right.x * midOff,
      s.point.y + 6.76,
      s.point.z + s.right.z * midOff
    );
    d.updateMatrix();
    arms.setMatrixAt(li, d.matrix);

    d.position.set(
      s.point.x + s.right.x * bulbOff,
      s.point.y + 6.68,
      s.point.z + s.right.z * bulbOff
    );
    d.updateMatrix();
    bulbs.setMatrixAt(li, d.matrix);
    lamps.push({ x: px, y: s.point.y + 6.2, z: pz, inTunnel: false });
    li++;
  }
  poles.count = li;
  arms.count = li;
  bulbs.count = li;
  poles.instanceMatrix.needsUpdate = true;
  arms.instanceMatrix.needsUpdate = true;
  bulbs.instanceMatrix.needsUpdate = true;
  group.add(poles, arms, bulbs);

  // 11. GPU-INSTANCED MULTI-LAYERED PINE / CYPRESS TREES (crossed foliage cards + trunks)
  const treeCount = 260;
  const trunkGeo = new THREE.CylinderGeometry(0.18, 0.34, 4.2, 6);
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x3b2d22, roughness: 0.92 });
  const cardGeo = new THREE.PlaneGeometry(4.8, 4.2);
  const cardMat = new THREE.MeshStandardMaterial({
    map: pbr.foliageMap,
    alphaTest: 0.32,
    roughness: 0.88,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });
  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, treeCount);
  // 3 stacked crossed bough tiers × 2 perpendicular planes per tree = 6 cards/tree
  const cards = new THREE.InstancedMesh(cardGeo, cardMat, treeCount * 6);
  let ti = 0;
  let ci = 0;
  for (let i = 0; i < treeCount; i++) {
    const s = samples[Math.floor(r() * n) % n];
    if (s.inTunnel) continue;
    const onMountain = r() > 0.3;
    const dist = onMountain ? railOff + 3.8 + r() * 19 : railOff + 6.5 + r() * 14;
    const side = onMountain ? -1 : 1;
    const yOff = onMountain ? (dist - railOff) * 0.62 : -(dist - railOff) * 0.55;
    const tx = s.point.x + s.right.x * side * dist;
    const ty = s.point.y + yOff - 0.6;
    const tz = s.point.z + s.right.z * side * dist;
    const scale = 1.05 + r() * 0.85;

    d.position.set(tx, ty + 2.1 * scale, tz);
    d.rotation.set(0, r() * Math.PI, 0);
    d.scale.setScalar(scale);
    d.updateMatrix();
    trunks.setMatrixAt(ti++, d.matrix);

    for (let tier = 0; tier < 3; tier++) {
      const tScale = scale * (1.05 - tier * 0.24);
      const tY = ty + (2.6 + tier * 2.1) * scale;
      for (let p = 0; p < 2; p++) {
        d.position.set(tx, tY, tz);
        d.rotation.set(0, (p * Math.PI) / 2 + tier * 0.52 + r() * 0.2, 0);
        d.scale.set(tScale, tScale * 0.9, tScale);
        d.updateMatrix();
        cards.setMatrixAt(ci++, d.matrix);
      }
    }
  }
  trunks.count = ti;
  cards.count = ci;
  trunks.instanceMatrix.needsUpdate = true;
  cards.instanceMatrix.needsUpdate = true;
  group.add(trunks, cards);

  // 12. DRIFTING CANYON MIST WISPS
  const mistPuffs: MistPuff[] = [];
  for (let i = 0; i < 24; i++) {
    const s = samples[Math.floor((i / 24) * n) % n];
    const mat = new THREE.SpriteMaterial({
      map: pbr.mistMap,
      color: 0xbdd0ee,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
    });
    const sp = new THREE.Sprite(mat);
    const bx = s.point.x + s.right.x * (halfWidth + 8 + r() * 14);
    const by = s.point.y - 2.5 + r() * 5.0;
    const bz = s.point.z + s.right.z * (halfWidth + 8 + r() * 14);
    sp.position.set(bx, by, bz);
    sp.scale.set(22 + r() * 16, 8 + r() * 6, 1);
    group.add(sp);
    mistPuffs.push({
      sprite: sp,
      mat,
      baseX: bx,
      baseY: by,
      baseZ: bz,
      phase: r() * Math.PI * 2,
      speed: 0.16 + r() * 0.2,
      driftAmp: 3.5 + r() * 4.5,
    });
  }

  const updateMist = (dt: number) => {
    for (const m of mistPuffs) {
      m.phase += dt * m.speed;
      m.sprite.position.set(
        m.baseX + Math.sin(m.phase) * m.driftAmp,
        m.baseY + Math.cos(m.phase * 0.7) * 0.9,
        m.baseZ + Math.cos(m.phase * 0.8) * m.driftAmp * 0.6
      );
    }
  };

  const dispose = () => {
    group.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        const ms = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const m of ms) m.dispose();
      }
    });
    flTex.dispose();
    twTex.dispose();
  };

  return {
    def,
    group,
    samples,
    totalLength,
    halfWidth,
    lamps,
    asphaltMat,
    lampBulbMat,
    tunnelStripMat,
    minimapSvgPath,
    worldToMinimap,
    updateMist,
    dispose,
  };
}
