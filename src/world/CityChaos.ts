import * as THREE from 'three';
import type { GameStateManager } from '../core/GameState';
import type { AudioEngine } from '../core/AudioEngine';
import type { CameraRig } from '../core/CameraRig';
import type { ParticleSystem } from './ParticleSystem';
import type { Taxi } from '../entities/Taxi';
import type { HUD } from '../ui/HUD';

interface BreakableProp {
  mesh: THREE.Mesh;
  homeX: number;
  homeY: number;
  homeZ: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  rx: number;
  rz: number;
  smashed: boolean;
  radius: number;
  respawnTimer: number;
}

interface TrafficCar {
  group: THREE.Group;
  brakeMat: THREE.MeshStandardMaterial;
  axis: 'X' | 'Z';
  dir: 1 | -1;
  laneCoord: number;
  pos: number;
  baseSpeed: number;
  speed: number;
  x: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  spinY: number;
  wrecked: boolean;
  exploded: boolean;
  nearMissCooldown: number;
  hornCooldown: number;
  respawnTimer: number;
}

export type PowerupKind = 'REPAIR' | 'AMMO' | 'OVERDRIVE';

interface PowerupPickup {
  mesh: THREE.Mesh;
  kind: PowerupKind;
  x: number;
  z: number;
  age: number;
  collected: boolean;
}

export class CityChaos {
  readonly group = new THREE.Group();
  private readonly propsGroup = new THREE.Group();
  private readonly trafficGroup = new THREE.Group();
  private readonly pickupGroup = new THREE.Group();

  // Diegetic floating 3D navigation chevron hovering ahead/above the taxi
  private readonly navChevron = new THREE.Group();
  private readonly navMat: THREE.MeshBasicMaterial;

  private readonly props: BreakableProp[] = [];
  private readonly traffic: TrafficCar[] = [];
  private readonly pickups: PowerupPickup[] = [];
  private maxActiveTraffic = 24;

  private readonly gameState: GameStateManager;
  private readonly audio: AudioEngine;
  private readonly cameraRig: CameraRig;
  private readonly particles: ParticleSystem;
  private readonly hud: HUD;

  private readonly repairGeo = new THREE.OctahedronGeometry(0.45, 0);
  private readonly repairMat = new THREE.MeshStandardMaterial({
    color: 0x38ff8c,
    emissive: new THREE.Color(0x16d96a),
    emissiveIntensity: 1.8,
  });
  private readonly ammoMat = new THREE.MeshStandardMaterial({
    color: 0xffd24a,
    emissive: new THREE.Color(0xff9f1a),
    emissiveIntensity: 1.8,
  });
  private readonly overMat = new THREE.MeshStandardMaterial({
    color: 0x35e6ff,
    emissive: new THREE.Color(0x00c8ff),
    emissiveIntensity: 2.0,
  });

