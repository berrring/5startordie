import * as THREE from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';

export type LandmarkId = 'cinema' | 'music' | 'japan' | 'study' | 'garage';

export interface BuildingAABB {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export interface StreetlightAnchor {
  x: number;
  y: number;
  z: number;
}

export interface LandmarkDef {
  id: LandmarkId;
  name: string;
  subtitle: string;
  accentHex: string;
  blockX: number;
  blockZ: number;
  faceSide: 'S' | 'N';
  parkPos: { x: number; z: number };
  parkHeading: number;
  zoneCenter: { x: number; z: number };
  zoneHalfW: number;
  zoneHalfD: number;
  camPos: { x: number; y: number; z: number };
  camLookAt: { x: number; y: number; z: number };
}

export const LANDMARKS: LandmarkDef[] = [
  {
    id: 'cinema',
    name: 'CINEMA',
    subtitle: 'Movies & Personal Reviews',
    accentHex: '#ffb84d',
    blockX: -40,
    blockZ: -19,
    faceSide: 'S',
    parkPos: { x: -40, z: -4.1 },
    parkHeading: Math.PI / 2,
    zoneCenter: { x: -40, z: -4.1 },
    zoneHalfW: 5.2,
    zoneHalfD: 2.8,
    camPos: { x: -44.6, y: 2.75, z: 2.4 },
    camLookAt: { x: -40, y: 3.3, z: -9.8 },
  },
  {
    id: 'music',
    name: 'BLUE MOON',
    subtitle: 'Music & Stations',
    accentHex: '#4de3ff',
    blockX: 0,
    blockZ: -19,
    faceSide: 'S',
    parkPos: { x: 0, z: -4.1 },
    parkHeading: Math.PI / 2,
    zoneCenter: { x: 0, z: -4.1 },
    zoneHalfW: 5.2,
    zoneHalfD: 2.8,
    camPos: { x: -4.8, y: 2.75, z: 2.4 },
    camLookAt: { x: 0, y: 3.45, z: -9.8 },
  },
  {
    id: 'japan',
    name: 'IZAKAYA',
    subtitle: 'Japan, Books & Culture',
    accentHex: '#ff5e6c',
    blockX: 40,
    blockZ: -19,
    faceSide: 'S',
    parkPos: { x: 40, z: -4.1 },
    parkHeading: Math.PI / 2,
    zoneCenter: { x: 40, z: -4.1 },
    zoneHalfW: 5.2,
    zoneHalfD: 2.8,
    camPos: { x: 35.2, y: 2.75, z: 2.4 },
    camLookAt: { x: 40, y: 3.2, z: -9.8 },
  },
  {
    id: 'study',
    name: 'NIGHT DINER',
    subtitle: 'Learning & Focus Timer',
    accentHex: '#ffd17a',
    blockX: 0,
    blockZ: 19,
    faceSide: 'N',
    parkPos: { x: 0, z: 4.1 },
    parkHeading: -Math.PI / 2,
    zoneCenter: { x: 0, z: 4.1 },
    zoneHalfW: 5.2,
    zoneHalfD: 2.8,
    camPos: { x: 4.8, y: 2.75, z: -2.4 },
    camLookAt: { x: 0, y: 3.2, z: 9.8 },
  },
  {
    id: 'garage',
    name: 'GARAGE',
    subtitle: 'Cars & Weather',
    accentHex: '#ff9442',
    blockX: -40,
    blockZ: 19,
    faceSide: 'N',
    parkPos: { x: -40, z: 4.1 },
    parkHeading: -Math.PI / 2,
    zoneCenter: { x: -40, z: 4.1 },
    zoneHalfW: 5.2,
    zoneHalfD: 2.8,
    camPos: { x: -35.2, y: 2.75, z: -2.4 },
    camLookAt: { x: -40, y: 3.2, z: 9.8 },
  },
];

// Smooth closed loop strictly along road centers with rounded corners (r=6m)
function buildRoundedLoop(): Array<{ x: number; z: number }> {
  const rawCorners: Array<[number, number]> = [
    [60, 0],
    [60, -38],
    [-60, -38],
    [-60, 38],
    [60, 38],
    [60, 0],
  ];
  const pts: Array<{ x: number; z: number }> = [];
  const addArc = (cx: number, cz: number, r: number, startA: number, endA: number, segs = 6) => {
    for (let i = 0; i <= segs; i++) {
      const a = startA + ((endA - startA) * i) / segs;
      pts.push({ x: cx + Math.cos(a) * r, z: cz + Math.sin(a) * r });
    }
  };
  // Cruise East along Main St (z=0) past CINEMA, BLUE MOON, IZAKAYA, GARAGE, NIGHT DINER
  for (let x = -48; x <= 48; x += 8) pts.push({ x, z: 0 });
  void rawCorners;
  // Turn North onto East Ave (x=60, z=-38)
  addArc(54, -6, 6, Math.PI * 0.5, 0, 5);
  for (let z = -12; z >= -28; z -= 8) pts.push({ x: 60, z });
  // Turn West onto North Blvd (z=-38)
  addArc(54, -32, 6, 0, -Math.PI * 0.5, 5);
  for (let x = 48; x >= -48; x -= 8) pts.push({ x, z: -38 });
  // Turn South onto West Ave (x=-60)
  addArc(-54, -32, 6, -Math.PI * 0.5, -Math.PI, 5);
  for (let z = -26; z <= -10; z += 8) pts.push({ x: -60, z });
  // Turn East back onto Main St (z=0)
  addArc(-54, -6, 6, Math.PI, Math.PI * 0.5, 5);
  return pts;
}

export const AUTOPILOT_LOOP: Array<{ x: number; z: number }> = buildRoundedLoop();

export interface ParkingZoneVisual {
  id: LandmarkId;
  fillMat: THREE.MeshBasicMaterial;
  borderMat: THREE.MeshBasicMaterial;
  seed: number;
}

export interface NeighborhoodData {
  group: THREE.Group;
  reflector: THREE.Mesh;
  aabbs: BuildingAABB[];
  streetlights: StreetlightAnchor[];
  manholePositions: Array<{ x: number; z: number }>;
  update: (elapsed: number, activeZoneId: LandmarkId | null) => void;
}

const BLOCK_W = 26;
const BLOCK_D = 24;
const BLOCK_XS = [-40, 0, 40];
const BLOCK_ZS = [-19, 19];
const ROAD_XS = [-60, -20, 20, 60];
const ROAD_ZS = [-38, 0, 38];
const PLAYABLE_HALF_X = 68;
const PLAYABLE_HALF_Z = 46;

function createRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function createRoadTileTextures(): {
  albedo: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
  alpha: THREE.CanvasTexture;
} {
  const size = 512;
  const albedoC = document.createElement('canvas');
  albedoC.width = albedoC.height = size;
  const ctx = albedoC.getContext('2d')!;

  const roughC = document.createElement('canvas');
  roughC.width = roughC.height = size;
  const rctx = roughC.getContext('2d')!;

  const bumpC = document.createElement('canvas');
  bumpC.width = bumpC.height = size;
  const bctx = bumpC.getContext('2d')!;

  const alphaC = document.createElement('canvas');
  alphaC.width = alphaC.height = size;
  const actx = alphaC.getContext('2d')!;

  ctx.fillStyle = '#202633';
  ctx.fillRect(0, 0, size, size);
  rctx.fillStyle = '#a8a8a8';
  rctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);
  actx.fillStyle = '#f2f2f2';
  actx.fillRect(0, 0, size, size);

