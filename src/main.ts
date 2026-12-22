import './style.css';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

import { GameStateManager, type ActController, type GameActState } from './core/GameState';
import { InputManager } from './core/InputManager';
import { AudioEngine } from './core/AudioEngine';
import { CameraRig } from './core/CameraRig';
import { buildNoirCity } from './world/CityGenerator';
import { NightSky } from './world/NightSky';
import { createNoirEnvironment } from './world/NoirEnvironment';
import { SteamSystem } from './world/SteamSystem';
import { RainSystem } from './world/RainSystem';
import { ParticleSystem } from './world/ParticleSystem';
import { Taxi } from './entities/Taxi';
import { PassengerSystem } from './entities/PassengerSystem';
import { HUD } from './ui/HUD';
import { Act1Taxi } from './acts/Act1Taxi';
import { Act2Hitman, type Act2Snapshot } from './acts/Act2Hitman';
import { Act3Ufo, type Act3Snapshot } from './acts/Act3Ufo';

interface DebugHook {
  getState: () => {
    state: GameActState;
    cash: number;
    rating: number;
    ratingTag: string;
    faresCompleted: number;
    contractsCompleted: number;
    weirdness: number;
    muted: boolean;
    speedKmh: number;
    driftIntensity: number;
    taxi: { x: number; z: number; heading: number };
    passenger: ReturnType<PassengerSystem['getSnapshot']>;
    act2: Act2Snapshot;
    act3: Act3Snapshot;
  };
  startShift: () => void;
  nextAct: () => void;
  restart: () => void;
}

declare global {
  interface Window {
    __FIVE_STARS__?: DebugHook;
  }
}

