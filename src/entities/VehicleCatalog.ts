import * as THREE from 'three';

export type VehicleId =
  | 'taxi'
  | 'audi_rs6'
  | 'porsche_911'
  | 'ferrari_488'
  | 'bugatti_chiron';

export interface VehicleSpec {
  id: VehicleId;
  name: string;
  shortName: string;
  drivetrain: 'RWD' | 'QUATTRO AWD' | 'AWD';
  tagline: string;
  accentHex: string;
  stats: { speed: number; accel: number; drift: number };
  maxForward: number;
  boostMaxForward: number;
  accel: number;
  boostAccel: number;
  brakeForce: number;
  steerRate: number;
  highSpeedSteerDamp: number;
  grip: number;
  driftGrip: number;
  driftAssist: number;
  bodyRollScale: number;
  enginePitchScale: number;
  maxDisplayKmh: number;
  headlightX: number;
  headlightY: number;
  headlightZ: number;
  taillightX: number;
  taillightY: number;
  taillightZ: number;
  exhaustX: number;
  exhaustY: number;
  exhaustZ: number;
  rearWheelZ: number;
  wheelHalfWidth: number;
}

export const VEHICLE_LIST: VehicleSpec[] = [
  {
    id: 'taxi',
    name: 'Yellow Cab',
    shortName: 'YELLOW CAB',
    drivetrain: 'RWD',
    tagline: 'Rain-soaked classic · Five stars or die',
    accentHex: '#f5b942',
    stats: { speed: 58, accel: 56, drift: 76 },
    maxForward: 35,
    boostMaxForward: 47,
    accel: 18,
    boostAccel: 42,
    brakeForce: 32,
    steerRate: 2.35,
    highSpeedSteerDamp: 0.013,
    grip: 8.0,
    driftGrip: 2.3,
    driftAssist: 5.5,
    bodyRollScale: 1.0,
    enginePitchScale: 0.92,
    maxDisplayKmh: 175,
    headlightX: 0.66,
    headlightY: 0.86,
    headlightZ: 2.22,
    taillightX: 0.68,
    taillightY: 0.78,
    taillightZ: -2.18,
    exhaustX: 0.52,
    exhaustY: 0.34,
    exhaustZ: -2.35,
    rearWheelZ: -1.42,
    wheelHalfWidth: 0.95,
  },
  {
    id: 'audi_rs6',
    name: 'Audi RS6 Avant',
    shortName: 'AUDI RS6',
    drivetrain: 'QUATTRO AWD',
    tagline: 'Nardo Grey twin-turbo V8 wagon · Unstoppable grip',
    accentHex: '#c8d4e3',
    stats: { speed: 82, accel: 82, drift: 84 },
    maxForward: 48,
    boostMaxForward: 62,
    accel: 26,
    boostAccel: 54,
    brakeForce: 40,
    steerRate: 2.55,
    highSpeedSteerDamp: 0.011,
    grip: 9.8,
    driftGrip: 2.8,
    driftAssist: 4.8,
    bodyRollScale: 0.68,
    enginePitchScale: 1.05,
    maxDisplayKmh: 230,
    headlightX: 0.74,
    headlightY: 0.68,
    headlightZ: 2.32,
    taillightX: 0.72,
    taillightY: 0.82,
    taillightZ: -2.34,
    exhaustX: 0.58,
    exhaustY: 0.3,
    exhaustZ: -2.4,
    rearWheelZ: -1.46,
    wheelHalfWidth: 0.96,
  },
  {
    id: 'porsche_911',
    name: 'Porsche 911 GT3',
    shortName: 'PORSCHE 911',
    drivetrain: 'RWD',
    tagline: 'Guards Red flat-six scalpel · Razor cornering',
    accentHex: '#ff3b4f',
    stats: { speed: 86, accel: 88, drift: 88 },
    maxForward: 50,
    boostMaxForward: 64,
    accel: 27,
    boostAccel: 56,
    brakeForce: 42,
    steerRate: 2.68,
    highSpeedSteerDamp: 0.0105,
    grip: 9.4,
    driftGrip: 2.5,
    driftAssist: 5.4,
    bodyRollScale: 0.58,
    enginePitchScale: 1.24,
    maxDisplayKmh: 240,
    headlightX: 0.72,
    headlightY: 0.66,
    headlightZ: 2.18,
    taillightX: 0.7,
    taillightY: 0.74,
    taillightZ: -2.24,
    exhaustX: 0.22,
    exhaustY: 0.3,
    exhaustZ: -2.28,
    rearWheelZ: -1.36,
    wheelHalfWidth: 0.96,
  },
  {
    id: 'ferrari_488',
    name: 'Ferrari 488 Pista',
    shortName: 'FERRARI 488',
    drivetrain: 'RWD',
    tagline: 'Rosso Corsa mid-engine V8 · Pure drift theater',
    accentHex: '#ff2b2b',
    stats: { speed: 91, accel: 92, drift: 96 },
    maxForward: 52,
    boostMaxForward: 67,
    accel: 29,
    boostAccel: 60,
    brakeForce: 43,
    steerRate: 2.72,
    highSpeedSteerDamp: 0.0108,
    grip: 8.8,
    driftGrip: 2.2,
    driftAssist: 6.2,
    bodyRollScale: 0.52,
    enginePitchScale: 1.32,
    maxDisplayKmh: 250,
    headlightX: 0.76,
    headlightY: 0.62,
    headlightZ: 2.22,
    taillightX: 0.68,
    taillightY: 0.74,
    taillightZ: -2.24,
    exhaustX: 0.36,
    exhaustY: 0.34,
    exhaustZ: -2.3,
    rearWheelZ: -1.38,
    wheelHalfWidth: 0.98,
  },
  {
    id: 'bugatti_chiron',
    name: 'Bugatti Chiron',
    shortName: 'BUGATTI',
    drivetrain: 'AWD',
    tagline: 'French Racing Blue W16 · Brutal hypercar velocity',
    accentHex: '#2e90ff',
    stats: { speed: 100, accel: 99, drift: 80 },
    maxForward: 58,
    boostMaxForward: 75,
    accel: 34,
    boostAccel: 68,
    brakeForce: 46,
    steerRate: 2.48,
    highSpeedSteerDamp: 0.01,
    grip: 9.6,
    driftGrip: 2.7,
    driftAssist: 5.0,
    bodyRollScale: 0.48,
    enginePitchScale: 0.86,
    maxDisplayKmh: 280,
    headlightX: 0.74,
    headlightY: 0.62,
    headlightZ: 2.24,
    taillightX: 0.72,
    taillightY: 0.72,
    taillightZ: -2.28,
    exhaustX: 0.26,
    exhaustY: 0.32,
    exhaustZ: -2.34,
    rearWheelZ: -1.42,
    wheelHalfWidth: 1.0,
  },
];