  constructor(
    gameState: GameStateManager,
    audio: AudioEngine,
    cameraRig: CameraRig,
    particles: ParticleSystem,
    hud: HUD
  ) {
    this.gameState = gameState;
    this.audio = audio;
    this.cameraRig = cameraRig;
    this.particles = particles;
    this.hud = hud;

    this.group.add(this.propsGroup, this.trafficGroup, this.pickupGroup);

    // Diegetic 3D Navigation Chevron pointing toward the active objective
    this.navMat = new THREE.MeshBasicMaterial({
      color: 0x4de3ff,
      transparent: true,
      opacity: 0.9,
    });
    const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.85), this.navMat);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.72, 4), this.navMat);
    tip.rotation.x = Math.PI / 2;
    tip.position.z = 0.65;
    this.navChevron.add(shaft, tip);
    this.navChevron.visible = false;
    this.group.add(this.navChevron);

    this.populateBreakableProps();
    this.populateTrafficCars();
  }

  private populateBreakableProps(): void {
    const coneGeo = new THREE.ConeGeometry(0.28, 0.72, 8);
    const coneMat = new THREE.MeshStandardMaterial({
      color: 0xff6b22,
      emissive: new THREE.Color(0x4a1a00),
      emissiveIntensity: 0.4,
      roughness: 0.45,
    });
    const canGeo = new THREE.CylinderGeometry(0.32, 0.28, 0.88, 8);
    const canMat = new THREE.MeshStandardMaterial({
      color: 0x4a5562,
      roughness: 0.42,
      metalness: 0.72,
    });
    const crateGeo = new THREE.BoxGeometry(0.76, 0.72, 0.76);
    const crateMat = new THREE.MeshStandardMaterial({
      color: 0x734f30,
      roughness: 0.8,
    });
    const signGeo = new THREE.BoxGeometry(0.6, 1.15, 0.36);
    const signMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: new THREE.Color(0x0ea5c6),
      emissiveIntensity: 1.2,
      roughness: 0.25,
    });

    const addProp = (
      x: number,
      z: number,
      kind: 'cone' | 'can' | 'crate' | 'sign'
    ) => {
      const geo = kind === 'cone' ? coneGeo : kind === 'can' ? canGeo : kind === 'crate' ? crateGeo : signGeo;
      const mat = kind === 'cone' ? coneMat : kind === 'can' ? canMat : kind === 'crate' ? crateMat : signMat;
      const y = kind === 'cone' ? 0.36 : kind === 'can' ? 0.44 : kind === 'crate' ? 0.36 : 0.58;
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      this.propsGroup.add(mesh);

      this.props.push({
        mesh,
        homeX: x,
        homeY: y,
        homeZ: z,
        x,
        y,
        z,
        vx: 0,
        vy: 0,
        vz: 0,
        rx: 0,
        rz: 0,
        smashed: false,
        radius: 0.55,
        respawnTimer: 0,
      });
    };

    // Place juicy clusters along central curbs & corners (never blocking spawn (0,0)!)
    const spots: Array<[number, number, 'cone' | 'can' | 'crate' | 'sign']> = [
      [-6.8, 12, 'cone'], [-6.8, 14, 'cone'], [-6.8, 16, 'cone'],
      [6.8, 12, 'cone'], [6.8, 14, 'cone'], [7.4, 17, 'can'],
      [-7.4, -10, 'can'], [-7.4, -12, 'crate'], [7.4, -10, 'sign'],
      [12, 6.8, 'cone'], [14, 6.8, 'cone'], [17, 7.3, 'crate'],
      [-12, -6.8, 'cone'], [-14, -6.8, 'can'], [-17, -7.3, 'sign'],
      [7.4, 32, 'can'], [-7.4, 34, 'crate'], [7.4, 36, 'cone'],
      [34, 7.2, 'sign'], [36, 7.2, 'cone'], [-34, -7.2, 'crate'],
      [40.6, 14, 'cone'], [40.6, 16, 'can'], [-40.6, -14, 'cone'],
      [14, 40.6, 'can'], [16, 40.6, 'sign'], [-14, -40.6, 'crate'],
      [55.2, 16, 'cone'], [55.2, 18, 'crate'], [-55.2, -16, 'can'],
      [16, -40.6, 'cone'], [18, -40.6, 'sign'], [-16, 40.6, 'crate'],
      [6.8, -36, 'cone'], [-6.8, -38, 'can'], [7.2, -40, 'crate'],
      [38, -7.2, 'cone'], [40, -7.2, 'can'], [-38, 7.2, 'sign'],
      [-40, 7.2, 'crate'], [54, -7.2, 'cone'], [56, -7.2, 'can'],
      [-54, 7.2, 'cone'], [-56, 7.2, 'crate'], [40.6, -16, 'sign'],
      [-40.6, 16, 'can'], [7.2, 56, 'cone'], [-7.2, 56, 'crate'],
      [7.2, -56, 'sign'], [-7.2, -56, 'cone'],
    ];

    for (const [x, z, k] of spots) {
      addProp(x, z, k);
    }
  }

  private populateTrafficCars(): void {
    const colors = [
      0x8b2635, 0x2a5470, 0x3b6e52, 0x6b5b3e, 0x4c3f6e, 0x7c3f26,
      0x1e293b, 0x991b1b, 0x0f766e, 0x374151, 0xb45309, 0x1d4ed8,
      0x6d28d9, 0xbe123c, 0x475569, 0xcbd5e1,
    ];
    const wheelGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.25, 10);
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x15171c, roughness: 0.85 });
    const headMat = new THREE.MeshBasicMaterial({ color: 0xfff0c2 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x0c1424, roughness: 0.14, metalness: 0.82 });

    type CarStyle = 'sedan' | 'coupe' | 'suv' | 'van' | 'exotic';
    const styles: CarStyle[] = ['sedan', 'coupe', 'suv', 'van', 'exotic'];

    // 24 varied NPC traffic vehicles distributed across all 5 vertical & 5 horizontal avenues
    const defs: Array<{ axis: 'X' | 'Z'; dir: 1 | -1; lane: number; pos: number; speed: number; style: CarStyle }> = [
      // Central Avenue Z (0)
      { axis: 'Z', dir: 1, lane: -3.6, pos: -58, speed: 12.8, style: 'coupe' },
      { axis: 'Z', dir: 1, lane: -3.6, pos: 34, speed: 12.0, style: 'sedan' },
      { axis: 'Z', dir: -1, lane: 3.6, pos: 66, speed: 11.6, style: 'suv' },
      { axis: 'Z', dir: -1, lane: 3.6, pos: -32, speed: 12.4, style: 'exotic' },
      // Central Street X (0)
      { axis: 'X', dir: 1, lane: 3.6, pos: -64, speed: 12.2, style: 'suv' },
      { axis: 'X', dir: 1, lane: 3.6, pos: 28, speed: 11.5, style: 'van' },
      { axis: 'X', dir: -1, lane: -3.6, pos: 68, speed: 13.0, style: 'coupe' },
      { axis: 'X', dir: -1, lane: -3.6, pos: -34, speed: 12.5, style: 'sedan' },
      // West / East Inner Avenues Z (±48)
      { axis: 'Z', dir: 1, lane: 44.4, pos: -56, speed: 12.0, style: 'exotic' },
      { axis: 'Z', dir: 1, lane: 44.4, pos: 18, speed: 11.2, style: 'sedan' },
      { axis: 'Z', dir: -1, lane: 51.6, pos: 54, speed: 12.6, style: 'coupe' },
      { axis: 'Z', dir: -1, lane: -44.4, pos: 50, speed: 12.2, style: 'van' },
      { axis: 'Z', dir: -1, lane: -44.4, pos: -26, speed: 11.8, style: 'suv' },
      { axis: 'Z', dir: 1, lane: -51.6, pos: -42, speed: 13.1, style: 'coupe' },
      // North / South Inner Streets X (±48)
      { axis: 'X', dir: 1, lane: -44.4, pos: -44, speed: 11.6, style: 'sedan' },
      { axis: 'X', dir: 1, lane: -44.4, pos: 38, speed: 12.8, style: 'exotic' },
      { axis: 'X', dir: -1, lane: -51.6, pos: 62, speed: 11.2, style: 'suv' },
      { axis: 'X', dir: -1, lane: 44.4, pos: 58, speed: 12.5, style: 'sedan' },
      { axis: 'X', dir: -1, lane: 44.4, pos: -18, speed: 11.8, style: 'van' },
      { axis: 'X', dir: 1, lane: 51.6, pos: -60, speed: 13.2, style: 'coupe' },
      // Outer Perimeter Roads (±96)
      { axis: 'Z', dir: 1, lane: 92.4, pos: -30, speed: 13.5, style: 'exotic' },
      { axis: 'Z', dir: -1, lane: -92.4, pos: 28, speed: 12.4, style: 'suv' },
      { axis: 'X', dir: 1, lane: 92.4, pos: -28, speed: 11.8, style: 'van' },
      { axis: 'X', dir: -1, lane: -92.4, pos: 32, speed: 13.0, style: 'coupe' },
    ];

    defs.forEach((d, i) => {
      const group = new THREE.Group();
      const style = d.style ?? styles[i % styles.length];
      const bodyMat = new THREE.MeshPhysicalMaterial({
        color: colors[i % colors.length],
        roughness: style === 'van' ? 0.52 : 0.28,
        metalness: style === 'van' ? 0.2 : 0.52,
        clearcoat: style === 'van' ? 0.25 : 0.9,
        clearcoatRoughness: 0.16,
      });
      const brakeMat = new THREE.MeshStandardMaterial({
        color: 0xff2233,
        emissive: new THREE.Color(0xff1424),
        emissiveIntensity: 1.5,
        roughness: 0.2,
      });

      const bodyH = style === 'coupe' || style === 'exotic' ? 0.56 : style === 'van' ? 1.48 : style === 'suv' ? 0.82 : 0.7;
      const bodyL = style === 'van' ? 4.85 : style === 'suv' ? 4.45 : style === 'exotic' ? 4.4 : 4.18;
      const bodyW = style === 'exotic' ? 2.02 : style === 'van' ? 2.0 : 1.9;
      const bodyY = style === 'van' ? 1.02 : style === 'exotic' || style === 'coupe' ? 0.56 : 0.68;

      const body = new THREE.Mesh(new THREE.BoxGeometry(bodyW, bodyH, bodyL), bodyMat);
      body.position.y = bodyY;
      body.castShadow = true;
      group.add(body);

      if (style !== 'van') {
        const cabW = bodyW * 0.84;
        const cabH = style === 'suv' ? 0.64 : style === 'exotic' || style === 'coupe' ? 0.42 : 0.54;
        const cabL = style === 'suv' ? 2.85 : style === 'coupe' || style === 'exotic' ? 1.72 : 2.05;
        const cabZ = style === 'suv' ? -0.32 : -0.15;
        const cab = new THREE.Mesh(new THREE.BoxGeometry(cabW, cabH, cabL), bodyMat);
        cab.position.set(0, bodyY + bodyH * 0.5 + cabH * 0.46, cabZ);
        cab.castShadow = true;
        group.add(cab);

        const ws = new THREE.Mesh(new THREE.BoxGeometry(cabW * 0.94, cabH * 0.72, 0.06), glassMat);
        ws.position.set(0, bodyY + bodyH * 0.5 + cabH * 0.46, cabZ + cabL * 0.5 + 0.01);
        ws.rotation.x = -0.35;
        group.add(ws);
      } else {
        const ws = new THREE.Mesh(new THREE.BoxGeometry(bodyW * 0.88, 0.62, 0.06), glassMat);
        ws.position.set(0, 1.32, bodyL * 0.5 + 0.01);
        group.add(ws);
      }

      // Exotic rear wing accent
      if (style === 'exotic') {
        const wing = new THREE.Mesh(
          new THREE.BoxGeometry(bodyW * 0.94, 0.06, 0.3),
          new THREE.MeshStandardMaterial({ color: 0x111318, roughness: 0.4 })
        );
        wing.position.set(0, bodyY + 0.48, -bodyL * 0.46);
        group.add(wing);
      }

      const wZ = bodyL * 0.31;
      for (const [wx, wz] of [[-bodyW * 0.48, wZ], [bodyW * 0.48, wZ], [-bodyW * 0.48, -wZ], [bodyW * 0.48, -wZ]]) {
        const w = new THREE.Mesh(wheelGeo, wheelMat);
        w.rotation.z = Math.PI / 2;
        w.position.set(wx, 0.35, wz);
        group.add(w);
      }
      for (const sx of [-bodyW * 0.34, bodyW * 0.34]) {
        const hl = new THREE.Mesh(new THREE.CircleGeometry(0.13, 8), headMat);
        hl.position.set(sx, bodyY, bodyL * 0.5 + 0.02);
        group.add(hl);
        const tl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.1, 0.05), brakeMat);
        tl.position.set(sx, bodyY + 0.04, -bodyL * 0.5 - 0.02);
        group.add(tl);
      }

      const x = d.axis === 'Z' ? d.lane : d.pos;
      const z = d.axis === 'X' ? d.lane : d.pos;
      group.position.set(x, 0, z);
      group.rotation.y =
        d.axis === 'Z'
          ? d.dir === 1 ? 0 : Math.PI
          : d.dir === 1 ? Math.PI / 2 : -Math.PI / 2;

      this.trafficGroup.add(group);
      this.traffic.push({
        group,
        brakeMat,
        axis: d.axis,
        dir: d.dir,
        laneCoord: d.lane,
        pos: d.pos,
        baseSpeed: d.speed,
        speed: d.speed,
        x,
        z,
        vx: 0,
        vy: 0,
        vz: 0,
        spinY: 0,
        wrecked: false,
        exploded: false,
        nearMissCooldown: 0,
        hornCooldown: 0,
        respawnTimer: 0,
      });
    });
  }

  setMaxActiveTraffic(count: number): void {
    this.maxActiveTraffic = Math.max(0, Math.min(this.traffic.length, Math.round(count)));
    for (let i = 0; i < this.traffic.length; i++) {
      const t = this.traffic[i];
      if (i >= this.maxActiveTraffic) {
        t.group.visible = false;
      } else if (!t.wrecked || t.respawnTimer > 0) {
        t.group.visible = true;
      }
    }
  }

  reset(): void {
    for (const p of this.props) {
      p.smashed = false;
      p.respawnTimer = 0;
      p.x = p.homeX;
      p.y = p.homeY;
      p.z = p.homeZ;
      p.vx = 0;
      p.vy = 0;
      p.vz = 0;
      p.mesh.position.set(p.homeX, p.homeY, p.homeZ);
      p.mesh.rotation.set(0, 0, 0);
      p.mesh.visible = true;
    }
    for (let i = 0; i < this.traffic.length; i++) {
      this.resetTrafficCar(this.traffic[i]);
      this.traffic[i].group.visible = i < this.maxActiveTraffic;
    }
    this.pickupGroup.clear();
    this.pickups.length = 0;
    this.navChevron.visible = false;
  }

  private resetTrafficCar(t: TrafficCar): void {
    t.wrecked = false;
    t.exploded = false;
    t.respawnTimer = 0;
    t.speed = t.baseSpeed;
    t.pos = t.dir === 1 ? -90 : 90;
    t.x = t.axis === 'Z' ? t.laneCoord : t.pos;
    t.z = t.axis === 'X' ? t.laneCoord : t.pos;
    t.vx = 0;
    t.vy = 0;
    t.vz = 0;
    t.spinY = 0;
    t.group.position.set(t.x, 0, t.z);
    t.group.rotation.set(
      0,
      t.axis === 'Z'
        ? t.dir === 1 ? 0 : Math.PI
        : t.dir === 1 ? Math.PI / 2 : -Math.PI / 2,
      0
    );
    t.group.visible = true;
  }

  spawnPickup(x: number, z: number, kind?: PowerupKind): void {
    const chosen: PowerupKind =
      kind ?? (Math.random() < 0.35 ? 'REPAIR' : Math.random() < 0.65 ? 'AMMO' : 'OVERDRIVE');
    const mat = chosen === 'REPAIR' ? this.repairMat : chosen === 'AMMO' ? this.ammoMat : this.overMat;
    const mesh = new THREE.Mesh(this.repairGeo, mat);
    mesh.position.set(x, 0.72, z);
    this.pickupGroup.add(mesh);
    this.pickups.push({ mesh, kind: chosen, x, z, age: 0, collected: false });
  }

  hitPropByRay(
    ox: number,
    oy: number,
    oz: number,
    dx: number,
    dy: number,
    dz: number,
    maxDist: number
  ): boolean {
    for (const p of this.props) {
      if (p.smashed) continue;
      const ocX = ox - p.x;
      const ocY = oy - p.y;
      const ocZ = oz - p.z;
      const b = ocX * dx + ocY * dy + ocZ * dz;
      const c = ocX * ocX + ocY * ocY + ocZ * ocZ - (p.radius + 0.35) * (p.radius + 0.35);
      const disc = b * b - c;
      if (disc < 0) continue;
      const t = -b - Math.sqrt(disc);
      if (t >= 0 && t < maxDist) {
        this.launchProp(p, dx * 16, 7.5, dz * 16);
        return true;
      }
    }
    return false;
  }

  private launchProp(p: BreakableProp, vx: number, vy: number, vz: number): void {
    p.smashed = true;
    p.respawnTimer = 18.0;
    p.vx = vx + (Math.random() - 0.5) * 4;
    p.vy = vy + Math.random() * 4;
    p.vz = vz + (Math.random() - 0.5) * 4;
    p.rx = (Math.random() - 0.5) * 14;
    p.rz = (Math.random() - 0.5) * 14;

    this.particles.emitCollisionSparks(p.x, p.y, p.z, 0, 1);
    this.audio.playPropSmash();
    const combo = this.gameState.combo;
    this.gameState.addComboScore('SMASH', 100, 'cyan');
    if (combo >= 2) this.audio.playComboUp(this.gameState.combo);
    if (Math.random() < 0.22) {
      this.spawnPickup(p.x, p.z);
    }
  }

  updateNavChevron(
    taxiPos: THREE.Vector3,
    targetX: number,
    targetZ: number,
    colorHex: number,
    timeSec: number,
    visible: boolean
  ): void {
    this.navChevron.visible = visible;
    if (!visible) return;
    this.navMat.color.setHex(colorHex);
    const dx = targetX - taxiPos.x;
    const dz = targetZ - taxiPos.z;
    if (Math.hypot(dx, dz) < 6.5) {
      this.navChevron.visible = false;
      return;
    }
    this.navChevron.position.set(
      taxiPos.x,
      3.55 + Math.sin(timeSec * 4.5) * 0.28,
      taxiPos.z
    );
    this.navChevron.rotation.y = Math.atan2(dx, dz);
  }

  updateDriving(
    dt: number,
    taxi: Taxi,
    isBoosting: boolean,
    onPowerup?: (kind: PowerupKind) => void
  ): void {
    const tx = taxi.root.position.x;
    const tz = taxi.root.position.z;
    const tSpeed = taxi.getSpeedMs();

    // Update breakable props & taxi ramming
    this.updateProps(dt, tx, tz, taxi.vx, taxi.vz, tSpeed > 2.5);

    // Update moving NPC traffic cars (honk, brake, near-miss, ram/explode!)
    for (let ti = 0; ti < this.traffic.length; ti++) {
      if (ti >= this.maxActiveTraffic) continue;
      const c = this.traffic[ti];
      if (c.nearMissCooldown > 0) c.nearMissCooldown -= dt;
      if (c.hornCooldown > 0) c.hornCooldown -= dt;

      if (c.wrecked) {
        c.respawnTimer -= dt;
        c.vy -= 18 * dt;
        c.x += c.vx * dt;
        c.z += c.vz * dt;
        c.group.position.set(c.x, Math.max(0, c.group.position.y + c.vy * dt), c.z);
        c.group.rotation.y += c.spinY * dt;
        c.vx *= Math.exp(-1.5 * dt);
        c.vz *= Math.exp(-1.5 * dt);
        if (c.respawnTimer <= 0) {
          this.resetTrafficCar(c);
        }
        continue;
      }

      // Check player proximity for braking/honking, near-miss, or collision!
      const dx = tx - c.x;
      const dz = tz - c.z;
      const dist = Math.hypot(dx, dz);

      const playerAhead =
        c.axis === 'Z'
          ? (tz - c.z) * c.dir > 0 && Math.abs(tx - c.x) < 3.2 && dist < 13
          : (tx - c.x) * c.dir > 0 && Math.abs(tz - c.z) < 3.2 && dist < 13;

      let trafficAhead = false;
      for (let j = 0; j < this.traffic.length; j++) {
        const other = this.traffic[j];
        if (other === c || other.wrecked || other.axis !== c.axis || other.dir !== c.dir) continue;
        if (Math.abs(other.laneCoord - c.laneCoord) > 2.2) continue;
        const gap = (other.pos - c.pos) * c.dir;
        if (gap > 0 && gap < 11.5) {
          trafficAhead = true;
          break;
        }
      }

      const braking = playerAhead || trafficAhead;
      if (braking) {
        c.speed = Math.max(0, c.speed - 22 * dt);
        c.brakeMat.emissiveIntensity = 4.2;
        if (playerAhead && c.hornCooldown <= 0 && dist < 10) {
          c.hornCooldown = 2.8;
          this.audio.playCarHorn();
        }
      } else {
        c.speed = Math.min(c.baseSpeed, c.speed + 10 * dt);
        c.brakeMat.emissiveIntensity = 1.5;
      }

      c.pos += c.dir * c.speed * dt;
      if (c.pos > 96) c.pos = -96;
      if (c.pos < -96) c.pos = 96;
      c.x = c.axis === 'Z' ? c.laneCoord : c.pos;
      c.z = c.axis === 'X' ? c.laneCoord : c.pos;
      c.group.position.set(c.x, 0, c.z);

      if (dist < 2.95) {
        // Collision with NPC traffic!
        c.wrecked = true;
        c.respawnTimer = 11.0;
        const nx = dist > 0.01 ? -dx / dist : 1;
        const nz = dist > 0.01 ? -dz / dist : 0;
        const slam = isBoosting || tSpeed > 24;
        c.vx = nx * (slam ? 28 : 14) + taxi.vx * 0.45;
        c.vz = nz * (slam ? 28 : 14) + taxi.vz * 0.45;
        c.vy = slam ? 9.5 : 3.2;
        c.spinY = (Math.random() > 0.5 ? 1 : -1) * (slam ? 9.5 : 4.5);

        this.cameraRig.addShake(slam ? 0.62 : 0.35);
        this.particles.emitCollisionSparks((tx + c.x) * 0.5, 0.8, (tz + c.z) * 0.5, nx, nz);

        if (slam) {
          c.exploded = true;
          this.audio.playExplosion();
          this.particles.emitPlasmaBurst(c.x, 1.0, c.z, 1.0, 0.55, 0.14, 24);
          this.gameState.addComboScore('WRECKED', 350, 'crimson');
          this.gameState.addCash(40);
          this.spawnPickup(c.x, c.z);
        } else {
          this.audio.playCollision(tSpeed);
          this.gameState.addComboScore('SIDE-SWIPE', 150, 'gold');
        }
      } else if (dist < 5.0 && tSpeed > 18 && c.nearMissCooldown <= 0) {
        c.nearMissCooldown = 3.2;
        this.gameState.addComboScore('NEAR MISS', 200, 'cyan');
        this.audio.playComboUp(this.gameState.combo);
      }
    }

    this.updatePickups(dt, tx, tz, 3.2, (kind) => {
      if (kind === 'OVERDRIVE') {
        taxi.boostCharge = 1.0;
        this.hud.showToast('NITRO REFILLED!', 'info');
      } else if (kind === 'REPAIR') {
        this.gameState.adjustRating(0.4);
        this.hud.flashRating('boost');
        this.hud.showToast('REPAIR +0.4 ★', 'gold');
      }
      onPowerup?.(kind);
    });
  }

  updateOnFoot(
    dt: number,
    px: number,
    pz: number,
    onPowerup: (kind: PowerupKind) => void
  ): void {
    this.updateProps(dt, px, pz, 0, 0, false);
    this.updatePickups(dt, px, pz, 2.2, onPowerup);
  }

  private updateProps(
    dt: number,
    tx: number,
    tz: number,
    tvx: number,
    tvz: number,
    canRam: boolean
  ): void {
    for (const p of this.props) {
      if (!p.smashed) {
        if (canRam && Math.hypot(tx - p.x, tz - p.z) < 2.1) {
          this.launchProp(p, tvx * 1.35, 6.2, tvz * 1.35);
        }
        continue;
      }

      p.respawnTimer -= dt;
      if (p.respawnTimer <= 0) {
        p.smashed = false;
        p.x = p.homeX;
        p.y = p.homeY;
        p.z = p.homeZ;
        p.mesh.position.set(p.x, p.y, p.z);
        p.mesh.rotation.set(0, 0, 0);
        continue;
      }

      p.vy -= 19 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      if (p.y < 0.25) {
        p.y = 0.25;
        p.vy = -p.vy * 0.35;
        p.vx *= 0.72;
        p.vz *= 0.72;
        p.rx *= 0.72;
        p.rz *= 0.72;
      }
      p.mesh.position.set(p.x, p.y, p.z);
      p.mesh.rotation.x += p.rx * dt;
      p.mesh.rotation.z += p.rz * dt;
    }
  }

  private updatePickups(
    dt: number,
    px: number,
    pz: number,
    radius: number,
    onCollect: (kind: PowerupKind) => void
  ): void {
    for (const pk of this.pickups) {
      if (pk.collected) continue;
      pk.age += dt;
      pk.mesh.position.y = 0.72 + Math.sin(pk.age * 4.2) * 0.16;
      pk.mesh.rotation.y += dt * 2.6;
      if (Math.hypot(px - pk.x, pz - pk.z) < radius) {
        pk.collected = true;
        pk.mesh.visible = false;
        this.audio.playPickupPowerup();
        onCollect(pk.kind);
      }
    }
  }
}
