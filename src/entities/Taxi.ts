import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import type { DriveInput } from '../core/InputManager';
import type { BuildingAABB } from '../world/CityGenerator';
import {
  VEHICLE_LIST,
  getVehicleSpec,
  buildCustomCarVisual,
  type VehicleId,
  type VehicleSpec,
  type BuiltCarVisual,
} from './VehicleCatalog';

const TAXI_MODEL_URL = `${import.meta.env.BASE_URL}models/taxi.glb`;
const TARGET_TAXI_LENGTH = 4.65;
const MAX_TAXI_WIDTH = 2.25;
// Flip to Math.PI if the loaded GLB faces -Z instead of +Z
const MODEL_YAW_OFFSET = 0;

export interface TaxiCollisionInfo {
  impactSpeed: number;
  point: { x: number; z: number };
  normal: { x: number; z: number };
}

export interface TaxiUpdateResult {
  speedMs: number;
  speedKmh: number;
  forwardSpeed: number;
  lateralSpeed: number;
  driftIntensity: number;
  boostCharge: number;
  isBoosting: boolean;
  boostJustTriggered: boolean;
  driftCompletedPoints: number;
  gear: number;
  rpm: number;
  rearLeftWorld: THREE.Vector3;
  rearRightWorld: THREE.Vector3;
  collisions: TaxiCollisionInfo[];
}

function createCheckeredStripeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 32;
  const ctx = canvas.getContext('2d')!;
  const size = 16;
  for (let x = 0; x < canvas.width; x += size) {
    for (let y = 0; y < canvas.height; y += size) {
      const dark = ((x / size) + (y / size)) % 2 === 0;
      ctx.fillStyle = dark ? '#111216' : '#f2c144';
      ctx.fillRect(x, y, size, size);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createTaxiSignTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 96;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#ffcb57';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = '#18181b';
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, canvas.width - 8, canvas.height - 8);

  ctx.fillStyle = '#141418';
  ctx.font = 'bold 60px "Consolas", "Arial", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('TAXI', canvas.width / 2, canvas.height / 2 + 2);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class Taxi {
  readonly root = new THREE.Group();
  private readonly bodyPivot = new THREE.Group();
  private readonly proceduralBodyGroup = new THREE.Group();
  private readonly proceduralWheelsGroup = new THREE.Group();
  private readonly glbWrapper = new THREE.Group();

  private readonly frontLeftPivot = new THREE.Group();
  private readonly frontRightPivot = new THREE.Group();
  private readonly wheelSpinMeshes: THREE.Object3D[] = [];

  private readonly roofSignMat: THREE.MeshStandardMaterial;
  private readonly roofBeaconLight: THREE.PointLight;
  private readonly brakeLightMat: THREE.MeshStandardMaterial;
  private readonly tailGlowLight: THREE.PointLight;
  private readonly headlightCones: THREE.Mesh[] = [];
  private readonly headSpotLights: Array<{
    light: THREE.SpotLight;
    target: THREE.Object3D;
    lens: THREE.Mesh;
    cone: THREE.Mesh;
    side: number;
  }> = [];
  private readonly rearBrakeLenses: Array<{ mesh: THREE.Mesh; side: number }> = [];
  private readonly rearBrakeHalos: Array<{ sprite: THREE.Sprite; side: number }> = [];

  // Physics state (local forward = +Z, left = +X, right = -X)
  public heading = 0;
  public vx = 0;
  public vz = 0;
  public forwardSpeed = 0;
  public lateralSpeed = 0;
  public driftIntensity = 0;
  public boostCharge = 0.55;
  public isBoosting = false;
  public vehicleId: VehicleId = 'taxi';
  public gear = 1;
  public rpm = 0.2;
  public steerSensitivity = 1.0;
  public raceSpeedScale = 1.0;

  private readonly customCarVisuals = new Map<VehicleId, BuiltCarVisual>();
  private glbLoaded = false;
  private prevGear = 1;

  private boostTimer = 0;
  private driftAccum = 0;
  private wasHandbraking = false;
  private readonly exhaustFlames: THREE.Mesh[] = [];

  private steerVisual = 0;
  private rollVisual = 0;
  private pitchVisual = 0;
  private idleTime = 0;
  private occupied = false;

  private readonly wheelRadius = 0.42;
  private readonly rearLeftLocal = new THREE.Vector3(0.95, 0.08, -1.42);
  private readonly rearRightLocal = new THREE.Vector3(-0.95, 0.08, -1.42);
  private readonly rearLeftWorld = new THREE.Vector3();
  private readonly rearRightWorld = new THREE.Vector3();

  constructor() {
    this.root.add(this.bodyPivot);
    this.bodyPivot.add(this.proceduralBodyGroup);
    this.bodyPivot.add(this.glbWrapper);
    this.root.add(this.proceduralWheelsGroup);

    const yellowMat = new THREE.MeshStandardMaterial({
      color: 0xf2b51d,
      emissive: new THREE.Color(0x3a2600),
      emissiveIntensity: 0.35,
      roughness: 0.34,
      metalness: 0.38,
    });
    const darkYellowMat = new THREE.MeshStandardMaterial({
      color: 0xc2850e,
      emissive: new THREE.Color(0x281800),
      emissiveIntensity: 0.25,
      roughness: 0.42,
      metalness: 0.34,
    });
    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 0.2,
      metalness: 0.88,
    });
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.12,
      metalness: 0.82,
    });
    const tireMat = new THREE.MeshStandardMaterial({
      color: 0x15171c,
      roughness: 0.88,
      metalness: 0.06,
    });
    const whitewallMat = new THREE.MeshStandardMaterial({
      color: 0xd8d5cc,
      roughness: 0.65,
      metalness: 0.05,
    });
    const chassisDarkMat = new THREE.MeshStandardMaterial({
      color: 0x12141a,
      roughness: 0.75,
      metalness: 0.3,
    });

    // Underbody chassis
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.32, 4.45), chassisDarkMat);
    chassis.position.set(0, 0.42, 0);
    chassis.castShadow = true;
    chassis.receiveShadow = true;
    this.proceduralBodyGroup.add(chassis);

    // Lower body shell
    const lowerBody = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.56, 4.32), yellowMat);
    lowerBody.position.set(0, 0.82, 0);
    lowerBody.castShadow = true;
    lowerBody.receiveShadow = true;
    this.proceduralBodyGroup.add(lowerBody);

    // Sculpted front hood (vintage 1940s nose)
    const hood = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.34, 1.52), yellowMat);
    hood.position.set(0, 1.18, 1.24);
    hood.rotation.x = 0.05;
    hood.castShadow = true;
    this.proceduralBodyGroup.add(hood);

    // Rounded trunk
    const trunk = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.28, 1.05), yellowMat);
    trunk.position.set(0, 1.13, -1.55);
    trunk.rotation.x = -0.1;
    trunk.castShadow = true;
    this.proceduralBodyGroup.add(trunk);

    // Vintage cabin
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.68, 2.02), yellowMat);
    cabin.position.set(0, 1.44, -0.12);
    cabin.castShadow = true;
    cabin.receiveShadow = true;
    this.proceduralBodyGroup.add(cabin);

    // Slightly inset glossy roof cap
    const roofCap = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.14, 1.88), darkYellowMat);
    roofCap.position.set(0, 1.82, -0.12);
    roofCap.castShadow = true;
    this.proceduralBodyGroup.add(roofCap);

    // Tinted glass wraparound windows
    const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.46, 0.08), glassMat);
    windshield.position.set(0, 1.46, 0.88);
    windshield.rotation.x = -0.18;
    this.proceduralBodyGroup.add(windshield);

    const rearWindow = new THREE.Mesh(new THREE.BoxGeometry(1.46, 0.42, 0.08), glassMat);
    rearWindow.position.set(0, 1.46, -1.12);
    rearWindow.rotation.x = 0.22;
    this.proceduralBodyGroup.add(rearWindow);

    const sideWindowGeo = new THREE.BoxGeometry(0.06, 0.42, 1.56);
    const sideWinL = new THREE.Mesh(sideWindowGeo, glassMat);
    sideWinL.position.set(0.84, 1.47, -0.12);
    this.proceduralBodyGroup.add(sideWinL);

    const sideWinR = new THREE.Mesh(sideWindowGeo, glassMat);
    sideWinR.position.set(-0.84, 1.47, -0.12);
    this.proceduralBodyGroup.add(sideWinR);

    // Checkered taxi stripes along both doors
    const stripeTex = createCheckeredStripeTexture();
    const stripeMat = new THREE.MeshStandardMaterial({
      map: stripeTex,
      roughness: 0.45,
      metalness: 0.15,
    });
    const stripeGeo = new THREE.BoxGeometry(0.03, 0.18, 2.35);
    const stripeL = new THREE.Mesh(stripeGeo, stripeMat);
    stripeL.position.set(0.955, 0.88, -0.05);
    this.proceduralBodyGroup.add(stripeL);

    const stripeR = new THREE.Mesh(stripeGeo, stripeMat);
    stripeR.position.set(-0.955, 0.88, -0.05);
    this.proceduralBodyGroup.add(stripeR);

    // Vintage bulging fenders over all 4 wheels
    const fenderGeo = new THREE.BoxGeometry(0.38, 0.42, 1.15);
    const fenderCoords: Array<[number, number]> = [
      [0.92, 1.38],
      [-0.92, 1.38],
      [0.92, -1.42],
      [-0.92, -1.42],
    ];
    for (const [fx, fz] of fenderCoords) {
      const f = new THREE.Mesh(fenderGeo, darkYellowMat);
      f.position.set(fx, 0.62, fz);
      f.castShadow = true;
      this.proceduralBodyGroup.add(f);
    }

    // Running boards between fenders
    const boardGeo = new THREE.BoxGeometry(0.24, 0.08, 1.68);
    const boardL = new THREE.Mesh(boardGeo, chassisDarkMat);
    boardL.position.set(0.98, 0.34, -0.02);
    this.proceduralBodyGroup.add(boardL);
    const boardR = new THREE.Mesh(boardGeo, chassisDarkMat);
    boardR.position.set(-0.98, 0.34, -0.02);
    this.proceduralBodyGroup.add(boardR);

    // Chrome grille & bumpers
    const grille = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.56, 0.12), chromeMat);
    grille.position.set(0, 0.88, 2.15);
    this.proceduralBodyGroup.add(grille);

    const frontBumper = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.18, 0.24), chromeMat);
    frontBumper.position.set(0, 0.48, 2.28);
    this.proceduralBodyGroup.add(frontBumper);

    const rearBumper = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.18, 0.24), chromeMat);
    rearBumper.position.set(0, 0.48, -2.28);
    this.proceduralBodyGroup.add(rearBumper);

    // Roof TAXI sign beacon (lights up when free)
    const signTex = createTaxiSignTexture();
    this.roofSignMat = new THREE.MeshStandardMaterial({
      map: signTex,
      emissive: new THREE.Color(0xffb833),
      emissiveMap: signTex,
      emissiveIntensity: 2.0,
      roughness: 0.25,
    });
    const signBase = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.08, 0.34), chassisDarkMat);
    signBase.position.set(0, 1.91, 0.2);
    this.proceduralBodyGroup.add(signBase);

    const roofSign = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.24, 0.26), this.roofSignMat);
    roofSign.position.set(0, 2.06, 0.2);
    this.proceduralBodyGroup.add(roofSign);

    // Dedicated warm roof beacon light for both fallback and GLB roof TAXI sign
    this.roofBeaconLight = new THREE.PointLight(0xffbe44, 0.72, 2.1, 2.0);
    this.roofBeaconLight.position.set(0, 2.22, 0.2);
    this.bodyPivot.add(this.roofBeaconLight);

    // Front headlights + real SpotLights + volumetric light cones
    const headlightMat = new THREE.MeshStandardMaterial({
      color: 0xfff8e1,
      emissive: new THREE.Color(0xffebb0),
      emissiveIntensity: 3.1,
      roughness: 0.1,
    });
    const headPodGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.22, 10);
    const lensGeo = new THREE.CircleGeometry(0.15, 10);
    const coneGeo = new THREE.ConeGeometry(2.15, 13.5, 20, 1, true);
    const coneMat = new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color(0xffecc2) },
        uOpacity: { value: 0.17 },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        varying vec3 vNormalView;
        varying vec3 vViewDir;
        void main() {
          vUv = uv;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vNormalView = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor;
        uniform float uOpacity;
        varying vec2 vUv;
        varying vec3 vNormalView;
        varying vec3 vViewDir;
        void main() {
          // Tip is at vUv.y = 1.0 (at headlight), wide end fades out at vUv.y = 0.0
          float fresnel = pow(max(abs(dot(vNormalView, vViewDir)), 0.001), 2.4);
          float lengthFade = smoothstep(0.0, 0.6, vUv.y) * smoothstep(1.0, 0.9, vUv.y);
          float alpha = clamp(fresnel * lengthFade * uOpacity, 0.0, 1.0);
          gl_FragColor = vec4(uColor, alpha);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    for (const side of [-1, 1]) {
      const hx = side * 0.66;
      const pod = new THREE.Mesh(headPodGeo, chromeMat);
      pod.rotation.x = Math.PI / 2;
      pod.position.set(hx, 0.86, 2.1);
      this.proceduralBodyGroup.add(pod);

      const lens = new THREE.Mesh(lensGeo, headlightMat);
      lens.position.set(hx, 0.86, 2.22);
      this.bodyPivot.add(lens);

      const spot = new THREE.SpotLight(0xfff0cc, 30, 56, 0.52, 0.86, 1.55);
      spot.position.set(hx, 0.92, 2.18);
      spot.castShadow = false;
      const target = new THREE.Object3D();
      target.position.set(hx * 0.65, -0.35, 19);
      this.bodyPivot.add(target);
      spot.target = target;
      this.bodyPivot.add(spot);

      const cone = new THREE.Mesh(coneGeo, coneMat);
      // Tip (+Y) maps to -Z (headlight lens); base (-Y) maps forward (+Z) and slightly down (-Y)
      cone.rotation.x = -Math.PI / 2 + 0.05;
      cone.position.set(hx, 0.56, 8.95);
      this.bodyPivot.add(cone);
      this.headlightCones.push(cone);
      this.headSpotLights.push({ light: spot, target, lens, cone, side });
    }

    // Sleek recessed crimson taillights / brake lights + soft glow halo sprites
    this.brakeLightMat = new THREE.MeshStandardMaterial({
      color: 0xff2b36,
      emissive: new THREE.Color(0xff1826),
      emissiveIntensity: 1.65,
      roughness: 0.16,
    });
    const haloCanvas = document.createElement('canvas');
    haloCanvas.width = 64;
    haloCanvas.height = 64;
    const hctx = haloCanvas.getContext('2d')!;
    const hg = hctx.createRadialGradient(32, 32, 2, 32, 32, 32);
    hg.addColorStop(0, 'rgba(255, 70, 80, 0.95)');
    hg.addColorStop(0.35, 'rgba(255, 24, 38, 0.45)');
    hg.addColorStop(1, 'rgba(255, 16, 28, 0)');
    hctx.fillStyle = hg;
    hctx.fillRect(0, 0, 64, 64);
    const haloTex = new THREE.CanvasTexture(haloCanvas);
    haloTex.colorSpace = THREE.SRGBColorSpace;

    const tailGeo = new THREE.BoxGeometry(0.26, 0.085, 0.04);
    for (const side of [-1, 1]) {
      const tail = new THREE.Mesh(tailGeo, this.brakeLightMat);
      tail.position.set(side * 0.68, 0.78, -2.18);
      this.bodyPivot.add(tail);
      this.rearBrakeLenses.push({ mesh: tail, side });

      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: haloTex,
          transparent: true,
          opacity: 0.55,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      halo.position.set(side * 0.68, 0.78, -2.23);
      halo.scale.set(0.68, 0.42, 1);
      this.bodyPivot.add(halo);
      this.rearBrakeHalos.push({ sprite: halo, side });
    }

    // Restrained crimson ground bounce behind bumper
    this.tailGlowLight = new THREE.PointLight(0xff2232, 1.35, 6.8, 2.0);
    this.tailGlowLight.position.set(0, 0.36, -3.15);
    this.bodyPivot.add(this.tailGlowLight);

    // Twin glowing exhaust turbo flame cones
    const flameGeo = new THREE.ConeGeometry(0.18, 1.35, 10, 1, true);
    const flameMat = new THREE.MeshBasicMaterial({
      color: 0x35e6ff,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    for (const side of [-0.52, 0.52]) {
      const f = new THREE.Mesh(flameGeo, flameMat);
      f.rotation.x = Math.PI / 2;
      f.position.set(side, 0.34, -2.85);
      f.visible = false;
      this.bodyPivot.add(f);
      this.exhaustFlames.push(f);
    }

    // 4 wheels with whitewalls & chrome hubcaps
    const buildWheel = (): THREE.Group => {
      const wGroup = new THREE.Group();
      const tire = new THREE.Mesh(
        new THREE.CylinderGeometry(this.wheelRadius, this.wheelRadius, 0.28, 16),
        tireMat
      );
      tire.rotation.z = Math.PI / 2;
      tire.castShadow = true;
      wGroup.add(tire);

      const wall = new THREE.Mesh(
        new THREE.CylinderGeometry(0.3, 0.3, 0.29, 14),
        whitewallMat
      );
      wall.rotation.z = Math.PI / 2;
      wGroup.add(wall);

      const hub = new THREE.Mesh(
        new THREE.CylinderGeometry(0.16, 0.16, 0.31, 10),
        chromeMat
      );
      hub.rotation.z = Math.PI / 2;
      wGroup.add(hub);

      return wGroup;
    };

    const flWheel = buildWheel();
    this.frontLeftPivot.position.set(0.95, this.wheelRadius, 1.38);
    this.frontLeftPivot.add(flWheel);
    this.proceduralWheelsGroup.add(this.frontLeftPivot);
    this.wheelSpinMeshes.push(flWheel);

    const frWheel = buildWheel();
    this.frontRightPivot.position.set(-0.95, this.wheelRadius, 1.38);
    this.frontRightPivot.add(frWheel);
    this.proceduralWheelsGroup.add(this.frontRightPivot);
    this.wheelSpinMeshes.push(frWheel);

    const rlWheel = buildWheel();
    rlWheel.position.set(0.95, this.wheelRadius, -1.42);
    this.proceduralWheelsGroup.add(rlWheel);
    this.wheelSpinMeshes.push(rlWheel);

    const rrWheel = buildWheel();
    rrWheel.position.set(-0.95, this.wheelRadius, -1.42);
    this.proceduralWheelsGroup.add(rrWheel);
    this.wheelSpinMeshes.push(rrWheel);

    this.loadTaxiModel(TAXI_MODEL_URL);
  }

  private loadTaxiModel(url: string): void {
    const loader = new GLTFLoader();
    loader.load(
      url,
      (gltf) => {
        const model = gltf.scene;

        // 1. Align longest horizontal axis with +Z and apply yaw offset
        const rawBox = new THREE.Box3().setFromObject(model);
        const rawSize = rawBox.getSize(new THREE.Vector3());
        if (rawSize.x > rawSize.z) {
          model.rotation.y += Math.PI / 2;
        }
        model.rotation.y += MODEL_YAW_OFFSET;
        model.updateMatrixWorld(true);

        // 2. Uniform scale to match existing road width and collision hull
        const orientedBox = new THREE.Box3().setFromObject(model);
        const orientedSize = orientedBox.getSize(new THREE.Vector3());
        const lengthScale = TARGET_TAXI_LENGTH / Math.max(0.001, orientedSize.z);
        const widthScale = MAX_TAXI_WIDTH / Math.max(0.001, orientedSize.x);
        const scale = Math.min(lengthScale, widthScale);
        model.scale.setScalar(scale);
        model.updateMatrixWorld(true);

        // 3. Center on X/Z and ground tires flush at y = 0
        const scaledBox = new THREE.Box3().setFromObject(model);
        const scaledCenter = scaledBox.getCenter(new THREE.Vector3());
        model.position.set(-scaledCenter.x, -scaledBox.min.y, -scaledCenter.z);
        model.updateMatrixWorld(true);

        // 4. Enable shadows and upgrade body paint to glossy wet MeshPhysicalMaterial (clearcoat!)
        const warmLift = new THREE.Color(0x1f1706);
        const yellowDeepen = new THREE.Color(1.0, 0.85, 0.48);
        model.traverse((obj) => {
          if (!(obj instanceof THREE.Mesh)) return;
          obj.castShadow = true;
          obj.receiveShadow = true;

          const upgradeMat = (m: THREE.Material): THREE.Material => {
            if (m instanceof THREE.MeshStandardMaterial) {
              const hasEmissive =
                m.emissive.r + m.emissive.g + m.emissive.b > 0.01 || Boolean(m.emissiveMap);
              const deepened = m.color.clone();
              // Deepen/saturate bright yellow body paint without darkening rubber/tires
              if (deepened.r > 0.45 && deepened.g > 0.35) {
                deepened.multiply(yellowDeepen);
              }
              const phys = new THREE.MeshPhysicalMaterial({
                color: deepened,
                map: m.map,
                normalMap: m.normalMap,
                roughnessMap: m.roughnessMap,
                metalnessMap: m.metalnessMap,
                emissive: hasEmissive ? m.emissive.clone() : warmLift.clone(),
                emissiveMap: m.emissiveMap,
                emissiveIntensity: hasEmissive ? m.emissiveIntensity : 0.03,
                roughness: Math.min(m.roughness, 0.52),
                metalness: Math.min(m.metalness, 0.38),
                clearcoat: 0.62,
                clearcoatRoughness: 0.28,
                envMapIntensity: 0.58,
                transparent: m.transparent,
                opacity: m.opacity,
              });
              m.dispose();
              return phys;
            }
            return m;
          };

          if (Array.isArray(obj.material)) {
            obj.material = obj.material.map(upgradeMat);
          } else if (obj.material) {
            obj.material = upgradeMat(obj.material);
          }
        });

        // Clear any previous GLB and mount normalized model
        this.glbWrapper.clear();
        this.glbWrapper.add(model);
        this.glbWrapper.updateMatrixWorld(true);

        // 5. Align headlights, cones, brake lights, roof beacon & drift smoke to normalized Box3
        const finalBox = new THREE.Box3().setFromObject(model);
        const size = finalBox.getSize(new THREE.Vector3());
        const min = finalBox.min;
        const max = finalBox.max;

        const frontX = size.x * 0.34;
        const frontY = size.y * 0.42;
        const frontZ = max.z - 0.05;

        for (const h of this.headSpotLights) {
          const hx = h.side * frontX;
          h.lens.position.set(hx, frontY, frontZ + 0.02);
          h.lens.scale.setScalar(0.85);
          h.light.position.set(hx, frontY + 0.04, frontZ);
          h.target.position.set(hx * 0.65, -0.35, frontZ + 17);
          h.cone.position.set(hx, frontY - 0.28, frontZ + 6.75);
        }

        const rearX = size.x * 0.34;
        const rearY = size.y * 0.40;
        const rearZ = min.z - 0.02;
        for (const r of this.rearBrakeLenses) {
          r.mesh.position.set(r.side * rearX, rearY, rearZ);
          r.mesh.scale.set(1.05, 0.95, 0.9);
        }
        for (const h of this.rearBrakeHalos) {
          h.sprite.position.set(h.side * rearX, rearY, rearZ - 0.07);
        }
        this.tailGlowLight.position.set(0, size.y * 0.22, min.z - 0.82);

        this.roofBeaconLight.position.set(0, max.y + 0.22, size.z * 0.04);

        this.rearLeftLocal.set(size.x * 0.44, 0.08, min.z + size.z * 0.22);
        this.rearRightLocal.set(-size.x * 0.44, 0.08, min.z + size.z * 0.22);

        // Hide procedural fallback only if taxi is still active vehicle
        this.glbLoaded = true;
        if (this.vehicleId === 'taxi') {
          this.proceduralBodyGroup.visible = false;
          this.proceduralWheelsGroup.visible = false;
          this.glbWrapper.visible = true;
        } else {
          this.glbWrapper.visible = false;
        }
      },
      undefined,
      (err) => {
        console.warn(`Could not load ${TAXI_MODEL_URL}, keeping procedural taxi fallback.`, err);
      }
    );
  }

  setOccupied(occupied: boolean): void {
    this.occupied = occupied;
    this.roofSignMat.emissiveIntensity = occupied ? 0.22 : 2.1;
    this.roofBeaconLight.intensity = occupied || this.vehicleId !== 'taxi' ? 0.0 : 0.72;
  }

  getVehicleSpec(): VehicleSpec {
    return getVehicleSpec(this.vehicleId);
  }

  setVehicle(id: VehicleId): VehicleSpec {
    this.vehicleId = id;
    const spec = getVehicleSpec(id);
    const isTaxi = id === 'taxi';

    if (isTaxi) {
      this.glbWrapper.visible = this.glbLoaded;
      this.proceduralBodyGroup.visible = !this.glbLoaded;
      this.proceduralWheelsGroup.visible = !this.glbLoaded;
      this.roofBeaconLight.intensity = this.occupied ? 0.0 : 0.72;
      for (const [, v] of this.customCarVisuals) {
        v.group.visible = false;
      }
    } else {
      this.glbWrapper.visible = false;
      this.proceduralBodyGroup.visible = false;
      this.proceduralWheelsGroup.visible = false;
      this.roofBeaconLight.intensity = 0.0;

      if (!this.customCarVisuals.has(id)) {
        const built = buildCustomCarVisual(id);
        this.customCarVisuals.set(id, built);
        this.bodyPivot.add(built.group);
      }
      for (const [vid, v] of this.customCarVisuals) {
        v.group.visible = vid === id;
      }
    }

    // Reposition headlights, taillights, exhaust flames, and drift smoke anchors
    for (const h of this.headSpotLights) {
      h.lens.visible = isTaxi;
      h.lens.position.set(h.side * spec.headlightX, spec.headlightY, spec.headlightZ);
      h.light.position.set(h.side * spec.headlightX, spec.headlightY + 0.06, spec.headlightZ);
      h.cone.position.set(h.side * spec.headlightX, spec.headlightY - 0.3, spec.headlightZ + 6.7);
    }
    for (const rl of this.rearBrakeLenses) {
      rl.mesh.visible = isTaxi;
      rl.mesh.position.set(rl.side * spec.taillightX, spec.taillightY, spec.taillightZ);
    }
    for (const rh of this.rearBrakeHalos) {
      rh.sprite.position.set(rh.side * spec.taillightX, spec.taillightY, spec.taillightZ - 0.06);
    }
    this.tailGlowLight.position.set(0, spec.taillightY - 0.32, spec.taillightZ - 0.9);
    for (let i = 0; i < this.exhaustFlames.length; i++) {
      const side = i === 0 ? -1 : 1;
      this.exhaustFlames[i].position.set(
        side * spec.exhaustX,
        spec.exhaustY,
        spec.exhaustZ - 0.55
      );
    }
    this.rearLeftLocal.set(spec.wheelHalfWidth, 0.08, spec.rearWheelZ);
    this.rearRightLocal.set(-spec.wheelHalfWidth, 0.08, spec.rearWheelZ);

    return spec;
  }

  cycleVehicle(): VehicleSpec {
    const idx = VEHICLE_LIST.findIndex((v) => v.id === this.vehicleId);
    const next = VEHICLE_LIST[(idx + 1) % VEHICLE_LIST.length];
    return this.setVehicle(next.id);
  }

  isOccupied(): boolean {
    return this.occupied;
  }

  reset(x = 0, z = 0, heading = 0): void {
    this.root.position.set(x, 0, z);
    this.heading = heading;
    this.root.rotation.y = heading;
    this.vx = 0;
    this.vz = 0;
    this.forwardSpeed = 0;
    this.lateralSpeed = 0;
    this.driftIntensity = 0;
    this.boostCharge = 0.55;
    this.isBoosting = false;
    this.boostTimer = 0;
    this.driftAccum = 0;
    this.wasHandbraking = false;
    this.gear = 1;
    this.prevGear = 1;
    this.rpm = 0.2;
    for (const f of this.exhaustFlames) f.visible = false;
    this.steerVisual = 0;
    this.rollVisual = 0;
    this.pitchVisual = 0;
    this.bodyPivot.rotation.set(0, 0, 0);
    this.bodyPivot.position.y = 0;
    this.setOccupied(false);
  }

  getSpeedMs(): number {
    return Math.hypot(this.vx, this.vz);
  }

  getSpeedKmh(): number {
    return this.getSpeedMs() * 3.6;
  }

  triggerExternalBoost(durationSec: number): void {
    this.boostTimer = Math.max(this.boostTimer, durationSec);
    this.isBoosting = true;
    this.boostCharge = Math.min(1, this.boostCharge + 0.28);
  }

  update(dt: number, input: DriveInput, aabbs: BuildingAABB[]): TaxiUpdateResult {
    this.idleTime += dt;
    const spec = getVehicleSpec(this.vehicleId);

    // 1. Decompose world velocity into current car basis (forward = +Z, left = +X)
    const sinH = Math.sin(this.heading);
    const cosH = Math.cos(this.heading);
    let vForward = this.vx * sinH + this.vz * cosH;
    let vLateral = this.vx * cosH - this.vz * sinH;
    const speedBefore = Math.hypot(this.vx, this.vz);

    // 2. Drift-to-Boost Nitro logic
    let boostJustTriggered = false;
    let driftCompletedPoints = 0;

    if (input.handbrake && Math.abs(vForward) > 6.5) {
      this.driftAccum += dt;
      this.boostCharge = Math.min(1, this.boostCharge + dt * 0.46);
    }
    if (!input.handbrake && this.wasHandbraking) {
      if (this.driftAccum > 0.35) {
        driftCompletedPoints = Math.min(450, Math.round(this.driftAccum * 190));
        if (input.throttle > 0 && this.boostCharge >= 0.22) {
          this.boostTimer = Math.max(this.boostTimer, 0.7);
          this.boostCharge = Math.max(0, this.boostCharge - 0.22);
          boostJustTriggered = true;
        }
      }
      this.driftAccum = 0;
    }
    this.wasHandbraking = input.handbrake;

    // Manual Nitro ignition with Shift
    if (input.boost && this.boostCharge > 0.08 && !input.handbrake) {
      if (!this.isBoosting && this.boostCharge >= 0.18) {
        boostJustTriggered = true;
      }
      this.boostTimer = Math.max(this.boostTimer, 0.14);
      this.boostCharge = Math.max(0, this.boostCharge - dt * 0.42);
    }

    if (this.boostTimer > 0) {
      this.boostTimer = Math.max(0, this.boostTimer - dt);
      this.isBoosting = true;
    } else {
      this.isBoosting = false;
    }

    // 3. Progressive speed-sensitive steering
    const steerSmooth = 1 - Math.exp(-10.5 * dt);
    this.steerVisual += (input.steer - this.steerVisual) * steerSmooth;

    const absFwd = Math.abs(vForward);
    const steerAuthority = Math.min(1, absFwd / 5.0) * (vForward >= -0.2 ? 1 : -1);
    const highSpeedDamp = 1 / (1 + speedBefore * spec.highSpeedSteerDamp);
    const yawRate =
      (input.handbrake ? spec.steerRate * 1.32 : spec.steerRate) *
      this.steerSensitivity *
      this.steerVisual *
      steerAuthority *
      highSpeedDamp;
    this.heading += yawRate * dt;

    // 4. CRITICAL: Re-project EXISTING world velocity onto NEW forward/left basis
    //    so steering creates true slip-angle momentum instead of turning on rails!
    const nSin = Math.sin(this.heading);
    const nCos = Math.cos(this.heading);
    vForward = this.vx * nSin + this.vz * nCos;
    vLateral = this.vx * nCos - this.vz * nSin;

    // 5. Torque-curved acceleration, clean stop-before-reverse braking & drag
    const maxForward = (this.isBoosting ? spec.boostMaxForward : spec.maxForward) * this.raceSpeedScale;
    const maxReverse = -14.0;
    const speedRatio = Math.min(1, Math.max(0, vForward / Math.max(1, spec.maxForward * this.raceSpeedScale)));
    const torqueCurve = 1.0 - 0.34 * speedRatio * speedRatio;
    let accel = 0;

    if (this.isBoosting) {
      accel = spec.boostAccel * this.raceSpeedScale;
    } else if (input.throttle > 0) {
      accel = vForward < -0.5 ? spec.brakeForce * 1.2 : spec.accel * this.raceSpeedScale * torqueCurve * input.throttle;
    } else if (input.brake > 0) {
      if (vForward > 0.6) {
        accel = -spec.brakeForce * input.brake;
      } else {
        accel = -16.0 * input.brake;
      }
    } else {
      const drag = Math.exp(-0.95 * dt);
      vForward *= drag;
      if (Math.abs(vForward) < 0.08) vForward = 0;
    }

    // Gentle handbrake decel so drifts carry fluid momentum around intersections
    if (input.handbrake) {
      const hbDecel = 5.2 * dt;
      if (vForward > 0) vForward = Math.max(0, vForward - hbDecel);
      else if (vForward < 0) vForward = Math.min(0, vForward + hbDecel);
    }

    vForward = Math.max(maxReverse, Math.min(maxForward, vForward + accel * dt));

    // 6. Progressive lateral tire grip + gentle counter-steer drift stabilization
    const lateralGrip = input.handbrake ? spec.driftGrip : spec.grip;
    vLateral *= Math.exp(-lateralGrip * dt);

    if (input.handbrake && absFwd > 6.5 && Math.abs(this.steerVisual) > 0.08) {
      vLateral -= this.steerVisual * spec.driftAssist * dt;
    }
    // Clamp extreme sideways spinout
    vLateral = Math.max(-19, Math.min(19, vLateral));

    // 7. Reconstruct world velocity & advance position
    this.vx = nSin * vForward + nCos * vLateral;
    this.vz = nCos * vForward - nSin * vLateral;
    this.root.position.x += this.vx * dt;
    this.root.position.z += this.vz * dt;

    // Airtight 3-sphere collinear hull depenetration against all building AABBs
    const collisions = this.resolveCollisions(aabbs);

    // Refresh decomposed speeds after collision response
    this.forwardSpeed = this.vx * nSin + this.vz * nCos;
    this.lateralSpeed = this.vx * nCos - this.vz * nSin;

    // 8. 6-Speed Automatic Gearbox & RPM simulation
    const normGear = Math.min(1, Math.max(0, Math.abs(this.forwardSpeed) / spec.maxForward));
    if (this.forwardSpeed < -0.5) {
      this.gear = 1;
      this.rpm = 0.25 + Math.min(0.6, Math.abs(this.forwardSpeed) / 14 * 0.6);
    } else {
      const rawGear = Math.min(6, Math.max(1, Math.floor(normGear * 5.8) + 1));
      this.gear = rawGear;
      const bandLow = (rawGear - 1) / 5.8;
      const bandPos = Math.min(1, Math.max(0, (normGear - bandLow) * 5.8));
      const targetRpm = Math.min(1, 0.22 + bandPos * 0.72 + (this.isBoosting ? 0.14 : 0));
      this.rpm += (targetRpm - this.rpm) * (1 - Math.exp(-10 * dt));
    }
    this.prevGear = this.gear;
    void this.prevGear;

    // Drift intensity (0..1)
    const slipSpeed = Math.abs(this.lateralSpeed);
    const speedNorm = Math.min(1, Math.hypot(this.vx, this.vz) / 14);
    const rawDrift =
      (input.handbrake && speedNorm > 0.3 ? 0.52 : 0) + Math.min(1, slipSpeed / 7.2);
    this.driftIntensity = Math.min(1, rawDrift * speedNorm);

    // Apply transform & visual body dynamics
    this.root.rotation.y = this.heading;

    const wheelAngle = (this.forwardSpeed * dt) / this.wheelRadius;
    const activeCustom = this.vehicleId === 'taxi' ? undefined : this.customCarVisuals.get(this.vehicleId);
    if (activeCustom) {
      for (const w of activeCustom.wheelSpinMeshes) {
        w.rotation.x += wheelAngle;
      }
      activeCustom.frontLeftPivot.rotation.y = this.steerVisual * 0.44;
      activeCustom.frontRightPivot.rotation.y = this.steerVisual * 0.44;
    } else {
      for (const w of this.wheelSpinMeshes) {
        w.rotation.x += wheelAngle;
      }
      this.frontLeftPivot.rotation.y = this.steerVisual * 0.46;
      this.frontRightPivot.rotation.y = this.steerVisual * 0.46;
    }

    // Tuned per-car body roll, nose dive on braking, squat on boost/acceleration
    const speedFactor = Math.min(1, Math.abs(this.forwardSpeed) / 15);
    const targetRoll =
      (this.steerVisual * speedFactor * 0.125 + (this.lateralSpeed / 16) * 0.065) *
      spec.bodyRollScale;
    const isBraking =
      (input.brake > 0 && this.forwardSpeed > 0.5) ||
      (input.handbrake && this.forwardSpeed > 1.5);
    const targetPitch = (this.isBoosting
      ? -0.08
      : isBraking
        ? 0.075
        : input.throttle > 0
          ? -0.045 * input.throttle
          : 0) * Math.max(0.55, spec.bodyRollScale);

    const bodyBlend = 1 - Math.exp(-10.5 * dt);
    this.rollVisual += (targetRoll - this.rollVisual) * bodyBlend;
    this.pitchVisual += (targetPitch - this.pitchVisual) * bodyBlend;

    // Exhaust turbo flame flicker
    for (const f of this.exhaustFlames) {
      f.visible = this.isBoosting;
      if (this.isBoosting) {
        const s = 0.8 + Math.random() * 0.65;
        f.scale.set(0.85 + Math.random() * 0.3, s, 0.85 + Math.random() * 0.3);
        const fm = f.material as THREE.MeshBasicMaterial;
        fm.color.setHex(Math.random() > 0.35 ? 0x35e6ff : 0xffaa22);
      }
    }

    // Subtle engine idle hum bounce
    this.bodyPivot.rotation.z = this.rollVisual;
    this.bodyPivot.rotation.x = this.pitchVisual;
    this.bodyPivot.position.y = Math.sin(this.idleTime * 22) * 0.006;

    // Sleek brake light glow flare + halo sprite intensity
    const brakeIntensity = isBraking ? 4.4 : 2.25;
    this.brakeLightMat.emissiveIntensity = brakeIntensity;
    if (activeCustom) {
      activeCustom.brakeMat.emissiveIntensity = brakeIntensity;
    }
    this.tailGlowLight.intensity = isBraking ? 4.2 : 1.5;
    for (const h of this.rearBrakeHalos) {
      const sm = h.sprite.material as THREE.SpriteMaterial;
      sm.opacity = isBraking ? 0.92 : 0.54;
      const sx = isBraking ? 0.95 : 0.68;
      h.sprite.scale.set(sx, isBraking ? 0.54 : 0.4, 1);
    }

    // Softly attenuate headlights when parked inches from a wall
    const wallDist = this.getForwardWallDistance(aabbs, 7.5);
    const proximity = Math.min(1, Math.max(0, wallDist / 7.5));
    const spotIntensity = 9 + proximity * 21;
    for (const h of this.headSpotLights) {
      h.light.intensity = spotIntensity;
    }

    // Slight cone flicker for rainy atmosphere + proximity fade
    const coneOpacity = 0.03 + proximity * 0.075 + Math.sin(this.idleTime * 11) * 0.005;
    for (const c of this.headlightCones) {
      const mat = c.material as THREE.ShaderMaterial;
      if (mat.uniforms?.uOpacity) {
        mat.uniforms.uOpacity.value = coneOpacity;
      }
    }

    // Update rear tire world anchors for drift smoke particles
    this.rearLeftWorld
      .copy(this.rearLeftLocal)
      .applyAxisAngle(THREE.Object3D.DEFAULT_UP, this.heading)
      .add(this.root.position);
    this.rearRightWorld
      .copy(this.rearRightLocal)
      .applyAxisAngle(THREE.Object3D.DEFAULT_UP, this.heading)
      .add(this.root.position);

    return {
      speedMs: Math.hypot(this.vx, this.vz),
      speedKmh: this.getSpeedKmh(),
      forwardSpeed: this.forwardSpeed,
      lateralSpeed: this.lateralSpeed,
      driftIntensity: this.driftIntensity,
      boostCharge: this.boostCharge,
      isBoosting: this.isBoosting,
      boostJustTriggered,
      driftCompletedPoints,
      gear: this.gear,
      rpm: this.rpm,
      rearLeftWorld: this.rearLeftWorld,
      rearRightWorld: this.rearRightWorld,
      collisions,
    };
  }

  private resolveCollisions(aabbs: BuildingAABB[]): TaxiCollisionInfo[] {
    const offsets = [-1.15, 0, 1.15];
    const radius = 1.12;
    const events: TaxiCollisionInfo[] = [];
    let bestImpact = 0;
    let bestEvent: TaxiCollisionInfo | null = null;

    const sinH = Math.sin(this.heading);
    const cosH = Math.cos(this.heading);

    for (let iter = 0; iter < 3; iter++) {
      for (const offset of offsets) {
        const sx = this.root.position.x + sinH * offset;
        const sz = this.root.position.z + cosH * offset;

        for (const box of aabbs) {
          const cx = Math.max(box.minX, Math.min(sx, box.maxX));
          const cz = Math.max(box.minZ, Math.min(sz, box.maxZ));

          const dx = sx - cx;
          const dz = sz - cz;
          const distSq = dx * dx + dz * dz;

          if (distSq >= radius * radius) continue;

          let nx = 0;
          let nz = 0;
          let pen = 0;

          if (distSq > 1e-6) {
            const dist = Math.sqrt(distSq);
            nx = dx / dist;
            nz = dz / dist;
            pen = radius - dist;
          } else {
            // Sphere center fell directly inside box: eject out shortest face
            const dl = sx - box.minX;
            const dr = box.maxX - sx;
            const dt = sz - box.minZ;
            const db = box.maxZ - sz;
            const m = Math.min(dl, dr, dt, db);
            if (m === dl) {
              nx = -1;
              pen = dl + radius;
            } else if (m === dr) {
              nx = 1;
              pen = dr + radius;
            } else if (m === dt) {
              nz = -1;
              pen = dt + radius;
            } else {
              nz = 1;
              pen = db + radius;
            }
          }

          // Push taxi out strictly by translation so it never gets wedged
          this.root.position.x += nx * pen;
          this.root.position.z += nz * pen;

          // Slide smoothly along wall (remove inward normal velocity, keep tangential speed)
          const vn = this.vx * nx + this.vz * nz;
          if (vn < 0) {
            const impactSpeed = -vn;
            const tx = -nz;
            const tz = nx;
            const vt = this.vx * tx + this.vz * tz;

            const bounce = impactSpeed * 0.14;
            const slideKeep = vt * 0.88;
            this.vx = nx * bounce + tx * slideKeep;
            this.vz = nz * bounce + tz * slideKeep;

            if (iter === 0 && impactSpeed > 3.2 && impactSpeed > bestImpact) {
              bestImpact = impactSpeed;
              bestEvent = {
                impactSpeed,
                point: { x: cx, z: cz },
                normal: { x: nx, z: nz },
              };
            }
          }
        }
      }
    }

    if (bestEvent) {
      events.push(bestEvent);
    }

    return events;
  }

  private getForwardWallDistance(aabbs: BuildingAABB[], maxDist: number): number {
    const sinH = Math.sin(this.heading);
    const cosH = Math.cos(this.heading);
    const ox = this.root.position.x + sinH * 2.2;
    const oz = this.root.position.z + cosH * 2.2;
    const invDx = Math.abs(sinH) > 1e-5 ? 1 / sinH : 1e9;
    const invDz = Math.abs(cosH) > 1e-5 ? 1 / cosH : 1e9;

    let closest = maxDist;
    for (const b of aabbs) {
      const t1x = (b.minX - ox) * invDx;
      const t2x = (b.maxX - ox) * invDx;
      const t1z = (b.minZ - oz) * invDz;
      const t2z = (b.maxZ - oz) * invDz;

      const tmin = Math.max(Math.min(t1x, t2x), Math.min(t1z, t2z));
      const tmax = Math.min(Math.max(t1x, t2x), Math.max(t1z, t2z));
      if (tmax >= 0 && tmin <= tmax && tmin < closest) {
        closest = Math.max(0, tmin);
      }
    }
    return closest;
  }

  getTaxiAABB(): BuildingAABB {
    const sinAbs = Math.abs(Math.sin(this.heading));
    const cosAbs = Math.abs(Math.cos(this.heading));
    const halfX = cosAbs * 1.15 + sinAbs * 2.35;
    const halfZ = sinAbs * 1.15 + cosAbs * 2.35;
    return {
      minX: this.root.position.x - halfX,
      maxX: this.root.position.x + halfX,
      minZ: this.root.position.z - halfZ,
      maxZ: this.root.position.z + halfZ,
      height: 1.75,
    };
  }
}
