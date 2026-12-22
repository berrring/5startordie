import * as THREE from 'three';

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

export interface CityData {
  group: THREE.Group;
  aabbs: BuildingAABB[];
  pickupSpots: PickupSpot[];
  streetlights: StreetlightAnchor[];
  blinkingLights: THREE.Mesh[];
  boundsLimit: number;
}

const BLOCK_SIZE = 32;
const BLOCK_CENTERS = [-72, -24, 24, 72];
const ROAD_CENTERS = [-96, -48, 0, 48, 96];
const PLAYABLE_HALF = 104; // road edge beyond ±96

// Simple deterministic PRNG so city looks great & repeatable every run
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
} {
  const size = 512;
  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = size;
  albedoCanvas.height = size;
  const ctx = albedoCanvas.getContext('2d')!;

  // Slightly lifted damp asphalt base for street readability
  ctx.fillStyle = '#202738';
  ctx.fillRect(0, 0, size, size);

  // Roughness map: high value = rougher damp asphalt, low value = glossy puddle
  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rctx = roughCanvas.getContext('2d')!;
  rctx.fillStyle = '#b4b4b4'; // ~0.70 roughness
  rctx.fillRect(0, 0, size, size);

  // Bump map: mid-grey flat, dark recessed cracks, subtle asphalt aggregate grain
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext('2d')!;
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  // Multi-scale asphalt aggregate grain
  const rng = createRng(1947);
  for (let i = 0; i < 8500; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const v = 26 + Math.floor(rng() * 24);
    const sz = rng() > 0.85 ? 3 : 2;
    ctx.fillStyle = `rgb(${v}, ${v + 5}, ${v + 15})`;
    ctx.fillRect(x, y, sz, sz);

    const bv = 104 + Math.floor(rng() * 52);
    bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bctx.fillRect(x, y, sz, sz);
  }

  for (let i = 0; i < 2800; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const v = 135 + Math.floor(rng() * 65);
    rctx.fillStyle = `rgb(${v},${v},${v})`;
    rctx.fillRect(x, y, 4, 4);
  }

  // Procedural jagged asphalt cracks & tar seams
  for (let c = 0; c < 24; c++) {
    let cx = rng() * size;
    let cy = rng() * size;
    let angle = rng() * Math.PI * 2;
    const segs = 6 + Math.floor(rng() * 10);
    const pts: Array<[number, number]> = [[cx, cy]];
    for (let s = 0; s < segs; s++) {
      angle += (rng() - 0.5) * 0.95;
      const step = 8 + rng() * 18;
      cx += Math.cos(angle) * step;
      cy += Math.sin(angle) * step;
      pts.push([cx, cy]);
    }

    // Subtle cool-grey worn edge on albedo
    ctx.strokeStyle = 'rgba(72, 86, 114, 0.28)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.stroke();

    // Dark hairline crack core on albedo
    ctx.strokeStyle = 'rgba(10, 12, 18, 0.65)';
    ctx.lineWidth = 1.25;
    ctx.stroke();

    // Slight roughness variation along cracks (damp crevices)
    rctx.strokeStyle = 'rgba(42, 42, 42, 0.65)';
    rctx.lineWidth = 1.8;
    rctx.beginPath();
    rctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) rctx.lineTo(pts[i][0], pts[i][1]);
    rctx.stroke();

    // Deep recessed groove in bump map
    bctx.strokeStyle = 'rgba(20, 20, 20, 0.9)';
    bctx.lineWidth = 2.0;
    bctx.beginPath();
    bctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) bctx.lineTo(pts[i][0], pts[i][1]);
    bctx.stroke();
  }

  // Organic wet puddle patches
  for (let i = 0; i < 18; i++) {
    const px = rng() * size;
    const py = rng() * size;
    const rx = 28 + rng() * 64;
    const ry = 20 + rng() * 48;

    const grad = rctx.createRadialGradient(px, py, rx * 0.12, px, py, rx);
    grad.addColorStop(0, 'rgba(14, 14, 14, 0.96)'); // ~0.06 mirror-wet puddle
    grad.addColorStop(0.65, 'rgba(28, 28, 28, 0.85)');
    grad.addColorStop(1, 'rgba(180, 180, 180, 0)');

    rctx.save();
    rctx.translate(px, py);
    rctx.scale(1, ry / rx);
    rctx.translate(-px, -py);
    rctx.fillStyle = grad;
    rctx.beginPath();
    rctx.arc(px, py, rx, 0, Math.PI * 2);
    rctx.fill();
    rctx.restore();

    // Smooth flat bump inside puddles
    const bgrad = bctx.createRadialGradient(px, py, rx * 0.1, px, py, rx);
    bgrad.addColorStop(0, 'rgba(128, 128, 128, 0.92)');
    bgrad.addColorStop(1, 'rgba(128, 128, 128, 0)');
    bctx.save();
    bctx.translate(px, py);
    bctx.scale(1, ry / rx);
    bctx.translate(-px, -py);
    bctx.fillStyle = bgrad;
    bctx.beginPath();
    bctx.arc(px, py, rx, 0, Math.PI * 2);
    bctx.fill();
    bctx.restore();

    // Darken albedo slightly inside puddles
    const agrad = ctx.createRadialGradient(px, py, rx * 0.1, px, py, rx);
    agrad.addColorStop(0, 'rgba(9, 12, 20, 0.5)');
    agrad.addColorStop(1, 'rgba(9, 12, 20, 0)');
    ctx.save();
    ctx.translate(px, py);
    ctx.scale(1, ry / rx);
    ctx.translate(-px, -py);
    ctx.fillStyle = agrad;
    ctx.beginPath();
    ctx.arc(px, py, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const albedo = new THREE.CanvasTexture(albedoCanvas);
  albedo.colorSpace = THREE.SRGBColorSpace;
  albedo.wrapS = THREE.RepeatWrapping;
  albedo.wrapT = THREE.RepeatWrapping;
  albedo.repeat.set(9, 9);
  albedo.anisotropy = 8;

  const roughness = new THREE.CanvasTexture(roughCanvas);
  roughness.wrapS = THREE.RepeatWrapping;
  roughness.wrapT = THREE.RepeatWrapping;
  roughness.repeat.set(9, 9);
  roughness.anisotropy = 8;

  const bump = new THREE.CanvasTexture(bumpCanvas);
  bump.wrapS = THREE.RepeatWrapping;
  bump.wrapT = THREE.RepeatWrapping;
  bump.repeat.set(9, 9);
  bump.anisotropy = 8;

  return { albedo, roughness, bump };
}

function createSidewalkTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#3a4354';
  ctx.fillRect(0, 0, size, size);

  const rng = createRng(991);
  for (let i = 0; i < 2000; i++) {
    const v = 50 + Math.floor(rng() * 22);
    ctx.fillStyle = `rgb(${v}, ${v + 6}, ${v + 16})`;
    ctx.fillRect(rng() * size, rng() * size, 2, 2);
  }

  // Sidewalk tile seams with subtle lighter edge highlights
  const step = 64;
  for (let i = 0; i <= size; i += step) {
    ctx.strokeStyle = 'rgba(12, 16, 24, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, size);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(size, i);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(130, 152, 190, 0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(i + 2, 0);
    ctx.lineTo(i + 2, size);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i + 2);
    ctx.lineTo(size, i + 2);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  return tex;
}