export function getVehicleSpec(id: VehicleId): VehicleSpec {
  return VEHICLE_LIST.find((v) => v.id === id) ?? VEHICLE_LIST[0];
}

export interface BuiltCarVisual {
  group: THREE.Group;
  frontLeftPivot: THREE.Group;
  frontRightPivot: THREE.Group;
  wheelSpinMeshes: THREE.Object3D[];
  brakeMat: THREE.MeshStandardMaterial;
}

function buildSportWheel(
  radius: number,
  width: number,
  caliperColor: number,
  tireMat: THREE.MeshStandardMaterial,
  rimMat: THREE.MeshStandardMaterial
): { pivot: THREE.Group; spin: THREE.Group } {
  const pivot = new THREE.Group();
  const spin = new THREE.Group();

  const tire = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, width, 20),
    tireMat
  );
  tire.rotation.z = Math.PI / 2;
  tire.castShadow = true;
  spin.add(tire);

  const rim = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.72, radius * 0.72, width + 0.02, 16),
    new THREE.MeshStandardMaterial({ color: 0x161922, roughness: 0.4, metalness: 0.8 })
  );
  rim.rotation.z = Math.PI / 2;
  spin.add(rim);

  // 5 twin-spoke star alloy design
  const spokeGeo = new THREE.BoxGeometry(width + 0.04, radius * 1.32, 0.055);
  for (let i = 0; i < 5; i++) {
    const spoke = new THREE.Mesh(spokeGeo, rimMat);
    spoke.rotation.x = (i / 5) * Math.PI;
    spin.add(spoke);
  }

  const cap = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.19, radius * 0.19, width + 0.055, 12),
    rimMat
  );
  cap.rotation.z = Math.PI / 2;
  spin.add(cap);

  pivot.add(spin);

  // Non-spinning brake caliper peeking behind the spokes
  const caliper = new THREE.Mesh(
    new THREE.BoxGeometry(width * 0.7, radius * 0.42, radius * 0.34),
    new THREE.MeshStandardMaterial({
      color: caliperColor,
      roughness: 0.28,
      metalness: 0.45,
    })
  );
  caliper.position.set(0, radius * 0.08, -radius * 0.42);
  pivot.add(caliper);

  return { pivot, spin };
}