  const rng = createRng(1994);

  for (let i = 0; i < 11000; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const v = 22 + Math.floor(rng() * 30);
    const sz = rng() > 0.88 ? 3 : rng() > 0.5 ? 2 : 1;
    ctx.fillStyle = `rgb(${v}, ${v + 4}, ${v + 12})`;
    ctx.fillRect(x, y, sz, sz);
    const bv = 95 + Math.floor(rng() * 68);
    bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bctx.fillRect(x, y, sz, sz);
  }

  // Organic puddle patches exposing the real-time wet Reflector
  for (let i = 0; i < 22; i++) {
    const px = rng() * size;
    const py = rng() * size;
    const rx = 34 + rng() * 78;
    const ry = 26 + rng() * 58;

    const stamp = (target: CanvasRenderingContext2D, inner: string, mid: string, outer: string) => {
      const grad = target.createRadialGradient(px, py, rx * 0.1, px, py, rx);
      grad.addColorStop(0.0, inner);
      grad.addColorStop(0.62, mid);
      grad.addColorStop(1.0, outer);
      target.save();
      target.translate(px, py);
      target.scale(1, ry / rx);
      target.translate(-px, -py);
      target.fillStyle = grad;
      target.beginPath();
      target.arc(px, py, rx, 0, Math.PI * 2);
      target.fill();
      target.restore();
    };

    stamp(rctx, 'rgba(10,10,10,0.96)', 'rgba(24,24,24,0.85)', 'rgba(168,168,168,0)');
    stamp(bctx, 'rgba(128,128,128,0.95)', 'rgba(128,128,128,0.65)', 'rgba(128,128,128,0)');
    stamp(ctx, 'rgba(10,13,20,0.48)', 'rgba(12,16,25,0.28)', 'rgba(10,13,20,0)');
    stamp(actx, 'rgba(142,142,142,0.92)', 'rgba(198,198,198,0.65)', 'rgba(242,242,242,0)');
  }

  // Subtle asphalt cracks
  for (let c = 0; c < 18; c++) {
    let cx = rng() * size;
    let cy = rng() * size;
    let angle = rng() * Math.PI * 2;
    ctx.strokeStyle = 'rgba(8, 10, 15, 0.72)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    for (let s = 0; s < 7; s++) {
      angle += (rng() - 0.5) * 0.95;
      cx += Math.cos(angle) * (10 + rng() * 16);
      cy += Math.sin(angle) * (10 + rng() * 16);
      ctx.lineTo(cx, cy);
    }
    ctx.stroke();
  }

  const wrap = (c: HTMLCanvasElement, srgb: boolean) => {
    const tex = new THREE.CanvasTexture(c);
    if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(5, 4);
    tex.anisotropy = 8;
    return tex;
  };

  return {
    albedo: wrap(albedoC, true),
    roughness: wrap(roughC, false),
    bump: wrap(bumpC, false),
    alpha: wrap(alphaC, false),
  };
}

function createWornPaintTexture(baseHex: string, seed: number): THREE.CanvasTexture {
  const w = 256;
  const h = 64;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  const rng = createRng(seed);
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 360; i++) {
    ctx.globalCompositeOperation = rng() > 0.35 ? 'destination-out' : 'source-atop';
    ctx.fillStyle =
      ctx.globalCompositeOperation === 'destination-out'
        ? `rgba(0,0,0,${0.18 + rng() * 0.42})`
        : `rgba(18,22,30,${0.25 + rng() * 0.32})`;
    ctx.fillRect(rng() * w, rng() * h, 3 + rng() * 14, 2 + rng() * 8);
  }
  ctx.globalCompositeOperation = 'source-over';
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createSidewalkPBR(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const size = 512;
  const diffC = document.createElement('canvas');
  diffC.width = diffC.height = size;
  const ctx = diffC.getContext('2d')!;
  const bumpC = document.createElement('canvas');
  bumpC.width = bumpC.height = size;
  const bctx = bumpC.getContext('2d')!;
  const roughC = document.createElement('canvas');
  roughC.width = roughC.height = size;
  const rctx = roughC.getContext('2d')!;

  ctx.fillStyle = '#3c4352';
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#888888';
  bctx.fillRect(0, 0, size, size);
  rctx.fillStyle = '#9c9c9c';
  rctx.fillRect(0, 0, size, size);

  const rng = createRng(771);
  for (let i = 0; i < 6000; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const v = 46 + Math.floor(rng() * 28);
    ctx.fillStyle = `rgb(${v}, ${v + 5}, ${v + 12})`;
    ctx.fillRect(x, y, 2, 2);
  }
  for (let i = 0; i < 10; i++) {
    const px = rng() * size;
    const py = rng() * size;
    const rad = 28 + rng() * 54;
    const rg = rctx.createRadialGradient(px, py, 4, px, py, rad);
    rg.addColorStop(0, 'rgba(28,28,28,0.82)');
    rg.addColorStop(1, 'rgba(156,156,156,0)');
    rctx.fillStyle = rg;
    rctx.beginPath();
    rctx.arc(px, py, rad, 0, Math.PI * 2);
    rctx.fill();
  }
  for (let i = 0; i <= size; i += 128) {
    ctx.fillStyle = 'rgba(14, 17, 24, 0.72)';
    ctx.fillRect(i - 2, 0, 4, size);
    ctx.fillRect(0, i - 2, size, 4);
    bctx.fillStyle = '#202020';
    bctx.fillRect(i - 2, 0, 4, size);
    bctx.fillRect(0, i - 2, size, 4);
  }
  const wrap = (c: HTMLCanvasElement, srgb: boolean) => {
    const tex = new THREE.CanvasTexture(c);
    if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 3);
    return tex;
  };
  return { map: wrap(diffC, true), bumpMap: wrap(bumpC, false), roughnessMap: wrap(roughC, false) };
}

