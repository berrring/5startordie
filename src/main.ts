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
import { CityChaos } from './world/CityChaos';
import { NightSky } from './world/NightSky';
import { createNoirEnvironment } from './world/NoirEnvironment';
import { SteamSystem } from './world/SteamSystem';
import { RainSystem } from './world/RainSystem';
import { ParticleSystem } from './world/ParticleSystem';
import { Taxi } from './entities/Taxi';
import type { VehicleId } from './entities/VehicleCatalog';
import { PassengerSystem } from './entities/PassengerSystem';
import { RadioPlayer } from './core/RadioPlayer';
import { SettingsManager, type GameSettings } from './core/Settings';
import { HUD } from './ui/HUD';
import { FreeRoam } from './acts/FreeRoam';
import { RaceMode, type RaceConfig, type RaceHudSnapshot } from './acts/RaceMode';
import { TrackDayController } from './trackday/TrackDayController';
import type { TrackId } from './world/TrackGenerator';
import { Act1Taxi } from './acts/Act1Taxi';
import { Act2Hitman, type Act2Snapshot } from './acts/Act2Hitman';
import { Act3Ufo, type Act3Snapshot } from './acts/Act3Ufo';
import { Act4Glitch, type Act4Snapshot } from './acts/Act4Glitch';

interface DebugHook {
  getState: () => {
    state: GameActState;
    cash: number;
    score: number;
    combo: number;
    rating: number;
    ratingTag: string;
    faresCompleted: number;
    contractsCompleted: number;
    weirdness: number;
    muted: boolean;
    speedKmh: number;
    driftIntensity: number;
    boostCharge: number;
    vehicleId: VehicleId;
    gear: number;
    cameraMode: string;
    radio: ReturnType<RadioPlayer['getState']>;
    taxi: { x: number; z: number; heading: number };
    passenger: ReturnType<PassengerSystem['getSnapshot']>;
    race: RaceHudSnapshot;
    settings: GameSettings;
    act2: Act2Snapshot;
    act3: Act3Snapshot;
    act4: Act4Snapshot;
  };
  startShift: () => void;
  startFreeRoam: () => void;
  startRace: (trackId?: TrackId) => void;
  startTrackDay: () => void;
  nextAct: () => void;
  restart: () => void;
  trackDay?: () => ReturnType<TrackDayController['getDebugState']>;
  trackDayTeleport?: (u: number) => void;
  trackDayLighting?: (id: 'wet_night' | 'golden_hour' | 'blue_hour' | 'overcast_wet') => void;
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
  const noirEnvTex = createNoirEnvironment(renderer);
  scene.environment = noirEnvTex;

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

  const particles = new ParticleSystem(480);
  scene.add(particles.points);

  const rain = new RainSystem(2800, 190);
  scene.add(rain.group);

  // ================= CORE SYSTEMS =================
  const gameState = new GameStateManager();
  const input = new InputManager();
  const settings = new SettingsManager();
  const audio = new AudioEngine();
  const radio = new RadioPlayer();
  void radio.init();
  const cameraRig = new CameraRig(camera);

  const passengers = new PassengerSystem(city.pickupSpots, gameState);
  scene.add(passengers.group);

  const unlockAudio = () => audio.unlock();
  window.addEventListener('pointerdown', unlockAudio, { once: true });
  window.addEventListener('keydown', unlockAudio, { once: true });

  const selectVehicle = (id: VehicleId, announce = true) => {
    const spec = taxi.setVehicle(id);
    audio.setVehicleProfile(id);
    hud.setActiveVehicleUI(id);
    if (announce) {
      audio.unlock();
      audio.playCarSwitch();
      hud.showToast(`${spec.name} · ${spec.drivetrain}`, 'info');
    }
  };

  let raceModeRef: RaceMode | null = null;