function addWheelSet(
  parent: THREE.Group,
  halfX: number,
  frontZ: number,
  rearZ: number,
  radius: number,
  width: number,
  caliperColor: number,
  rimColor = 0xcad3e0
): {
  frontLeftPivot: THREE.Group;
  frontRightPivot: THREE.Group;
  wheelSpinMeshes: THREE.Object3D[];
} {
  const tireMat = new THREE.MeshStandardMaterial({
    color: 0x111318,
    roughness: 0.86,
    metalness: 0.08,
  });
  const rimMat = new THREE.MeshStandardMaterial({
    color: rimColor,
    roughness: 0.2,
    metalness: 0.92,
  });

  const fl = buildSportWheel(radius, width, caliperColor, tireMat, rimMat);
  fl.pivot.position.set(halfX, radius, frontZ);
  parent.add(fl.pivot);

  const fr = buildSportWheel(radius, width, caliperColor, tireMat, rimMat);
  fr.pivot.position.set(-halfX, radius, frontZ);
  parent.add(fr.pivot);

  const rl = buildSportWheel(radius, width + 0.04, caliperColor, tireMat, rimMat);
  rl.pivot.position.set(halfX, radius, rearZ);
  parent.add(rl.pivot);

  const rr = buildSportWheel(radius, width + 0.04, caliperColor, tireMat, rimMat);
  rr.pivot.position.set(-halfX, radius, rearZ);
  parent.add(rr.pivot);

  return {
    frontLeftPivot: fl.pivot,
    frontRightPivot: fr.pivot,
    wheelSpinMeshes: [fl.spin, fr.spin, rl.spin, rr.spin],
  };
}

function makePaint(color: number, roughness = 0.22, metalness = 0.55): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color,
    roughness,
    metalness,
    clearcoat: 1.0,
    clearcoatRoughness: 0.12,
    envMapIntensity: 1.25,
  });
}

function makeTrim(color = 0x111319): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: 0.26,
    metalness: 0.65,
  });
}

function makeGlass(): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color: 0x0b1220,
    roughness: 0.08,
    metalness: 0.85,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
  });
}

function makeChrome(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.15,
    metalness: 0.96,
  });
}

function makeDRL(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: new THREE.Color(0xeaf5ff),
    emissiveIntensity: 3.1,
    roughness: 0.1,
  });
}

function makeBrakeMat(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: 0xff2233,
    emissive: new THREE.Color(0xff1826),
    emissiveIntensity: 2.3,
    roughness: 0.16,
  });
}

function addBox(
  parent: THREE.Group,
  w: number,
  h: number,
  d: number,
  x: number,
  y: number,
  z: number,
  mat: THREE.Material,
  rx = 0,
  ry = 0,
  rz = 0
): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  if (rx) m.rotation.x = rx;
  if (ry) m.rotation.y = ry;
  if (rz) m.rotation.z = rz;
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

