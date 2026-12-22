import * as THREE from 'three';

export class RainSystem {
  readonly mesh: THREE.LineSegments;
  private readonly material: THREE.ShaderMaterial;

  constructor(dropCount = 2400) {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(dropCount * 2 * 3);
    const seeds = new Float32Array(dropCount * 2 * 3);
    const ends = new Float32Array(dropCount * 2);

    for (let i = 0; i < dropCount; i++) {
      const rx = Math.random();
      const ry = Math.random();
      const rz = Math.random();

      const base = i * 6;
      // Head vertex
      seeds[base] = rx;
      seeds[base + 1] = ry;
      seeds[base + 2] = rz;
      ends[i * 2] = 0;

      // Tail vertex
      seeds[base + 3] = rx;
      seeds[base + 4] = ry;
      seeds[base + 5] = rz;
      ends[i * 2 + 1] = 1;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 3));
    geometry.setAttribute('aEnd', new THREE.BufferAttribute(ends, 1));

    this.material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uCameraPos: { value: new THREE.Vector3() },
        uBoxSize: { value: new THREE.Vector3(64, 28, 64) },
        uWind: { value: new THREE.Vector3(0.45, 0, 0.25) },
        uColor: { value: new THREE.Color(0x9ec4ff) },
      },
      vertexShader: /* glsl */ `
        attribute vec3 aSeed;
        attribute float aEnd;

        uniform float uTime;
        uniform vec3 uCameraPos;
        uniform vec3 uBoxSize;
        uniform vec3 uWind;

        varying float vAlpha;

        void main() {
          float fallSpeed = 24.0 + aSeed.x * 11.0;
          vec3 offset = aSeed * uBoxSize;
          offset.y -= uTime * fallSpeed;
          offset.x += uTime * uWind.x * 2.2;
          offset.z += uTime * uWind.z * 2.2;

          vec3 worldPos;
          worldPos.x = mod(offset.x - uCameraPos.x + uBoxSize.x * 0.5, uBoxSize.x) - uBoxSize.x * 0.5 + uCameraPos.x;
          worldPos.y = mod(offset.y - uCameraPos.y + uBoxSize.y * 0.5, uBoxSize.y) - uBoxSize.y * 0.5 + uCameraPos.y;
          worldPos.z = mod(offset.z - uCameraPos.z + uBoxSize.z * 0.5, uBoxSize.z) - uBoxSize.z * 0.5 + uCameraPos.z;

          // Elongate tail upward & against wind
          float streakLen = 0.85 + aSeed.z * 0.55;
          worldPos.y += aEnd * streakLen;
          worldPos.x -= aEnd * uWind.x * 0.16;
          worldPos.z -= aEnd * uWind.z * 0.16;

          // Fade drops near outer edges of box and slightly near ground
          vec3 d = abs(worldPos - uCameraPos) / (uBoxSize * 0.5);
          float edgeFade = 1.0 - smoothstep(0.65, 1.0, max(d.x, d.z));
          float groundFade = smoothstep(-0.2, 1.2, worldPos.y);
          vAlpha = edgeFade * groundFade * (aEnd > 0.5 ? 0.18 : 0.48);

          gl_Position = projectionMatrix * modelViewMatrix * vec4(worldPos, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor;
        varying float vAlpha;

        void main() {
          if (vAlpha <= 0.01) discard;
          gl_FragColor = vec4(uColor, vAlpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    this.mesh = new THREE.LineSegments(geometry, this.material);
    this.mesh.frustumCulled = false;
  }

  update(timeSec: number, cameraPos: THREE.Vector3): void {
    this.material.uniforms.uTime.value = timeSec;
    this.material.uniforms.uCameraPos.value.copy(cameraPos);
  }
}