  const hud = new HUD(uiRoot, gameState, {
    onStartShift: () => {
      audio.unlock();
      gameState.startShift();
      if (!radio.getState().playing) radio.play();
    },
    onStartAct: (act) => {
      audio.unlock();
      gameState.startAct(act);
      if (!radio.getState().playing) radio.play();
    },
    onStartFreeRoam: () => {
      audio.unlock();
      gameState.startFreeRoam();
      if (!radio.getState().playing) radio.play();
    },
    onStartRace: (cfg: RaceConfig) => {
      audio.unlock();
      raceModeRef?.configure(cfg);
      gameState.startRace();
      if (!radio.getState().playing) radio.play();
    },
    onStartTrackDay: () => {
      audio.unlock();
      gameState.startTrackDay();
    },
    onSelectVehicle: (id) => selectVehicle(id, true),
    onReplayAct: () => {
      audio.unlock();
      gameState.restartCurrentAct();
    },
    onReturnToMenu: () => {
      audio.unlock();
      gameState.returnToMenu();
    },
    onAcceptCookies: () => {
      audio.unlock();
      audio.playErrorBeep();
      gameState.addCash(5);
      hud.showToast('+$5 data synergy bonus', 'gold');
    },
    onRadioToggle: () => {
      audio.unlock();
      radio.togglePlay();
    },
    onRadioPrev: () => {
      audio.unlock();
      radio.prev();
    },
    onRadioNext: () => {
      audio.unlock();
      radio.next();
    },
    onRadioVolume: (vol) => {
      settings.update({ musicVolume: vol });
    },
    onRadioFiles: (files) => {
      audio.unlock();
      const added = radio.addLocalFiles(files);
      if (added > 0) {
        hud.showToast(`Loaded ${added} local track${added > 1 ? 's' : ''} into radio`, 'gold');
      }
    },
    onRadioMode: (mode) => {
      audio.unlock();
      radio.setMode(mode);
    },
    onRadioYouTubeUrl: (url) => {
      audio.unlock();
      const res = radio.loadYouTubeUrl(url);
      if (res.ok) {
        hud.showToast(`Streaming: ${res.label}`, 'gold');
      }
    },
    onSettingsChange: (partial) => {
      settings.update(partial);
    },
    onSettingsReset: () => {
      settings.reset();
      hud.showToast('Settings reset to defaults', 'info');
    },
  });

  radio.mountYouTubeContainer(hud.getYouTubeMountElement());
  radio.onChange((st) => hud.updateRadioState(st));
  radio.onNotice((msg, tone) => hud.showToast(msg, tone));

  // Full-window drag-and-drop for local MP3/WAV/OGG/M4A playlists
  window.addEventListener('dragover', (e) => {
    e.preventDefault();
  });
  window.addEventListener('drop', (e) => {
    e.preventDefault();
    if (e.dataTransfer?.files && e.dataTransfer.files.length > 0) {
      audio.unlock();
      const added = radio.addLocalFiles(e.dataTransfer.files);
      if (added > 0) {
        hud.showToast(`Added ${added} track${added > 1 ? 's' : ''} to radio!`, 'gold');
      }
    }
  });

  const cityChaos = new CityChaos(gameState, audio, cameraRig, particles, hud);
  scene.add(cityChaos.group);