function buildAudiRS6(): BuiltCarVisual {
  const group = new THREE.Group();
  const nardo = makePaint(0x828b96, 0.2, 0.42);
  const blackOptic = makeTrim(0x0d1016);
  const silver = makeChrome();
  const glass = makeGlass();
  const drl = makeDRL();
  const brakeMat = makeBrakeMat();

  // Wide lowRS6 underbody & splitter/diffuser
  addBox(group, 2.02, 0.18, 4.62, 0, 0.28, 0, blackOptic);
  addBox(group, 1.98, 0.08, 0.34, 0, 0.22, 2.24, blackOptic); // Front splitter
  addBox(group, 1.92, 0.24, 0.3, 0, 0.3, -2.26, blackOptic); // Rear diffuser

  // Main widebody Avant lower shell
  addBox(group, 1.98, 0.56, 4.58, 0, 0.62, 0, nardo);
  // Wide flared RS6 fenders
  for (const sx of [-1, 1]) {
    addBox(group, 0.16, 0.42, 1.18, sx * 1.01, 0.56, 1.44, nardo);
    addBox(group, 0.18, 0.44, 1.24, sx * 1.02, 0.58, -1.46, nardo);
    // Side skirt blades
    addBox(group, 0.1, 0.1, 1.85, sx * 1.03, 0.26, -0.02, blackOptic);
  }

  // Sculpted hood sloping gently forward
  addBox(group, 1.84, 0.16, 1.62, 0, 0.94, 1.42, nardo, 0.06);
  // Sharp hood creases
  for (const sx of [-0.42, 0.42]) {
    addBox(group, 0.06, 0.04, 1.45, sx, 1.02, 1.4, nardo, 0.06);
  }

  // Signature extended Avant sport-wagon cabin & roofline
  addBox(group, 1.68, 0.52, 2.72, 0, 1.16, -0.58, nardo);
  addBox(group, 1.6, 0.08, 2.66, 0, 1.42, -0.62, nardo);

  // Tinted greenhouse glass wrap (windshield, side wagon windows, rear hatch glass)
  addBox(group, 1.56, 0.48, 0.08, 0, 1.15, 0.78, glass, -0.58);
  addBox(group, 1.52, 0.4, 0.08, 0, 1.15, -1.96, glass, 0.46);
  for (const sx of [-1, 1]) {
    addBox(group, 0.05, 0.34, 2.26, sx * 0.85, 1.17, -0.62, glass);
    // Side pillars in black optics
    addBox(group, 0.07, 0.38, 0.09, sx * 0.86, 1.17, -0.25, blackOptic);
    addBox(group, 0.07, 0.38, 0.11, sx * 0.86, 1.17, -1.18, blackOptic);
    // Wing mirrors
    addBox(group, 0.24, 0.11, 0.16, sx * 1.04, 0.98, 0.62, blackOptic);
    // Silver roof rails (classic Audi Avant touch!)
    addBox(group, 0.045, 0.045, 2.15, sx * 0.66, 1.48, -0.78, silver);
  }

  // Sporty RS roof spoiler at rear hatch top
  addBox(group, 1.54, 0.08, 0.36, 0, 1.43, -2.04, blackOptic, -0.08);

  // Black hexagonal Singleframe front grille
  addBox(group, 1.18, 0.46, 0.12, 0, 0.52, 2.28, blackOptic);
  // Lower sideRS intake vents
  for (const sx of [-1, 1]) {
    addBox(group, 0.36, 0.28, 0.12, sx * 0.76, 0.45, 2.26, blackOptic);
    addBox(group, 0.32, 0.035, 0.06, sx * 0.76, 0.45, 2.31, silver);
  }

  // 4 interlocking silver Audi rings centered on the grille
  const ringGeo = new THREE.TorusGeometry(0.058, 0.011, 8, 18);
  for (let i = 0; i < 4; i++) {
    const ring = new THREE.Mesh(ringGeo, silver);
    ring.position.set((i - 1.5) * 0.086, 0.58, 2.355);
    group.add(ring);
  }

  // Sharp angular white Matrix LED headlights + DRL strips
  for (const sx of [-1, 1]) {
    addBox(group, 0.42, 0.1, 0.08, sx * 0.74, 0.72, 2.28, blackOptic);
    addBox(group, 0.36, 0.038, 0.05, sx * 0.74, 0.69, 2.32, drl);
    for (let j = 0; j < 3; j++) {
      addBox(group, 0.06, 0.038, 0.05, sx * (0.62 + j * 0.1), 0.74, 2.32, drl);
    }
  }

  // Full-width crimson OLED rear light strip + vertical signature segments
  addBox(group, 1.82, 0.065, 0.06, 0, 0.82, -2.31, brakeMat);
  for (const sx of [-1, 1]) {
    addBox(group, 0.26, 0.12, 0.07, sx * 0.72, 0.83, -2.31, brakeMat);
  }

  // Twin large oval chrome RS exhaust tips
  const tipGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.22, 14);
  for (const sx of [-1, 1]) {
    const tip = new THREE.Mesh(tipGeo, silver);
    tip.rotation.x = Math.PI / 2;
    tip.scale.set(1.38, 1.0, 0.82);
    tip.position.set(sx * 0.58, 0.29, -2.35);
    group.add(tip);
    const hole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.088, 0.088, 0.24, 12),
      blackOptic
    );
    hole.rotation.x = Math.PI / 2;
    hole.scale.set(1.32, 1.0, 0.78);
    hole.position.set(sx * 0.58, 0.29, -2.36);
    group.add(hole);
  }

  // Red brake calipers behind dark-silver 5-spoke alloys
  const wheels = addWheelSet(group, 0.96, 1.44, -1.46, 0.39, 0.3, 0xd91c24, 0xd5dce6);

  return { group, ...wheels, brakeMat };
}

