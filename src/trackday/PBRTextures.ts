import * as THREE from 'three';

export interface TrackPBRBundle {
  asphaltMap: THREE.CanvasTexture;
  asphaltRough: THREE.CanvasTexture;
  asphaltBump: THREE.CanvasTexture;
  kerbMap: THREE.CanvasTexture;
  kerbBump: THREE.CanvasTexture;
  tunnelMap: THREE.CanvasTexture;
  tunnelBump: THREE.CanvasTexture;
  guardrailMap: THREE.CanvasTexture;
  guardrailBump: THREE.CanvasTexture;
  rockMap: THREE.CanvasTexture;
  rockBump: THREE.CanvasTexture;
  foliageMap: THREE.CanvasTexture;
  contactAoMap: THREE.CanvasTexture;
  mistMap: THREE.CanvasTexture;
  dispose: () => void;
}

function rng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function configure(
  canvas: HTMLCanvasElement,
  aniso: number,
  isColor: boolean,
  rx = 1,
  ry = 1
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rx, ry);
  tex.anisotropy = aniso;
  return tex;
}

export function createTrackPBRTextures(renderer: THREE.WebGLRenderer): TrackPBRBundle {
  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const all: THREE.Texture[] = [];
  const track = (t: THREE.CanvasTexture) => {
    all.push(t);
    return t;
  };

  // 1. ASPHALT (albedo, roughness with wet puddles, bump with cracks & grain)
  const aSize = 512;
  const aMapC = document.createElement('canvas');
  const aRghC = document.createElement('canvas');
  const aBmpC = document.createElement('canvas');
  aMapC.width = aRghC.width = aBmpC.width = aSize;
  aMapC.height = aRghC.height = aBmpC.height = aSize;
  const am = aMapC.getContext('2d')!;
  const ar = aRghC.getContext('2d')!;
  const ab = aBmpC.getContext('2d')!;
  const r1 = rng(1047);

  am.fillStyle = '#20242d';
  am.fillRect(0, 0, aSize, aSize);
  ar.fillStyle = '#9c9c9c'; // damp base roughness ~0.61
  ar.fillRect(0, 0, aSize, aSize);
  ab.fillStyle = '#808080';
  ab.fillRect(0, 0, aSize, aSize);

  // Aggregate stone speckle
  for (let i = 0; i < 18000; i++) {
    const x = r1() * aSize;
    const y = r1() * aSize;
    const v = 20 + Math.floor(r1() * 34);
    const sz = r1() > 0.85 ? 3 : r1() > 0.5 ? 2 : 1;
    am.fillStyle = `rgb(${v},${v + 3},${v + 8})`;
    am.fillRect(x, y, sz, sz);
    const bv = 82 + Math.floor(r1() * 88);
    ab.fillStyle = `rgb(${bv},${bv},${bv})`;
    ab.fillRect(x, y, sz, sz);
  }

  // Subtle darkened rubber / skid racing lines on left & right lanes
  for (const laneX of [0.27, 0.73]) {
    const gx = laneX * aSize;
    const grad = am.createLinearGradient(gx - 58, 0, gx + 58, 0);
    grad.addColorStop(0, 'rgba(6,7,10,0)');
    grad.addColorStop(0.5, 'rgba(6,7,10,0.42)');
    grad.addColorStop(1, 'rgba(6,7,10,0)');
    am.fillStyle = grad;
    am.fillRect(gx - 58, 0, 116, aSize);
    const rGrad = ar.createLinearGradient(gx - 52, 0, gx + 52, 0);
    rGrad.addColorStop(0, 'rgba(64,64,64,0)');
    rGrad.addColorStop(0.5, 'rgba(64,64,64,0.48)');
    rGrad.addColorStop(1, 'rgba(64,64,64,0)');
    ar.fillStyle = rGrad;
    ar.fillRect(gx - 52, 0, 104, aSize);
  }

  // Organic hairline asphalt cracks
  am.strokeStyle = 'rgba(8,10,14,0.72)';
  ab.strokeStyle = 'rgba(30,30,30,0.85)';
  am.lineWidth = 1.4;
  ab.lineWidth = 1.8;
  for (let c = 0; c < 14; c++) {
    let cx = r1() * aSize;
    let cy = r1() * aSize;
    am.beginPath();
    ab.beginPath();
    am.moveTo(cx, cy);
    ab.moveTo(cx, cy);
    for (let s = 0; s < 10; s++) {
      cx += (r1() - 0.5) * 44;
      cy += (r1() - 0.5) * 44;
      am.lineTo(cx, cy);
      ab.lineTo(cx, cy);
    }
    am.stroke();
    ab.stroke();
  }

  // Organic longitudinal wet patches (multi-blob layered noise, never polka-dot ovals!)
  for (let i = 0; i < 42; i++) {
    const px = r1() * aSize;
    const py = r1() * aSize;
    const rx = 24 + r1() * 52;
    const ry = 55 + r1() * 140;
    const blobs = 2 + Math.floor(r1() * 3);
    for (let b = 0; b < blobs; b++) {
      const bx = px + (r1() - 0.5) * rx * 0.7;
      const by = py + (r1() - 0.5) * ry * 0.45;
      const br = (rx + ry) * 0.36;
      const rg = ar.createRadialGradient(bx, by, br * 0.08, bx, by, br);
      rg.addColorStop(0, 'rgba(34,34,34,0.38)');
      rg.addColorStop(0.55, 'rgba(56,56,56,0.22)');
      rg.addColorStop(1, 'rgba(156,156,156,0)');
      ar.fillStyle = rg;
      ar.save();
      ar.translate(bx, by);
      ar.scale(0.52 + r1() * 0.25, 1.35 + r1() * 0.7);
      ar.beginPath();
      ar.arc(0, 0, br, 0, Math.PI * 2);
      ar.fill();
      ar.restore();

      const ag = am.createRadialGradient(bx, by, br * 0.05, bx, by, br);
      ag.addColorStop(0, 'rgba(8,10,16,0.22)');
      ag.addColorStop(1, 'rgba(8,10,16,0)');
      am.fillStyle = ag;
      am.save();
      am.translate(bx, by);
      am.scale(0.52 + r1() * 0.25, 1.35 + r1() * 0.7);
      am.beginPath();
      am.arc(0, 0, br, 0, Math.PI * 2);
      am.fill();
      am.restore();
    }
  }

  // Crisp worn white shoulder lines + subtle amber center touge line
  am.fillStyle = 'rgba(226,232,240,0.78)';
  am.fillRect(14, 0, 8, aSize);
  am.fillRect(aSize - 22, 0, 8, aSize);
  am.fillStyle = 'rgba(235,175,65,0.62)';
  for (let y = 0; y < aSize; y += 64) {
    am.fillRect(aSize * 0.5 - 3, y + 6, 6, 36);
  }

  const asphaltMap = track(configure(aMapC, aniso, true, 1, 68));
  const asphaltRough = track(configure(aRghC, aniso, false, 1, 68));
  const asphaltBump = track(configure(aBmpC, aniso, false, 1, 68));

  // 2. KERBS (weathered red/white painted rumble strips)
  const kMapC = document.createElement('canvas');
  const kBmpC = document.createElement('canvas');
  kMapC.width = kBmpC.width = 128;
  kMapC.height = kBmpC.height = 256;
  const km = kMapC.getContext('2d')!;
  const kb = kBmpC.getContext('2d')!;
  for (let y = 0; y < 256; y += 64) {
    km.fillStyle = (y / 64) % 2 === 0 ? '#bd2630' : '#d8dee6';
    km.fillRect(0, y, 128, 64);
    kb.fillStyle = (y / 64) % 2 === 0 ? '#b0b0b0' : '#707070';
    kb.fillRect(0, y, 128, 64);
  }
  // Grime edge along track side
  km.fillStyle = 'rgba(12,14,18,0.38)';
  for (let i = 0; i < 650; i++) {
    km.fillRect(r1() * 128, r1() * 256, 3, 2);
  }
  const kerbMap = track(configure(kMapC, aniso, true, 1, 130));
  const kerbBump = track(configure(kBmpC, aniso, false, 1, 130));

  // 3. TUNNEL CONCRETE (segmented weathered panels + lower dark splash band)
  const tMapC = document.createElement('canvas');
  const tBmpC = document.createElement('canvas');
  tMapC.width = tBmpC.width = 256;
  tMapC.height = tBmpC.height = 256;
  const tm = tMapC.getContext('2d')!;
  const tb = tBmpC.getContext('2d')!;
  tm.fillStyle = '#3b4048';
  tm.fillRect(0, 0, 256, 256);
  tb.fillStyle = '#808080';
  tb.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 4000; i++) {
    const v = 42 + Math.floor(r1() * 34);
    tm.fillStyle = `rgb(${v},${v + 2},${v + 5})`;
    tm.fillRect(r1() * 256, r1() * 256, 2, 2);
  }
  // Panel seam lines & grime streaks
  tm.strokeStyle = 'rgba(16,18,22,0.75)';
  tb.strokeStyle = 'rgba(20,20,20,0.9)';
  tm.lineWidth = 3;
  tb.lineWidth = 4;
  for (let p = 0; p < 256; p += 64) {
    tm.beginPath(); tm.moveTo(p, 0); tm.lineTo(p, 256); tm.stroke();
    tb.beginPath(); tb.moveTo(p, 0); tb.lineTo(p, 256); tb.stroke();
    tm.beginPath(); tm.moveTo(0, p); tm.lineTo(256, p); tm.stroke();
  }
  // Dirty oil/water lower band
  const tGrad = tm.createLinearGradient(0, 170, 0, 256);
  tGrad.addColorStop(0, 'rgba(18,20,24,0)');
  tGrad.addColorStop(1, 'rgba(14,16,20,0.68)');
  tm.fillStyle = tGrad;
  tm.fillRect(0, 170, 256, 86);
  const tunnelMap = track(configure(tMapC, aniso, true, 16, 1));
  const tunnelBump = track(configure(tBmpC, aniso, false, 16, 1));

  // 4. GALVANIZED STEEL W-BEAM GUARDRAIL
  const gMapC = document.createElement('canvas');
  const gBmpC = document.createElement('canvas');
  gMapC.width = gBmpC.width = 256;
  gMapC.height = gBmpC.height = 64;
  const gm = gMapC.getContext('2d')!;
  const gb = gBmpC.getContext('2d')!;
  const gg = gm.createLinearGradient(0, 0, 0, 64);
  gg.addColorStop(0, '#9aa5b4');
  gg.addColorStop(0.28, '#4f5866');
  gg.addColorStop(0.5, '#cbd5e1');
  gg.addColorStop(0.72, '#47505e');
  gg.addColorStop(1, '#8c96a4');
  gm.fillStyle = gg;
  gm.fillRect(0, 0, 256, 64);
  const gbg = gb.createLinearGradient(0, 0, 0, 64);
  gbg.addColorStop(0, '#e0e0e0');
  gbg.addColorStop(0.28, '#303030');
  gbg.addColorStop(0.5, '#f0f0f0');
  gbg.addColorStop(0.72, '#303030');
  gbg.addColorStop(1, '#d8d8d8');
  gb.fillStyle = gbg;
  gb.fillRect(0, 0, 256, 64);
  const guardrailMap = track(configure(gMapC, aniso, true, 88, 1));
  const guardrailBump = track(configure(gBmpC, aniso, false, 88, 1));

  // 5. STRATIFIED ROCKY CANYON CLIFF FACE (organic craggy texture, no ruler stripes)
  const rMapC = document.createElement('canvas');
  const rBmpC = document.createElement('canvas');
  rMapC.width = rBmpC.width = 256;
  rMapC.height = rBmpC.height = 256;
  const rm = rMapC.getContext('2d')!;
  const rb = rBmpC.getContext('2d')!;
  rm.fillStyle = '#2b323b';
  rm.fillRect(0, 0, 256, 256);
  rb.fillStyle = '#7c7c7c';
  rb.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 420; i++) {
    const px = r1() * 256;
    const py = r1() * 256;
    const pw = 14 + r1() * 44;
    const ph = 8 + r1() * 28;
    const shade = 30 + Math.floor(r1() * 34);
    rm.fillStyle = `rgb(${shade + Math.floor(r1() * 10)},${shade + 6},${shade + 10})`;
    rm.beginPath();
    rm.ellipse(px, py, pw * 0.5, ph * 0.5, (r1() - 0.5) * 0.9, 0, Math.PI * 2);
    rm.fill();
    const bs = 45 + Math.floor(r1() * 165);
    rb.fillStyle = `rgb(${bs},${bs},${bs})`;
    rb.beginPath();
    rb.ellipse(px, py, pw * 0.5, ph * 0.5, (r1() - 0.5) * 0.9, 0, Math.PI * 2);
    rb.fill();
  }
  for (let i = 0; i < 1100; i++) {
    rm.fillStyle = r1() > 0.52 ? 'rgba(38,68,42,0.34)' : 'rgba(14,18,24,0.32)';
    rm.fillRect(r1() * 256, r1() * 256, 6 + r1() * 14, 4 + r1() * 10);
  }
  // Subtle rock fissures
  rm.strokeStyle = 'rgba(10,12,16,0.5)';
  rb.strokeStyle = 'rgba(20,20,20,0.85)';
  rm.lineWidth = 1.6;
  rb.lineWidth = 2.0;
  for (let c = 0; c < 18; c++) {
    let cx = r1() * 256;
    let cy = r1() * 256;
    rm.beginPath(); rb.beginPath();
    rm.moveTo(cx, cy); rb.moveTo(cx, cy);
    for (let s = 0; s < 6; s++) {
      cx += (r1() - 0.5) * 42;
      cy += (r1() - 0.5) * 42;
      rm.lineTo(cx, cy); rb.lineTo(cx, cy);
    }
    rm.stroke(); rb.stroke();
  }
  const rockMap = track(configure(rMapC, aniso, true, 18, 2));
  const rockBump = track(configure(rBmpC, aniso, false, 18, 2));

  // 6. MULTI-NEEDLE PINE / CYPRESS ALPHA FOLIAGE CARD
  const fC = document.createElement('canvas');
  fC.width = fC.height = 128;
  const fc = fC.getContext('2d')!;
  fc.clearRect(0, 0, 128, 128);
  const rf = rng(8821);
  for (let i = 0; i < 48; i++) {
    const angle = rf() * Math.PI * 2;
    const dist = rf() * 38;
    const x = 64 + Math.cos(angle) * dist;
    const y = 64 + Math.sin(angle) * dist;
    const w = 12 + rf() * 20;
    const h = 5 + rf() * 8;
    fc.save();
    fc.translate(x, y);
    fc.rotate(angle);
    const g = 34 + Math.floor(rf() * 34);
    fc.fillStyle = `rgba(${18 + Math.floor(rf() * 14)}, ${g}, ${20 + Math.floor(rf() * 14)}, 0.92)`;
    fc.beginPath();
    fc.ellipse(0, 0, w, h, 0, 0, Math.PI * 2);
    fc.fill();
    fc.restore();
  }
  const foliageMap = new THREE.CanvasTexture(fC);
  foliageMap.colorSpace = THREE.SRGBColorSpace;
  foliageMap.anisotropy = aniso;
  all.push(foliageMap);

  // 7. GROUNDING CONTACT AO SHADOW DECAL
  const aoC = document.createElement('canvas');
  aoC.width = 128;
  aoC.height = 256;
  const aoc = aoC.getContext('2d')!;
  aoc.clearRect(0, 0, 128, 256);
  const aoGrad = aoc.createRadialGradient(64, 128, 12, 64, 128, 118);
  aoGrad.addColorStop(0, 'rgba(0,0,0,0.88)');
  aoGrad.addColorStop(0.55, 'rgba(0,0,0,0.62)');
  aoGrad.addColorStop(0.84, 'rgba(0,0,0,0.22)');
  aoGrad.addColorStop(1, 'rgba(0,0,0,0)');
  aoc.save();
  aoc.translate(64, 128);
  aoc.scale(0.54, 1.0);
  aoc.translate(-64, -128);
  aoc.fillStyle = aoGrad;
  aoc.fillRect(0, 0, 128, 256);
  aoc.restore();
  const contactAoMap = new THREE.CanvasTexture(aoC);
  contactAoMap.colorSpace = THREE.SRGBColorSpace;
  all.push(contactAoMap);

  // 8. SOFT CANYON MIST SPRITE
  const mC = document.createElement('canvas');
  mC.width = mC.height = 128;
  const mc = mC.getContext('2d')!;
  const mg = mc.createRadialGradient(64, 64, 4, 64, 64, 64);
  mg.addColorStop(0, 'rgba(205,220,242,0.42)');
  mg.addColorStop(0.55, 'rgba(165,185,215,0.16)');
  mg.addColorStop(1, 'rgba(140,160,190,0)');
  mc.fillStyle = mg;
  mc.fillRect(0, 0, 128, 128);
  const mistMap = new THREE.CanvasTexture(mC);
  mistMap.colorSpace = THREE.SRGBColorSpace;
  all.push(mistMap);

  return {
    asphaltMap,
    asphaltRough,
    asphaltBump,
    kerbMap,
    kerbBump,
    tunnelMap,
    tunnelBump,
    guardrailMap,
    guardrailBump,
    rockMap,
    rockBump,
    foliageMap,
    contactAoMap,
    mistMap,
    dispose: () => {
      for (const t of all) t.dispose();
    },
  };
}