interface FacadePBRSet {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  emissiveMap: THREE.CanvasTexture;
}

function createBuildingFacadePBR(seed: number, styleIndex: number): FacadePBRSet {
  const w = 512;
  const h = 512;
  const rng = createRng(seed);

  const diffC = document.createElement('canvas');
  diffC.width = w;
  diffC.height = h;
  const dctx = diffC.getContext('2d')!;
  const bumpC = document.createElement('canvas');
  bumpC.width = w;
  bumpC.height = h;
  const bctx = bumpC.getContext('2d')!;
  const roughC = document.createElement('canvas');
  roughC.width = w;
  roughC.height = h;
  const rctx = roughC.getContext('2d')!;
  const emC = document.createElement('canvas');
  emC.width = w;
  emC.height = h;
  const ectx = emC.getContext('2d')!;

  // Dark Seattle/Chicago brick, slate, brownstone & warm limestone palettes
  const palettes = [
    { brick: [84, 58, 52], mortar: '#2a2221', trim: '#544a48' },
    { brick: [70, 62, 58], mortar: '#262323', trim: '#5a504c' },
    { brick: [62, 68, 82], mortar: '#252a34', trim: '#4f586b' },
    { brick: [88, 76, 64], mortar: '#322b25', trim: '#6b5e50' },
  ];
  const pal = palettes[styleIndex % palettes.length];

  dctx.fillStyle = pal.mortar;
  dctx.fillRect(0, 0, w, h);
  bctx.fillStyle = '#555555';
  bctx.fillRect(0, 0, w, h);
  rctx.fillStyle = '#bfbfc2';
  rctx.fillRect(0, 0, w, h);
  ectx.fillStyle = '#000000';
  ectx.fillRect(0, 0, w, h);

  const brickH = styleIndex % 2 === 0 ? 10 : 14;
  const brickW = styleIndex % 2 === 0 ? 24 : 34;
  for (let row = 0; row * brickH < h; row++) {
    const y = row * brickH;
    const xOff = (row % 2) * (brickW * 0.5);
    for (let x = -brickW; x < w + brickW; x += brickW) {
      const jitter = Math.floor((rng() - 0.5) * 18);
      const r = Math.max(20, Math.min(130, pal.brick[0] + jitter));
      const g = Math.max(20, Math.min(130, pal.brick[1] + jitter));
      const b = Math.max(20, Math.min(130, pal.brick[2] + jitter));
      dctx.fillStyle = `rgb(${r},${g},${b})`;
      dctx.fillRect(x + xOff + 1, y + 1, brickW - 2, brickH - 2);
      const bv = 128 + Math.floor((rng() - 0.5) * 44);
      bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
      bctx.fillRect(x + xOff + 1, y + 1, brickW - 2, brickH - 2);
    }
  }

  // Wet rain streaks
  for (let i = 0; i < 36; i++) {
    const sx = rng() * w;
    const sw = 4 + rng() * 18;
    dctx.fillStyle = `rgba(12,16,24,${0.12 + rng() * 0.14})`;
    dctx.fillRect(sx, 0, sw, h);
    rctx.fillStyle = `rgba(54,54,54,${0.25 + rng() * 0.3})`;
    rctx.fillRect(sx, 0, sw, h);
  }

  const cols = 4;
  const rows = 5;
  const padX = 32;
  const padY = 28;
  const cellW = (w - padX * 2) / cols;
  const cellH = (h - padY * 2) / rows;
  const winW = cellW * 0.58;
  const winH = cellH * 0.64;

  for (let r = 0; r < rows; r++) {
    const rowTop = padY + r * cellH;
    dctx.fillStyle = pal.trim;
    dctx.fillRect(0, rowTop - 8, w, 6);
    bctx.fillStyle = '#d8d8d8';
    bctx.fillRect(0, rowTop - 8, w, 6);

    for (let c = 0; c < cols; c++) {
      const x = padX + c * cellW + (cellW - winW) * 0.5;
      const y = rowTop + (cellH - winH) * 0.48;

      dctx.fillStyle = pal.trim;
      dctx.fillRect(x - 5, y - 7, winW + 10, 6);
      dctx.fillRect(x - 6, y + winH + 1, winW + 12, 7);
      dctx.fillStyle = '#181c24';
      dctx.fillRect(x - 3, y - 2, winW + 6, winH + 4);
      rctx.fillStyle = '#181818';
      rctx.fillRect(x, y, winW, winH);

      if (rng() < 0.46) {
        const warm = rng() > 0.16;
        const ig = dctx.createLinearGradient(x, y, x, y + winH);
        ig.addColorStop(0.0, warm ? '#f7cf92' : '#9cc3d6');
        ig.addColorStop(0.6, warm ? '#70441c' : '#2a4150');
        ig.addColorStop(1.0, '#161112');
        dctx.fillStyle = ig;
        dctx.fillRect(x, y, winW, winH);

        const eg = ectx.createLinearGradient(x, y, x, y + winH);
        eg.addColorStop(0.0, warm ? '#e6b267' : '#7ea9c0');
        eg.addColorStop(0.65, warm ? '#3b210c' : '#14232d');
        eg.addColorStop(1.0, '#000000');
        ectx.globalAlpha = 0.62 + rng() * 0.3;
        ectx.fillStyle = eg;
        ectx.fillRect(x, y, winW, winH);
        ectx.globalAlpha = 1;

        // Soft blinds silhouette
        const blindH = winH * (0.18 + rng() * 0.28);
        dctx.fillStyle = 'rgba(18,16,20,0.6)';
        dctx.fillRect(x, y, winW, blindH);
        ectx.fillStyle = 'rgba(0,0,0,0.72)';
        ectx.fillRect(x, y, winW, blindH);
      } else {
        const ug = dctx.createLinearGradient(x, y, x + winW, y + winH);
        ug.addColorStop(0, '#1e2a3d');
        ug.addColorStop(1, '#0d131f');
        dctx.fillStyle = ug;
        dctx.fillRect(x, y, winW, winH);
      }

      // Mullions
      dctx.fillStyle = '#14171f';
      dctx.fillRect(x + winW * 0.5 - 1.5, y, 3, winH);
      dctx.fillRect(x, y + winH * 0.5 - 1.5, winW, 3);
      ectx.fillStyle = '#000000';
      ectx.fillRect(x + winW * 0.5 - 2, y, 4, winH);
      ectx.fillRect(x, y + winH * 0.5 - 2, winW, 4);
    }
  }

  const mk = (c: HTMLCanvasElement, srgb: boolean) => {
    const tex = new THREE.CanvasTexture(c);
    if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  };
  return {
    map: mk(diffC, true),
    bumpMap: mk(bumpC, false),
    roughnessMap: mk(roughC, false),
    emissiveMap: mk(emC, true),
  };
}

