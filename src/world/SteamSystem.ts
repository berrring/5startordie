import * as THREE from 'three';

interface SteamPuff {
  sprite: THREE.Sprite;
  mat: THREE.SpriteMaterial;
  originX: number;
  originZ: number;
  age: number;
  maxAge: number;
  riseSpeed: number;
  driftX: number;
  driftZ: number;
  baseScale: number;
}

function createSteamTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const g = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
  g.addColorStop(0.0, 'rgba(215, 228, 245, 0.55)');
  g.addColorStop(0.4, 'rgba(182, 200, 224, 0.30)');
  g.addColorStop(0.75, 'rgba(140, 160, 190, 0.08)');
  g.addColorStop(1.0, 'rgba(140, 160, 190, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class SteamSystem {
  readonly group = new THREE.Group();
  private readonly puffs: SteamPuff[] = [];

  constructor(manholePositions: Array<{ x: number; z: number }>) {
    const steamTex = createSteamTexture();
    const grateGeo = new THREE.CylinderGeometry(0.62, 0.62, 0.03, 14);
    const grateMat = new THREE.MeshStandardMaterial({
      color: 0x1e222b,
      roughness: 0.45,
      metalness: 0.78,
    });
    const rimGeo = new THREE.RingGeometry(0.56, 0.66, 16);
    const rimMat = new THREE.MeshStandardMaterial({
      color: 0x3b4252,
      roughness: 0.55,
      metalness: 0.65,
      side: THREE.DoubleSide,
    });

    for (const pos of manholePositions) {
      // Cast-iron manhole grate sitting flush on the wet asphalt
      const grate = new THREE.Mesh(grateGeo, grateMat);
      grate.position.set(pos.x, 0.025, pos.z);
      this.group.add(grate);

      const rim = new THREE.Mesh(rimGeo, rimMat);
      rim.rotation.x = -Math.PI / 2;
      rim.position.set(pos.x, 0.036, pos.z);
      this.group.add(rim);

      // 4 staggered billowing puffs per manhole
      const puffsPerGrate = 4;
      for (let i = 0; i < puffsPerGrate; i++) {
        const mat = new THREE.SpriteMaterial({
          map: steamTex,
          color: 0xc8d8ee,
          transparent: true,
          opacity: 0,
          depthWrite: false,
        });
        const sprite = new THREE.Sprite(mat);
        const maxAge = 3.2 + Math.random() * 1.6;
        const puff: SteamPuff = {
          sprite,
          mat,
          originX: pos.x,
          originZ: pos.z,
          age: (i / puffsPerGrate) * maxAge,
          maxAge,
          riseSpeed: 0.95 + Math.random() * 0.45,
          driftX: 0.32 + Math.random() * 0.25,
          driftZ: 0.14 + (Math.random() - 0.5) * 0.2,
          baseScale: 1.1 + Math.random() * 0.45,
        };
        this.group.add(sprite);
        this.puffs.push(puff);
      }
    }
  }

  update(dt: number): void {
    for (const p of this.puffs) {
      p.age += dt;
      if (p.age >= p.maxAge) {
        p.age -= p.maxAge;
      }
      const t = p.age / p.maxAge;
      p.sprite.position.set(
        p.originX + p.driftX * p.age + Math.sin(t * 5.0 + p.originX) * 0.22,
        0.18 + p.riseSpeed * p.age,
        p.originZ + p.driftZ * p.age + Math.cos(t * 4.2 + p.originZ) * 0.18
      );
      const scale = p.baseScale * (0.75 + t * 2.4);
      p.sprite.scale.set(scale, scale, 1);

      const fadeIn = Math.min(1, t / 0.14);
      const fadeOut = 1 - Math.pow(t, 1.25);
      p.mat.opacity = fadeIn * fadeOut * 0.48;
    }
  }
}
