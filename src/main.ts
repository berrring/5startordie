import './style.css';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

import { GameStateManager, type ActController, type GameActState } from './core/GameState';
import { InputManager } from './core/InputManager';
import { AudioEngine } from './core/AudioEngine';
import { CameraRig } from './core/CameraRig';
import { buildNoirCity } from './world/CityGenerator';
import { RainSystem } from './world/RainSystem';
import { ParticleSystem } from './world/ParticleSystem';
import { Taxi } from './entities/Taxi';
import { PassengerSystem } from './entities/PassengerSystem';
import { HUD } from './ui/HUD';
import { Act1Taxi } from './acts/Act1Taxi';

interface DebugHook {
  getState: () => {
    state: GameActState;
    cash: number;
    rating: number;
    faresCompleted: number;
    weirdness: number;
    muted: boolean;
    speedKmh: number;
    driftIntensity: number;
    taxi: { x: number; z: number; heading: number };
    passenger: ReturnType<PassengerSystem['getSnapshot']>;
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
  const skyColor = new THREE.Color(0x0d1428);
  scene.background = skyColor;
  scene.fog = new THREE.FogExp2(0x0d1428, 0.0082);

  const camera = new THREE.PerspectiveCamera(
    56,
    window.innerWidth / window.innerHeight,
    0.25,
    260
  );
  camera.position.set(0, 6, -12);

  // Carefully tuned bloom: subtle glow on neon, headlights, taillights without washing out scene
  const composer = new EffectComposer(renderer);
  const renderPass = new RenderPass(scene, camera);
  composer.addPass(renderPass);

  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    0.38, // strength
    0.36, // radius
    0.82 // threshold
  );
  composer.addPass(bloomPass);

  const outputPass = new OutputPass();
  composer.addPass(outputPass);

  // ================= LIGHTING (MIDNIGHT NOIR) =================
  const hemiLight = new THREE.HemisphereLight(0x6382c4, 0x261d18, 1.15);
  scene.add(hemiLight);

  const moonLight = new THREE.DirectionalLight(0x8bb2ff, 1.15);
  moonLight.position.set(42, 68, -28);
  moonLight.castShadow = true;
  moonLight.shadow.mapSize.set(1024, 1024);
  moonLight.shadow.camera.near = 10;
  moonLight.shadow.camera.far = 180;
  const shadowSpan = 52;
  moonLight.shadow.camera.left = -shadowSpan;
  moonLight.shadow.camera.right = shadowSpan;
  moonLight.shadow.camera.top = shadowSpan;
  moonLight.shadow.camera.bottom = -shadowSpan;
  moonLight.shadow.bias = -0.0008;
  scene.add(moonLight);
  scene.add(moonLight.target);

  // Faint cool moonlight rim opposite primary moonlight for street/curb depth
  const rimLight = new THREE.DirectionalLight(0x7ca8f5, 0.52);
  rimLight.position.set(-55, 38, 48);
  rimLight.castShadow = false;
  scene.add(rimLight);

  // Pool of 6 warm amber PointLights dynamically tracking nearest streetlights
  const streetLightPool: THREE.PointLight[] = [];
  for (let i = 0; i < 6; i++) {
    const pLight = new THREE.PointLight(0xffb44c, 22, 34, 1.7);
    pLight.position.set(0, 6.5, 0);
    scene.add(pLight);
    streetLightPool.push(pLight);
  }

  // ================= WORLD & ENTITIES =================
  const city = buildNoirCity();
  scene.add(city.group);

  const taxi = new Taxi();
  scene.add(taxi.root);

  const particles = new ParticleSystem(300);
  scene.add(particles.points);

  const rain = new RainSystem(2400);
  scene.add(rain.mesh);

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
    ['ACT2_HITMAN', makeStubAct('ACT2_HITMAN')],
    ['ACT3_UFO', makeStubAct('ACT3_UFO')],
    ['ACT4_GLITCH', makeStubAct('ACT4_GLITCH')],
  ]);

  let currentAct: ActController | null = null;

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
      faresCompleted: gameState.faresCompleted,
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

    // Keep shadow frustum centered around taxi
    moonLight.position.set(
      taxi.root.position.x + 42,
      68,
      taxi.root.position.z - 28
    );
    moonLight.target.position.copy(taxi.root.position);
    moonLight.target.updateMatrixWorld();

    // Update rooftop blinking warning beacons
    const blinkOn = Math.sin(elapsed * 3.4) > 0.35;
    for (const beacon of city.blinkingLights) {
      beacon.visible = blinkOn;
    }

    particles.update(dt);
    rain.update(elapsed, camera.position);

    composer.render();
  };

  requestAnimationFrame(tick);
}

bootstrap();