function buildPorsche911GT3(): BuiltCarVisual {
  const group = new THREE.Group();
  const guardsRed = makePaint(0xd91c24, 0.2, 0.48);
  const carbon = makeTrim(0x111319);
  const glass = makeGlass();
  const drl = makeDRL();
  const brakeMat = makeBrakeMat();
  const chrome = makeChrome();

  // Low sculpted splitter & body
  addBox(group, 1.98, 0.14, 4.46, 0, 0.24, 0, carbon);
  addBox(group, 1.94, 0.44, 4.42, 0, 0.52, -0.02, guardsRed);

  // Sloped front nose + wide rear haunches
  addBox(group, 1.72, 0.22, 1.5, 0, 0.7, 1.38, guardsRed, 0.16);
  for (const sx of [-1, 1]) {
    addBox(group, 0.24, 0.42, 1.15, sx * 0.92, 0.58, 1.36, guardsRed);
    addBox(group, 0.3, 0.48, 1.36, sx * 0.92, 0.62, -1.32, guardsRed);
  }

  // Iconic curved 911 fastback cabin
  addBox(group, 1.56, 0.46, 1.88, 0, 1.0, -0.18, guardsRed);
  addBox(group, 1.48, 0.12, 1.38, 0, 1.24, -0.1, guardsRed);
  addBox(group, 1.48, 0.38, 0.08, 0, 0.98, 0.78, glass, -0.68);
  addBox(group, 1.44, 0.1, 1.18, 0, 0.98, -1.24, glass, 0.36);
  for (const sx of [-1, 1]) {
    addBox(group, 0.05, 0.3, 1.48, sx * 0.79, 1.01, -0.14, glass);
    addBox(group, 0.22, 0.1, 0.14, sx * 0.95, 0.88, 0.55, guardsRed);
  }

  // Signature black swan-neck GT3 rear wing
  for (const sx of [-0.36, 0.36]) {
    addBox(group, 0.06, 0.42, 0.22, sx, 0.96, -1.86, carbon, -0.2);
  }
  addBox(group, 1.92, 0.06, 0.36, 0, 1.16, -2.02, carbon, -0.12);
  for (const sx of [-0.96, 0.96]) {
    addBox(group, 0.04, 0.24, 0.42, sx, 1.14, -2.02, carbon);
  }

  // Front air dam + round quad-dot LED headlights
  addBox(group, 1.52, 0.22, 0.1, 0, 0.34, 2.18, carbon);
  for (const sx of [-1, 1]) {
    const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.16, 16), drl);
    pod.rotation.x = Math.PI / 2 - 0.36;
    pod.position.set(sx * 0.72, 0.72, 2.02);
    group.add(pod);
  }

  // Full-width Porsche rear crimson lightbar
  addBox(group, 1.76, 0.065, 0.06, 0, 0.74, -2.23, brakeMat);
  // Twin center exhaust tips
  for (const sx of [-0.14, 0.14]) {
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.18, 12), chrome);
    tip.rotation.x = Math.PI / 2;
    tip.position.set(sx, 0.3, -2.26);
    group.add(tip);
  }

  const wheels = addWheelSet(group, 0.95, 1.38, -1.36, 0.38, 0.3, 0xf5c400, 0x262b36);
  return { group, ...wheels, brakeMat };
}

