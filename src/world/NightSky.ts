import * as THREE from 'three';

export class NightSky {
  readonly mesh: THREE.Mesh;
  private readonly material: THREE.ShaderMaterial;

  constructor() {
    const geometry = new THREE.SphereGeometry(210, 32, 20);
    this.material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uMoonDir: { value: new THREE.Vector3(0.42, 0.54, -0.38).normalize() },
      },
      vertexShader: /* glsl */ `
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform vec3 uMoonDir;
        varying vec3 vDir;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }

        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
          for (int i = 0; i < 4; i++) {
            v += a * noise(p);
            p = rot * p * 2.04 + vec2(1.7, 9.2);
            a *= 0.5;
          }
          return v;
        }

        void main() {
          vec3 d = normalize(vDir);
          float h = clamp(d.y, 0.0, 1.0);

          vec3 zenith = vec3(0.032, 0.052, 0.115);
          vec3 midSky = vec3(0.075, 0.125, 0.228);
          vec3 horizonCool = vec3(0.155, 0.205, 0.315);
          vec3 horizonWarm = vec3(0.255, 0.185, 0.205);

          vec3 col = mix(midSky, zenith, pow(max(h, 0.001), 0.58));
          float horizBand = exp(-h * 5.2);
          float cityWarmSide = 0.5 + 0.5 * sin(atan(d.z, d.x) * 2.0 + 0.6);
          vec3 horizCol = mix(horizonCool, horizonWarm, cityWarmSide * 0.52);
          col = mix(col, horizCol, horizBand);

          // Drifting overcast night clouds under-lit by warm neighborhood glow
          if (d.y > 0.01) {
            vec2 cloudUv = d.xz / (d.y + 0.28) * 1.45;
            cloudUv += vec2(uTime * 0.01, uTime * 0.005);
            float c1 = fbm(cloudUv);
            float c2 = fbm(cloudUv * 2.1 - vec2(uTime * 0.007, 0.0));
            float cloud = smoothstep(0.36, 0.82, c1 * 0.7 + c2 * 0.3);
            float cloudFade = smoothstep(0.01, 0.22, d.y);

            vec3 cloudDark = vec3(0.042, 0.064, 0.122);
            vec3 cloudLit = mix(vec3(0.185, 0.225, 0.33), vec3(0.305, 0.215, 0.195), horizBand * 0.75);
            vec3 cloudCol = mix(cloudDark, cloudLit, smoothstep(0.25, 0.9, c1));
            col = mix(col, cloudCol, cloud * cloudFade * 0.74);
          }

          // Soft diffused moon halo behind rain clouds
          float moonDot = max(dot(d, uMoonDir), 0.001);
          col += vec3(0.28, 0.39, 0.62) * pow(moonDot, 22.0) * 0.36;
          col += vec3(0.68, 0.79, 0.98) * pow(moonDot, 300.0) * 0.48;

          if (d.y < 0.0) {
            col = mix(horizonCool * 0.72, vec3(0.03, 0.045, 0.085), clamp(-d.y * 4.0, 0.0, 1.0));
          }

          gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(3.0)), 1.0);
        }
      `,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
    });

    this.mesh = new THREE.Mesh(geometry, this.material);
    this.mesh.frustumCulled = false;
  }

  update(timeSec: number, cameraPos: THREE.Vector3): void {
    this.material.uniforms.uTime.value = timeSec;
    this.mesh.position.copy(cameraPos);
  }
}
