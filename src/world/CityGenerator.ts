import * as THREE from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';

export interface BuildingAABB {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  height: number;
  isBoundary?: boolean;
}

export interface PickupSpot {
  x: number;
  z: number;
  heading: number;
  sidewalkX: number;
  sidewalkZ: number;
  label: string;
}

export interface StreetlightAnchor {
  x: number;
  y: number;
  z: number;
}

export interface FlickeringNeon {
  material: THREE.MeshStandardMaterial;
  baseIntensity: number;
  seed: number;
}

export interface CityData {
  group: THREE.Group;
  reflector: THREE.Mesh;
  aabbs: BuildingAABB[];
  pickupSpots: PickupSpot[];
  streetlights: StreetlightAnchor[];
  blinkingLights: THREE.Mesh[];
  flickeringNeons: FlickeringNeon[];
  manholePositions: Array<{ x: number; z: number }>;
  boundsLimit: number;
}

const BLOCK_SIZE = 32;
const BLOCK_CENTERS = [-72, -24, 24, 72];
const ROAD_CENTERS = [-96, -48, 0, 48, 96];
const PLAYABLE_HALF = 104;

function createRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// ================= WEATHERED WET ASPHALT + PUDDLE ALPHA/ROUGH/BUMP =================
function createRoadTileTextures(): {
  albedo: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
  alpha: THREE.CanvasTexture;
} {
  const size = 512;
  const albedoC = document.createElement('canvas');
  albedoC.width = size;
  albedoC.height = size;
  const ctx = albedoC.getContext('2d')!;

  const roughC = document.createElement('canvas');
  roughC.width = size;
  roughC.height = size;
  const rctx = roughC.getContext('2d')!;

  const bumpC = document.createElement('canvas');
  bumpC.width = size;
  bumpC.height = size;
  const bctx = bumpC.getContext('2d')!;

  const alphaC = document.createElement('canvas');
  alphaC.width = size;
  alphaC.height = size;
  const actx = alphaC.getContext('2d')!;

  // Base damp charcoal-slate asphalt
  ctx.fillStyle = '#202633';
  ctx.fillRect(0, 0, size, size);

  rctx.fillStyle = '#aeaeae'; // ~0.68 damp asphalt
  rctx.fillRect(0, 0, size, size);

  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  // High opacity on dry/damp asphalt, selective organic puddles revealing live Reflector
  actx.fillStyle = '#f6f6f6'; // dark gritty wet asphalt
  actx.fillRect(0, 0, size, size);

  const rng = createRng(1949);

  // Rich aggregate asphalt stone speckle
  for (let i = 0; i < 12000; i++) {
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

  // Subtle asphalt blotches & weathered tar patches
  for (let i = 0; i < 14; i++) {
    const px = rng() * size;
    const py = rng() * size;
    const w = 24 + rng() * 64;
    const h = 16 + rng() * 44;
    ctx.fillStyle = `rgba(14, 17, 24, ${0.18 + rng() * 0.22})`;
    ctx.fillRect(px, py, w, h);
    rctx.fillStyle = `rgba(92, 92, 92, 0.35)`;
    rctx.fillRect(px, py, w, h);
  }

  // Subtle tire-wear streaks
  for (let i = 0; i < 8; i++) {
    const x = rng() * size;
    ctx.fillStyle = 'rgba(15, 19, 28, 0.16)';
    ctx.fillRect(x, 0, 12 + rng() * 16, size);
    rctx.fillStyle = 'rgba(65, 65, 65, 0.28)';
    rctx.fillRect(x, 0, 12 + rng() * 16, size);
  }

  // Jagged tar cracks & crevices
  for (let c = 0; c < 22; c++) {
    let cx = rng() * size;
    let cy = rng() * size;
    let angle = rng() * Math.PI * 2;
    const segs = 6 + Math.floor(rng() * 9);
    const pts: Array<[number, number]> = [[cx, cy]];
    for (let s = 0; s < segs; s++) {
      angle += (rng() - 0.5) * 0.95;
      const step = 9 + rng() * 18;
      cx += Math.cos(angle) * step;
      cy += Math.sin(angle) * step;
      pts.push([cx, cy]);
    }

    const trace = (target: CanvasRenderingContext2D) => {
      target.beginPath();
      target.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) target.lineTo(pts[i][0], pts[i][1]);
      target.stroke();
    };

    ctx.strokeStyle = 'rgba(68, 80, 102, 0.24)';
    ctx.lineWidth = 2.6;
    trace(ctx);

    ctx.strokeStyle = 'rgba(8, 10, 15, 0.72)';
    ctx.lineWidth = 1.25;
    trace(ctx);

    rctx.strokeStyle = 'rgba(30, 30, 30, 0.72)';
    rctx.lineWidth = 2.0;
    trace(rctx);

    bctx.strokeStyle = 'rgba(18, 18, 18, 0.92)';
    bctx.lineWidth = 2.2;
    trace(bctx);
  }

  // Large organic wet puddle patches revealing real-time Reflector underneath
  for (let i = 0; i < 20; i++) {
    const px = rng() * size;
    const py = rng() * size;
    const rx = 34 + rng() * 76;
    const ry = 26 + rng() * 58;

    const stamp = (
      target: CanvasRenderingContext2D,
      inner: string,
      mid: string,
      outer: string
    ) => {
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

    // Roughness drops to mirror-wet ~0.05
    stamp(rctx, 'rgba(12,12,12,0.96)', 'rgba(26,26,26,0.85)', 'rgba(174,174,174,0)');
    // Smooth bump inside puddle
    stamp(bctx, 'rgba(128,128,128,0.95)', 'rgba(128,128,128,0.65)', 'rgba(128,128,128,0)');
    // Dark wet rim darkening on albedo
    stamp(ctx, 'rgba(10,13,20,0.48)', 'rgba(12,16,25,0.28)', 'rgba(10,13,20,0)');
    // Alpha dips selectively inside puddles so road stays dark wet asphalt (not bright blue ice)
    stamp(actx, 'rgba(154,154,154,0.9)', 'rgba(206,206,206,0.65)', 'rgba(246,246,246,0)');
  }

  const wrap = (c: HTMLCanvasElement, srgb: boolean) => {
    const tex = new THREE.CanvasTexture(c);
    if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(7, 7);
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

// ================= WEATHERED RAIN-DARKENED ROAD PAINT =================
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

  // Scuff away blotches & tire-track dirt so paint looks rained-on & aged
  for (let i = 0; i < 420; i++) {
    const x = rng() * w;
    const y = rng() * h;
    const rw = 3 + rng() * 14;
    const rh = 2 + rng() * 8;
    ctx.globalCompositeOperation = rng() > 0.35 ? 'destination-out' : 'source-atop';
    ctx.fillStyle =
      ctx.globalCompositeOperation === 'destination-out'
        ? `rgba(0,0,0,${0.18 + rng() * 0.45})`
        : `rgba(18,22,30,${0.25 + rng() * 0.35})`;
    ctx.fillRect(x, y, rw, rh);
  }
  ctx.globalCompositeOperation = 'source-over';

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

// ================= WET CONCRETE SIDEWALK & CURB =================
function createSidewalkPBR(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const size = 512;
  const diffC = document.createElement('canvas');
  diffC.width = size;
  diffC.height = size;
  const ctx = diffC.getContext('2d')!;

  const bumpC = document.createElement('canvas');
  bumpC.width = size;
  bumpC.height = size;
  const bctx = bumpC.getContext('2d')!;

  const roughC = document.createElement('canvas');
  roughC.width = size;
  roughC.height = size;
  const rctx = roughC.getContext('2d')!;

  ctx.fillStyle = '#3d4554';
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#888888';
  bctx.fillRect(0, 0, size, size);
  rctx.fillStyle = '#a0a0a0';
  rctx.fillRect(0, 0, size, size);

  const rng = createRng(991);
  for (let i = 0; i < 6500; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const v = 46 + Math.floor(rng() * 28);
    ctx.fillStyle = `rgb(${v}, ${v + 5}, ${v + 12})`;
    ctx.fillRect(x, y, 2, 2);
    const bv = 105 + Math.floor(rng() * 55);
    bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bctx.fillRect(x, y, 2, 2);
  }

  // Wet damp blotches on concrete slabs
  for (let i = 0; i < 12; i++) {
    const px = rng() * size;
    const py = rng() * size;
    const rad = 28 + rng() * 58;
    const rg = rctx.createRadialGradient(px, py, 4, px, py, rad);
    rg.addColorStop(0, 'rgba(32,32,32,0.8)');
    rg.addColorStop(1, 'rgba(160,160,160,0)');
    rctx.fillStyle = rg;
    rctx.beginPath();
    rctx.arc(px, py, rad, 0, Math.PI * 2);
    rctx.fill();

    const dg = ctx.createRadialGradient(px, py, 4, px, py, rad);
    dg.addColorStop(0, 'rgba(18,22,30,0.28)');
    dg.addColorStop(1, 'rgba(18,22,30,0)');
    ctx.fillStyle = dg;
    ctx.beginPath();
    ctx.arc(px, py, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  // Expansion joints with subtle grime & bevel highlight
  const step = 128;
  for (let i = 0; i <= size; i += step) {
    ctx.fillStyle = 'rgba(14, 17, 24, 0.72)';
    ctx.fillRect(i - 2, 0, 4, size);
    ctx.fillRect(0, i - 2, size, 4);

    ctx.fillStyle = 'rgba(128, 144, 172, 0.2)';
    ctx.fillRect(i + 2, 0, 2, size);
    ctx.fillRect(0, i + 2, size, 2);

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
    tex.anisotropy = 4;
    return tex;
  };

  return {
    map: wrap(diffC, true),
    bumpMap: wrap(bumpC, false),
    roughnessMap: wrap(roughC, false),
  };
}

// ================= PAIRED PBR BUILDING FACADES (MASONRY + REAL INTERIORS) =================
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

  // 4 distinct 1940s masonry palettes (never pure pitch black!)
  const palettes = [
    { base: [64, 52, 50], brick: [78, 60, 56], mortar: '#2a2426', trim: '#4e484a' }, // dark red-brown brick
    { base: [56, 62, 74], brick: [70, 77, 92], mortar: '#262b35', trim: '#525b6d' }, // weathered slate stone
    { base: [74, 67, 58], brick: [88, 79, 68], mortar: '#332f29', trim: '#665d52' }, // warm limestone
    { base: [52, 56, 66], brick: [64, 70, 82], mortar: '#222630', trim: '#474f5e' }, // industrial concrete
  ];
  const pal = palettes[styleIndex % palettes.length];

  dctx.fillStyle = pal.mortar;
  dctx.fillRect(0, 0, w, h);
  bctx.fillStyle = '#555555';
  bctx.fillRect(0, 0, w, h);
  rctx.fillStyle = '#c4c4c4'; // matte brick ~0.77
  rctx.fillRect(0, 0, w, h);
  ectx.fillStyle = '#000000';
  ectx.fillRect(0, 0, w, h);

  // Masonry brick / stone courses
  const brickH = styleIndex % 2 === 0 ? 10 : 16;
  const brickW = styleIndex % 2 === 0 ? 24 : 36;
  for (let row = 0; row * brickH < h; row++) {
    const y = row * brickH;
    const xOff = (row % 2) * (brickW * 0.5);
    for (let x = -brickW; x < w + brickW; x += brickW) {
      const jitter = Math.floor((rng() - 0.5) * 18);
      const br = Math.max(20, Math.min(125, pal.brick[0] + jitter));
      const bg = Math.max(20, Math.min(125, pal.brick[1] + jitter));
      const bb = Math.max(20, Math.min(130, pal.brick[2] + jitter));
      dctx.fillStyle = `rgb(${br},${bg},${bb})`;
      dctx.fillRect(x + xOff + 1, y + 1, brickW - 2, brickH - 2);

      const bv = 128 + Math.floor((rng() - 0.5) * 44);
      bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
      bctx.fillRect(x + xOff + 1, y + 1, brickW - 2, brickH - 2);
    }
  }

  // Vertical rain-streak grime & damp sheen variation
  for (let i = 0; i < 42; i++) {
    const sx = rng() * w;
    const sw = 4 + rng() * 18;
    const grad = dctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, `rgba(14,18,26,${0.08 + rng() * 0.14})`);
    grad.addColorStop(1, `rgba(14,18,26,${0.18 + rng() * 0.22})`);
    dctx.fillStyle = grad;
    dctx.fillRect(sx, 0, sw, h);

    rctx.fillStyle = `rgba(58,58,58,${0.25 + rng() * 0.3})`;
    rctx.fillRect(sx, 0, sw, h);
  }

  // Architectural window grid (multi-pane mullions, sills, realistic lit room interiors)
  const cols = styleIndex === 2 ? 4 : 5;
  const rows = styleIndex === 0 ? 7 : 6;
  const padX = 28;
  const padY = 26;
  const cellW = (w - padX * 2) / cols;
  const cellH = (h - padY * 2) / rows;
  const winW = cellW * 0.56;
  const winH = cellH * 0.62;

  for (let r = 0; r < rows; r++) {
    const rowTop = padY + r * cellH;
    // Stone belt course ledge between stories
    dctx.fillStyle = pal.trim;
    dctx.fillRect(0, rowTop - 8, w, 6);
    dctx.fillStyle = 'rgba(0,0,0,0.45)';
    dctx.fillRect(0, rowTop - 2, w, 4);
    bctx.fillStyle = '#d8d8d8';
    bctx.fillRect(0, rowTop - 8, w, 6);

    for (let c = 0; c < cols; c++) {
      const x = padX + c * cellW + (cellW - winW) * 0.5;
      const y = rowTop + (cellH - winH) * 0.48;

      // Stone lintel above & sill below window + rain stain shadow
      dctx.fillStyle = pal.trim;
      dctx.fillRect(x - 5, y - 8, winW + 10, 7);
      dctx.fillRect(x - 6, y + winH + 1, winW + 12, 7);
      bctx.fillStyle = '#eaeaea';
      bctx.fillRect(x - 5, y - 8, winW + 10, 7);
      bctx.fillRect(x - 6, y + winH + 1, winW + 12, 7);

      // Ambient occlusion shadow + dark recessed frame
      dctx.fillStyle = 'rgba(8, 10, 14, 0.55)';
      dctx.fillRect(x - 4, y + winH + 8, winW + 8, 12);
      dctx.fillStyle = '#181c24';
      dctx.fillRect(x - 3, y - 2, winW + 6, winH + 4);
      bctx.fillStyle = '#1e1e1e';
      bctx.fillRect(x, y, winW, winH);

      // Glossy glass roughness (~0.10) catches PMREM sky/streetlights
      rctx.fillStyle = '#1a1a1a';
      rctx.fillRect(x, y, winW, winH);

      const litRoll = rng();
      const litChance = styleIndex === 1 ? 0.34 : 0.38;

      if (litRoll < litChance) {
        // Realistic interior-lit room gradients (NO flat neon boxes!)
        const tintRoll = rng();
        let topCol = '#f2c78c';
        let botCol = '#5c3718';
        let emTop = '#e0ab66';
        let emBot = '#2d1a0a';

        if (tintRoll > 0.72) {
          // Warm amber desk lamp glow
          topCol = '#d69752';
          botCol = '#3b200f';
          emTop = '#bd7b38';
          emBot = '#1e0e06';
        } else if (tintRoll > 0.56) {
          // Muted cool office fluorescent
          topCol = '#9fc4d4';
          botCol = '#2c424f';
          emTop = '#7da9be';
          emBot = '#14232d';
        } else if (tintRoll > 0.48) {
          // Subtle warm rose parlor lamp
          topCol = '#bf858d';
          botCol = '#3d2026';
          emTop = '#996069';
          emBot = '#1e0f12';
        }

        const ig = dctx.createLinearGradient(x, y, x, y + winH);
        ig.addColorStop(0.0, topCol);
        ig.addColorStop(0.55, botCol);
        ig.addColorStop(1.0, '#141114');
        dctx.fillStyle = ig;
        dctx.fillRect(x, y, winW, winH);

        const eg = ectx.createLinearGradient(x, y, x, y + winH);
        eg.addColorStop(0.0, emTop);
        eg.addColorStop(0.58, emBot);
        eg.addColorStop(1.0, '#000000');
        ectx.globalAlpha = 0.55 + rng() * 0.32;
        ectx.fillStyle = eg;
        ectx.fillRect(x, y, winW, winH);
        ectx.globalAlpha = 1;

        // Subtle interior ceiling lamp hot spot
        const lx = x + winW * (0.3 + rng() * 0.4);
        const ly = y + winH * 0.28;
        const lg = ectx.createRadialGradient(lx, ly, 2, lx, ly, winW * 0.45);
        lg.addColorStop(0, 'rgba(255, 232, 190, 0.52)');
        lg.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ectx.fillStyle = lg;
        ectx.fillRect(x, y, winW, winH);

        // Curtains or half-drawn venetian blinds silhouette
        if (rng() > 0.35) {
          const blindH = winH * (0.22 + rng() * 0.28);
          dctx.fillStyle = 'rgba(18, 16, 20, 0.65)';
          dctx.fillRect(x, y, winW, blindH);
          ectx.fillStyle = 'rgba(0, 0, 0, 0.72)';
          ectx.fillRect(x, y, winW, blindH);
          for (let by = y + 3; by < y + blindH; by += 5) {
            dctx.fillStyle = 'rgba(200, 175, 130, 0.14)';
            dctx.fillRect(x, by, winW, 1);
          }
        } else {
          // Side drapes
          dctx.fillStyle = 'rgba(20, 16, 22, 0.7)';
          dctx.fillRect(x, y, winW * 0.18, winH);
          dctx.fillRect(x + winW * 0.82, y, winW * 0.18, winH);
          ectx.fillStyle = 'rgba(0, 0, 0, 0.78)';
          ectx.fillRect(x, y, winW * 0.18, winH);
          ectx.fillRect(x + winW * 0.82, y, winW * 0.18, winH);
        }
      } else {
        // Dark reflective midnight glass pane with subtle slate sky sheen
        const ug = dctx.createLinearGradient(x, y, x + winW, y + winH);
        ug.addColorStop(0.0, '#1f2b3f');
        ug.addColorStop(0.45, '#121926');
        ug.addColorStop(1.0, '#0d121c');
        dctx.fillStyle = ug;
        dctx.fillRect(x, y, winW, winH);
      }

      // Crisp wood/metal window sash mullions (over both lit and unlit glass)
      dctx.fillStyle = '#14171f';
      dctx.fillRect(x + winW * 0.5 - 1.5, y, 3, winH);
      dctx.fillRect(x, y + winH * 0.5 - 1.5, winW, 3);
      ectx.fillStyle = '#000000';
      ectx.fillRect(x + winW * 0.5 - 2, y, 4, winH);
      ectx.fillRect(x, y + winH * 0.5 - 2, winW, 4);
      bctx.fillStyle = '#999999';
      bctx.fillRect(x + winW * 0.5 - 1.5, y, 3, winH);
      bctx.fillRect(x, y + winH * 0.5 - 1.5, winW, 3);
    }
  }

  // Bottom street-level grime gradient
  const grime = dctx.createLinearGradient(0, h * 0.72, 0, h);
  grime.addColorStop(0, 'rgba(0,0,0,0)');
  grime.addColorStop(1, 'rgba(10,12,18,0.45)');
  dctx.fillStyle = grime;
  dctx.fillRect(0, h * 0.72, w, h * 0.28);

  const mk = (c: HTMLCanvasElement, srgb: boolean) => {
    const tex = new THREE.CanvasTexture(c);
    if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = 4;
    return tex;
  };

  return {
    map: mk(diffC, true),
    bumpMap: mk(bumpC, false),
    roughnessMap: mk(roughC, false),
    emissiveMap: mk(emC, true),
  };
}

// ================= GROUND-FLOOR NOIR STOREFRONTS (MOODY, NOT TOY-LIKE) =================
function createStorefrontTexture(seed: number): {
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

  // Dark weathered stone & brick storefront surround
  ctx.fillStyle = '#252934';
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 600; i++) {
    const v = 30 + Math.floor(rng() * 18);
    ctx.fillStyle = `rgba(${v},${v + 2},${v + 8},0.45)`;
    ctx.fillRect(rng() * w, rng() * h, 6, 4);
  }
  ectx.fillStyle = '#000000';
  ectx.fillRect(0, 0, w, h);

  // Subtle horizontal transom band & dark stone bulkhead
  ctx.fillStyle = '#181b22';
  ctx.fillRect(0, h - 30, w, 30);
  ctx.fillStyle = '#363c4b';
  ctx.fillRect(0, 0, w, 16);

  // 4 narrow framed display windows (consistent with upper architectural scale)
  for (let i = 0; i < 4; i++) {
    const x = 16 + i * 124;
    const sw = 104;
    const sh = 98;
    const y = 26;

    const lit = rng() > 0.35;
    if (lit) {
      const warm = rng() > 0.25;
      const g = ctx.createLinearGradient(x, y, x, y + sh);
      g.addColorStop(0.0, warm ? '#9b7345' : '#4a687a');
      g.addColorStop(0.55, warm ? '#3b2616' : '#1e2f3b');
      g.addColorStop(1.0, '#121014');
      ctx.fillStyle = g;
      ctx.fillRect(x, y, sw, sh);

      const eg = ectx.createLinearGradient(x, y, x, y + sh);
      eg.addColorStop(0.0, warm ? '#7a542d' : '#355060');
      eg.addColorStop(0.65, warm ? '#26160a' : '#101d26');
      eg.addColorStop(1.0, '#000000');
      ectx.globalAlpha = 0.55 + rng() * 0.2;
      ectx.fillStyle = eg;
      ectx.fillRect(x, y, sw, sh);
      ectx.globalAlpha = 1;

      // Subtle vertical venetian shade/reflection & soft ceiling lamp cone
      const lg = ectx.createRadialGradient(x + sw * 0.5, y + 18, 2, x + sw * 0.5, y + 28, sw * 0.45);
      lg.addColorStop(0, warm ? 'rgba(235, 190, 120, 0.42)' : 'rgba(155, 200, 225, 0.32)');
      lg.addColorStop(1, 'rgba(0,0,0,0)');
      ectx.fillStyle = lg;
      ectx.fillRect(x, y, sw, sh);

      // Dark bottom privacy kick & slight drape
      ctx.fillStyle = 'rgba(10, 12, 16, 0.65)';
      ctx.fillRect(x, y + sh - 18, sw, 18);
      ectx.fillStyle = 'rgba(0, 0, 0, 0.72)';
      ectx.fillRect(x, y + sh - 18, sw, 18);
    } else {
      ctx.fillStyle = '#121722';
      ctx.fillRect(x, y, sw, sh);
    }

    // Crisp dark iron mullions & glass transom bar
    ctx.strokeStyle = '#12151c';
    ctx.lineWidth = 5;
    ctx.strokeRect(x, y, sw, sh);
    ctx.fillStyle = '#12151c';
    ctx.fillRect(x + sw * 0.5 - 1.5, y, 3, sh);
    ctx.fillRect(x, y + 26, sw, 3);
    ectx.fillStyle = '#000000';
    ectx.fillRect(x + sw * 0.5 - 2, y, 4, sh);
    ectx.fillRect(x, y + 26, sw, 4);
  }

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  const emissiveMap = new THREE.CanvasTexture(ec);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  return { map, emissiveMap };
}

function createAwningTexture(colorA: string, colorB: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext('2d')!;
  const stripeW = 24;
  for (let x = 0; x < 256; x += stripeW) {
    ctx.fillStyle = ((x / stripeW) % 2 === 0) ? colorA : colorB;
    ctx.fillRect(x, 0, stripeW, 64);
  }
  const grime = ctx.createLinearGradient(0, 0, 0, 64);
  grime.addColorStop(0, 'rgba(0,0,0,0.35)');
  grime.addColorStop(1, 'rgba(0,0,0,0.12)');
  ctx.fillStyle = grime;
  ctx.fillRect(0, 0, 256, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ================= RETRO NEON SIGNAGE (HORIZONTAL + VERTICAL BLADE) =================
function createNeonSignTexture(text: string, color: string, vertical = false): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = vertical ? 160 : 512;
  canvas.height = vertical ? 512 : 160;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0c0f17';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle recessed dark grid backing
  ctx.strokeStyle = 'rgba(255,255,255,0.04)';
  ctx.lineWidth = 2;
  for (let y = 0; y < canvas.height; y += 16) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }

  // Outer & inner neon tube border
  ctx.strokeStyle = color;
  ctx.lineWidth = 6;
  ctx.shadowColor = color;
  ctx.shadowBlur = 16;
  ctx.strokeRect(12, 12, canvas.width - 24, canvas.height - 24);

  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(255,255,255,0.6)';
  ctx.shadowBlur = 0;
  ctx.strokeRect(12, 12, canvas.width - 24, canvas.height - 24);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  if (vertical) {
    const chars = text.replace(/\s+/g, '').slice(0, 8).split('');
    const step = (canvas.height - 64) / Math.max(1, chars.length);
    ctx.font = 'bold 48px "Georgia", "Times New Roman", serif';
    chars.forEach((ch, idx) => {
      const cy = 32 + step * (idx + 0.5);
      ctx.shadowColor = color;
      ctx.shadowBlur = 14;
      ctx.fillStyle = color;
      ctx.fillText(ch, canvas.width / 2, cy);
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#ffffff';
      ctx.globalAlpha = 0.72;
      ctx.fillText(ch, canvas.width / 2, cy);
      ctx.globalAlpha = 1;
    });
  } else {
    ctx.font = 'bold 60px "Georgia", "Times New Roman", serif';
    ctx.shadowColor = color;
    ctx.shadowBlur = 16;
    ctx.fillStyle = color;
    ctx.fillText(text, canvas.width / 2, canvas.height / 2 + 2);
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#ffffff';
    ctx.globalAlpha = 0.72;
    ctx.fillText(text, canvas.width / 2, canvas.height / 2 + 2);
    ctx.globalAlpha = 1;
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

const NEON_SIGNS = [
  { text: 'HOTEL NOIR', color: '#ff4fa3' },
  { text: 'BLUE MOON', color: '#4de3ff' },
  { text: 'JAZZ LOUNGE', color: '#ffbe4a' },
  { text: 'PAWN 24H', color: '#ff4d5a' },
  { text: 'MIDNIGHT', color: '#6ae8ff' },
  { text: 'VELVET CLUB', color: '#ff52a2' },
  { text: 'COCKTAILS', color: '#ffbf52' },
  { text: 'THEATER', color: '#70f0ff' },
  { text: 'MOTEL', color: '#ff5666' },
  { text: 'CASINO', color: '#ffd166' },
  { text: 'GARAGE', color: '#ff9e44' },
];

const CURATED_LABELS = [
  'Blue Moon Jazz Club',
  'Grand Noir Hotel',
  '5th & Mercer',
  'Midnight Diner',
  'St. Jude Pawn',
  'Velvet Lounge',
  'Pier 9 Overpass',
  'Black Cat Motel',
  'Clocktower Plaza',
  'Red Lantern Bar',
  'Union Arcade',
  'Gilded Casino',
  'Harbor Street',
  'Mercer Loans',
  'Rainy 4th Ave',
  'Old Theater Row',
];

export function buildNoirCity(): CityData {
  const group = new THREE.Group();
  const aabbs: BuildingAABB[] = [];
  const streetlights: StreetlightAnchor[] = [];
  const blinkingLights: THREE.Mesh[] = [];
  const flickeringNeons: FlickeringNeon[] = [];
  const manholePositions: Array<{ x: number; z: number }> = [];
  const rng = createRng(5050);

  // ================= 1. REAL-TIME PLANAR WET REFLECTOR + ASPHALT LAYER =================
  const reflector = new Reflector(new THREE.PlaneGeometry(240, 240), {
    clipBias: 0.003,
    textureWidth: 512,
    textureHeight: 512,
    color: 0x263042,
  });
  reflector.rotation.x = -Math.PI / 2;
  reflector.position.y = 0.0;
  group.add(reflector);

  // Dark matte backing right beneath reflector so LOW graphics preset never reveals sky through puddles
  const roadBacking = new THREE.Mesh(
    new THREE.PlaneGeometry(240, 240),
    new THREE.MeshStandardMaterial({ color: 0x101622, roughness: 0.78, metalness: 0.12 })
  );
  roadBacking.rotation.x = -Math.PI / 2;
  roadBacking.position.y = -0.02;
  roadBacking.receiveShadow = true;
  group.add(roadBacking);

  // Outer matte ground skirt beyond reflector
  const outerSkirt = new THREE.Mesh(
    new THREE.RingGeometry(118, 220, 32),
    new THREE.MeshStandardMaterial({ color: 0x0e1320, roughness: 0.92 })
  );
  outerSkirt.rotation.x = -Math.PI / 2;
  outerSkirt.position.y = -0.01;
  group.add(outerSkirt);

  const { albedo: roadAlbedo, roughness: roadRoughness, bump: roadBump, alpha: roadAlpha } =
    createRoadTileTextures();
  const groundMat = new THREE.MeshPhysicalMaterial({
    map: roadAlbedo,
    roughnessMap: roadRoughness,
    bumpMap: roadBump,
    bumpScale: 0.055,
    alphaMap: roadAlpha,
    transparent: true,
    depthWrite: true,
    roughness: 1.0,
    metalness: 0.14,
    clearcoat: 1.0,
    clearcoatRoughness: 0.16,
    envMapIntensity: 1.25,
  });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(240, 240), groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = 0.014;
  ground.receiveShadow = true;
  group.add(ground);

  // ================= 2. WEATHERED, RAIN-DARKENED ROAD MARKINGS =================
  const yellowPaintTex = createWornPaintTexture('#b5903d', 311);
  const whitePaintTex = createWornPaintTexture('#8d97aa', 419);

  const yellowLineMat = new THREE.MeshStandardMaterial({
    map: yellowPaintTex,
    roughness: 0.56,
    metalness: 0.08,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });
  const whiteLineMat = new THREE.MeshStandardMaterial({
    map: whitePaintTex,
    roughness: 0.58,
    metalness: 0.06,
    transparent: true,
    opacity: 0.54,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });

  const doubleLineGeoX = new THREE.PlaneGeometry(BLOCK_SIZE, 0.18);
  const doubleLineGeoZ = new THREE.PlaneGeometry(0.18, BLOCK_SIZE);
  const crosswalkBarGeoX = new THREE.PlaneGeometry(0.76, 2.7);
  const crosswalkBarGeoZ = new THREE.PlaneGeometry(2.7, 0.76);

  for (const rc of ROAD_CENTERS) {
    for (const bc of BLOCK_CENTERS) {
      const l1x = new THREE.Mesh(doubleLineGeoX, yellowLineMat);
      l1x.rotation.x = -Math.PI / 2;
      l1x.position.set(bc, 0.024, rc - 0.22);
      group.add(l1x);

      const l2x = new THREE.Mesh(doubleLineGeoX, yellowLineMat);
      l2x.rotation.x = -Math.PI / 2;
      l2x.position.set(bc, 0.024, rc + 0.22);
      group.add(l2x);

      const l1z = new THREE.Mesh(doubleLineGeoZ, yellowLineMat);
      l1z.rotation.x = -Math.PI / 2;
      l1z.position.set(rc - 0.22, 0.024, bc);
      group.add(l1z);

      const l2z = new THREE.Mesh(doubleLineGeoZ, yellowLineMat);
      l2z.rotation.x = -Math.PI / 2;
      l2z.position.set(rc + 0.22, 0.024, bc);
      group.add(l2z);

      for (let i = -3; i <= 3; i++) {
        const s1 = new THREE.Mesh(crosswalkBarGeoZ, whiteLineMat);
        s1.rotation.x = -Math.PI / 2;
        s1.position.set(rc + i * 1.9, 0.026, bc - BLOCK_SIZE * 0.5 - 1.7);
        group.add(s1);

        const s2 = new THREE.Mesh(crosswalkBarGeoZ, whiteLineMat);
        s2.rotation.x = -Math.PI / 2;
        s2.position.set(rc + i * 1.9, 0.026, bc + BLOCK_SIZE * 0.5 + 1.7);
        group.add(s2);

        const s3 = new THREE.Mesh(crosswalkBarGeoX, whiteLineMat);
        s3.rotation.x = -Math.PI / 2;
        s3.position.set(bc - BLOCK_SIZE * 0.5 - 1.7, 0.026, rc + i * 1.9);
        group.add(s3);

        const s4 = new THREE.Mesh(crosswalkBarGeoX, whiteLineMat);
        s4.rotation.x = -Math.PI / 2;
        s4.position.set(bc + BLOCK_SIZE * 0.5 + 1.7, 0.026, rc + i * 1.9);
        group.add(s4);
      }
    }
  }

  // ================= 3. SHARED PBR MATERIALS FOR ARCHITECTURE =================
  const sidewalkPBR = createSidewalkPBR();
  const sidewalkMat = new THREE.MeshStandardMaterial({
    map: sidewalkPBR.map,
    bumpMap: sidewalkPBR.bumpMap,
    bumpScale: 0.04,
    roughnessMap: sidewalkPBR.roughnessMap,
    roughness: 0.9,
    metalness: 0.12,
    envMapIntensity: 1.05,
  });
  const curbMat = new THREE.MeshStandardMaterial({
    color: 0x5c667a,
    bumpMap: sidewalkPBR.bumpMap,
    bumpScale: 0.05,
    roughness: 0.48,
    metalness: 0.18,
    envMapIntensity: 1.15,
  });
  const corniceMat = new THREE.MeshStandardMaterial({
    color: 0x3b3f4d,
    roughness: 0.68,
    metalness: 0.15,
    envMapIntensity: 0.9,
  });
  const roofMat = new THREE.MeshStandardMaterial({
    color: 0x1d212c,
    roughness: 0.85,
    metalness: 0.12,
  });
  const ironMat = new THREE.MeshStandardMaterial({
    color: 0x181c24,
    roughness: 0.42,
    metalness: 0.78,
  });
  const woodTowerMat = new THREE.MeshStandardMaterial({
    color: 0x4b3526,
    roughness: 0.82,
    metalness: 0.05,
  });
  const neonHousingMat = new THREE.MeshStandardMaterial({
    color: 0x161a24,
    roughness: 0.45,
    metalness: 0.72,
  });

  const facadeSets: FacadePBRSet[] = [
    createBuildingFacadePBR(101, 0),
    createBuildingFacadePBR(202, 1),
    createBuildingFacadePBR(303, 2),
    createBuildingFacadePBR(404, 3),
  ];
  const facadeMaterials = facadeSets.map(
    (f) =>
      new THREE.MeshStandardMaterial({
        map: f.map,
        bumpMap: f.bumpMap,
        bumpScale: 0.08,
        roughnessMap: f.roughnessMap,
        emissive: new THREE.Color(0xffffff),
        emissiveMap: f.emissiveMap,
        emissiveIntensity: 1.05,
        roughness: 0.95,
        metalness: 0.16,
        envMapIntensity: 1.05,
      })
  );

  const storefronts = [
    createStorefrontTexture(601),
    createStorefrontTexture(602),
    createStorefrontTexture(603),
  ].map(
    (sf) =>
      new THREE.MeshStandardMaterial({
        map: sf.map,
        emissive: new THREE.Color(0xffffff),
        emissiveMap: sf.emissiveMap,
        emissiveIntensity: 0.62,
        roughness: 0.42,
        metalness: 0.25,
      })
  );

  const awningMats = [
    new THREE.MeshStandardMaterial({ map: createAwningTexture('#5e1d26', '#28151a'), roughness: 0.82 }),
    new THREE.MeshStandardMaterial({ map: createAwningTexture('#1b3c3c', '#122424'), roughness: 0.82 }),
    new THREE.MeshStandardMaterial({ map: createAwningTexture('#222d4a', '#161c2e'), roughness: 0.82 }),
  ];

  // Streetlamp geometries/materials (ultra-soft atmospheric halo cones)
  const bulbMat = new THREE.MeshStandardMaterial({
    color: 0xffd788,
    emissive: new THREE.Color(0xffb84c),
    emissiveIntensity: 2.5,
    roughness: 0.15,
  });
  const coneMat = new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(0xffc96b) },
      uOpacity: { value: 0.048 },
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
        float fresnel = pow(max(abs(dot(vNormalView, vViewDir)), 0.001), 2.9);
        float verticalFade = smoothstep(0.0, 0.5, vUv.y) * smoothstep(1.0, 0.78, vUv.y);
        float tipBoost = 0.35 + 0.65 * vUv.y;
        float alpha = clamp(fresnel * verticalFade * tipBoost * uOpacity, 0.0, 1.0);
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const poleGeo = new THREE.CylinderGeometry(0.11, 0.18, 7.2, 7);
  const armGeo = new THREE.BoxGeometry(0.14, 0.14, 2.35);
  const shadeGeo = new THREE.CylinderGeometry(0.14, 0.42, 0.24, 10);
  const bulbGeo = new THREE.SphereGeometry(0.22, 10, 10);
  const coneGeo = new THREE.ConeGeometry(3.4, 7.0, 22, 1, true);
  const redBeaconMat = new THREE.MeshBasicMaterial({ color: 0xff3b3b });
  const redBeaconGeo = new THREE.SphereGeometry(0.22, 6, 6);

  const neonHorizMats = NEON_SIGNS.map((s) => {
    const tex = createNeonSignTexture(s.text, s.color, false);
    return new THREE.MeshStandardMaterial({
      map: tex,
      emissive: new THREE.Color(0xffffff),
      emissiveMap: tex,
      emissiveIntensity: 1.75,
      roughness: 0.22,
    });
  });

  const neonVertMats = NEON_SIGNS.map((s) => {
    const tex = createNeonSignTexture(s.text, s.color, true);
    return new THREE.MeshStandardMaterial({
      map: tex,
      emissive: new THREE.Color(0xffffff),
      emissiveMap: tex,
      emissiveIntensity: 1.8,
      roughness: 0.22,
    });
  });

  const addStreetlight = (sx: number, sz: number, armDirX: number, armDirZ: number) => {
    const lamp = new THREE.Group();
    lamp.position.set(sx, 0.3, sz);

    const pole = new THREE.Mesh(poleGeo, ironMat);
    pole.position.y = 3.6;
    pole.castShadow = true;
    lamp.add(pole);

    const baseCollar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.32, 0.7, 8),
      ironMat
    );
    baseCollar.position.y = 0.35;
    lamp.add(baseCollar);

    const arm = new THREE.Mesh(armGeo, ironMat);
    arm.position.set(armDirX * 1.05, 7.1, armDirZ * 1.05);
    if (Math.abs(armDirX) > Math.abs(armDirZ)) {
      arm.rotation.y = Math.PI / 2;
    }
    lamp.add(arm);

    const bx = armDirX * 2.15;
    const bz = armDirZ * 2.15;

    const shade = new THREE.Mesh(shadeGeo, ironMat);
    shade.position.set(bx, 7.02, bz);
    lamp.add(shade);

    const bulb = new THREE.Mesh(bulbGeo, bulbMat);
    bulb.position.set(bx, 6.84, bz);
    lamp.add(bulb);

    const cone = new THREE.Mesh(coneGeo, coneMat);
    cone.position.set(bx, 3.1, bz);
    lamp.add(cone);

    group.add(lamp);
    streetlights.push({ x: sx + bx, y: 6.5, z: sz + bz });
  };

  // Helper to attach wrought-iron fire escape balcony & ladder on facade
  const addFireEscape = (
    fx: number,
    fz: number,
    rotY: number,
    height: number
  ) => {
    const esc = new THREE.Group();
    esc.position.set(fx, 0, fz);
    esc.rotation.y = rotY;
    const floors = Math.min(4, Math.floor((height - 6) / 4.2));
    for (let f = 0; f < floors; f++) {
      const y = 5.4 + f * 4.2;
      const deck = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.1, 1.05), ironMat);
      deck.position.set(0, y, 0.52);
      esc.add(deck);

      const railFront = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.08, 0.06), ironMat);
      railFront.position.set(0, y + 0.9, 1.0);
      esc.add(railFront);

      for (const px of [-1.6, -0.5, 0.5, 1.6]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.92, 0.06), ironMat);
        post.position.set(px, y + 0.45, 1.0);
        esc.add(post);
      }

      if (f < floors - 1) {
        const stair = new THREE.Mesh(new THREE.BoxGeometry(0.12, 4.4, 0.1), ironMat);
        stair.position.set(f % 2 === 0 ? 0.25 : -0.25, y + 2.1, 0.72);
        stair.rotation.z = f % 2 === 0 ? 0.46 : -0.46;
        esc.add(stair);
      }
    }
    group.add(esc);
  };

  // Helper to build a rooftop wooden water tower
  const addWaterTower = (wx: number, wy: number, wz: number) => {
    const tower = new THREE.Group();
    tower.position.set(wx, wy, wz);
    for (const [lx, lz] of [[-0.85, -0.85], [0.85, -0.85], [-0.85, 0.85], [0.85, 0.85]]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.2, 0.14), ironMat);
      leg.position.set(lx, 1.1, lz);
      tower.add(leg);
    }
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.35, 2.5, 12), woodTowerMat);
    tank.position.y = 3.45;
    tower.add(tank);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(1.55, 1.15, 12), ironMat);
    roof.position.y = 5.25;
    tower.add(roof);
    group.add(tower);
  };

  // Collect street-prop instance transforms
  const hydrantTransforms: THREE.Matrix4[] = [];
  const trashTransforms: THREE.Matrix4[] = [];
  const bollardTransforms: THREE.Matrix4[] = [];
  const newsBoxTransforms: THREE.Matrix4[] = [];
  const benchTransforms: THREE.Matrix4[] = [];
  const crateTransforms: THREE.Matrix4[] = [];
  const tmpMat = new THREE.Matrix4();
  const tmpQuat = new THREE.Quaternion();
  const tmpPos = new THREE.Vector3();
  const tmpScale = new THREE.Vector3(1, 1, 1);

  const pushMatrix = (arr: THREE.Matrix4[], x: number, y: number, z: number, ry = 0, s = 1) => {
    tmpPos.set(x, y, z);
    tmpQuat.setFromAxisAngle(THREE.Object3D.DEFAULT_UP, ry);
    tmpScale.set(s, s, s);
    tmpMat.compose(tmpPos, tmpQuat, tmpScale);
    arr.push(tmpMat.clone());
  };

  // ================= 4. 4x4 ARCHITECTURAL BLOCKS =================
  const sidewalkGeo = new THREE.BoxGeometry(BLOCK_SIZE, 0.3, BLOCK_SIZE);
  const curbGeoX = new THREE.BoxGeometry(BLOCK_SIZE + 0.36, 0.34, 0.42);
  const curbGeoZ = new THREE.BoxGeometry(0.42, 0.34, BLOCK_SIZE + 0.36);

  let neonCursor = 0;
  const placedNeonAnchors: Array<{
    sign: THREE.Mesh;
    outX: number;
    outZ: number;
    distSq: number;
    colorHex: string;
  }> = [];

  for (let gx = 0; gx < 4; gx++) {
    for (let gz = 0; gz < 4; gz++) {
      const cx = BLOCK_CENTERS[gx];
      const cz = BLOCK_CENTERS[gz];

      // Raised wet concrete sidewalk slab
      const slab = new THREE.Mesh(sidewalkGeo, sidewalkMat);
      slab.position.set(cx, 0.15, cz);
      slab.receiveShadow = true;
      group.add(slab);

      // Beveled-look wet curb trim around all 4 sides
      const cNorth = new THREE.Mesh(curbGeoX, curbMat);
      cNorth.position.set(cx, 0.17, cz - BLOCK_SIZE * 0.5);
      cNorth.receiveShadow = true;
      group.add(cNorth);

      const cSouth = new THREE.Mesh(curbGeoX, curbMat);
      cSouth.position.set(cx, 0.17, cz + BLOCK_SIZE * 0.5);
      cSouth.receiveShadow = true;
      group.add(cSouth);

      const cWest = new THREE.Mesh(curbGeoZ, curbMat);
      cWest.position.set(cx - BLOCK_SIZE * 0.5, 0.17, cz);
      cWest.receiveShadow = true;
      group.add(cWest);

      const cEast = new THREE.Mesh(curbGeoZ, curbMat);
      cEast.position.set(cx + BLOCK_SIZE * 0.5, 0.17, cz);
      cEast.receiveShadow = true;
      group.add(cEast);

      // Streetlights at 2 diagonal corners
      const edgeOff = BLOCK_SIZE * 0.5 - 1.05;
      addStreetlight(cx - edgeOff, cz - edgeOff, -1, 0);
      addStreetlight(cx + edgeOff, cz + edgeOff, 1, 0);

      // Sidewalk corner & edge dressing props (strictly outside road lanes!)
      pushMatrix(hydrantTransforms, cx + edgeOff, 0.3, cz - edgeOff + 1.8);
      pushMatrix(trashTransforms, cx - edgeOff + 0.5, 0.3, cz + edgeOff - 1.2);
      pushMatrix(trashTransforms, cx + edgeOff - 0.6, 0.3, cz + edgeOff - 0.6);
      pushMatrix(newsBoxTransforms, cx - edgeOff + 0.6, 0.3, cz - 3.6, Math.PI / 2);
      pushMatrix(benchTransforms, cx + 6.5, 0.3, cz - edgeOff + 0.8, 0);
      pushMatrix(crateTransforms, cx - 8.2, 0.3, cz + edgeOff - 1.1, 0.2);
      pushMatrix(crateTransforms, cx - 7.3, 0.3, cz + edgeOff - 1.1, -0.15);

      // Corner bollards
      for (const [bx, bz] of [
        [cx - edgeOff + 0.4, cz - edgeOff + 0.4],
        [cx + edgeOff - 0.4, cz - edgeOff + 0.4],
        [cx - edgeOff + 0.4, cz + edgeOff - 0.4],
        [cx + edgeOff - 0.4, cz + edgeOff - 0.4],
      ]) {
        pushMatrix(bollardTransforms, bx, 0.3, bz);
      }

      // Warm-lit bus stop shelter on selected outer sidewalk sides
      if ((gx + gz) % 3 === 0) {
        const shelter = new THREE.Group();
        shelter.position.set(cx - edgeOff + 0.9, 0.3, cz + 6.2);
        const roof = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.12, 4.2), ironMat);
        roof.position.y = 2.45;
        shelter.add(roof);
        for (const pz of [-1.85, 1.85]) {
          const p = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.45, 0.1), ironMat);
          p.position.set(0.75, 1.22, pz);
          shelter.add(p);
        }
        const glassBack = new THREE.Mesh(
          new THREE.BoxGeometry(0.08, 2.2, 3.9),
          new THREE.MeshStandardMaterial({
            color: 0x3b4f66,
            transparent: true,
            opacity: 0.42,
            roughness: 0.1,
            metalness: 0.8,
          })
        );
        glassBack.position.set(0.75, 1.2, 0);
        shelter.add(glassBack);
        const poster = new THREE.Mesh(
          new THREE.BoxGeometry(0.12, 1.5, 1.05),
          new THREE.MeshStandardMaterial({
            color: 0xffdea6,
            emissive: new THREE.Color(0xffb858),
            emissiveIntensity: 1.15,
            roughness: 0.25,
          })
        );
        poster.position.set(0.72, 1.25, -1.25);
        shelter.add(poster);
        group.add(shelter);
      }

      // Inset building lot (leaves wide 3.2-unit walkable sidewalks on all 4 sides)
      const lotHalf = 12.8;
      const layoutType = Math.floor(rng() * 3);
      const subLots: Array<{ x: number; z: number; w: number; d: number }> = [];

      if (layoutType === 0) {
        const q = lotHalf - 0.6;
        const size = q - 0.6;
        subLots.push(
          { x: cx - q * 0.5 - 0.3, z: cz - q * 0.5 - 0.3, w: size, d: size },
          { x: cx + q * 0.5 + 0.3, z: cz - q * 0.5 - 0.3, w: size, d: size },
          { x: cx - q * 0.5 - 0.3, z: cz + q * 0.5 + 0.3, w: size, d: size },
          { x: cx + q * 0.5 + 0.3, z: cz + q * 0.5 + 0.3, w: size, d: size }
        );
      } else if (layoutType === 1) {
        subLots.push(
          { x: cx - 5.8, z: cz, w: 12.2, d: 24.4 },
          { x: cx + 6.8, z: cz - 6.3, w: 10.6, d: 11.4 },
          { x: cx + 6.8, z: cz + 6.3, w: 10.6, d: 11.4 }
        );
      } else {
        subLots.push(
          { x: cx, z: cz - 6.6, w: 24.4, d: 11.4 },
          { x: cx, z: cz + 6.6, w: 24.4, d: 11.4 }
        );
      }

      for (const lot of subLots) {
        const height = 16 + rng() * 26;
        const fIdx = Math.floor(rng() * facadeMaterials.length);
        const fMat = facadeMaterials[fIdx];
        const sfMat = storefronts[Math.floor(rng() * storefronts.length)];

        // Ground floor storefront podium (y = 0.3 .. 4.1)
        const baseH = 3.8;
        const groundFloor = new THREE.Mesh(
          new THREE.BoxGeometry(lot.w, baseH, lot.d),
          [sfMat, sfMat, roofMat, roofMat, sfMat, sfMat]
        );
        groundFloor.position.set(lot.x, 0.3 + baseH * 0.5, lot.z);
        groundFloor.castShadow = true;
        groundFloor.receiveShadow = true;
        group.add(groundFloor);

        // Ground floor stone belt cornice
        const belt = new THREE.Mesh(
          new THREE.BoxGeometry(lot.w + 0.65, 0.42, lot.d + 0.65),
          corniceMat
        );
        belt.position.set(lot.x, 0.3 + baseH + 0.08, lot.z);
        group.add(belt);

        // Main upper masonry tower
        const upperH = height - baseH;
        const bMesh = new THREE.Mesh(
          new THREE.BoxGeometry(lot.w - 0.12, upperH, lot.d - 0.12),
          [fMat, fMat, roofMat, roofMat, fMat, fMat]
        );
        bMesh.position.set(lot.x, 0.3 + baseH + upperH * 0.5, lot.z);
        bMesh.castShadow = true;
        bMesh.receiveShadow = true;
        group.add(bMesh);

        // Protruding mid-building horizontal cornice
        if (height > 20) {
          const midCornice = new THREE.Mesh(
            new THREE.BoxGeometry(lot.w + 0.45, 0.34, lot.d + 0.45),
            corniceMat
          );
          midCornice.position.set(lot.x, 0.3 + baseH + upperH * 0.52, lot.z);
          group.add(midCornice);
        }

        // Stepped roofline cornice + parapet
        const roofCornice = new THREE.Mesh(
          new THREE.BoxGeometry(lot.w + 0.95, 0.68, lot.d + 0.95),
          corniceMat
        );
        roofCornice.position.set(lot.x, 0.3 + height + 0.1, lot.z);
        group.add(roofCornice);

        const parapet = new THREE.Mesh(
          new THREE.BoxGeometry(lot.w + 0.5, 0.95, lot.d + 0.5),
          roofMat
        );
        parapet.position.set(lot.x, 0.3 + height + 0.72, lot.z);
        group.add(parapet);

        // Art Deco stepped setback crown on tall buildings
        let crownTop = 0.3 + height + 0.7;
        if (height > 27) {
          const cw = lot.w * 0.66;
          const cd = lot.d * 0.66;
          const ch = 4.2 + rng() * 3.8;
          const crown = new THREE.Mesh(
            new THREE.BoxGeometry(cw, ch, cd),
            [fMat, fMat, roofMat, roofMat, fMat, fMat]
          );
          crown.position.set(lot.x, crownTop + ch * 0.5, lot.z);
          crown.castShadow = true;
          group.add(crown);

          const crownCap = new THREE.Mesh(
            new THREE.BoxGeometry(cw + 0.65, 0.52, cd + 0.65),
            corniceMat
          );
          crownCap.position.set(lot.x, crownTop + ch, lot.z);
          group.add(crownCap);
          crownTop += ch + 0.25;
        }

        // Detailed rooftop: water tower or HVAC units + chimneys + beacon
        if (rng() > 0.58) {
          addWaterTower(lot.x + (rng() - 0.5) * 2.4, crownTop, lot.z + (rng() - 0.5) * 2.4);
        } else if (rng() > 0.25) {
          const boxW = Math.min(lot.w * 0.3, 3.4);
          const boxD = Math.min(lot.d * 0.3, 3.4);
          const boxH = 1.6 + rng() * 1.8;
          const hvac = new THREE.Mesh(new THREE.BoxGeometry(boxW, boxH, boxD), corniceMat);
          hvac.position.set(
            lot.x + (rng() - 0.5) * (lot.w * 0.28),
            crownTop + boxH * 0.5,
            lot.z + (rng() - 0.5) * (lot.d * 0.28)
          );
          group.add(hvac);
        }

        if (height > 28 && rng() > 0.35) {
          const antenna = new THREE.Mesh(
            new THREE.CylinderGeometry(0.06, 0.14, 6.2, 6),
            ironMat
          );
          antenna.position.set(lot.x, crownTop + 3.1, lot.z);
          group.add(antenna);

          const beacon = new THREE.Mesh(redBeaconGeo, redBeaconMat);
          beacon.position.set(lot.x, crownTop + 6.25, lot.z);
          group.add(beacon);
          blinkingLights.push(beacon);
        }

        // Exact collision AABB
        aabbs.push({
          minX: lot.x - lot.w * 0.5,
          maxX: lot.x + lot.w * 0.5,
          minZ: lot.z - lot.d * 0.5,
          maxZ: lot.z + lot.d * 0.5,
          height: height + 0.3,
        });

        // Street-facing facade check for awnings, fire escapes & layered neon signs
        const distWest = Math.abs(lot.x - lot.w * 0.5 - (cx - lotHalf));
        const distEast = Math.abs(lot.x + lot.w * 0.5 - (cx + lotHalf));
        const distNorth = Math.abs(lot.z - lot.d * 0.5 - (cz - lotHalf));
        const distSouth = Math.abs(lot.z + lot.d * 0.5 - (cz + lotHalf));

        let faceSide: 'S' | 'N' | 'E' | 'W' | null = null;
        if (distSouth < 1.0) faceSide = 'S';
        else if (distNorth < 1.0) faceSide = 'N';
        else if (distEast < 1.0) faceSide = 'E';
        else if (distWest < 1.0) faceSide = 'W';

        if (faceSide) {
          const awningMat = awningMats[Math.floor(rng() * awningMats.length)];
          let ax = lot.x;
          let az = lot.z;
          let rotY = 0;
          let outX = 0;
          let outZ = 0;
          if (faceSide === 'S') {
            az = lot.z + lot.d * 0.5;
            rotY = 0;
            outZ = 1;
          } else if (faceSide === 'N') {
            az = lot.z - lot.d * 0.5;
            rotY = Math.PI;
            outZ = -1;
          } else if (faceSide === 'E') {
            ax = lot.x + lot.w * 0.5;
            rotY = Math.PI / 2;
            outX = 1;
          } else {
            ax = lot.x - lot.w * 0.5;
            rotY = -Math.PI / 2;
            outX = -1;
          }

          // Storefront angled awning
          if (rng() > 0.3) {
            const awn = new THREE.Mesh(
              new THREE.BoxGeometry(Math.min(lot.w, lot.d) * 0.52, 0.14, 1.55),
              awningMat
            );
            awn.position.set(ax + outX * 0.65, 3.25, az + outZ * 0.65);
            awn.rotation.y = rotY;
            awn.rotation.x = 0.28;
            group.add(awn);
          }

          // Wrought-iron fire escape on select faces
          if (rng() > 0.58) {
            addFireEscape(ax, az, rotY, height);
          }

          // Horizontal layered neon sign with steel backing frame
          if (rng() > 0.38) {
            const signDef = NEON_SIGNS[neonCursor % NEON_SIGNS.length];
            const neonMat = neonHorizMats[neonCursor % neonHorizMats.length];
            neonCursor++;

            const signGroup = new THREE.Group();
            const signY = 4.4 + rng() * 2.1;
            const housing = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.84, 0.36), neonHousingMat);
            const face = new THREE.Mesh(new THREE.PlaneGeometry(5.3, 1.56), neonMat);
            face.position.z = 0.19;
            signGroup.add(housing, face);
            signGroup.position.set(ax + outX * 0.28, signY, az + outZ * 0.28);
            signGroup.rotation.y = rotY;
            group.add(signGroup);

            placedNeonAnchors.push({
              sign: face,
              outX,
              outZ,
              distSq: signGroup.position.x * signGroup.position.x + signGroup.position.z * signGroup.position.z,
              colorHex: signDef.color,
            });
          }

          // Vertical protruding noir blade sign jutting perpendicular from facade
          if (rng() > 0.68) {
            const vMat = neonVertMats[neonCursor % neonVertMats.length].clone();
            neonCursor++;
            const bladeGroup = new THREE.Group();
            const bHousing = new THREE.Mesh(new THREE.BoxGeometry(0.28, 5.2, 1.55), neonHousingMat);
            const bFace1 = new THREE.Mesh(new THREE.PlaneGeometry(1.42, 4.9), vMat);
            bFace1.position.x = 0.15;
            bFace1.rotation.y = Math.PI / 2;
            const bFace2 = new THREE.Mesh(new THREE.PlaneGeometry(1.42, 4.9), vMat);
            bFace2.position.x = -0.15;
            bFace2.rotation.y = -Math.PI / 2;
            const strutTop = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 1.0), ironMat);
            strutTop.position.set(0, 1.6, -1.1);
            const strutBot = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 1.0), ironMat);
            strutBot.position.set(0, -1.6, -1.1);
            bladeGroup.add(bHousing, bFace1, bFace2, strutTop, strutBot);
            bladeGroup.position.set(ax + outX * 1.4, 8.2 + rng() * 3.0, az + outZ * 1.4);
            bladeGroup.rotation.y = rotY;
            group.add(bladeGroup);

            if (flickeringNeons.length < 3) {
              flickeringNeons.push({
                material: vMat,
                baseIntensity: 1.85,
                seed: rng() * 100,
              });
            }
          }
        }
      }
    }
  }

  // Hero eye-level neon signs & puddle-reflecting colored PointLights near central avenue
  const heroSigns = [
    { text: 'BLUE MOON', color: '#4de3ff' },
    { text: 'HOTEL NOIR', color: '#ff4fa3' },
    { text: 'JAZZ LOUNGE', color: '#ffbe4a' },
    { text: 'PAWN 24H', color: '#ff4d5a' },
  ];
  placedNeonAnchors.sort((a, b) => a.distSq - b.distSq);
  for (let i = 0; i < Math.min(4, placedNeonAnchors.length); i++) {
    const anchor = placedNeonAnchors[i];
    const hero = heroSigns[i];
    const heroTex = createNeonSignTexture(hero.text, hero.color, false);
    const heroMat = new THREE.MeshStandardMaterial({
      map: heroTex,
      emissive: new THREE.Color(0xffffff),
      emissiveMap: heroTex,
      emissiveIntensity: 1.9,
      roughness: 0.2,
    });
    anchor.sign.material = heroMat;

    const wp = anchor.sign.getWorldPosition(new THREE.Vector3());
    const nLight = new THREE.PointLight(new THREE.Color(hero.color), 12.5, 19, 1.9);
    nLight.position.set(wp.x + anchor.outX * 1.6, wp.y - 0.6, wp.z + anchor.outZ * 1.6);
    group.add(nLight);
  }

  // ================= 5. INSTANCED STREET PROPS (60 FPS) =================
  const buildInstanced = (
    geo: THREE.BufferGeometry,
    mat: THREE.Material,
    mats: THREE.Matrix4[],
    castShadow = false
  ) => {
    if (mats.length === 0) return;
    const im = new THREE.InstancedMesh(geo, mat, mats.length);
    im.castShadow = castShadow;
    im.receiveShadow = true;
    mats.forEach((m, idx) => im.setMatrixAt(idx, m));
    im.instanceMatrix.needsUpdate = true;
    group.add(im);
  };

  buildInstanced(
    new THREE.CylinderGeometry(0.22, 0.26, 0.85, 8),
    new THREE.MeshStandardMaterial({ color: 0x5c2121, roughness: 0.52, metalness: 0.48 }),
    hydrantTransforms,
    true
  );
  buildInstanced(
    new THREE.CylinderGeometry(0.32, 0.28, 0.92, 10),
    new THREE.MeshStandardMaterial({ color: 0x3b444e, roughness: 0.46, metalness: 0.72 }),
    trashTransforms,
    true
  );
  buildInstanced(
    new THREE.CylinderGeometry(0.14, 0.16, 0.9, 8),
    ironMat,
    bollardTransforms
  );
  buildInstanced(
    new THREE.BoxGeometry(0.55, 1.05, 0.48),
    new THREE.MeshStandardMaterial({ color: 0x264863, roughness: 0.48, metalness: 0.35 }),
    newsBoxTransforms,
    true
  );
  buildInstanced(
    new THREE.BoxGeometry(1.9, 0.52, 0.62),
    woodTowerMat,
    benchTransforms,
    true
  );
  buildInstanced(
    new THREE.BoxGeometry(0.75, 0.72, 0.75),
    new THREE.MeshStandardMaterial({ color: 0x5c422c, roughness: 0.84, metalness: 0.05 }),
    crateTransforms,
    true
  );

  // ================= 6. INTERSECTION TRAFFIC LIGHTS =================
  const addTrafficLight = (tx: number, tz: number, rotY: number) => {
    const tl = new THREE.Group();
    tl.position.set(tx, 0.3, tz);
    tl.rotation.y = rotY;
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 5.4, 7), ironMat);
    post.position.y = 2.7;
    tl.add(post);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 2.8), ironMat);
    arm.position.set(0, 5.2, 1.4);
    tl.add(arm);
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.05, 0.38), ironMat);
    box.position.set(0, 4.9, 2.65);
    tl.add(box);
    const colors = [0xff2e38, 0xffb830, 0x28e070];
    const activeIdx = Math.floor(rng() * 3);
    colors.forEach((col, i) => {
      const lit = i === activeIdx;
      const lens = new THREE.Mesh(
        new THREE.CircleGeometry(0.11, 10),
        new THREE.MeshBasicMaterial({ color: lit ? col : 0x1a1e24 })
      );
      lens.position.set(0.22, 5.22 - i * 0.32, 2.65);
      lens.rotation.y = Math.PI / 2;
      tl.add(lens);
    });
    group.add(tl);
  };
  for (const ix of [-48, 0, 48]) {
    for (const iz of [-48, 0, 48]) {
      addTrafficLight(ix + 8.6, iz + 8.6, Math.PI * 0.5);
      addTrafficLight(ix - 8.6, iz - 8.6, -Math.PI * 0.5);
    }
  }

  // ================= 7. PARKED VINTAGE DARK SEDANS (CLEAR OF PICKUP/ARENAS) =================
  const sedanColors = [0x1c2536, 0x2e1a22, 0x222730, 0x1e2c26];
  const parkedDefs: Array<{ x: number; z: number; heading: number }> = [
    { x: -6.2, z: -20, heading: 0 },
    { x: 6.2, z: -32, heading: Math.PI },
    { x: -28, z: -6.2, heading: Math.PI * 0.5 },
    { x: 22, z: 6.2, heading: -Math.PI * 0.5 },
    { x: 6.2, z: 68, heading: 0 },
    { x: -41.8, z: 22, heading: Math.PI },
  ];
  const wheelGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.26, 12);
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x14171c, roughness: 0.85 });
  const dimTailMat = new THREE.MeshBasicMaterial({ color: 0xc22230 });
  const dimHeadMat = new THREE.MeshBasicMaterial({ color: 0xdcb46c });
  for (let i = 0; i < parkedDefs.length; i++) {
    const pd = parkedDefs[i];
    const car = new THREE.Group();
    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: sedanColors[i % sedanColors.length],
      roughness: 0.32,
      metalness: 0.45,
      clearcoat: 1.0,
      clearcoatRoughness: 0.16,
      envMapIntensity: 1.35,
    });
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.72, 4.35), bodyMat);
    body.position.y = 0.68;
    body.castShadow = true;
    body.receiveShadow = true;
    car.add(body);
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.58, 2.1), bodyMat);
    cabin.position.set(0, 1.3, -0.18);
    cabin.castShadow = true;
    car.add(cabin);
    for (const [wx, wz] of [[-0.92, 1.35], [0.92, 1.35], [-0.92, -1.35], [0.92, -1.35]]) {
      const w = new THREE.Mesh(wheelGeo, wheelMat);
      w.rotation.z = Math.PI / 2;
      w.position.set(wx, 0.36, wz);
      car.add(w);
    }
    for (const sx of [-0.65, 0.65]) {
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.1, 0.05), dimTailMat);
      tl.position.set(sx, 0.74, -2.18);
      car.add(tl);
      const hl = new THREE.Mesh(new THREE.CircleGeometry(0.11, 8), dimHeadMat);
      hl.position.set(sx, 0.74, 2.19);
      car.add(hl);
    }
    car.position.set(pd.x, 0, pd.z);
    car.rotation.y = pd.heading;
    group.add(car);
  }

  // ================= 8. MANHOLE STEAM GRATES =================
  manholePositions.push(
    { x: 3.4, z: 10 },
    { x: -4.2, z: -12 },
    { x: 18, z: 2.5 },
    { x: -20, z: -2.2 },
    { x: 3.0, z: 36 },
    { x: 44.5, z: 26 },
    { x: -44.2, z: -18 },
    { x: 26, z: -44.5 },
    { x: -16, z: 45.2 },
    { x: 52, z: 54 }
  );

  // ================= 9. OUTER PERIMETER, SKYLINE & AIRTIGHT WALLS =================
  const rimWidth = 18;
  const rimLen = PLAYABLE_HALF * 2 + rimWidth * 2;
  const outerWalkMat = new THREE.MeshStandardMaterial({
    color: 0x262d3d,
    roughness: 0.72,
    metalness: 0.1,
  });
  for (const [x, z, w, d] of [
    [0, -(PLAYABLE_HALF + rimWidth * 0.5), rimLen, rimWidth],
    [0, PLAYABLE_HALF + rimWidth * 0.5, rimLen, rimWidth],
    [-(PLAYABLE_HALF + rimWidth * 0.5), 0, rimWidth, rimLen],
    [PLAYABLE_HALF + rimWidth * 0.5, 0, rimWidth, rimLen],
  ]) {
    const rim = new THREE.Mesh(new THREE.BoxGeometry(w, 0.35, d), outerWalkMat);
    rim.position.set(x, 0.175, z);
    group.add(rim);
  }

  // Distant atmospheric skyline silhouettes catching moonlight haze
  const skylineMat = new THREE.MeshStandardMaterial({
    color: 0x162033,
    roughness: 0.85,
    metalness: 0.15,
  });
  for (let i = 0; i < 44; i++) {
    const side = i % 4;
    const t = -118 + ((i * 21) % 236);
    const w = 16 + rng() * 18;
    const d = 14 + rng() * 14;
    const h = 28 + rng() * 52;
    let sx = 0;
    let sz = 0;
    if (side === 0) {
      sx = t;
      sz = -(PLAYABLE_HALF + 20 + rng() * 10);
    } else if (side === 1) {
      sx = t;
      sz = PLAYABLE_HALF + 20 + rng() * 10;
    } else if (side === 2) {
      sx = -(PLAYABLE_HALF + 20 + rng() * 10);
      sz = t;
    } else {
      sx = PLAYABLE_HALF + 20 + rng() * 10;
      sz = t;
    }
    const sil = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), skylineMat);
    sil.position.set(sx, h * 0.5, sz);
    group.add(sil);
  }

  const wallBound = PLAYABLE_HALF - 0.2;
  aabbs.push(
    { minX: -140, maxX: 140, minZ: -140, maxZ: -wallBound, height: 12, isBoundary: true },
    { minX: -140, maxX: 140, minZ: wallBound, maxZ: 140, height: 12, isBoundary: true },
    { minX: -140, maxX: -wallBound, minZ: -140, maxZ: 140, height: 12, isBoundary: true },
    { minX: wallBound, maxX: 140, minZ: -140, maxZ: 140, height: 12, isBoundary: true }
  );

  // ================= 10. CURATED PICKUP SPOTS (UNCHANGED COORDS) =================
  const candidateDefs: Array<{ x: number; z: number; sx: number; sz: number; heading: number }> = [
    { x: -3.8, z: 24, sx: -9.8, sz: 24, heading: 0 },
    { x: 3.8, z: -24, sx: 9.8, sz: -24, heading: Math.PI },
    { x: 24, z: -3.8, sx: 24, sz: -9.8, heading: Math.PI * 0.5 },
    { x: -24, z: 3.8, sx: -24, sz: 9.8, heading: -Math.PI * 0.5 },
    { x: 44.2, z: 24, sx: 38.2, sz: 24, heading: 0 },
    { x: -44.2, z: -24, sx: -38.2, sz: -24, heading: Math.PI },
    { x: 24, z: 44.2, sx: 24, sz: 38.2, heading: Math.PI * 0.5 },
    { x: -24, z: -44.2, sx: -24, sz: -38.2, heading: -Math.PI * 0.5 },
    { x: 51.8, z: -24, sx: 57.8, sz: -24, heading: Math.PI },
    { x: -51.8, z: 24, sx: -57.8, sz: 24, heading: 0 },
    { x: 72, z: -44.2, sx: 72, sz: -38.2, heading: Math.PI * 0.5 },
    { x: -72, z: 44.2, sx: -72, sz: 38.2, heading: -Math.PI * 0.5 },
    { x: 44.2, z: 72, sx: 38.2, sz: 72, heading: 0 },
    { x: -44.2, z: -72, sx: -38.2, sz: -72, heading: Math.PI },
    { x: 72, z: 51.8, sx: 72, sz: 57.8, heading: Math.PI * 0.5 },
    { x: -72, z: -51.8, sx: -72, sz: -57.8, heading: -Math.PI * 0.5 },
  ];

  const pickupSpots: PickupSpot[] = candidateDefs.map((def, idx) => ({
    x: def.x,
    z: def.z,
    heading: def.heading,
    sidewalkX: def.sx,
    sidewalkZ: def.sz,
    label: CURATED_LABELS[idx % CURATED_LABELS.length],
  }));

  return {
    group,
    reflector,
    aabbs,
    pickupSpots,
    streetlights,
    blinkingLights,
    flickeringNeons,
    manholePositions,
    boundsLimit: wallBound,
  };
}