function buildFerrari488(): BuiltCarVisual {
  const group = new THREE.Group();
  const rosso = makePaint(0xe01616, 0.18, 0.45);
  const white = makePaint(0xf4f6f9, 0.2, 0.2);
  const navy = makePaint(0x10214a, 0.22, 0.4);
  const carbon = makeTrim(0x101318);
  const glass = makeGlass();
  const drl = makeDRL();
  const brakeMat = makeBrakeMat();
  const chrome = makeChrome();

  // Ultra-low wedge chassis
  addBox(group, 2.04, 0.12, 4.5, 0, 0.22, 0, carbon);
  addBox(group, 2.0, 0.38, 4.44, 0, 0.46, -0.02, rosso);
  addBox(group, 1.88, 0.18, 1.48, 0, 0.61, 1.44, rosso, 0.14);

  // Iconic Pista racing stripe down center
  addBox(group, 0.26, 0.015, 4.42, 0, 0.67, 0.0, white);
  addBox(group, 0.1, 0.018, 4.42, 0, 0.67, 0.0, navy);

  // Low teardrop cockpit + clear rear glass louver showing red V8 intake plenum
  addBox(group, 1.56, 0.38, 1.46, 0, 0.9, 0.08, rosso);
  addBox(group, 0.26, 0.02, 1.44, 0, 1.1, 0.08, white);
  addBox(group, 1.5, 0.36, 0.08, 0, 0.88, 0.88, glass, -0.82);

  // Rear engine deck + visible red V8 manifold under tinted cover
  addBox(group, 0.72, 0.14, 1.0, 0, 0.74, -1.24, makePaint(0xb80e0e, 0.3, 0.6));
  addBox(group, 1.18, 0.06, 1.16, 0, 0.84, -1.24, glass, 0.1);
  // Sculpted side air intakes behind doors
  for (const sx of [-1, 1]) {
    addBox(group, 0.2, 0.3, 0.88, sx * 0.95, 0.62, -0.92, carbon);
    addBox(group, 0.24, 0.12, 0.6, sx * 0.94, 0.68, -0.95, rosso);
    addBox(group, 0.05, 0.26, 1.24, sx * 0.79, 0.92, 0.1, glass);
  }
  // Integrated rear ducktail lip
  addBox(group, 1.92, 0.12, 0.24, 0, 0.76, -2.18, rosso, -0.18);

  // Swept-back Ferrari LED blade headlights
  for (const sx of [-1, 1]) {
    addBox(group, 0.14, 0.06, 0.56, sx * 0.78, 0.62, 1.96, drl, 0.2, sx * -0.12);
    // Twin round crimson Ferrari taillights
    const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.08, 16), brakeMat);
    tail.rotation.x = Math.PI / 2;
    tail.position.set(sx * 0.68, 0.72, -2.23);
    group.add(tail);
    // Twin exhaust tips
    const ex = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.18, 12), chrome);
    ex.rotation.x = Math.PI / 2;
    ex.position.set(sx * 0.36, 0.32, -2.28);
    group.add(ex);
  }
  // Rear carbon diffuser
  addBox(group, 1.72, 0.18, 0.22, 0, 0.26, -2.2, carbon);

  const wheels = addWheelSet(group, 0.97, 1.4, -1.38, 0.37, 0.3, 0xe8b931, 0xcbd5e1);
  return { group, ...wheels, brakeMat };
}