function bootstrap(): void {
  const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
  const uiRoot = document.getElementById('ui-root') as HTMLElement;

  // ================= RENDERER & POST-PROCESSING =================
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const fogColor = new THREE.Color(0x162238);
  scene.background = fogColor;
  scene.fog = new THREE.FogExp2(0x162238, 0.0072);
  scene.environment = createNoirEnvironment(renderer);

  const nightSky = new NightSky();
  scene.add(nightSky.mesh);

  const camera = new THREE.PerspectiveCamera(
    56,
    window.innerWidth / window.innerHeight,
    0.08,
    260
  );
  camera.position.set(0, 6, -12);
  scene.add(camera); // required so FPS weapon viewmodel attached to camera renders

  // Cinematic post-processing: high-threshold bloom + film grain/vignette/split-tone grading
  const composer = new EffectComposer(renderer);
  const renderPass = new RenderPass(scene, camera);
  composer.addPass(renderPass);

  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    0.34, // strength
    0.42, // radius
    0.90  // strict high threshold: only true neon/emissives bloom
  );
  composer.addPass(bloomPass);

  const outputPass = new OutputPass();
  composer.addPass(outputPass);

  const noirGradePass = new ShaderPass({
    uniforms: {
      tDiffuse: { value: null },
      uTime: { value: 0 },
      uGlitch: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D tDiffuse;
      uniform float uTime;
      uniform float uGlitch;
      varying vec2 vUv;

      float grain(vec2 uv, float t) {
        return fract(sin(dot(uv * 820.0 + t * 17.0, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
      }

      void main() {
        vec2 uv = vUv;
        vec3 col;
        if (uGlitch > 0.01) {
          float jitter = sin(uv.y * 90.0 + uTime * 42.0) * 0.012 * uGlitch;
          float shift = 0.016 * uGlitch;
          float r = texture2D(tDiffuse, clamp(uv + vec2(shift + jitter, 0.0), 0.0, 1.0)).r;
          float g = texture2D(tDiffuse, clamp(uv + vec2(jitter, 0.0), 0.0, 1.0)).g;
          float b = texture2D(tDiffuse, clamp(uv - vec2(shift - jitter, 0.0), 0.0, 1.0)).b;
          col = clamp(vec3(r, g, b), vec3(0.0), vec3(8.0));
        } else {
          col = clamp(texture2D(tDiffuse, uv).rgb, vec3(0.0), vec3(8.0));
        }

        // Subtle cool-shadow / warm-highlight filmic split-tone
        float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
        vec3 shadowTint = vec3(0.95, 0.99, 1.06);
        vec3 highTint = vec3(1.04, 1.0, 0.94);
        col *= mix(shadowTint, highTint, smoothstep(0.18, 0.78, lum));

        // Gentle cinematic contrast & saturation balance
        col = mix(vec3(lum), col, 1.08);
        col = pow(max(col, vec3(0.0)), vec3(0.97));

        // Subtle dark vignette + delicate film grain
        vec2 dv = vUv - 0.5;
        float vig = 1.0 - dot(dv, dv) * 0.52;
        col *= clamp(vig, 0.72, 1.0);
        col += grain(vUv, uTime) * 0.022;

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  composer.addPass(noirGradePass);

  // ================= LIGHTING (CINEMATIC RAINY NEO-NOIR) =================
  const hemiLight = new THREE.HemisphereLight(0x5d7ec2, 0x2b221e, 0.78);
  scene.add(hemiLight);

  const moonLight = new THREE.DirectionalLight(0x95b8ff, 1.08);
  moonLight.position.set(42, 68, -28);
  moonLight.castShadow = true;
  moonLight.shadow.mapSize.set(2048, 2048);
  moonLight.shadow.camera.near = 10;
  moonLight.shadow.camera.far = 180;
  const shadowSpan = 56;
  moonLight.shadow.camera.left = -shadowSpan;
  moonLight.shadow.camera.right = shadowSpan;
  moonLight.shadow.camera.top = shadowSpan;
  moonLight.shadow.camera.bottom = -shadowSpan;
  moonLight.shadow.bias = -0.0005;
  scene.add(moonLight);
  scene.add(moonLight.target);

  // Faint cool moonlight rim opposite primary moonlight for crisp wet edge separation
  const rimLight = new THREE.DirectionalLight(0x6d99e8, 0.45);
  rimLight.position.set(-55, 38, 48);
  rimLight.castShadow = false;
  scene.add(rimLight);

  // Pool of 6 warm amber PointLights dynamically tracking nearest streetlights
  const streetLightPool: THREE.PointLight[] = [];
  for (let i = 0; i < 6; i++) {
    const pLight = new THREE.PointLight(0xffb44c, 18, 32, 1.75);
    pLight.position.set(0, 6.5, 0);
    scene.add(pLight);
    streetLightPool.push(pLight);
  }

  // ================= WORLD & ENTITIES =================
  const city = buildNoirCity();
  scene.add(city.group);

  const steam = new SteamSystem(city.manholePositions);
  scene.add(steam.group);

  const taxi = new Taxi();
  scene.add(taxi.root);

  const particles = new ParticleSystem(360);
  scene.add(particles.points);

  const rain = new RainSystem(2800, 190);
  scene.add(rain.group);

  // ================= CORE SYSTEMS =================
  const gameState = new GameStateManager();
  const input = new InputManager();
  const audio = new AudioEngine();
  const cameraRig = new CameraRig(camera);

  const passengers = new PassengerSystem(city.pickupSpots, gameState);
  scene.add(passengers.group);

  const unlockAudio = () => audio.unlock();
  window.addEventListener('pointerdown', unlockAudio, { once: true });
  window.addEventListener('keydown', unlockAudio, { once: true });

  const hud = new HUD(uiRoot, gameState, {
    onStartShift: () => {
      audio.unlock();
      gameState.startShift();
    },
    onReplayAct: () => {
      audio.unlock();
      gameState.restartCurrentAct();
    },
  });

  // Act 1 controller + clean stubs prepared for Acts 2–4
  const act1 = new Act1Taxi({
    gameState,
    input,
    audio,
    cameraRig,
    city,
    particles,
    taxi,
    passengers,
    hud,
    streetLightPool,
  });

  const act2 = new Act2Hitman({
    scene,
    camera,
    canvas,
    gameState,
    input,
    audio,
    cameraRig,
    city,
    particles,
    taxi,
    hud,
    streetLightPool,
  });

  let alienMixState = 0;
  let alienLightningState = 0;
  const noirFogColor = new THREE.Color(0x162238);
  const alienFogColor = new THREE.Color(0x142c24);

  const act3 = new Act3Ufo({
    scene,
    camera,
    canvas,
    gameState,
    input,
    audio,
    cameraRig,
    city,
    particles,
    taxi,
    hud,
    streetLightPool,
    onAtmosphereChange: (alienMix, lightning, glitch) => {
      alienMixState = alienMix;
      alienLightningState = lightning;
      nightSky.setAlienAtmosphere(alienMix, lightning);
      (scene.fog as THREE.FogExp2).color.copy(noirFogColor).lerp(alienFogColor, alienMix);
      (scene.fog as THREE.FogExp2).density = 0.0072 + alienMix * 0.0022;
      noirGradePass.uniforms.uGlitch.value = glitch;
    },
  });

  const makeStubAct = (id: GameActState): ActController => ({
    id,
    enter() {
      // Reserved for future act implementation
    },
    update() {
      // Reserved for future act implementation
    },
    exit() {
      // Reserved for future act implementation
    },
    reset() {
      // Reserved for future act implementation
    },
  });

  const acts = new Map<GameActState, ActController>([
    ['ACT1_TAXI', act1],
    ['ACT2_HITMAN', act2],
    ['ACT3_UFO', act3],
    ['ACT4_GLITCH', makeStubAct('ACT4_GLITCH')],
  ]);

  let currentAct: ActController | null = null;

  gameState.events.on('act:restart', ({ act }) => {
    const controller = acts.get(act);
    if (controller && controller === currentAct) {
      controller.reset();
    }
  });

  gameState.events.on('state:change', ({ to }) => {
    if (to === 'TRANSITION') {
      currentAct?.exit();
      currentAct = null;
      audio.playTeaserSting();
      return;
    }

    const nextController = acts.get(to) ?? null;
    if (nextController !== currentAct) {
      currentAct?.exit();
      currentAct = nextController;
      currentAct?.enter();
    }
  });

  gameState.events.on('fare:pickup', () => audio.playPickup());
  gameState.events.on('fare:dropoff', () => audio.playDropoff());

  // Hotkeys: M (mute), N (skip to next act teaser), R (restart current act)
  input.onKeyPress('KeyM', () => {
    audio.unlock();
    const muted = audio.toggleMute();
    gameState.setMuted(muted);
  });

  input.onKeyPress('KeyN', () => {
    audio.unlock();
    if (gameState.state !== 'TRANSITION') {
      gameState.triggerNextActTeaser();
    }
  });

  input.onKeyPress('KeyR', () => {
    audio.unlock();
    if (gameState.state === 'MENU') {
      gameState.startShift();
    } else {
      gameState.restartCurrentAct();
    }
  });

  // Expose lightweight read-only debug hook for testing/inspection
  window.__FIVE_STARS__ = {
    getState: () => ({
      state: gameState.state,
      cash: gameState.cash,
      rating: gameState.rating,
      ratingTag: gameState.ratingTag,
      faresCompleted: gameState.faresCompleted,
      contractsCompleted: gameState.contractsCompleted,
      weirdness: gameState.weirdness,
      muted: gameState.muted,
      speedKmh: taxi.getSpeedKmh(),
      driftIntensity: taxi.driftIntensity,
      taxi: {
        x: Math.round(taxi.root.position.x * 100) / 100,
        z: Math.round(taxi.root.position.z * 100) / 100,
        heading: Math.round(taxi.heading * 1000) / 1000,
      },
      passenger: passengers.getSnapshot(taxi.root.position),
      act2: act2.getSnapshot(),
      act3: act3.getSnapshot(),
    }),
    startShift: () => {
      audio.unlock();
      gameState.startShift();
    },
    nextAct: () => {
      audio.unlock();
      gameState.triggerNextActTeaser();
    },
    restart: () => {
      audio.unlock();
      gameState.restartCurrentAct();
    },
  };

  // Initialize starting lights & camera orbit position on the title screen
  taxi.reset(0, 0, 0);
  act1.updateStreetlightPool();
  cameraRig.updateMenuOrbit(0.016, taxi.root.position);
  hud.syncScreens('MENU');

  // Resize handler
  const onResize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    composer.setSize(w, h);
    bloomPass.setSize(w, h);
  };
  window.addEventListener('resize', onResize);

  // ================= MAIN LOOP =================
  let lastTime = performance.now();
  let elapsed = 0;

  const tick = (now: number) => {
    requestAnimationFrame(tick);
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;
    elapsed += dt;

    if (gameState.state === 'MENU' || gameState.state === 'TRANSITION') {
      cameraRig.updateMenuOrbit(dt, taxi.root.position);
      audio.updateVehicleAudio(0, 0, 0, false);
    } else if (currentAct) {
      currentAct.update(dt);
    }

    // Keep shadow frustum centered around active player/camera or taxi
    const isOnFoot =
      (gameState.state === 'ACT2_HITMAN' && act2.getSnapshot().phase === 'ON_FOOT') ||
      (gameState.state === 'ACT3_UFO' && act3.getSnapshot().mode === 'ON_FOOT');
    const focus = isOnFoot ? camera.position : taxi.root.position;
    moonLight.position.set(focus.x + 42, 68, focus.z - 28);
    moonLight.target.position.copy(focus);
    moonLight.target.updateMatrixWorld();

    // Update rooftop blinking warning beacons & erratic neon flicker (intensifies in Act 3)
    const blinkOn = Math.sin(elapsed * 3.4) > 0.35;
    for (const beacon of city.blinkingLights) {
      beacon.visible = blinkOn;
    }
    const flickerThreshold = alienMixState > 0.2 ? 0.55 - alienLightningState * 0.2 : 0.84;
    for (const fn of city.flickeringNeons) {
      const wave = Math.sin(elapsed * (alienMixState > 0.2 ? 29 : 19) + fn.seed) * Math.sin(elapsed * 5.3 + fn.seed * 0.4);
      fn.material.emissiveIntensity = wave > flickerThreshold ? fn.baseIntensity * 0.22 : fn.baseIntensity;
    }

    nightSky.update(elapsed, camera.position);
    steam.update(dt);
    particles.update(dt);
    rain.update(elapsed, camera.position);
    noirGradePass.uniforms.uTime.value = elapsed;

    composer.render();
  };

  requestAnimationFrame(tick);
}

bootstrap();
