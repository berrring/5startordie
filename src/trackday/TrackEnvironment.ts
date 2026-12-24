import * as THREE from 'three';
import type { TrackDayLightingId } from './TrackDefinition';

export interface LightingPresetSpec {
  id: TrackDayLightingId;
  label: string;
  zenith: THREE.Color;
  mid: THREE.Color;
  horizon: THREE.Color;
  fogColor: THREE.Color;
  fogDensity: number;
  sunColor: THREE.Color;
  sunIntensity: number;
  sunDir: THREE.Vector3;
  hemiSky: THREE.Color;
  hemiGround: THREE.Color;
  hemiIntensity: number;
  exposure: number;
  bloomStrength: number;
  bloomThreshold: number;
  rainDensity: number;
  wetness: number; // 0..1 clearcoat / spray / low roughness
  lightsOn: boolean;
  envIntensity: number;
}

export const TRACK_LIGHTING_PRESETS: Record<TrackDayLightingId, LightingPresetSpec> = {
  wet_night: {
    id: 'wet_night',
    label: 'Wet Night',
    zenith: new THREE.Color(0x0b152a),
    mid: new THREE.Color(0x1b2e4d),
    horizon: new THREE.Color(0x463a58),
    fogColor: new THREE.Color(0x18263d),
    fogDensity: 0.0038,
    sunColor: new THREE.Color(0xa6c4ff),
    sunIntensity: 1.25,
    sunDir: new THREE.Vector3(0.45, 0.56, -0.35).normalize(),
    hemiSky: new THREE.Color(0x6988cc),
    hemiGround: new THREE.Color(0x28272a),
    hemiIntensity: 0.94,
    exposure: 1.06,
    bloomStrength: 0.28,
    bloomThreshold: 0.94,
    rainDensity: 0.85,
    wetness: 1.0,
    lightsOn: true,
    envIntensity: 1.25,
  },
  golden_hour: {
    id: 'golden_hour',
    label: 'Golden Hour',
    zenith: new THREE.Color(0x2d4a7a),
    mid: new THREE.Color(0x9e6e68),
    horizon: new THREE.Color(0xf2a15c),
    fogColor: new THREE.Color(0x9d6e58),
    fogDensity: 0.0020,
    sunColor: new THREE.Color(0xffbd72),
    sunIntensity: 2.35,
    sunDir: new THREE.Vector3(-0.72, 0.22, -0.65).normalize(),
    hemiSky: new THREE.Color(0x88a8dc),
    hemiGround: new THREE.Color(0x5e412e),
    hemiIntensity: 0.85,
    exposure: 1.02,
    bloomStrength: 0.20,
    bloomThreshold: 0.95,
    rainDensity: 0.0,
    wetness: 0.14,
    lightsOn: false,
    envIntensity: 1.15,
  },
  blue_hour: {
    id: 'blue_hour',
    label: 'Blue Hour Dusk',
    zenith: new THREE.Color(0x132046),
    mid: new THREE.Color(0x3a3264),
    horizon: new THREE.Color(0xb65475),
    fogColor: new THREE.Color(0x2a2d52),
    fogDensity: 0.0036,
    sunColor: new THREE.Color(0xff92ad),
    sunIntensity: 1.18,
    sunDir: new THREE.Vector3(-0.68, 0.16, 0.7).normalize(),
    hemiSky: new THREE.Color(0x6e78c8),
    hemiGround: new THREE.Color(0x2b2434),
    hemiIntensity: 0.78,
    exposure: 1.06,
    bloomStrength: 0.30,
    bloomThreshold: 0.91,
    rainDensity: 0.22,
    wetness: 0.65,
    lightsOn: true,
    envIntensity: 1.22,
  },
  overcast_wet: {
    id: 'overcast_wet',
    label: 'Overcast Wet Day',
    zenith: new THREE.Color(0x3f4c5e),
    mid: new THREE.Color(0x5f6e80),
    horizon: new THREE.Color(0x8d9aa8),
    fogColor: new THREE.Color(0x687686),
    fogDensity: 0.0034,
    sunColor: new THREE.Color(0xdbe6f2),
    sunIntensity: 1.38,
    sunDir: new THREE.Vector3(0.32, 0.72, -0.5).normalize(),
    hemiSky: new THREE.Color(0x9cb0c4),
    hemiGround: new THREE.Color(0x3d434a),
    hemiIntensity: 0.96,
    exposure: 0.94,
    bloomStrength: 0.18,
    bloomThreshold: 0.96,
    rainDensity: 0.45,
    wetness: 0.92,
    lightsOn: false,
    envIntensity: 1.1,
  },
};

export const TRACK_LIGHTING_LIST: LightingPresetSpec[] = [
  TRACK_LIGHTING_PRESETS.wet_night,
  TRACK_LIGHTING_PRESETS.golden_hour,
  TRACK_LIGHTING_PRESETS.blue_hour,
  TRACK_LIGHTING_PRESETS.overcast_wet,
];

export class TrackEnvironment {
  readonly skyMesh: THREE.Mesh;
  private readonly skyMat: THREE.ShaderMaterial;
  private readonly envCache = new Map<TrackDayLightingId, THREE.Texture>();
  private readonly renderer: THREE.WebGLRenderer;