  const applySettingsToSystems = (s: GameSettings) => {
    hud.applySettings(s);
    audio.setVolumes(s.masterVolume, s.sfxVolume);
    radio.setMasterVolume(s.masterVolume);
    radio.setVolume(s.musicVolume);
    taxi.steerSensitivity = s.steerSensitivity;
    cameraRig.viewMode = s.defaultCamera;

    if (s.graphics === 'LOW') {
      renderer.setPixelRatio(1);
      city.reflector.visible = false;
      rain.setDensity(0.3);
      bloomPass.enabled = false;
      noirGradePass.enabled = false;
      cityChaos.setMaxActiveTraffic(8);
    } else if (s.graphics === 'MEDIUM') {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.35));
      city.reflector.visible = true;
      rain.setDensity(0.62);
      bloomPass.enabled = true;
      noirGradePass.enabled = true;
      cityChaos.setMaxActiveTraffic(16);
    } else {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      city.reflector.visible = true;
      rain.setDensity(1.0);
      bloomPass.enabled = true;
      noirGradePass.enabled = true;
      cityChaos.setMaxActiveTraffic(24);
    }
    renderer.setSize(window.innerWidth, window.innerHeight);
    composer.setSize(window.innerWidth, window.innerHeight);
    bloomPass.setSize(window.innerWidth, window.innerHeight);
  };
  settings.onChange(applySettingsToSystems);

  const raceMode = new RaceMode({
    scene,
    gameState,
    input,
    audio,
    cameraRig,
    particles,
    taxi,
    hud,
    streetLightPool,
  });
  raceModeRef = raceMode;

  const trackDay = new TrackDayController({
    scene,
    renderer,
    camera,
    bloomPass,
    rain,
    particles,
    gameState,
    input,
    radio,
    streetLightPool,
    hemiLight,
    sunLight: moonLight,
    uiParent: uiRoot,
    onEnvironmentSwap: (tex) => {
      scene.environment = tex ?? noirEnvTex;
    },
  });

  const freeRoam = new FreeRoam({
    gameState,
    input,
    audio,
    cameraRig,
    city,
    cityChaos,
    particles,
    taxi,
    hud,
    streetLightPool,
  });

  // Act 1 controller + clean hooks for Acts 2–4
  const act1 = new Act1Taxi({
    gameState,
    input,
    audio,
    cameraRig,
    city,
    cityChaos,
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
    cityChaos,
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
    cityChaos,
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

  let slopMixState = 0;
  let slopRollRad = 0;
  let slopFovOffset = 0;
  const originalNeonEmissives = city.flickeringNeons.map((fn) => fn.material.emissive.clone());

  const act4 = new Act4Glitch({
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
    onAtmosphereChange: (slopMix, glitch, fovBreath, rollRad) => {
      slopMixState = slopMix;
      slopFovOffset = fovBreath;
      slopRollRad = rollRad;
      nightSky.setSlopMix(slopMix);
      if (slopMix > 0.01) {
        // Cycle fog smoothly across readable dark fever-dream magenta/cyan/gold tones
        const hue = (performance.now() * 0.00018) % 1;
        const c = new THREE.Color().setHSL(hue, 0.58, 0.14);
        (scene.fog as THREE.FogExp2).color.copy(noirFogColor).lerp(c, slopMix * 0.72);
        (scene.fog as THREE.FogExp2).density = 0.0072 + slopMix * 0.0014;
      } else {
        (scene.fog as THREE.FogExp2).color.copy(noirFogColor);
        (scene.fog as THREE.FogExp2).density = 0.0072;
        city.flickeringNeons.forEach((fn, idx) => {
          fn.material.emissive.copy(originalNeonEmissives[idx]);
        });
      }
      noirGradePass.uniforms.uGlitch.value = glitch;
    },
  });

  const acts = new Map<GameActState, ActController>([
    ['FREE_ROAM', freeRoam],
    ['RACE', raceMode],
    ['TRACK_DAY', trackDay],
    ['ACT1_TAXI', act1],
    ['ACT2_HITMAN', act2],
    ['ACT3_UFO', act3],
    ['ACT4_GLITCH', act4],
  ]);

  let currentAct: ActController | null = null;

  gameState.events.on('act:restart', ({ act }) => {
    const controller = acts.get(act);
    if (controller && controller === currentAct) {
      controller.reset();
    }
  });

  gameState.events.on('state:change', ({ to }) => {
    const isRace = to === 'RACE';
    const isTrackDay = to === 'TRACK_DAY';
    city.group.visible = !isRace && !isTrackDay;
    steam.group.visible = !isRace && !isTrackDay;
    nightSky.mesh.visible = !isTrackDay;
    taxi.root.visible = !isTrackDay;
    if (isRace || isTrackDay) {
      passengers.setVisible(false);
    }
    if (!isTrackDay) {
      renderer.toneMappingExposure = 1.08;
      bloomPass.strength = 0.34;
      bloomPass.threshold = 0.9;
      hemiLight.color.setHex(0x5d7ec2);
      hemiLight.groundColor.setHex(0x2b221e);
      hemiLight.intensity = 0.78;
      moonLight.color.setHex(0x95b8ff);
      moonLight.intensity = 1.08;
    }
    const showChaos =
      to === 'MENU' ||
      to === 'FREE_ROAM' ||
      to === 'ACT1_TAXI' ||
      to === 'ACT2_HITMAN' ||
      to === 'ACT3_UFO';
    cityChaos.group.visible = showChaos;
    if (!showChaos || to === 'MENU' || to === 'FREE_ROAM') {
      cityChaos.updateNavChevron(taxi.root.position, 0, 0, 0x4de3ff, 0, false);
    }
    if (to === 'TRANSITION') {
      currentAct?.exit();
      currentAct = null;
      audio.playTeaserSting();
      return;
    }
    if (to === 'ENDING' || to === 'MENU') {
      currentAct?.exit();
      currentAct = null;
      camera.rotation.z = 0;
      slopMixState = 0;
      slopRollRad = 0;
      slopFovOffset = 0;
      nightSky.setSlopMix(0);
      nightSky.setAlienAtmosphere(0, 0);
      (scene.fog as THREE.FogExp2).color.copy(noirFogColor);
      (scene.fog as THREE.FogExp2).density = 0.0072;
      noirGradePass.uniforms.uGlitch.value = 0;
      if (to === 'ENDING') {
        audio.playBrokenFanfare();
      }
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

  // Hotkeys: M (mute), V (swap car), C (camera mode), [ ] P (radio), N (next act), R (restart)
  const isCurrentlyOnFoot = () =>
    (gameState.state === 'ACT2_HITMAN' && act2.getSnapshot().phase === 'ON_FOOT') ||
    (gameState.state === 'ACT3_UFO' && act3.getSnapshot().mode === 'ON_FOOT') ||
    (gameState.state === 'ACT4_GLITCH' && act4.getSnapshot().mode === 'ON_FOOT');

  input.onKeyPress('KeyM', () => {
    audio.unlock();
    const muted = audio.toggleMute();
    radio.setMuted(muted);
    gameState.setMuted(muted);
  });

  input.onKeyPress('KeyV', () => {
    if (isCurrentlyOnFoot() || gameState.state === 'TRACK_DAY') return;
    audio.unlock();
    const spec = taxi.cycleVehicle();
    audio.setVehicleProfile(spec.id);
    hud.setActiveVehicleUI(spec.id);
    audio.playCarSwitch();
    hud.showToast(`${spec.name} · ${spec.drivetrain}`, 'info');
  });

  input.onKeyPress('KeyC', () => {
    if (isCurrentlyOnFoot() || gameState.state === 'MENU' || gameState.state === 'TRACK_DAY') return;
    cameraRig.cycleViewMode();
    hud.showToast(`CAMERA: ${cameraRig.getViewModeLabel()}`, 'info');
  });

  input.onKeyPress('BracketLeft', () => {
    audio.unlock();
    radio.prev();
    hud.showToast(`RADIO: ${radio.getState().title}`, 'info');
  });

  input.onKeyPress('BracketRight', () => {
    audio.unlock();
    radio.next();
    hud.showToast(`RADIO: ${radio.getState().title}`, 'info');
  });

  input.onKeyPress('KeyP', () => {
    if (gameState.state === 'TRACK_DAY') return;
    audio.unlock();
    const playing = radio.togglePlay();
    hud.showToast(playing ? `PLAYING: ${radio.getState().title}` : 'RADIO PAUSED', 'info');
  });

  input.onKeyPress('KeyN', () => {
    audio.unlock();
    if (
      gameState.state !== 'TRANSITION' &&
      gameState.state !== 'FREE_ROAM' &&
      gameState.state !== 'RACE' &&
      gameState.state !== 'TRACK_DAY'
    ) {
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
      score: gameState.score,
      combo: gameState.combo,
      rating: gameState.rating,
      ratingTag: gameState.ratingTag,
      faresCompleted: gameState.faresCompleted,
      contractsCompleted: gameState.contractsCompleted,
      weirdness: gameState.weirdness,
      muted: gameState.muted,
      speedKmh: taxi.getSpeedKmh(),
      driftIntensity: taxi.driftIntensity,
      boostCharge: taxi.boostCharge,
      vehicleId: taxi.vehicleId,
      gear: taxi.gear,
      cameraMode: cameraRig.getViewModeLabel(),
      radio: radio.getState(),
      taxi: {
        x: Math.round(taxi.root.position.x * 100) / 100,
        z: Math.round(taxi.root.position.z * 100) / 100,
        heading: Math.round(taxi.heading * 1000) / 1000,
      },
      passenger: passengers.getSnapshot(taxi.root.position),
      race: raceMode.getSnapshot(),
      settings: settings.get(),
      act2: act2.getSnapshot(),
      act3: act3.getSnapshot(),
      act4: act4.getSnapshot(),
    }),
    startShift: () => {
      audio.unlock();
      gameState.startShift();
    },
    startFreeRoam: () => {
      audio.unlock();
      gameState.startFreeRoam();
    },
    startRace: (trackId?: TrackId) => {
      audio.unlock();
      if (trackId) raceMode.configure({ trackId });
      gameState.startRace();
    },
    startTrackDay: () => {
      audio.unlock();
      gameState.startTrackDay();
    },
    trackDay: () => trackDay.getDebugState(),
    trackDayTeleport: (u: number) => trackDay.teleportU(u),
    trackDayLighting: (id: 'wet_night' | 'golden_hour' | 'blue_hour' | 'overcast_wet') => trackDay.applyLighting(id),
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
  let fpsFrames = 0;
  let fpsAccum = 0;

  const tick = (now: number) => {
    requestAnimationFrame(tick);
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;
    elapsed += dt;
    fpsFrames++;
    fpsAccum += dt;
    if (fpsAccum >= 0.4) {
      hud.updateFps(fpsFrames / fpsAccum);
      fpsFrames = 0;
      fpsAccum = 0;
    }

    if (gameState.state === 'MENU' || gameState.state === 'TRANSITION' || gameState.state === 'ENDING') {
      cameraRig.updateMenuOrbit(dt, taxi.root.position);
      audio.updateVehicleAudio(0, 0, 0, false);
    } else if (currentAct) {
      currentAct.update(dt);
    }

    // Subtle FOV breathing + roll distortion during Act 4 reality collapse
    if (gameState.state === 'ACT4_GLITCH' && slopMixState > 0.05) {
      camera.rotation.z = slopRollRad * slopMixState;
      const baseFov = act4.getSnapshot().mode === 'ON_FOOT' ? 68 : 58;
      camera.fov = baseFov + slopFovOffset * slopMixState;
      camera.updateProjectionMatrix();
    }

    // Keep shadow frustum centered around active player/camera or taxi
    const isOnFoot =
      (gameState.state === 'ACT2_HITMAN' && act2.getSnapshot().phase === 'ON_FOOT') ||
      (gameState.state === 'ACT3_UFO' && act3.getSnapshot().mode === 'ON_FOOT') ||
      (gameState.state === 'ACT4_GLITCH' && act4.getSnapshot().mode === 'ON_FOOT');
    const focus = gameState.state === 'TRACK_DAY' || isOnFoot ? camera.position : taxi.root.position;
    moonLight.position.set(focus.x + 42, 68, focus.z - 28);
    moonLight.target.position.copy(focus);
    moonLight.target.updateMatrixWorld();

    // Update rooftop blinking warning beacons & erratic/rainbow neon flicker
    const blinkOn = Math.sin(elapsed * 3.4) > 0.35;
    for (const beacon of city.blinkingLights) {
      beacon.visible = blinkOn;
    }
    const flickerThreshold =
      slopMixState > 0.2 ? 0.35 : alienMixState > 0.2 ? 0.55 - alienLightningState * 0.2 : 0.84;
    for (let i = 0; i < city.flickeringNeons.length; i++) {
      const fn = city.flickeringNeons[i];
      const wave = Math.sin(elapsed * (alienMixState > 0.2 || slopMixState > 0.2 ? 29 : 19) + fn.seed) * Math.sin(elapsed * 5.3 + fn.seed * 0.4);
      fn.material.emissiveIntensity = wave > flickerThreshold ? fn.baseIntensity * 0.22 : fn.baseIntensity;
      if (slopMixState > 0.1) {
        const hue = (elapsed * 0.7 + i * 0.33) % 1;
        fn.material.emissive.setHSL(hue, 0.95, 0.55);
      }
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