function buildBugattiChiron(): BuiltCarVisual {
  const group = new THREE.Group();
  const frenchBlue = makePaint(0x0e62d8, 0.18, 0.65);
  const carbonBlack = makePaint(0x13161f, 0.18, 0.72);
  const silver = makeChrome();
  const glass = makeGlass();
  const drl = makeDRL();
  const brakeMat = makeBrakeMat();

  // Wide low hypercar footprint
  addBox(group, 2.1, 0.14, 4.58, 0, 0.24, 0, carbonBlack);
  // Two-tone split: French Racing Blue front, Carbon Black rear
  addBox(group, 2.08, 0.44, 2.38, 0, 0.52, 1.08, frenchBlue);
  addBox(group, 2.12, 0.48, 2.3, 0, 0.54, -1.16, carbonBlack);

  // Curved teardrop canopy
  addBox(group, 1.62, 0.4, 1.72, 0, 0.92, 0.02, frenchBlue);
  addBox(group, 1.56, 0.36, 0.08, 0, 0.91, 0.92, glass, -0.78);
  addBox(group, 1.5, 0.1, 1.15, 0, 0.88, -1.12, carbonBlack, 0.24);

  // Signature silver Bugatti C-line side blade sweeping around cabin
  for (const sx of [-1, 1]) {
    const cArc = new THREE.Mesh(
      new THREE.TorusGeometry(0.46, 0.036, 8, 20, Math.PI * 1.12),
      silver
    );
    cArc.rotation.y = Math.PI / 2;
    cArc.rotation.z = -Math.PI * 0.56;
    cArc.position.set(sx * 1.06, 0.68, -0.05);
    group.add(cArc);
    addBox(group, 0.05, 0.28, 1.32, sx * 0.83, 0.93, 0.02, glass);
  }

  // Iconic Bugatti horseshoe front grille
  const horseshoe = new THREE.Mesh(
    new THREE.TorusGeometry(0.28, 0.04, 8, 20, Math.PI * 1.35),
    silver
  );
  horseshoe.rotation.z = Math.PI * 0.82;
  horseshoe.position.set(0, 0.42, 2.28);
  group.add(horseshoe);
  addBox(group, 0.52, 0.4, 0.06, 0, 0.41, 2.24, carbonBlack);

  // Quad-dot LED hypercar headlights
  for (const sx of [-1, 1]) {
    for (let j = 0; j < 4; j++) {
      addBox(group, 0.055, 0.055, 0.06, sx * (0.58 + j * 0.085), 0.64, 2.25, drl);
    }
  }

  // Razor-thin full-width crimson LED taillight strip
  addBox(group, 1.94, 0.045, 0.06, 0, 0.72, -2.31, brakeMat);
  // Raised Bugatti active rear wing
  for (const sx of [-0.52, 0.52]) {
    addBox(group, 0.06, 0.24, 0.2, sx, 0.88, -2.02, carbonBlack);
  }
  addBox(group, 1.88, 0.055, 0.36, 0, 1.02, -2.08, carbonBlack, -0.1);

  // Quad central titanium exhaust tips
  for (const sx of [-0.26, -0.09, 0.09, 0.26]) {
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.16, 10), silver);
    tip.rotation.x = Math.PI / 2;
    tip.position.set(sx, 0.32, -2.34);
    group.add(tip);
  }

  const wheels = addWheelSet(group, 1.0, 1.42, -1.42, 0.39, 0.32, 0x2e90ff, 0xe2e8f0);
  return { group, ...wheels, brakeMat };
}

export function buildCustomCarVisual(id: Exclude<VehicleId, 'taxi'>): BuiltCarVisual {
  switch (id) {
    case 'audi_rs6':
      return buildAudiRS6();
    case 'porsche_911':
      return buildPorsche911GT3();
    case 'ferrari_488':
      return buildFerrari488();
    case 'bugatti_chiron':
      return buildBugattiChiron();
  }
}