function createStorefrontTexture(seed: number, accentHex: string): {
  map: THREE.CanvasTexture;
  emissiveMap: THREE.CanvasTexture;
} {
  const w = 512;
  const h = 160;
  const rng = createRng(seed);
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  const ec = document.createElement('canvas');
  ec.width = w;
  ec.height = h;
  const ectx = ec.getContext('2d')!;

  ctx.fillStyle = '#252832';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#181a22';
  ctx.fillRect(0, h - 28, w, 28);
  ectx.fillStyle = '#000000';
  ectx.fillRect(0, 0, w, h);

  for (let i = 0; i < 4; i++) {
    const x = 16 + i * 124;
    const sw = 104;
    const sh = 100;
    const y = 24;
    const lit = i === 1 || i === 2 || rng() > 0.3;
    if (lit) {
      const g = ctx.createLinearGradient(x, y, x, y + sh);
      g.addColorStop(0.0, accentHex);
      g.addColorStop(0.55, '#472d18');
      g.addColorStop(1.0, '#141013');
      ctx.fillStyle = g;
      ctx.fillRect(x, y, sw, sh);

      const eg = ectx.createLinearGradient(x, y, x, y + sh);
      eg.addColorStop(0.0, accentHex);
      eg.addColorStop(0.6, '#2d1a0b');
      eg.addColorStop(1.0, '#000000');
      ectx.globalAlpha = 0.72;
      ectx.fillStyle = eg;
      ectx.fillRect(x, y, sw, sh);
      ectx.globalAlpha = 1;
    } else {
      ctx.fillStyle = '#121722';
      ctx.fillRect(x, y, sw, sh);
    }

    ctx.strokeStyle = '#12151c';
    ctx.lineWidth = 5;
    ctx.strokeRect(x, y, sw, sh);
    ctx.fillStyle = '#12151c';
    ctx.fillRect(x + sw * 0.5 - 1.5, y, 3, sh);
    ectx.fillStyle = '#000000';
    ectx.fillRect(x + sw * 0.5 - 2, y, 4, sh);
  }

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  const emissiveMap = new THREE.CanvasTexture(ec);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  return { map, emissiveMap };
}

