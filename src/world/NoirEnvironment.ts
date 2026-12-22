import * as THREE from 'three';

/**
 * Generates a lightweight moody night-city PMREM environment map so wet asphalt,
 * brick facades, clearcoated taxi paint, chrome trim, and wet glass catch authentic
 * sodium-amber, cyan/magenta neon, and cool moonlight specular reflections.
 */
export function createNoirEnvironment(renderer: THREE.WebGLRenderer): THREE.Texture {
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x0b1222);

  // Night gradient enclosure
  const domeMat = new THREE.ShaderMaterial({
    vertexShader: /* glsl */ `
      varying vec3 vPos;
      void main() {
        vPos = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vPos;
      void main() {
        float h = clamp(vPos.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 bottom = vec3(0.04, 0.05, 0.09);
        vec3 horizon = vec3(0.18, 0.22, 0.34);
        vec3 top = vec3(0.09, 0.16, 0.30);
        vec3 col = h < 0.5
          ? mix(bottom, horizon, h * 2.0)
          : mix(horizon, top, (h - 0.5) * 2.0);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
    side: THREE.BackSide,
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(20, 16, 12), domeMat);
  envScene.add(dome);

  const addPanel = (
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    colorHex: number,
    intensity: number
  ) => {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(colorHex).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    envScene.add(m);
  };

  // Cool overhead moonlight skylight card
  addPanel(5, 11, -4, 9, 9, 0x99bfff, 1.85);
  addPanel(-7, 9, 6, 8, 6, 0x5c85d6, 1.05);

  // Warm sodium-vapor streetlamp pools around horizon
  addPanel(10, 2.5, 4, 4.5, 1.8, 0xffb84c, 2.8);
  addPanel(-10, 2.5, -5, 4.5, 1.8, 0xffaa3d, 2.6);
  addPanel(3, 2.8, -11, 5.0, 1.6, 0xffca72, 2.3);
  addPanel(-4, 2.2, 10, 4.2, 1.6, 0xff9e38, 2.1);

  // Moody cyan & magenta neon bounce strips
  addPanel(9, 1.6, -7, 3.8, 1.3, 0x45d6ff, 2.1);
  addPanel(-9, 1.8, 7, 3.6, 1.3, 0xff4c9a, 1.8);
  addPanel(0, 1.5, 11, 4.0, 1.0, 0x62cfff, 1.5);

  // Faint warm lit window clusters along horizon walls
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.25;
    addPanel(
      Math.cos(a) * 12,
      4.5 + (i % 2) * 1.8,
      Math.sin(a) * 12,
      2.2,
      2.8,
      i % 3 === 0 ? 0x8cc2e0 : 0xffcb82,
      1.15
    );
  }

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const target = pmrem.fromScene(envScene, 0.045);

  // Dispose temporary studio objects
  envScene.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry.dispose();
      if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
      else obj.material.dispose();
    }
  });
  pmrem.dispose();

  return target.texture;
}
