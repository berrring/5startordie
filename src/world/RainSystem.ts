import * as THREE from 'three';

export class RainSystem {
  readonly group = new THREE.Group();
  private readonly streakMaterial: THREE.ShaderMaterial;
  private readonly splashMaterial: THREE.ShaderMaterial;
  private readonly streakGeo: THREE.BufferGeometry;
  private readonly instGeo: THREE.InstancedBufferGeometry;
  private readonly maxDropCount: number;
  private readonly maxSplashCount: number;

  constructor(dropCount = 2800, splashCount = 190) {
    this.maxDropCount = dropCount;
    this.maxSplashCount = splashCount;
    // ================= 1. THIN MOTION-BLURRED RAIN STREAKS =================
    // Use thin camera-slanted ribbon quads (instead of chunky stick lines)
    const streakGeo = new THREE.BufferGeometry();
    this.streakGeo = streakGeo;
    const vertsPerDrop = 6; // 2 triangles per ribbon
    const totalVerts = dropCount * vertsPerDrop;
    const positions = new Float32Array(totalVerts * 3);
    const seeds = new Float32Array(totalVerts * 3);
    const uvs = new Float32Array(totalVerts * 2);

    const quadUvs = [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 0],
      [1, 1],
      [0, 1],
    ];

    for (let i = 0; i < dropCount; i++) {
      const rx = Math.random();
      const ry = Math.random();
      const rz = Math.random();
      for (let v = 0; v < vertsPerDrop; v++) {
        const vi = i * vertsPerDrop + v;
        seeds[vi * 3] = rx;
        seeds[vi * 3 + 1] = ry;
        seeds[vi * 3 + 2] = rz;
        uvs[vi * 2] = quadUvs[v][0];
        uvs[vi * 2 + 1] = quadUvs[v][1];
      }
    }

    streakGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    streakGeo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 3));
    streakGeo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));

    this.streakMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uCameraPos: { value: new THREE.Vector3() },
        uBoxSize: { value: new THREE.Vector3(62, 26, 62) },
        uWind: { value: new THREE.Vector3(0.7, 0, 0.32) },
      },
      vertexShader: /* glsl */ `
        attribute vec3 aSeed;
        uniform float uTime;
        uniform vec3 uCameraPos;
        uniform vec3 uBoxSize;
        uniform vec3 uWind;

        varying vec2 vUv;
        varying float vDistFade;

        void main() {
          vUv = uv;

          float fallSpeed = 26.0 + aSeed.x * 10.0;
          vec3 offset = aSeed * uBoxSize;
          offset.y -= uTime * fallSpeed;
          offset.x += uTime * uWind.x * 2.4;
          offset.z += uTime * uWind.z * 2.4;

          vec3 center;
          center.x = mod(offset.x - uCameraPos.x + uBoxSize.x * 0.5, uBoxSize.x) - uBoxSize.x * 0.5 + uCameraPos.x;
          center.y = mod(offset.y - uCameraPos.y + uBoxSize.y * 0.5, uBoxSize.y) - uBoxSize.y * 0.5 + uCameraPos.y;
          center.z = mod(offset.z - uCameraPos.z + uBoxSize.z * 0.5, uBoxSize.z) - uBoxSize.z * 0.5 + uCameraPos.z;

          // Billboard horizontally toward camera while preserving falling wind direction
          vec3 toCam = normalize(vec3(uCameraPos.x - center.x, 0.0, uCameraPos.z - center.z) + vec3(0.0001, 0.0, 0.0));
          vec3 side = normalize(cross(vec3(0.0, 1.0, 0.0), toCam));
          vec3 streakDir = normalize(vec3(-uWind.x * 0.14, 1.0, -uWind.z * 0.14));

          float width = 0.018 + aSeed.y * 0.012;
          float dropLen = 0.95 + aSeed.z * 0.85;

          vec3 worldPos = center
            + side * (uv.x - 0.5) * width
            + streakDir * uv.y * dropLen;

          vec3 d = abs(center - uCameraPos) / (uBoxSize * 0.5);
          float edgeFade = 1.0 - smoothstep(0.58, 1.0, max(d.x, d.z));
          float groundFade = smoothstep(-0.1, 1.0, worldPos.y);
          float nearFade = smoothstep(1.2, 4.5, length(center - uCameraPos));
          vDistFade = edgeFade * groundFade * nearFade * (0.55 + aSeed.z * 0.45);

          gl_Position = projectionMatrix * modelViewMatrix * vec4(worldPos, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec2 vUv;
        varying float vDistFade;

        void main() {
          // Thin soft core + motion-blurred tip-to-tail fade
          float horiz = 1.0 - abs(vUv.x - 0.5) * 2.0;
          horiz = pow(max(horiz, 0.001), 1.6);
          float vert = smoothstep(0.0, 0.18, vUv.y) * smoothstep(1.0, 0.12, vUv.y);
          float alpha = horiz * vert * vDistFade * 0.34;
          if (alpha < 0.01) discard;
          vec3 rainCol = mix(vec3(0.62, 0.76, 0.96), vec3(0.92, 0.89, 0.85), vUv.y * 0.35);
          gl_FragColor = vec4(rainCol, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });

    const streaks = new THREE.Mesh(streakGeo, this.streakMaterial);
    streaks.frustumCulled = false;
    this.group.add(streaks);

    // ================= 2. WET ROAD PUDDLE SPLASH RINGS (GPU) =================
    const splashGeo = new THREE.PlaneGeometry(1, 1);
    splashGeo.rotateX(-Math.PI / 2);

    const instGeo = new THREE.InstancedBufferGeometry();
    this.instGeo = instGeo;
    instGeo.index = splashGeo.index;
    instGeo.attributes.position = splashGeo.attributes.position;
    instGeo.attributes.uv = splashGeo.attributes.uv;

    const sSeeds = new Float32Array(splashCount * 3);
    for (let i = 0; i < splashCount; i++) {
      sSeeds[i * 3] = Math.random();
      sSeeds[i * 3 + 1] = Math.random();
      sSeeds[i * 3 + 2] = Math.random();
    }
    instGeo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(sSeeds, 3));
    instGeo.instanceCount = splashCount;

    this.splashMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uCenter: { value: new THREE.Vector3() },
        uArea: { value: 38.0 },
      },
      vertexShader: /* glsl */ `
        attribute vec3 aSeed;
        uniform float uTime;
        uniform vec3 uCenter;
        uniform float uArea;

        varying vec2 vUv;
        varying float vLife;
        varying float vDistFade;

        void main() {
          vUv = uv;
          float period = 0.55 + aSeed.z * 0.55;
          float life = fract(uTime / period + aSeed.x * 7.13 + aSeed.y * 3.71);
          vLife = life;

          // Jump spawn position each cycle wrapped around the camera/car
          float cycle = floor(uTime / period + aSeed.x * 7.13 + aSeed.y * 3.71);
          vec2 jitter = fract(sin(vec2(cycle * 12.98 + aSeed.x * 78.23, cycle * 45.12 + aSeed.y * 19.31)) * 43758.5);
          vec2 worldXZ = jitter * uArea;
          worldXZ.x = mod(worldXZ.x - uCenter.x + uArea * 0.5, uArea) - uArea * 0.5 + uCenter.x;
          worldXZ.y = mod(worldXZ.y - uCenter.z + uArea * 0.5, uArea) - uArea * 0.5 + uCenter.z;

          float radius = 0.14 + life * (0.42 + aSeed.z * 0.24);
          vec3 worldPos = vec3(
            worldXZ.x + position.x * radius,
            0.036,
            worldXZ.y + position.z * radius
          );

          float dist = length(worldXZ - uCenter.xz) / (uArea * 0.5);
          vDistFade = 1.0 - smoothstep(0.55, 1.0, dist);

          gl_Position = projectionMatrix * modelViewMatrix * vec4(worldPos, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec2 vUv;
        varying float vLife;
        varying float vDistFade;

        void main() {
          float r = length(vUv - 0.5) * 2.0;
          float ringPos = 0.22 + vLife * 0.68;
          float ring = exp(-pow((r - ringPos) / 0.085, 2.0));
          float alpha = ring * (1.0 - vLife) * vDistFade * 0.26;
          if (alpha < 0.01) discard;
          gl_FragColor = vec4(0.72, 0.84, 0.98, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const splashes = new THREE.Mesh(instGeo, this.splashMaterial);
    splashes.frustumCulled = false;
    this.group.add(splashes);
    splashGeo.dispose();
  }

  setDensity(scale: number): void {
    const s = Math.max(0, Math.min(1, scale));
    this.streakGeo.setDrawRange(0, Math.floor(this.maxDropCount * s) * 6);
    this.instGeo.instanceCount = Math.floor(this.maxSplashCount * s);
    this.group.visible = s > 0.01;
  }

  update(timeSec: number, cameraPos: THREE.Vector3): void {
    this.streakMaterial.uniforms.uTime.value = timeSec;
    this.streakMaterial.uniforms.uCameraPos.value.copy(cameraPos);
    this.splashMaterial.uniforms.uTime.value = timeSec;
    this.splashMaterial.uniforms.uCenter.value.copy(cameraPos);
  }
}
