import * as THREE from 'three';

interface ParticleSlot {
  active: boolean;
  life: number;
  maxLife: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  baseR: number;
  baseG: number;
  baseB: number;
  drag: number;
  gravity: number;
}

function createSoftParticleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
  grad.addColorStop(0.35, 'rgba(215, 226, 245, 0.55)');
  grad.addColorStop(1, 'rgba(215, 226, 245, 0.0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class ParticleSystem {
  readonly points: THREE.Points;
  private readonly maxParticles: number;
  private readonly slots: ParticleSlot[] = [];
  private readonly positions: Float32Array;
  private readonly colors: Float32Array;
  private cursor = 0;

  constructor(maxParticles = 280) {
    this.maxParticles = maxParticles;
    this.positions = new Float32Array(maxParticles * 3);
    this.colors = new Float32Array(maxParticles * 3);

    for (let i = 0; i < maxParticles; i++) {
      this.slots.push({
        active: false,
        life: 0,
        maxLife: 1,
        x: 0,
        y: -999,
        z: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        baseR: 1,
        baseG: 1,
        baseB: 1,
        drag: 1.5,
        gravity: 0,
      });
      this.positions[i * 3 + 1] = -999;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(this.colors, 3));

    const material = new THREE.PointsMaterial({
      size: 1.55,
      map: createSoftParticleTexture(),
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });

    this.points = new THREE.Points(geometry, material);
    this.points.frustumCulled = false;
  }

  emitDriftSmoke(
    x: number,
    y: number,
    z: number,
    vx: number,
    vz: number,
    intensity: number
  ): void {
    const slot = this.slots[this.cursor];
    this.cursor = (this.cursor + 1) % this.maxParticles;

    slot.active = true;
    slot.life = 0;
    slot.maxLife = 0.45 + Math.random() * 0.4;
    slot.x = x + (Math.random() - 0.5) * 0.25;
    slot.y = y + 0.1;
    slot.z = z + (Math.random() - 0.5) * 0.25;
    slot.vx = vx * 0.25 + (Math.random() - 0.5) * 2.2;
    slot.vy = 0.9 + Math.random() * 1.4;
    slot.vz = vz * 0.25 + (Math.random() - 0.5) * 2.2;
    slot.drag = 2.6;
    slot.gravity = -0.3;

    const shade = 0.35 + intensity * 0.35;
    slot.baseR = shade * 0.88;
    slot.baseG = shade * 0.94;
    slot.baseB = shade * 1.15;
  }

  emitCollisionSparks(x: number, y: number, z: number, nx: number, nz: number): void {
    const count = 12;
    for (let i = 0; i < count; i++) {
      const slot = this.slots[this.cursor];
      this.cursor = (this.cursor + 1) % this.maxParticles;

      slot.active = true;
      slot.life = 0;
      slot.maxLife = 0.2 + Math.random() * 0.25;
      slot.x = x;
      slot.y = y + 0.55;
      slot.z = z;
      slot.vx = nx * (3 + Math.random() * 6) + (Math.random() - 0.5) * 5;
      slot.vy = 2 + Math.random() * 5;
      slot.vz = nz * (3 + Math.random() * 6) + (Math.random() - 0.5) * 5;
      slot.drag = 1.2;
      slot.gravity = 12.0;

      slot.baseR = 1.0;
      slot.baseG = 0.72 + Math.random() * 0.2;
      slot.baseB = 0.28;
    }
  }

  emitBloodBurst(x: number, y: number, z: number, nx: number, nz: number): void {
    const count = 10;
    for (let i = 0; i < count; i++) {
      const slot = this.slots[this.cursor];
      this.cursor = (this.cursor + 1) % this.maxParticles;

      slot.active = true;
      slot.life = 0;
      slot.maxLife = 0.26 + Math.random() * 0.22;
      slot.x = x + (Math.random() - 0.5) * 0.16;
      slot.y = y + (Math.random() - 0.5) * 0.18;
      slot.z = z + (Math.random() - 0.5) * 0.16;
      slot.vx = nx * (2 + Math.random() * 4.5) + (Math.random() - 0.5) * 3.8;
      slot.vy = 1.2 + Math.random() * 3.5;
      slot.vz = nz * (2 + Math.random() * 4.5) + (Math.random() - 0.5) * 3.8;
      slot.drag = 2.0;
      slot.gravity = 9.5;

      slot.baseR = 0.92 + Math.random() * 0.08;
      slot.baseG = 0.08 + Math.random() * 0.06;
      slot.baseB = 0.12;
    }
  }

  emitPlasmaBurst(
    x: number,
    y: number,
    z: number,
    r: number,
    g: number,
    b: number,
    count = 16
  ): void {
    for (let i = 0; i < count; i++) {
      const slot = this.slots[this.cursor];
      this.cursor = (this.cursor + 1) % this.maxParticles;

      const angle = Math.random() * Math.PI * 2;
      const spd = 2.5 + Math.random() * 9.5;
      slot.active = true;
      slot.life = 0;
      slot.maxLife = 0.35 + Math.random() * 0.45;
      slot.x = x + (Math.random() - 0.5) * 0.35;
      slot.y = y + (Math.random() - 0.5) * 0.35;
      slot.z = z + (Math.random() - 0.5) * 0.35;
      slot.vx = Math.cos(angle) * spd;
      slot.vy = 1.5 + Math.random() * 8.5;
      slot.vz = Math.sin(angle) * spd;
      slot.drag = 1.4;
      slot.gravity = 5.5;

      slot.baseR = r;
      slot.baseG = g;
      slot.baseB = b;
    }
  }

  emitExhaustFlame(x: number, y: number, z: number, vx: number, vz: number): void {
    const slot = this.slots[this.cursor];
    this.cursor = (this.cursor + 1) % this.maxParticles;

    slot.active = true;
    slot.life = 0;
    slot.maxLife = 0.16 + Math.random() * 0.12;
    slot.x = x + (Math.random() - 0.5) * 0.18;
    slot.y = y + (Math.random() - 0.5) * 0.12;
    slot.z = z + (Math.random() - 0.5) * 0.18;
    slot.vx = -vx * 0.35 + (Math.random() - 0.5) * 1.4;
    slot.vy = 0.25 + Math.random() * 0.8;
    slot.vz = -vz * 0.35 + (Math.random() - 0.5) * 1.4;
    slot.drag = 3.5;
    slot.gravity = -0.8;

    const cyan = Math.random() > 0.45;
    slot.baseR = cyan ? 0.25 : 1.0;
    slot.baseG = cyan ? 0.92 : 0.65;
    slot.baseB = cyan ? 1.0 : 0.18;
  }

  emitShellSpark(x: number, y: number, z: number, rx: number, rz: number): void {
    const slot = this.slots[this.cursor];
    this.cursor = (this.cursor + 1) % this.maxParticles;

    slot.active = true;
    slot.life = 0;
    slot.maxLife = 0.22 + Math.random() * 0.16;
    slot.x = x;
    slot.y = y;
    slot.z = z;
    slot.vx = rx * (2.6 + Math.random() * 1.8) + (Math.random() - 0.5) * 0.8;
    slot.vy = 2.0 + Math.random() * 1.6;
    slot.vz = rz * (2.6 + Math.random() * 1.8) + (Math.random() - 0.5) * 0.8;
    slot.drag = 0.8;
    slot.gravity = 13.0;

    slot.baseR = 1.0;
    slot.baseG = 0.82;
    slot.baseB = 0.24;
  }

  update(dt: number): void {
    const posAttr = this.points.geometry.getAttribute('position') as THREE.BufferAttribute;
    const colAttr = this.points.geometry.getAttribute('color') as THREE.BufferAttribute;

    for (let i = 0; i < this.maxParticles; i++) {
      const s = this.slots[i];
      if (!s.active) continue;

      s.life += dt;
      if (s.life >= s.maxLife) {
        s.active = false;
        this.positions[i * 3 + 1] = -999;
        this.colors[i * 3] = 0;
        this.colors[i * 3 + 1] = 0;
        this.colors[i * 3 + 2] = 0;
        continue;
      }

      const damping = Math.exp(-s.drag * dt);
      s.vx *= damping;
      s.vz *= damping;
      s.vy -= s.gravity * dt;

      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.z += s.vz * dt;

      const fade = 1 - s.life / s.maxLife;
      const idx = i * 3;
      this.positions[idx] = s.x;
      this.positions[idx + 1] = s.y;
      this.positions[idx + 2] = s.z;
      this.colors[idx] = s.baseR * fade;
      this.colors[idx + 1] = s.baseG * fade;
      this.colors[idx + 2] = s.baseB * fade;
    }

    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
  }

  clear(): void {
    for (let i = 0; i < this.maxParticles; i++) {
      this.slots[i].active = false;
      this.positions[i * 3 + 1] = -999;
      this.colors[i * 3] = 0;
      this.colors[i * 3 + 1] = 0;
      this.colors[i * 3 + 2] = 0;
    }
    (this.points.geometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
    (this.points.geometry.getAttribute('color') as THREE.BufferAttribute).needsUpdate = true;
  }
}