interface FacadeSet {
  map: THREE.CanvasTexture;
  emissiveMap: THREE.CanvasTexture;
}

function createBuildingFacade(seed: number, styleIndex: number): FacadeSet {
  const w = 256;
  const h = 512;
  const rng = createRng(seed);

  const diffCanvas = document.createElement('canvas');
  diffCanvas.width = w;
  diffCanvas.height = h;
  const dctx = diffCanvas.getContext('2d')!;

  const emCanvas = document.createElement('canvas');
  emCanvas.width = w;
  emCanvas.height = h;
  const ectx = emCanvas.getContext('2d')!;

  const baseColors = ['#262c3d', '#2e2732', '#222e3d', '#302b38'];
  dctx.fillStyle = baseColors[styleIndex % baseColors.length];
  dctx.fillRect(0, 0, w, h);

  ectx.fillStyle = '#000000';
  ectx.fillRect(0, 0, w, h);

  // Horizontal masonry bands / floor cornices
  const cols = styleIndex % 2 === 0 ? 5 : 4;
  const rows = styleIndex === 2 ? 12 : 10;
  const marginX = 16;
  const marginY = 18;
  const cellW = (w - marginX * 2) / cols;
  const cellH = (h - marginY * 2) / rows;
  const winW = cellW * (styleIndex === 1 ? 0.56 : 0.62);
  const winH = cellH * (styleIndex === 3 ? 0.54 : 0.58);

  for (let r = 0; r < rows; r++) {
    const y = marginY + r * cellH;
    // Cornice line
    dctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    dctx.fillRect(0, y - 3, w, 2);
    dctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
    dctx.fillRect(0, y - 1, w, 2);

    // Ground floor stays darker storefront
    const isGround = r === rows - 1;

    for (let c = 0; c < cols; c++) {
      const x = marginX + c * cellW + (cellW - winW) * 0.5;
      const wy = y + (cellH - winH) * 0.5;

      // Window frame recess
      dctx.fillStyle = '#0d1018';
      dctx.fillRect(x - 2, wy - 2, winW + 4, winH + 4);

      const litRoll = rng();
      const litChance = isGround ? 0.45 : styleIndex === 0 ? 0.34 : 0.28;

      if (litRoll < litChance) {
        const tone = rng();
        let color = '#ffbe66'; // warm tungsten
        if (tone > 0.72) color = '#ffd999';
        else if (tone > 0.56) color = '#6cd6ff'; // cool noir office cyan
        else if (tone > 0.48) color = '#ff7eb6'; // rare magenta motel glow

        dctx.fillStyle = color;
        dctx.fillRect(x, wy, winW, winH);

        // Slight emissive attenuation so windows glow warmly without blowing out
        ectx.fillStyle = color;
        ectx.globalAlpha = 0.52 + rng() * 0.36;
        ectx.fillRect(x, wy, winW, winH);
        ectx.globalAlpha = 1;

        // Horizontal blinds or mullion silhouette
        if (rng() > 0.45) {
          ectx.fillStyle = '#000000';
          ectx.globalAlpha = 0.55;
          ectx.fillRect(x, wy, winW, winH * (0.25 + rng() * 0.2));
          ectx.globalAlpha = 1;
        }
        dctx.fillStyle = 'rgba(10, 12, 18, 0.7)';
        dctx.fillRect(x + winW * 0.5 - 1, wy, 2, winH);
      } else {
        // Dark reflective midnight glass
        dctx.fillStyle = rng() > 0.5 ? '#162032' : '#121826';
        dctx.fillRect(x, wy, winW, winH);
      }
    }
  }

  // Subtle grime gradient toward street level
  const grime = dctx.createLinearGradient(0, h * 0.65, 0, h);
  grime.addColorStop(0, 'rgba(0,0,0,0)');
  grime.addColorStop(1, 'rgba(0,0,0,0.48)');
  dctx.fillStyle = grime;
  dctx.fillRect(0, h * 0.65, w, h * 0.35);

  const map = new THREE.CanvasTexture(diffCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const emissiveMap = new THREE.CanvasTexture(emCanvas);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  emissiveMap.anisotropy = 4;

  return { map, emissiveMap };
}

function createNeonSignTexture(text: string, color: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#090b12';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Double neon border
  ctx.strokeStyle = color;
  ctx.lineWidth = 7;
  ctx.shadowColor = color;
  ctx.shadowBlur = 18;
  ctx.strokeRect(14, 14, canvas.width - 28, canvas.height - 28);

  ctx.font = 'bold 64px "Consolas", "Courier New", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.fillText(text, canvas.width / 2, canvas.height / 2 + 2);

  // Bright core highlight
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#ffffff';
  ctx.globalAlpha = 0.68;
  ctx.fillText(text, canvas.width / 2, canvas.height / 2 + 2);
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

const NEON_SIGNS = [
  { text: 'HOTEL NOIR', color: '#ff4fa3' },
  { text: 'BLUE MOON', color: '#4de3ff' },
  { text: 'JAZZ CLUB', color: '#ffbe4a' },
  { text: 'PAWN 24H', color: '#ff5252' },
  { text: 'DINER', color: '#4de3ff' },
  { text: 'VELVET', color: '#ff4fa3' },
  { text: 'LOANS', color: '#ffbe4a' },
  { text: 'MIDNIGHT', color: '#70f3ff' },
  { text: 'MOTEL', color: '#ff5566' },
  { text: 'CASINO', color: '#ffd166' },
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
  const rng = createRng(5050);

  // ================= WET ASPHALT GROUND =================
  const { albedo: roadAlbedo, roughness: roadRoughness, bump: roadBump } = createRoadTileTextures();
  const groundMat = new THREE.MeshStandardMaterial({
    map: roadAlbedo,
    roughnessMap: roadRoughness,
    bumpMap: roadBump,
    bumpScale: 0.045,
    roughness: 1.0, // multiplied by roughnessMap (0.06 puddles -> 0.72 damp asphalt)
    metalness: 0.32,
  });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(340, 340), groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  group.add(ground);

  // ================= ROAD MARKINGS (DOUBLE YELLOW + CROSSWALKS) =================
  const yellowLineMat = new THREE.MeshBasicMaterial({
    color: 0xc99c38,
    transparent: true,
    opacity: 0.65,
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });
  const whiteLineMat = new THREE.MeshBasicMaterial({
    color: 0xbac2d4,
    transparent: true,
    opacity: 0.48,
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });

  // Draw lane segments between intersections
  const segLen = BLOCK_SIZE;
  const doubleLineGeoX = new THREE.PlaneGeometry(segLen, 0.18);
  const doubleLineGeoZ = new THREE.PlaneGeometry(0.18, segLen);
  const crosswalkBarGeoX = new THREE.PlaneGeometry(0.85, 2.8);
  const crosswalkBarGeoZ = new THREE.PlaneGeometry(2.8, 0.85);

  for (const rc of ROAD_CENTERS) {
    for (const bc of BLOCK_CENTERS) {
      // Road running along X at z = rc
      const l1x = new THREE.Mesh(doubleLineGeoX, yellowLineMat);
      l1x.rotation.x = -Math.PI / 2;
      l1x.position.set(bc, 0.02, rc - 0.22);
      group.add(l1x);

      const l2x = new THREE.Mesh(doubleLineGeoX, yellowLineMat);
      l2x.rotation.x = -Math.PI / 2;
      l2x.position.set(bc, 0.02, rc + 0.22);
      group.add(l2x);

      // Road running along Z at x = rc
      const l1z = new THREE.Mesh(doubleLineGeoZ, yellowLineMat);
      l1z.rotation.x = -Math.PI / 2;
      l1z.position.set(rc - 0.22, 0.02, bc);
      group.add(l1z);

      const l2z = new THREE.Mesh(doubleLineGeoZ, yellowLineMat);
      l2z.rotation.x = -Math.PI / 2;
      l2z.position.set(rc + 0.22, 0.02, bc);
      group.add(l2z);

      // Crosswalk zebra stripes near intersections
      for (let i = -3; i <= 3; i++) {
        const stripeX1 = new THREE.Mesh(crosswalkBarGeoZ, whiteLineMat);
        stripeX1.rotation.x = -Math.PI / 2;
        stripeX1.position.set(rc + i * 1.9, 0.022, bc - BLOCK_SIZE * 0.5 - 1.7);
        group.add(stripeX1);

        const stripeX2 = new THREE.Mesh(crosswalkBarGeoZ, whiteLineMat);
        stripeX2.rotation.x = -Math.PI / 2;
        stripeX2.position.set(rc + i * 1.9, 0.022, bc + BLOCK_SIZE * 0.5 + 1.7);
        group.add(stripeX2);

        const stripeZ1 = new THREE.Mesh(crosswalkBarGeoX, whiteLineMat);
        stripeZ1.rotation.x = -Math.PI / 2;
        stripeZ1.position.set(bc - BLOCK_SIZE * 0.5 - 1.7, 0.022, rc + i * 1.9);
        group.add(stripeZ1);

        const stripeZ2 = new THREE.Mesh(crosswalkBarGeoX, whiteLineMat);
        stripeZ2.rotation.x = -Math.PI / 2;
        stripeZ2.position.set(bc + BLOCK_SIZE * 0.5 + 1.7, 0.022, rc + i * 1.9);
        group.add(stripeZ2);
      }
    }
  }

  // ================= SHARED MATERIALS FOR CITY =================
  const sidewalkTex = createSidewalkTexture();
  const sidewalkMat = new THREE.MeshStandardMaterial({
    map: sidewalkTex,
    roughness: 0.72,
    metalness: 0.08,
  });
  const curbMat = new THREE.MeshStandardMaterial({
    color: 0x5c6882,
    emissive: new THREE.Color(0x141d30),
    emissiveIntensity: 0.35,
    roughness: 0.52,
    metalness: 0.14,
  });
  const roofMat = new THREE.MeshStandardMaterial({
    color: 0x151822,
    roughness: 0.85,
    metalness: 0.15,
  });
  const detailMat = new THREE.MeshStandardMaterial({
    color: 0x202532,
    roughness: 0.7,
    metalness: 0.25,
  });

  const facades: FacadeSet[] = [
    createBuildingFacade(101, 0),
    createBuildingFacade(202, 1),
    createBuildingFacade(303, 2),
    createBuildingFacade(404, 3),
  ];

  const facadeMaterials = facades.map(
    (f) =>
      new THREE.MeshStandardMaterial({
        map: f.map,
        emissive: new THREE.Color(0xffffff),
        emissiveMap: f.emissiveMap,
        emissiveIntensity: 0.92,
        roughness: 0.62,
        metalness: 0.18,
      })
  );

  // Streetlamp shared geometries/materials
  const poleMat = new THREE.MeshStandardMaterial({
    color: 0x1c212b,
    roughness: 0.45,
    metalness: 0.75,
  });
  const bulbMat = new THREE.MeshStandardMaterial({
    color: 0xffd27a,
    emissive: new THREE.Color(0xffb444),
    emissiveIntensity: 2.35,
    roughness: 0.15,
  });
  // Ultra-soft volumetric misty light cone shader (gentle atmospheric halo, never solid triangles)
  const coneMat = new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(0xffc96b) },
      uOpacity: { value: 0.055 },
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
        // Strong Fresnel edge fade + smooth vertical fade toward street
        float fresnel = pow(abs(dot(vNormalView, vViewDir)), 2.8);
        float verticalFade = smoothstep(0.0, 0.48, vUv.y) * smoothstep(1.0, 0.78, vUv.y);
        float tipBoost = 0.35 + 0.65 * vUv.y;
        float alpha = fresnel * verticalFade * tipBoost * uOpacity;
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const poleGeo = new THREE.CylinderGeometry(0.11, 0.18, 7.2, 6);
  const armGeo = new THREE.BoxGeometry(0.16, 0.16, 2.35);
  const bulbGeo = new THREE.SphereGeometry(0.26, 10, 10);
  const coneGeo = new THREE.ConeGeometry(3.6, 7.2, 24, 1, true);
  const redBeaconMat = new THREE.MeshBasicMaterial({ color: 0xff3b3b });
  const redBeaconGeo = new THREE.SphereGeometry(0.26, 6, 6);

  const neonMats = NEON_SIGNS.map((s) => {
    const tex = createNeonSignTexture(s.text, s.color);
    return new THREE.MeshStandardMaterial({
      map: tex,
      emissive: new THREE.Color(0xffffff),
      emissiveMap: tex,
      emissiveIntensity: 1.55,
      roughness: 0.25,
    });
  });

  // Helper to place a vintage gooseneck streetlight
  const addStreetlight = (sx: number, sz: number, armDirX: number, armDirZ: number) => {
    const lamp = new THREE.Group();
    lamp.position.set(sx, 0.3, sz);

    const pole = new THREE.Mesh(poleGeo, poleMat);
    pole.position.y = 3.6;
    lamp.add(pole);

    const arm = new THREE.Mesh(armGeo, poleMat);
    arm.position.set(armDirX * 1.05, 7.1, armDirZ * 1.05);
    if (Math.abs(armDirX) > Math.abs(armDirZ)) {
      arm.rotation.y = Math.PI / 2;
    }
    lamp.add(arm);

    const bx = armDirX * 2.15;
    const bz = armDirZ * 2.15;
    const bulb = new THREE.Mesh(bulbGeo, bulbMat);
    bulb.position.set(bx, 6.85, bz);
    lamp.add(bulb);

    const cone = new THREE.Mesh(coneGeo, coneMat);
    cone.position.set(bx, 3.0, bz);
    lamp.add(cone);

    group.add(lamp);
    streetlights.push({ x: sx + bx, y: 6.5, z: sz + bz });
  };

  // ================= 4x4 BLOCK GENERATION =================
  const sidewalkGeo = new THREE.BoxGeometry(BLOCK_SIZE, 0.3, BLOCK_SIZE);
  const curbRingGeoX = new THREE.BoxGeometry(BLOCK_SIZE + 0.3, 0.32, 0.35);
  const curbRingGeoZ = new THREE.BoxGeometry(0.35, 0.32, BLOCK_SIZE + 0.3);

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

      // Raised sidewalk slab
      const slab = new THREE.Mesh(sidewalkGeo, sidewalkMat);
      slab.position.set(cx, 0.15, cz);
      slab.receiveShadow = true;
      group.add(slab);

      // Curb trim around all 4 sides
      const cNorth = new THREE.Mesh(curbRingGeoX, curbMat);
      cNorth.position.set(cx, 0.16, cz - BLOCK_SIZE * 0.5);
      group.add(cNorth);

      const cSouth = new THREE.Mesh(curbRingGeoX, curbMat);
      cSouth.position.set(cx, 0.16, cz + BLOCK_SIZE * 0.5);
      group.add(cSouth);

      const cWest = new THREE.Mesh(curbRingGeoZ, curbMat);
      cWest.position.set(cx - BLOCK_SIZE * 0.5, 0.16, cz);
      group.add(cWest);

      const cEast = new THREE.Mesh(curbRingGeoZ, curbMat);
      cEast.position.set(cx + BLOCK_SIZE * 0.5, 0.16, cz);
      group.add(cEast);

      // Streetlights at two diagonal corners of each block (balanced density & ambiance)
      const edgeOff = BLOCK_SIZE * 0.5 - 1.1;
      addStreetlight(cx - edgeOff, cz - edgeOff, -1, 0);
      addStreetlight(cx + edgeOff, cz + edgeOff, 1, 0);

      // Inset building lot (25.6 x 25.6, leaves 3.2 unit sidewalk all around)
      const lotHalf = 12.8;
      const layoutType = Math.floor(rng() * 3);
      const subLots: Array<{ x: number; z: number; w: number; d: number }> = [];

      if (layoutType === 0) {
        // 2x2 building quad
        const q = lotHalf - 0.6;
        const size = q - 0.6;
        subLots.push(
          { x: cx - q * 0.5 - 0.3, z: cz - q * 0.5 - 0.3, w: size, d: size },
          { x: cx + q * 0.5 + 0.3, z: cz - q * 0.5 - 0.3, w: size, d: size },
          { x: cx - q * 0.5 - 0.3, z: cz + q * 0.5 + 0.3, w: size, d: size },
          { x: cx + q * 0.5 + 0.3, z: cz + q * 0.5 + 0.3, w: size, d: size }
        );
      } else if (layoutType === 1) {
        // 1 grand tower + 2 side mid-rises
        subLots.push(
          { x: cx - 5.8, z: cz, w: 12.2, d: 24.4 },
          { x: cx + 6.8, z: cz - 6.3, w: 10.6, d: 11.4 },
          { x: cx + 6.8, z: cz + 6.3, w: 10.6, d: 11.4 }
        );
      } else {
        // 2 wide noir tenement slabs
        subLots.push(
          { x: cx, z: cz - 6.6, w: 24.4, d: 11.4 },
          { x: cx, z: cz + 6.6, w: 24.4, d: 11.4 }
        );
      }

      for (const lot of subLots) {
        const height = 14 + rng() * 26;
        const mat = facadeMaterials[Math.floor(rng() * facadeMaterials.length)];

        const bMesh = new THREE.Mesh(
          new THREE.BoxGeometry(lot.w, height, lot.d),
          [mat, mat, roofMat, roofMat, mat, mat]
        );
        bMesh.position.set(lot.x, 0.3 + height * 0.5, lot.z);
        bMesh.castShadow = true;
        bMesh.receiveShadow = true;
        group.add(bMesh);

        // Roof parapet ledge
        const parapet = new THREE.Mesh(
          new THREE.BoxGeometry(lot.w + 0.55, 0.9, lot.d + 0.55),
          roofMat
        );
        parapet.position.set(lot.x, 0.3 + height + 0.25, lot.z);
        group.add(parapet);

        // Rooftop AC unit or water tower on taller buildings
        if (rng() > 0.35) {
          const boxW = Math.min(lot.w * 0.35, 3.6);
          const boxD = Math.min(lot.d * 0.35, 3.6);
          const boxH = 1.6 + rng() * 1.9;
          const roofBox = new THREE.Mesh(new THREE.BoxGeometry(boxW, boxH, boxD), detailMat);
          roofBox.position.set(
            lot.x + (rng() - 0.5) * (lot.w * 0.35),
            0.3 + height + 0.6 + boxH * 0.5,
            lot.z + (rng() - 0.5) * (lot.d * 0.35)
          );
          group.add(roofBox);
        }

        if (height > 29 && rng() > 0.45) {
          const antenna = new THREE.Mesh(
            new THREE.CylinderGeometry(0.08, 0.14, 5.5, 5),
            poleMat
          );
          antenna.position.set(lot.x, 0.3 + height + 3.2, lot.z);
          group.add(antenna);

          const beacon = new THREE.Mesh(redBeaconGeo, redBeaconMat);
          beacon.position.set(lot.x, 0.3 + height + 6.0, lot.z);
          group.add(beacon);
          blinkingLights.push(beacon);
        }

        // Exact collision AABB matching footprint
        aabbs.push({
          minX: lot.x - lot.w * 0.5,
          maxX: lot.x + lot.w * 0.5,
          minZ: lot.z - lot.d * 0.5,
          maxZ: lot.z + lot.d * 0.5,
          height: height + 0.3,
        });

        // Glowing neon signs facing outward street sides (lowered near eye level)
        if (rng() > 0.36) {
          const signDef = NEON_SIGNS[neonCursor % NEON_SIGNS.length];
          const neonMat = neonMats[neonCursor % neonMats.length];
          neonCursor++;
          const signW = 5.4;
          const signH = 1.68;
          const signGeo = new THREE.BoxGeometry(signW, signH, 0.25);

          const distWest = Math.abs(lot.x - lot.w * 0.5 - (cx - lotHalf));
          const distEast = Math.abs(lot.x + lot.w * 0.5 - (cx + lotHalf));
          const distNorth = Math.abs(lot.z - lot.d * 0.5 - (cz - lotHalf));
          const distSouth = Math.abs(lot.z + lot.d * 0.5 - (cz + lotHalf));

          const signY = 3.2 + rng() * 3.0;
          const sign = new THREE.Mesh(signGeo, neonMat);
          let outX = 0;
          let outZ = 0;

          if (distSouth < 1.0) {
            sign.position.set(lot.x, signY, lot.z + lot.d * 0.5 + 0.22);
            outZ = 1;
          } else if (distNorth < 1.0) {
            sign.position.set(lot.x, signY, lot.z - lot.d * 0.5 - 0.22);
            outZ = -1;
          } else if (distEast < 1.0) {
            sign.position.set(lot.x + lot.w * 0.5 + 0.22, signY, lot.z);
            sign.rotation.y = Math.PI / 2;
            outX = 1;
          } else if (distWest < 1.0) {
            sign.position.set(lot.x - lot.w * 0.5 - 0.22, signY, lot.z);
            sign.rotation.y = Math.PI / 2;
            outX = -1;
          } else {
            sign.visible = false;
          }

          if (sign.visible) {
            group.add(sign);
            placedNeonAnchors.push({
              sign,
              outX,
              outZ,
              distSq: sign.position.x * sign.position.x + sign.position.z * sign.position.z,
              colorHex: signDef.color,
            });
          }
        }
      }
    }
  }

  // Add 4 hero eye-level neon signs & subtle puddle-reflecting PointLights nearest spawn avenue
  const heroPalette = ['#4de3ff', '#ff4fa3', '#ffbe4a', '#ff4455'];
  const heroSigns = [
    { text: 'BLUE MOON', color: heroPalette[0] },
    { text: 'HOTEL NOIR', color: heroPalette[1] },
    { text: 'JAZZ CLUB', color: heroPalette[2] },
    { text: 'PAWN 24H', color: heroPalette[3] },
  ];
  placedNeonAnchors.sort((a, b) => a.distSq - b.distSq);
  for (let i = 0; i < Math.min(4, placedNeonAnchors.length); i++) {
    const anchor = placedNeonAnchors[i];
    const hero = heroSigns[i];
    const heroTex = createNeonSignTexture(hero.text, hero.color);
    anchor.sign.material = new THREE.MeshStandardMaterial({
      map: heroTex,
      emissive: new THREE.Color(0xffffff),
      emissiveMap: heroTex,
      emissiveIntensity: 1.75,
      roughness: 0.22,
    });
    anchor.sign.position.y = 2.95 + (i % 2) * 0.45;

    const neonLight = new THREE.PointLight(new THREE.Color(hero.color), 9.5, 16, 2.0);
    neonLight.position.set(
      anchor.sign.position.x + anchor.outX * 1.4,
      anchor.sign.position.y - 0.3,
      anchor.sign.position.z + anchor.outZ * 1.4
    );
    group.add(neonLight);
  }

  // ================= OUTER PERIMETER SIDEWALK, SKYLINE & AIRTIGHT WALLS =================
  const outerWalkMat = new THREE.MeshStandardMaterial({
    color: 0x202532,
    roughness: 0.78,
    metalness: 0.1,
  });
  const rimWidth = 18;
  const rimLen = PLAYABLE_HALF * 2 + rimWidth * 2;
  const rimNorth = new THREE.Mesh(new THREE.BoxGeometry(rimLen, 0.35, rimWidth), outerWalkMat);
  rimNorth.position.set(0, 0.175, -(PLAYABLE_HALF + rimWidth * 0.5));
  group.add(rimNorth);

  const rimSouth = new THREE.Mesh(new THREE.BoxGeometry(rimLen, 0.35, rimWidth), outerWalkMat);
  rimSouth.position.set(0, 0.175, PLAYABLE_HALF + rimWidth * 0.5);
  group.add(rimSouth);

  const rimWest = new THREE.Mesh(new THREE.BoxGeometry(rimWidth, 0.35, rimLen), outerWalkMat);
  rimWest.position.set(-(PLAYABLE_HALF + rimWidth * 0.5), 0.175, 0);
  group.add(rimWest);

  const rimEast = new THREE.Mesh(new THREE.BoxGeometry(rimWidth, 0.35, rimLen), outerWalkMat);
  rimEast.position.set(PLAYABLE_HALF + rimWidth * 0.5, 0.175, 0);
  group.add(rimEast);

  // Subtle glowing amber boundary bollards around outer perimeter
  const bollardGeo = new THREE.BoxGeometry(0.45, 0.9, 0.45);
  const bollardMat = new THREE.MeshStandardMaterial({
    color: 0x2a2f3d,
    emissive: new THREE.Color(0xaa6622),
    emissiveIntensity: 0.55,
    roughness: 0.5,
  });
  for (let p = -96; p <= 96; p += 16) {
    const spots: Array<[number, number]> = [
      [p, -PLAYABLE_HALF - 0.5],
      [p, PLAYABLE_HALF + 0.5],
      [-PLAYABLE_HALF - 0.5, p],
      [PLAYABLE_HALF + 0.5, p],
    ];
    for (const [bx, bz] of spots) {
      const bollard = new THREE.Mesh(bollardGeo, bollardMat);
      bollard.position.set(bx, 0.7, bz);
      group.add(bollard);
    }
  }

  // Distant silhouette skyline so horizon feels endless in fog
  const skylineMat = new THREE.MeshStandardMaterial({
    color: 0x0b0f1b,
    roughness: 0.9,
    metalness: 0.1,
  });
  for (let i = 0; i < 40; i++) {
    const side = i % 4;
    const t = -112 + ((i * 23) % 224);
    const w = 16 + rng() * 18;
    const d = 14 + rng() * 14;
    const h = 24 + rng() * 48;
    let sx = 0;
    let sz = 0;
    if (side === 0) {
      sx = t;
      sz = -(PLAYABLE_HALF + 19 + rng() * 10);
    } else if (side === 1) {
      sx = t;
      sz = PLAYABLE_HALF + 19 + rng() * 10;
    } else if (side === 2) {
      sx = -(PLAYABLE_HALF + 19 + rng() * 10);
      sz = t;
    } else {
      sx = PLAYABLE_HALF + 19 + rng() * 10;
      sz = t;
    }
    const sil = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), skylineMat);
    sil.position.set(sx, h * 0.5, sz);
    group.add(sil);
  }

  // 4 airtight invisible perimeter boundary AABBs
  const wallBound = PLAYABLE_HALF - 0.2;
  aabbs.push(
    { minX: -140, maxX: 140, minZ: -140, maxZ: -wallBound, height: 12, isBoundary: true },
    { minX: -140, maxX: 140, minZ: wallBound, maxZ: 140, height: 12, isBoundary: true },
    { minX: -140, maxX: -wallBound, minZ: -140, maxZ: 140, height: 12, isBoundary: true },
    { minX: wallBound, maxX: 140, minZ: -140, maxZ: 140, height: 12, isBoundary: true }
  );

  // ================= CURATED CURB-SIDE PICKUP SPOTS =================
  const pickupSpots: PickupSpot[] = [];
  let labelIdx = 0;
  const candidateDefs: Array<{ x: number; z: number; sx: number; sz: number; heading: number }> = [
    // Near center avenue for crisp fast first pickup
    { x: -3.8, z: 24, sx: -9.8, sz: 24, heading: 0 },
    { x: 3.8, z: -24, sx: 9.8, sz: -24, heading: Math.PI },
    { x: 24, z: -3.8, sx: 24, sz: -9.8, heading: Math.PI * 0.5 },
    { x: -24, z: 3.8, sx: -24, sz: 9.8, heading: -Math.PI * 0.5 },
    // Mid ring blocks
    { x: 44.2, z: 24, sx: 38.2, sz: 24, heading: 0 },
    { x: -44.2, z: -24, sx: -38.2, sz: -24, heading: Math.PI },
    { x: 24, z: 44.2, sx: 24, sz: 38.2, heading: Math.PI * 0.5 },
    { x: -24, z: -44.2, sx: -24, sz: -38.2, heading: -Math.PI * 0.5 },
    { x: 51.8, z: -24, sx: 57.8, sz: -24, heading: Math.PI },
    { x: -51.8, z: 24, sx: -57.8, sz: 24, heading: 0 },
    { x: 72, z: -44.2, sx: 72, sz: -38.2, heading: Math.PI * 0.5 },
    { x: -72, z: 44.2, sx: -72, sz: 38.2, heading: -Math.PI * 0.5 },
    // Outer ring noir spots
    { x: 44.2, z: 72, sx: 38.2, sz: 72, heading: 0 },
    { x: -44.2, z: -72, sx: -38.2, sz: -72, heading: Math.PI },
    { x: 72, z: 51.8, sx: 72, sz: 57.8, heading: Math.PI * 0.5 },
    { x: -72, z: -51.8, sx: -72, sz: -57.8, heading: -Math.PI * 0.5 },
  ];

  for (const def of candidateDefs) {
    pickupSpots.push({
      x: def.x,
      z: def.z,
      heading: def.heading,
      sidewalkX: def.sx,
      sidewalkZ: def.sz,
      label: CURATED_LABELS[labelIdx % CURATED_LABELS.length],
    });
    labelIdx++;
  }

  return {
    group,
    aabbs,
    pickupSpots,
    streetlights,
    blinkingLights,
    boundsLimit: wallBound,
  };
}
