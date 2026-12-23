import * as THREE from 'three';

export class NightSky {
  readonly mesh: THREE.Mesh;
  private readonly material: THREE.ShaderMaterial;

  constructor() {
    const geometry = new THREE.SphereGeometry(225, 32, 20);
    this.material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uMoonDir: { value: new THREE.Vector3(0.45, 0.56, -0.35).normalize() },
        uAlienMix: { value: 0 },
        uLightning: { value: 0 },
        uSlopMix: { value: 0 },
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
        uniform float uAlienMix;
        uniform float uLightning;
        uniform float uSlopMix;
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

          // Deep indigo-slate zenith -> slate mid -> warm sodium + cool haze horizon
          vec3 zenith = vec3(0.035, 0.055, 0.125);
          vec3 midSky = vec3(0.082, 0.135, 0.245);
          vec3 horizonCool = vec3(0.165, 0.215, 0.335);
          vec3 horizonWarm = vec3(0.26, 0.19, 0.22);

          // Act 3 alien invasion sky: toxic emerald + crimson-violet storm
          vec3 alienZenith = vec3(0.025, 0.11, 0.08);
          vec3 alienMid = vec3(0.05, 0.23, 0.145);
          vec3 alienHorizEmerald = vec3(0.075, 0.31, 0.19);
          vec3 alienHorizViolet = vec3(0.32, 0.085, 0.23);

          zenith = mix(zenith, alienZenith, uAlienMix);
          midSky = mix(midSky, alienMid, uAlienMix);
          horizonCool = mix(horizonCool, alienHorizEmerald, uAlienMix);
          horizonWarm = mix(horizonWarm, alienHorizViolet, uAlienMix);

          vec3 col = mix(midSky, zenith, pow(max(h, 0.001), 0.58));
          float horizBand = exp(-h * 5.2);
          float cityWarmSide = 0.5 + 0.5 * sin(atan(d.z, d.x) * 2.0 + 0.6 + uTime * 0.18 * uAlienMix);
          vec3 horizCol = mix(horizonCool, horizonWarm, cityWarmSide * mix(0.48, 0.72, uAlienMix));
          col = mix(col, horizCol, horizBand);

          // Drifting overcast noir clouds under-lit by city / alien storm glow
          if (d.y > 0.01) {
            vec2 cloudUv = d.xz / (d.y + 0.28) * 1.45;
            cloudUv += vec2(uTime * (0.012 + uAlienMix * 0.02), uTime * 0.006);
            float c1 = fbm(cloudUv);
            float c2 = fbm(cloudUv * 2.1 - vec2(uTime * 0.009, 0.0));
            float cloud = smoothstep(0.36, 0.82, c1 * 0.7 + c2 * 0.3);
            float cloudFade = smoothstep(0.01, 0.22, d.y);

            vec3 cloudDark = mix(vec3(0.045, 0.068, 0.13), vec3(0.04, 0.13, 0.08), uAlienMix);
            vec3 noirLit = mix(vec3(0.19, 0.23, 0.34), vec3(0.31, 0.22, 0.21), horizBand * 0.72);
            vec3 alienLit = mix(vec3(0.12, 0.42, 0.24), vec3(0.42, 0.12, 0.31), cityWarmSide);
            vec3 cloudLit = mix(noirLit, alienLit, uAlienMix);
            vec3 cloudCol = mix(cloudDark, cloudLit, smoothstep(0.25, 0.9, c1));
            col = mix(col, cloudCol, cloud * cloudFade * 0.74);

            // Storm lightning flash across alien cloud deck
            col += vec3(0.38, 0.95, 0.62) * uLightning * cloudFade * (0.25 + 0.75 * cloud) * 0.55;
          }

          // Subtle diffused cold moon halo behind storm clouds
          float moonDot = max(dot(d, uMoonDir), 0.001);
          vec3 moonCol = mix(vec3(0.28, 0.39, 0.62), vec3(0.35, 0.72, 0.46), uAlienMix);
          col += moonCol * pow(moonDot, 24.0) * 0.38;
          col += mix(vec3(0.68, 0.79, 0.98), vec3(0.55, 1.0, 0.72), uAlienMix) * pow(moonDot, 320.0) * 0.55;

          // Keep below-horizon dark slate for seamless fog blend
          if (d.y < 0.0) {
            col = mix(horizonCool * 0.75, vec3(0.03, 0.045, 0.09), clamp(-d.y * 4.0, 0.0, 1.0));
          }

          // Act 4 AI-Slop Apocalypse fever-dream magenta/cyan/gold sky & glitch artifacts
          if (uSlopMix > 0.001) {
            float cyc = uTime * 0.65;
            vec3 slopA = vec3(0.76, 0.09, 0.58); // oversaturated magenta
            vec3 slopB = vec3(0.03, 0.72, 0.85); // electric cyan
            vec3 slopC = vec3(0.88, 0.62, 0.06); // fever-dream gold

            float w1 = 0.5 + 0.5 * sin(d.y * 5.0 + cyc + sin(atan(d.z, d.x) * 3.0));
            float w2 = 0.5 + 0.5 * cos(atan(d.z, d.x) * 2.0 - cyc * 1.3 + d.y * 3.5);
            vec3 slopCol = mix(slopA, slopB, w1);
            slopCol = mix(slopCol, slopC, smoothstep(0.45, 0.95, w2) * 0.72);
            // Darken lower zenith slightly so distant buildings/road stay super readable
            slopCol *= mix(0.32, 0.92, smoothstep(-0.08, 0.42, d.y));

            // Flickering blocky geometry artifacts in the sky dome
            vec2 blockUv = floor(vec2(atan(d.z, d.x) * 9.0, d.y * 18.0));
            float blockRand = hash(blockUv + floor(uTime * 8.0));
            float artifact = step(0.92, blockRand) * smoothstep(0.02, 0.25, d.y);
            slopCol += mix(slopB, slopC, fract(blockRand * 7.3)) * artifact * 0.65;

            // Faint glowing synth-grid lines overhead
            float gridLat = step(0.94, fract(d.y * 16.0 - uTime * 0.5));
            float gridLon = step(0.96, fract(atan(d.z, d.x) * 6.0));
            slopCol += vec3(0.95, 0.35, 0.9) * max(gridLat, gridLon) * smoothstep(0.05, 0.35, d.y) * 0.28;

            col = mix(col, slopCol, clamp(uSlopMix, 0.0, 1.0));
          }

          gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(4.0)), 1.0);
        }
      `,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
    });

    this.mesh = new THREE.Mesh(geometry, this.material);
    this.mesh.frustumCulled = false;
  }

  setAlienAtmosphere(alienMix: number, lightning: number): void {
    this.material.uniforms.uAlienMix.value = alienMix;
    this.material.uniforms.uLightning.value = lightning;
  }

  setSlopMix(slopMix: number): void {
    this.material.uniforms.uSlopMix.value = slopMix;
  }

  update(timeSec: number, cameraPos: THREE.Vector3): void {
    this.material.uniforms.uTime.value = timeSec;
    this.mesh.position.copy(cameraPos);
  }
}