function createNeonSignTexture(text: string, color: string, subtitle?: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0b0e16';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = color;
  ctx.lineWidth = 6;
  ctx.shadowColor = color;
  ctx.shadowBlur = 18;
  ctx.strokeRect(12, 12, canvas.width - 24, canvas.height - 24);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.shadowBlur = 0;
  ctx.strokeRect(12, 12, canvas.width - 24, canvas.height - 24);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const mainY = subtitle ? 68 : 82;
  ctx.font = 'bold 58px "Georgia", "Times New Roman", serif';
  ctx.shadowColor = color;
  ctx.shadowBlur = 18;
  ctx.fillStyle = color;
  ctx.fillText(text, canvas.width / 2, mainY);
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#ffffff';
  ctx.globalAlpha = 0.78;
  ctx.fillText(text, canvas.width / 2, mainY);
  ctx.globalAlpha = 1;

  if (subtitle) {
    ctx.font = '600 18px system-ui, -apple-system, sans-serif';
    ctx.fillStyle = 'rgba(235, 240, 248, 0.8)';
    ctx.fillText(subtitle.toUpperCase(), canvas.width / 2, 122);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function buildNeighborhood(): NeighborhoodData {
  const group = new THREE.Group();
  const aabbs: BuildingAABB[] = [];
  const streetlights: StreetlightAnchor[] = [];
  const parkingZones: ParkingZoneVisual[] = [];
  const rng = createRng(2026);

  // ================= 1. REAL-TIME PLANAR WET REFLECTOR + ASPHALT =================
  const reflector = new Reflector(new THREE.PlaneGeometry(164, 120), {
    clipBias: 0.003,
    textureWidth: 512,
    textureHeight: 512,
    color: 0x263144,
  });
  reflector.rotation.x = -Math.PI / 2;
  reflector.position.y = 0;
  group.add(reflector);

  const backing = new THREE.Mesh(
    new THREE.PlaneGeometry(240, 200),
    new THREE.MeshStandardMaterial({ color: 0x0e131e, roughness: 0.85, metalness: 0.08 })
  );
  backing.rotation.x = -Math.PI / 2;
  backing.position.y = -0.02;
  group.add(backing);

  const { albedo, roughness, bump, alpha } = createRoadTileTextures();
  const asphalt = new THREE.Mesh(
    new THREE.PlaneGeometry(164, 120),
    new THREE.MeshPhysicalMaterial({
      map: albedo,
      roughnessMap: roughness,
      bumpMap: bump,
      bumpScale: 0.05,
      alphaMap: alpha,
      transparent: true,
      depthWrite: true,
      roughness: 1.0,
      metalness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.15,
      envMapIntensity: 1.25,
    })
  );
  asphalt.rotation.x = -Math.PI / 2;
  asphalt.position.y = 0.014;
  asphalt.receiveShadow = true;
  group.add(asphalt);

  // ================= 2. WEATHERED ROAD MARKINGS =================
  const yellowLineMat = new THREE.MeshStandardMaterial({
    map: createWornPaintTexture('#b99342', 311),
    roughness: 0.56,
    transparent: true,
    opacity: 0.68,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });
  const whiteLineMat = new THREE.MeshStandardMaterial({
    map: createWornPaintTexture('#8d97aa', 419),
    roughness: 0.58,
    transparent: true,
    opacity: 0.5,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });

  const horizLineGeo = new THREE.PlaneGeometry(BLOCK_W, 0.16);
  const vertLineGeo = new THREE.PlaneGeometry(0.16, BLOCK_D);
  const cwX = new THREE.PlaneGeometry(0.68, 2.4);
  const cwZ = new THREE.PlaneGeometry(2.4, 0.68);

  for (const rz of ROAD_ZS) {
    for (const bx of BLOCK_XS) {
      for (const off of [-0.2, 0.2]) {
        const l = new THREE.Mesh(horizLineGeo, yellowLineMat);
        l.rotation.x = -Math.PI / 2;
        l.position.set(bx, 0.024, rz + off);
        group.add(l);
      }
      for (let i = -2; i <= 2; i++) {
        const s1 = new THREE.Mesh(cwX, whiteLineMat);
        s1.rotation.x = -Math.PI / 2;
        s1.position.set(bx - BLOCK_W * 0.5 - 1.5, 0.025, rz + i * 1.85);
        group.add(s1);
        const s2 = new THREE.Mesh(cwX, whiteLineMat);
        s2.rotation.x = -Math.PI / 2;
        s2.position.set(bx + BLOCK_W * 0.5 + 1.5, 0.025, rz + i * 1.85);
        group.add(s2);
      }
    }
  }
  for (const rx of ROAD_XS) {
    for (const bz of BLOCK_ZS) {
      for (const off of [-0.2, 0.2]) {
        const l = new THREE.Mesh(vertLineGeo, yellowLineMat);
        l.rotation.x = -Math.PI / 2;
        l.position.set(rx + off, 0.024, bz);
        group.add(l);
      }
      for (let i = -2; i <= 2; i++) {
        const s1 = new THREE.Mesh(cwZ, whiteLineMat);
        s1.rotation.x = -Math.PI / 2;
        s1.position.set(rx + i * 1.85, 0.025, bz - BLOCK_D * 0.5 - 1.5);
        group.add(s1);
        const s2 = new THREE.Mesh(cwZ, whiteLineMat);
        s2.rotation.x = -Math.PI / 2;
        s2.position.set(rx + i * 1.85, 0.025, bz + BLOCK_D * 0.5 + 1.5);
        group.add(s2);
      }
    }
  }

  // ================= 3. SHARED MATERIALS =================
  const sidewalkPBR = createSidewalkPBR();
  const sidewalkMat = new THREE.MeshStandardMaterial({
    map: sidewalkPBR.map,
    bumpMap: sidewalkPBR.bumpMap,
    bumpScale: 0.04,
    roughnessMap: sidewalkPBR.roughnessMap,
    roughness: 0.88,
    metalness: 0.12,
  });
  const curbMat = new THREE.MeshStandardMaterial({ color: 0x5c667a, roughness: 0.48, metalness: 0.16 });
  const corniceMat = new THREE.MeshStandardMaterial({ color: 0x3b3f4d, roughness: 0.68, metalness: 0.15 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x1c202a, roughness: 0.86, metalness: 0.12 });
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x181c24, roughness: 0.42, metalness: 0.78 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x4c3626, roughness: 0.82 });
  const housingMat = new THREE.MeshStandardMaterial({ color: 0x151923, roughness: 0.45, metalness: 0.72 });

  const facadeMats = [0, 1, 2, 3].map((i) => {
    const f = createBuildingFacadePBR(101 + i * 77, i);
    return new THREE.MeshStandardMaterial({
      map: f.map,
      bumpMap: f.bumpMap,
      bumpScale: 0.08,
      roughnessMap: f.roughnessMap,
      emissive: new THREE.Color(0xffffff),
      emissiveMap: f.emissiveMap,
      emissiveIntensity: 1.05,
      roughness: 0.94,
      metalness: 0.14,
    });
  });

  // Warm streetlamp shared parts
  const poleGeo = new THREE.CylinderGeometry(0.1, 0.17, 7.0, 7);
  const armGeo = new THREE.BoxGeometry(0.13, 0.13, 2.2);
  const shadeGeo = new THREE.CylinderGeometry(0.14, 0.42, 0.24, 10);
  const bulbGeo = new THREE.SphereGeometry(0.22, 10, 10);
  const bulbMat = new THREE.MeshStandardMaterial({
    color: 0xffda90,
    emissive: new THREE.Color(0xffb84c),
    emissiveIntensity: 2.4,
    roughness: 0.15,
  });
  const coneGeo = new THREE.ConeGeometry(3.2, 6.8, 20, 1, true);
  const coneMat = new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(0xffc96b) },
      uOpacity: { value: 0.05 },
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
        float verticalFade = smoothstep(0.0, 0.5, vUv.y) * smoothstep(1.0, 0.78, vUv.y);
        float alpha = clamp(fresnel * verticalFade * (0.35 + 0.65 * vUv.y) * uOpacity, 0.0, 1.0);
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const addStreetlight = (sx: number, sz: number, dirX: number, dirZ: number) => {
    const lamp = new THREE.Group();
    lamp.position.set(sx, 0.3, sz);
    const pole = new THREE.Mesh(poleGeo, ironMat);
    pole.position.y = 3.5;
    pole.castShadow = true;
    lamp.add(pole);

    const arm = new THREE.Mesh(armGeo, ironMat);
    arm.position.set(dirX * 1.0, 6.9, dirZ * 1.0);
    if (Math.abs(dirX) > Math.abs(dirZ)) arm.rotation.y = Math.PI / 2;
    lamp.add(arm);

    const bx = dirX * 2.05;
    const bz = dirZ * 2.05;
    const shade = new THREE.Mesh(shadeGeo, ironMat);
    shade.position.set(bx, 6.82, bz);
    lamp.add(shade);
    const bulb = new THREE.Mesh(bulbGeo, bulbMat);
    bulb.position.set(bx, 6.64, bz);
    lamp.add(bulb);
    const cone = new THREE.Mesh(coneGeo, coneMat);
    cone.position.set(bx, 3.0, bz);
    lamp.add(cone);

    group.add(lamp);
    streetlights.push({ x: sx + bx, y: 6.4, z: sz + bz });
  };

  const addFireEscape = (fx: number, fz: number, rotY: number, height: number) => {
    const esc = new THREE.Group();
    esc.position.set(fx, 0, fz);
    esc.rotation.y = rotY;
    const floors = Math.min(3, Math.floor((height - 6) / 4.2));
    for (let f = 0; f < floors; f++) {
      const y = 5.4 + f * 4.2;
      const deck = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.1, 1.0), ironMat);
      deck.position.set(0, y, 0.5);
      esc.add(deck);
      const rail = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.08, 0.06), ironMat);
      rail.position.set(0, y + 0.88, 0.96);
      esc.add(rail);
      for (const px of [-1.5, 0, 1.5]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.88, 0.06), ironMat);
        post.position.set(px, y + 0.44, 0.96);
        esc.add(post);
      }
    }
    group.add(esc);
  };

  const addWaterTower = (wx: number, wy: number, wz: number) => {
    const t = new THREE.Group();
    t.position.set(wx, wy, wz);
    for (const [lx, lz] of [[-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8], [0.8, 0.8]]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.13, 2.0, 0.13), ironMat);
      leg.position.set(lx, 1.0, lz);
      t.add(leg);
    }
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 2.3, 12), woodMat);
    tank.position.y = 3.15;
    t.add(tank);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(1.45, 1.05, 12), ironMat);
    roof.position.y = 4.82;
    t.add(roof);
    group.add(t);
  };

  const addParkingZone = (lm: LandmarkDef) => {
    const color = new THREE.Color(lm.accentHex);
    const w = lm.zoneHalfW * 2;
    const d = lm.zoneHalfD * 2;

    const fillMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.08,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const fill = new THREE.Mesh(new THREE.PlaneGeometry(w, d), fillMat);
    fill.rotation.x = -Math.PI / 2;
    fill.position.set(lm.zoneCenter.x, 0.028, lm.zoneCenter.z);
    group.add(fill);

    const borderMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const thick = 0.16;
    const topB = new THREE.Mesh(new THREE.PlaneGeometry(w, thick), borderMat);
    topB.rotation.x = -Math.PI / 2;
    topB.position.set(lm.zoneCenter.x, 0.032, lm.zoneCenter.z - lm.zoneHalfD);
    group.add(topB);
    const botB = topB.clone();
    botB.position.z = lm.zoneCenter.z + lm.zoneHalfD;
    group.add(botB);

    const leftB = new THREE.Mesh(new THREE.PlaneGeometry(thick, d), borderMat);
    leftB.rotation.x = -Math.PI / 2;
    leftB.position.set(lm.zoneCenter.x - lm.zoneHalfW, 0.032, lm.zoneCenter.z);
    group.add(leftB);
    const rightB = leftB.clone();
    rightB.position.x = lm.zoneCenter.x + lm.zoneHalfW;
    group.add(rightB);

    parkingZones.push({ id: lm.id, fillMat, borderMat, seed: Math.random() * 6.28 });
  };

  // ================= 4. 3x2 NEIGHBORHOOD BLOCKS & 5 LANDMARKS =================
  const hydrantMats: THREE.Matrix4[] = [];
  const trashMats: THREE.Matrix4[] = [];
  const benchMats: THREE.Matrix4[] = [];
  const bollardMats: THREE.Matrix4[] = [];
  const mTmp = new THREE.Matrix4();
  const qTmp = new THREE.Quaternion();
  const pTmp = new THREE.Vector3();
  const sTmp = new THREE.Vector3(1, 1, 1);
  const pushProp = (arr: THREE.Matrix4[], x: number, y: number, z: number, ry = 0) => {
    pTmp.set(x, y, z);
    qTmp.setFromAxisAngle(THREE.Object3D.DEFAULT_UP, ry);
    mTmp.compose(pTmp, qTmp, sTmp);
    arr.push(mTmp.clone());
  };

  const slabGeo = new THREE.BoxGeometry(BLOCK_W, 0.3, BLOCK_D);
  const curbXGeo = new THREE.BoxGeometry(BLOCK_W + 0.32, 0.34, 0.38);
  const curbZGeo = new THREE.BoxGeometry(0.38, 0.34, BLOCK_D + 0.32);

  for (let gx = 0; gx < BLOCK_XS.length; gx++) {
    for (let gz = 0; gz < BLOCK_ZS.length; gz++) {
      const cx = BLOCK_XS[gx];
      const cz = BLOCK_ZS[gz];

      const slab = new THREE.Mesh(slabGeo, sidewalkMat);
      slab.position.set(cx, 0.15, cz);
      slab.receiveShadow = true;
      group.add(slab);

      const cN = new THREE.Mesh(curbXGeo, curbMat);
      cN.position.set(cx, 0.17, cz - BLOCK_D * 0.5);
      group.add(cN);
      const cS = new THREE.Mesh(curbXGeo, curbMat);
      cS.position.set(cx, 0.17, cz + BLOCK_D * 0.5);
      group.add(cS);
      const cW = new THREE.Mesh(curbZGeo, curbMat);
      cW.position.set(cx - BLOCK_W * 0.5, 0.17, cz);
      group.add(cW);
      const cE = new THREE.Mesh(curbZGeo, curbMat);
      cE.position.set(cx + BLOCK_W * 0.5, 0.17, cz);
      group.add(cE);

      const edgeX = BLOCK_W * 0.5 - 1.0;
      const edgeZ = BLOCK_D * 0.5 - 1.0;
      addStreetlight(cx - edgeX, cz + (gz === 0 ? edgeZ : -edgeZ), 0, gz === 0 ? 1 : -1);
      addStreetlight(cx + edgeX, cz + (gz === 0 ? -edgeZ : edgeZ), 0, gz === 0 ? -1 : 1);

      pushProp(hydrantMats, cx + edgeX, 0.3, cz - edgeZ + 1.8);
      pushProp(trashMats, cx - edgeX + 0.5, 0.3, cz + edgeZ - 1.0);
      pushProp(benchMats, cx + 6.5, 0.3, cz + (gz === 0 ? edgeZ - 0.5 : -edgeZ + 0.5), 0);
      for (const [bx, bz] of [
        [cx - edgeX + 0.3, cz - edgeZ + 0.3],
        [cx + edgeX - 0.3, cz - edgeZ + 0.3],
        [cx - edgeX + 0.3, cz + edgeZ - 0.3],
        [cx + edgeX - 0.3, cz + edgeZ - 0.3],
      ]) {
        pushProp(bollardMats, bx, 0.3, bz);
      }

      const landmark = LANDMARKS.find((l) => l.blockX === cx && l.blockZ === cz) ?? null;

      // Primary warm brick neighborhood building filling the block interior
      const lotW = 19.6;
      const lotD = 18.0;
      const height = landmark
        ? landmark.id === 'garage'
          ? 11.5
          : landmark.id === 'study'
            ? 14
            : 18 + (gx % 2) * 3.5
        : 16 + rng() * 10;

      const fMat = facadeMats[(gx + gz * 2) % facadeMats.length];
      const accentHex = landmark ? landmark.accentHex : '#e6b267';
      const sfTex = createStorefrontTexture(800 + gx * 13 + gz * 29, accentHex);
      const sfMat = new THREE.MeshStandardMaterial({
        map: sfTex.map,
        emissive: new THREE.Color(0xffffff),
        emissiveMap: sfTex.emissiveMap,
        emissiveIntensity: landmark ? 0.95 : 0.55,
        roughness: 0.38,
        metalness: 0.22,
      });

      const baseH = 4.0;
      const podium = new THREE.Mesh(
        new THREE.BoxGeometry(lotW, baseH, lotD),
        [sfMat, sfMat, roofMat, roofMat, sfMat, sfMat]
      );
      podium.position.set(cx, 0.3 + baseH * 0.5, cz);
      podium.castShadow = true;
      podium.receiveShadow = true;
      group.add(podium);

      const belt = new THREE.Mesh(
        new THREE.BoxGeometry(lotW + 0.6, 0.4, lotD + 0.6),
        corniceMat
      );
      belt.position.set(cx, 0.3 + baseH + 0.08, cz);
      group.add(belt);

      const upperH = height - baseH;
      const tower = new THREE.Mesh(
        new THREE.BoxGeometry(lotW - 0.14, upperH, lotD - 0.14),
        [fMat, fMat, roofMat, roofMat, fMat, fMat]
      );
      tower.position.set(cx, 0.3 + baseH + upperH * 0.5, cz);
      tower.castShadow = true;
      tower.receiveShadow = true;
      group.add(tower);

      const roofCornice = new THREE.Mesh(
        new THREE.BoxGeometry(lotW + 0.9, 0.62, lotD + 0.9),
        corniceMat
      );
      roofCornice.position.set(cx, 0.3 + height + 0.1, cz);
      group.add(roofCornice);

      const parapet = new THREE.Mesh(
        new THREE.BoxGeometry(lotW + 0.45, 0.85, lotD + 0.45),
        roofMat
      );
      parapet.position.set(cx, 0.3 + height + 0.65, cz);
      group.add(parapet);

      if ((gx + gz) % 2 === 0) {
        addWaterTower(cx + (gx === 0 ? -4 : 4), 0.3 + height + 0.8, cz - 3);
      } else {
        const hvac = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.8, 3.0), corniceMat);
        hvac.position.set(cx + 3.2, 0.3 + height + 1.4, cz + 2.2);
        group.add(hvac);
      }

      // Wrought iron fire escape on the side facade
      addFireEscape(cx + (gx === 2 ? -lotW * 0.5 : lotW * 0.5), cz, gx === 2 ? -Math.PI / 2 : Math.PI / 2, height);

      // Register collision AABB
      aabbs.push({
        minX: cx - lotW * 0.5,
        maxX: cx + lotW * 0.5,
        minZ: cz - lotD * 0.5,
        maxZ: cz + lotD * 0.5,
      });

      // Landmark neon signage, marquee/lantern detail, bounce light & parking zone
      if (landmark) {
        const isSouth = landmark.faceSide === 'S';
        const outZ = isSouth ? 1 : -1;
        const faceZ = cz + outZ * (lotD * 0.5);
        const rotY = isSouth ? 0 : Math.PI;

        const signTex = createNeonSignTexture(landmark.name, landmark.accentHex, landmark.subtitle);
        const signMat = new THREE.MeshStandardMaterial({
          map: signTex,
          emissive: new THREE.Color(0xffffff),
          emissiveMap: signTex,
          emissiveIntensity: 1.95,
          roughness: 0.2,
        });

        const signGroup = new THREE.Group();
        const housing = new THREE.Mesh(new THREE.BoxGeometry(7.8, 2.35, 0.38), housingMat);
        const face = new THREE.Mesh(new THREE.PlaneGeometry(7.45, 2.05), signMat);
        face.position.z = 0.2;
        signGroup.add(housing, face);
        signGroup.position.set(cx, 5.2, faceZ + outZ * 0.32);
        signGroup.rotation.y = rotY;
        group.add(signGroup);

        // Awning / Marquee canopy
        const canopyColor =
          landmark.id === 'cinema'
            ? 0x451a1d
            : landmark.id === 'japan'
              ? 0x5c1a22
              : landmark.id === 'music'
                ? 0x102938
                : landmark.id === 'study'
                  ? 0x3b2c19
                  : 0x2a241e;
        const canopy = new THREE.Mesh(
          new THREE.BoxGeometry(10.5, 0.22, 2.1),
          new THREE.MeshStandardMaterial({ color: canopyColor, roughness: 0.65, metalness: 0.3 })
        );
        canopy.position.set(cx, 3.65, faceZ + outZ * 1.0);
        group.add(canopy);

        // Warm red paper lanterns for IZAKAYA
        if (landmark.id === 'japan') {
          const lanternMat = new THREE.MeshStandardMaterial({
            color: 0xff5a5a,
            emissive: new THREE.Color(0xff3e3e),
            emissiveIntensity: 2.2,
            roughness: 0.4,
          });
          for (const lx of [-3.4, 0, 3.4]) {
            const l = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), lanternMat);
            l.scale.set(0.9, 1.25, 0.9);
            l.position.set(cx + lx, 3.1, faceZ + outZ * 1.75);
            group.add(l);
          }
        }

        // Subtle local neon/amber PointLight casting reflection on wet asphalt
        const pLight = new THREE.PointLight(new THREE.Color(landmark.accentHex), 16, 22, 1.6);
        pLight.position.set(cx, 4.1, faceZ + outZ * 2.5);
        group.add(pLight);

        addParkingZone(landmark);
      } else {
        // Cozy non-interactive corner block building ("APARTMENTS")
        const cornerTex = createNeonSignTexture('MERCER APTS', '#ffcb82');
        const cornerMat = new THREE.MeshStandardMaterial({
          map: cornerTex,
          emissive: new THREE.Color(0xffffff),
          emissiveMap: cornerTex,
          emissiveIntensity: 0.95,
          roughness: 0.3,
        });
        const sign = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 1.3), cornerMat);
        sign.position.set(cx, 4.9, cz - lotD * 0.5 - 0.14);
        sign.rotation.y = Math.PI;
        group.add(sign);
      }
    }
  }

  // ================= 5. INSTANCED SIDEWALK PROPS =================
  const buildInstanced = (geo: THREE.BufferGeometry, mat: THREE.Material, mats: THREE.Matrix4[]) => {
    if (mats.length === 0) return;
    const im = new THREE.InstancedMesh(geo, mat, mats.length);
    im.castShadow = true;
    im.receiveShadow = true;
    mats.forEach((m, i) => im.setMatrixAt(i, m));
    im.instanceMatrix.needsUpdate = true;
    group.add(im);
  };
  buildInstanced(
    new THREE.CylinderGeometry(0.2, 0.24, 0.82, 8),
    new THREE.MeshStandardMaterial({ color: 0x5c2121, roughness: 0.52, metalness: 0.45 }),
    hydrantMats
  );
  buildInstanced(
    new THREE.CylinderGeometry(0.3, 0.26, 0.88, 10),
    new THREE.MeshStandardMaterial({ color: 0x3b444e, roughness: 0.48, metalness: 0.68 }),
    trashMats
  );
  buildInstanced(new THREE.BoxGeometry(1.8, 0.5, 0.58), woodMat, benchMats);
  buildInstanced(new THREE.CylinderGeometry(0.13, 0.15, 0.85, 8), ironMat, bollardMats);

  // ================= 6. MANHOLE STEAM GRATES =================
  const manholePositions: Array<{ x: number; z: number }> = [
    { x: -24, z: 0.4 },
    { x: -8, z: -1.6 },
    { x: 16, z: 1.4 },
    { x: 32, z: -0.8 },
    { x: -12, z: -38 },
    { x: 24, z: -38 },
    { x: 60, z: -18 },
    { x: -60, z: 14 },
  ];

  // ================= 7. PERIMETER (WITH EAST/WEST HIGHWAY PORTALS) & SOUTH SKYLINE =================
  const rimMat = new THREE.MeshStandardMaterial({ color: 0x222938, roughness: 0.78 });
  const portalHalfZ = 7.4;
  // North & South outer rims (keep clear of bay view on north side with low curb)
  for (const [x, z, w, d] of [
    [0, -(PLAYABLE_HALF_Z + 5), PLAYABLE_HALF_X * 2 + 10, 10],
    [0, PLAYABLE_HALF_Z + 9, PLAYABLE_HALF_X * 2 + 36, 18],
  ]) {
    const rim = new THREE.Mesh(new THREE.BoxGeometry(w, 0.3, d), rimMat);
    rim.position.set(x, 0.15, z);
    group.add(rim);
  }
  // Split East & West rims cleanly around Main St highway portals (z in [-7.4, +7.4])
  const wingLen = PLAYABLE_HALF_Z - portalHalfZ;
  for (const sx of [-(PLAYABLE_HALF_X + 6), PLAYABLE_HALF_X + 6]) {
    for (const sz of [-(portalHalfZ + wingLen * 0.5), portalHalfZ + wingLen * 0.5]) {
      const rim = new THREE.Mesh(new THREE.BoxGeometry(12, 0.3, wingLen), rimMat);
      rim.position.set(sx, 0.15, sz);
      group.add(rim);
    }
  }

  // Keep atmospheric skyline silhouettes strictly to the south side so the northern bay & highway stay wide open
  const skylineMat = new THREE.MeshStandardMaterial({ color: 0x151e30, roughness: 0.86, metalness: 0.12 });
  for (let i = 0; i < 18; i++) {
    const w = 16 + rng() * 18;
    const d = 14 + rng() * 14;
    const h = 24 + rng() * 48;
    const sx = -100 + i * 12 + (rng() - 0.5) * 6;
    const sz = PLAYABLE_HALF_Z + 24 + rng() * 18;
    const sil = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), skylineMat);
    sil.position.set(sx, h * 0.5, sz);
    group.add(sil);
  }

  // Neighborhood perimeter walls with open East/West portals at z in [-7.4, +7.4] for Pacific Hwy 99
  aabbs.push(
    { minX: -PLAYABLE_HALF_X, maxX: PLAYABLE_HALF_X, minZ: -90, maxZ: -PLAYABLE_HALF_Z + 0.5 },
    { minX: -PLAYABLE_HALF_X, maxX: PLAYABLE_HALF_X, minZ: PLAYABLE_HALF_Z - 0.5, maxZ: 90 },
    // West wall split (north & south of Main St portal)
    { minX: -90, maxX: -PLAYABLE_HALF_X + 0.5, minZ: -PLAYABLE_HALF_Z, maxZ: -portalHalfZ },
    { minX: -90, maxX: -PLAYABLE_HALF_X + 0.5, minZ: portalHalfZ, maxZ: PLAYABLE_HALF_Z },
    // East wall split (north & south of Main St portal)
    { minX: PLAYABLE_HALF_X - 0.5, maxX: 90, minZ: -PLAYABLE_HALF_Z, maxZ: -portalHalfZ },
    { minX: PLAYABLE_HALF_X - 0.5, maxX: 90, minZ: portalHalfZ, maxZ: PLAYABLE_HALF_Z }
  );

  const update = (elapsed: number, activeZoneId: LandmarkId | null) => {
    for (const z of parkingZones) {
      const pulse = 0.5 + 0.5 * Math.sin(elapsed * 2.1 + z.seed);
      const isActive = z.id === activeZoneId;
      z.fillMat.opacity = isActive ? 0.16 + pulse * 0.06 : 0.055 + pulse * 0.03;
      z.borderMat.opacity = isActive ? 0.88 + pulse * 0.12 : 0.34 + pulse * 0.18;
    }
  };

  return {
    group,
    reflector,
    aabbs,
    streetlights,
    manholePositions,
    update,
  };
}