  constructor(renderer: THREE.WebGLRenderer) {
    this.renderer = renderer;
    this.skyMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uZenith: { value: new THREE.Color(0x091020) },
        uMid: { value: new THREE.Color(0x16243d) },
        uHorizon: { value: new THREE.Color(0x3a2f44) },
        uSunDir: { value: new THREE.Vector3(0.45, 0.56, -0.35).normalize() },
        uSunColor: { value: new THREE.Color(0x9ab8ff) },
        uIsSun: { value: 0 },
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
        uniform vec3 uZenith;
        uniform vec3 uMid;
        uniform vec3 uHorizon;
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        uniform float uIsSun;
        varying vec3 vDir;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }
        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }

        void main() {
          vec3 d = normalize(vDir);
          float h = clamp(d.y, 0.0, 1.0);
          vec3 col = mix(uMid, uZenith, pow(max(h, 0.001), 0.58));
          col = mix(col, uHorizon, exp(-h * 4.8));

          if (d.y > 0.01) {
            vec2 cuv = d.xz / (d.y + 0.3) * 1.4 + vec2(uTime * 0.009, uTime * 0.004);
            float cl = noise(cuv) * 0.65 + noise(cuv * 2.3) * 0.35;
            float fade = smoothstep(0.01, 0.25, d.y);
            vec3 clCol = mix(uMid * 0.72, uHorizon * 1.12, smoothstep(0.25, 0.9, cl));
            col = mix(col, clCol, smoothstep(0.4, 0.85, cl) * fade * 0.58);
          }

          float sd = max(dot(d, normalize(uSunDir)), 0.001);
          col += uSunColor * pow(sd, mix(26.0, 18.0, uIsSun)) * mix(0.24, 0.42, uIsSun);
          col += uSunColor * pow(sd, mix(300.0, 220.0, uIsSun)) * mix(0.42, 0.95, uIsSun);

          if (d.y < 0.0) {
            col = mix(uHorizon * 0.68, uZenith * 0.45, clamp(-d.y * 4.0, 0.0, 1.0));
          }
          gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(4.0)), 1.0);
        }
      `,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
    });

    this.skyMesh = new THREE.Mesh(new THREE.SphereGeometry(560, 32, 20), this.skyMat);
    this.skyMesh.frustumCulled = false;
  }

  getEnvironmentTexture(id: TrackDayLightingId): THREE.Texture {
    const cached = this.envCache.get(id);
    if (cached) return cached;

    const p = TRACK_LIGHTING_PRESETS[id];
    const envScene = new THREE.Scene();
    envScene.background = p.horizon.clone().multiplyScalar(0.5);

    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(22, 16, 12),
      new THREE.ShaderMaterial({
        uniforms: {
          uTop: { value: p.zenith },
          uMid: { value: p.horizon },
          uBot: { value: p.hemiGround },
        },
        vertexShader: `varying vec3 vP; void main(){ vP=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
        fragmentShader: `uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uBot; varying vec3 vP; void main(){ float h=vP.y*0.5+0.5; vec3 c=h<0.5?mix(uBot,uMid,h*2.0):mix(uMid,uTop,(h-0.5)*2.0); gl_FragColor=vec4(c,1.0); }`,
        side: THREE.BackSide,
      })
    );
    envScene.add(dome);

    const addPanel = (x: number, y: number, z: number, w: number, h: number, col: THREE.Color, mult: number) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ color: col.clone().multiplyScalar(mult), side: THREE.DoubleSide })
      );
      m.position.set(x, y, z);
      m.lookAt(0, 0, 0);
      envScene.add(m);
    };

    // Primary sun/moon highlight card for crisp clearcoat streaks
    const sp = p.sunDir.clone().multiplyScalar(14);
    addPanel(sp.x, Math.max(2, sp.y), sp.z, 7, 5, p.sunColor, p.id === 'golden_hour' ? 3.2 : 2.1);

    // Overhead skylight card
    addPanel(0, 13, 0, 12, 12, p.hemiSky, p.id === 'overcast_wet' ? 1.8 : 1.15);

    // Track lamp reflection strips on horizon
    const lampCol = p.id === 'wet_night' ? new THREE.Color(0xffbe68) : p.horizon.clone();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      addPanel(Math.cos(a) * 13, 2.2, Math.sin(a) * 13, 4.2, 1.5, lampCol, p.lightsOn ? 2.4 : 1.1);
    }

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    pmrem.compileEquirectangularShader();
    const target = pmrem.fromScene(envScene, 0.04);
    pmrem.dispose();

    envScene.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        if (Array.isArray(obj.material)) obj.material.forEach((mm) => mm.dispose());
        else obj.material.dispose();
      }
    });

    this.envCache.set(id, target.texture);
    return target.texture;
  }

  applyPreset(id: TrackDayLightingId): LightingPresetSpec {
    const p = TRACK_LIGHTING_PRESETS[id];
    this.skyMat.uniforms.uZenith.value.copy(p.zenith);
    this.skyMat.uniforms.uMid.value.copy(p.mid);
    this.skyMat.uniforms.uHorizon.value.copy(p.horizon);
    this.skyMat.uniforms.uSunDir.value.copy(p.sunDir);
    this.skyMat.uniforms.uSunColor.value.copy(p.sunColor);
    this.skyMat.uniforms.uIsSun.value = id === 'golden_hour' ? 1.0 : id === 'blue_hour' ? 0.55 : 0.0;
    return p;
  }

  update(timeSec: number, cameraPos: THREE.Vector3): void {
    this.skyMat.uniforms.uTime.value = timeSec;
    this.skyMesh.position.copy(cameraPos);
  }

  dispose(): void {
    this.skyMesh.geometry.dispose();
    this.skyMat.dispose();
    for (const tex of this.envCache.values()) tex.dispose();
    this.envCache.clear();
  }
}
