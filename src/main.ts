import './style.css';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

import { createNoirEnvironment } from './world/NoirEnvironment';
import { NightSky } from './world/NightSky';
import { RainSystem } from './world/RainSystem';
import { SteamSystem } from './world/SteamSystem';
import { AUTOPILOT_LOOP, buildNeighborhood, LANDMARKS, type LandmarkDef, type LandmarkId } from './world/Neighborhood';
import { buildScenicHighway } from './world/ScenicHighway';
import { CarController } from './entities/CarController';
import { CameraRig } from './core/CameraRig';
import { InputManager } from './core/InputManager';
import { AudioEngine } from './core/AudioEngine';
import { HubStore, type CarModelId, type WeatherPreset } from './core/HubStore';
import { YouTubePlayer } from './core/YouTubePlayer';
import { FocusTimer } from './core/FocusTimer';
import { GlobalPlayerBar } from './ui/GlobalPlayerBar';
import { AppShell, type AppMode } from './ui/AppShell';

interface NightHubDebug {
  getState: () => {
    mode: AppMode;
    activeBuilding: LandmarkId | null;
    placesOpen: boolean;
    menuOpen: boolean;
    carId: CarModelId;
    headlightsOn: boolean;
    weather: WeatherPreset;
    speedKmh: number;
    carPos: { x: number; z: number; heading: number };
    nearbyLandmark: string | null;
    player: {
      playing: boolean;
      ready: boolean;
      trackId: string;
      title: string;
      baseVolume: number;
      effectiveVolume: number;
      ducked: boolean;
      videoCollapsed: boolean;
    };
    timer: ReturnType<FocusTimer['getSnapshot']>;
    counts: { movies: number; music: number; japan: number; study: number };
  };
  setMode: (mode: AppMode) => void;
  enterBuilding: (id: LandmarkId, teleport?: boolean) => void;
  teleportTo: (id: LandmarkId) => void;
  teleportToHighway: () => void;
  closeAll: () => void;
}

declare global {
  interface Window {
    __NIGHT_HUB__?: NightHubDebug;
  }
}

function weatherToSettings(preset: WeatherPreset): { density: number; rainAudio: number; fogDensity: number } {
  if (preset === 'drizzle') return { density: 0.36, rainAudio: 0.45, fogDensity: 0.0085 };
  if (preset === 'wet_asphalt') return { density: 0.0, rainAudio: 0.0, fogDensity: 0.0068 };
  return { density: 1.0, rainAudio: 1.0, fogDensity: 0.0098 };
}

function bootstrap(): void {
  const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
  const uiRoot = document.getElementById('ui-root') as HTMLElement;
  const blurEl = document.getElementById('backdrop-blur') as HTMLElement;
  const playerShell = document.getElementById('global-player-shell') as HTMLElement;

  // ================= THREE.JS RENDERER & POST-PROCESSING =================
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const fog = new THREE.FogExp2(0x142035, 0.0098);
  scene.background = new THREE.Color(0x142035);
  scene.fog = fog;
  scene.environment = createNoirEnvironment(renderer);

  const nightSky = new NightSky();
  scene.add(nightSky.mesh);

  const camera = new THREE.PerspectiveCamera(54, window.innerWidth / window.innerHeight, 0.1, 520);
  scene.add(camera);

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    0.34,
    0.42,
    0.88
  );
  composer.addPass(bloomPass);
  composer.addPass(new OutputPass());

  const noirGradePass = new ShaderPass({
    uniforms: {
      tDiffuse: { value: null },
      uTime: { value: 0 },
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
      varying vec2 vUv;

      float grain(vec2 uv, float t) {
        return fract(sin(dot(uv * 820.0 + t * 14.0, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
      }

      void main() {
        vec3 col = clamp(texture2D(tDiffuse, vUv).rgb, vec3(0.0), vec3(8.0));
        float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
        col *= mix(vec3(0.95, 0.99, 1.05), vec3(1.05, 1.0, 0.93), smoothstep(0.18, 0.78, lum));
        col = mix(vec3(lum), col, 1.07);
        vec2 dv = vUv - 0.5;
        col *= clamp(1.0 - dot(dv, dv) * 0.48, 0.74, 1.0);
        col += grain(vUv, uTime) * 0.018;
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  composer.addPass(noirGradePass);

  // ================= LIGHTING =================
  const hemiLight = new THREE.HemisphereLight(0x6385c9, 0x2f241d, 0.84);
  scene.add(hemiLight);

  const moonLight = new THREE.DirectionalLight(0x98bcff, 1.02);
  moonLight.position.set(36, 62, -24);
  moonLight.castShadow = true;
  moonLight.shadow.mapSize.set(2048, 2048);
  moonLight.shadow.camera.near = 8;
  moonLight.shadow.camera.far = 160;
  const sh = 52;
  moonLight.shadow.camera.left = -sh;
  moonLight.shadow.camera.right = sh;
  moonLight.shadow.camera.top = sh;
  moonLight.shadow.camera.bottom = -sh;
  moonLight.shadow.bias = -0.0005;
  scene.add(moonLight);
  scene.add(moonLight.target);

  const rimLight = new THREE.DirectionalLight(0x6d99e8, 0.42);
  rimLight.position.set(-48, 34, 42);
  scene.add(rimLight);

  const streetLightPool: THREE.PointLight[] = [];
  for (let i = 0; i < 6; i++) {
    const p = new THREE.PointLight(0xffb854, 18, 30, 1.7);
    p.position.set(0, 6.4, 0);
    scene.add(p);
    streetLightPool.push(p);
  }

  // ================= WORLD & ENTITIES =================
  const hood = buildNeighborhood();
  scene.add(hood.group);

  const highway = buildScenicHighway();
  scene.add(highway.group);

  const steam = new SteamSystem(hood.manholePositions);
  scene.add(steam.group);

  const rain = new RainSystem(2600, 180);
  scene.add(rain.group);

  const car = new CarController();
  car.placeAt(-11, 0.6, Math.PI / 2);
  scene.add(car.root);

  const cameraRig = new CameraRig(camera);
  cameraRig.snapBehind(car.root.position, car.heading);

  // ================= STATE, STORE, AUDIO, PLAYER =================
  const store = new HubStore();
  const input = new InputManager();
  const audio = new AudioEngine();
  const timer = new FocusTimer();
  const initialPrefs = store.getPrefs();

  const player = new YouTubePlayer(
    store.getData().music,
    initialPrefs.lastTrackId,
    initialPrefs.musicVolume
  );

  player.onTrackSelect((trackId) => store.updatePrefs({ lastTrackId: trackId }));
  player.onMetadataDiscovered((trackId, title, artist) => {
    store.updateMusicTrack(trackId, { title, ...(artist ? { artist } : {}) });
  });

  timer.onComplete(() => {
    audio.unlock();
    audio.playSoftChime();
    shell.showToast('Focus session complete');
  });

  let mode: AppMode = 'TITLE';
  let activeBuilding: LandmarkId | null = null;
  let placesOpen = false;
  let menuOpen = false;
  let zoneLandmark: LandmarkDef | null = null;

  const applyWeather = (preset: WeatherPreset) => {
    const w = weatherToSettings(preset);
    rain.setDensity(w.density);
    audio.setWeatherRainScale(w.rainAudio);
    fog.density = w.fogDensity;
  };

  const applyPreferences = () => {
    const prefs = store.getPrefs();
    audio.setVolumes(prefs.rainVolume, prefs.sfxVolume);
    player.setBaseVolume(prefs.musicVolume);
    car.setHeadlights(prefs.headlightsOn);
    applyWeather(prefs.weather);
  };

  // Mount global persistent YouTube bar ONCE above all modes & panels
  const playerBar = new GlobalPlayerBar(playerShell, player, {
    initialCollapsed: initialPrefs.videoCollapsed,
    onCollapsedChange: (collapsed) => store.updatePrefs({ videoCollapsed: collapsed }),
    onVolumeChange: (vol01) => {
      store.updatePrefs({ musicVolume: vol01 });
      player.setBaseVolume(vol01);
    },
    onUnlockAudio: () => audio.unlock(),
  });

  const syncAllUI = () => {
    const overlayBlur = Boolean(activeBuilding || placesOpen || menuOpen);
    blurEl.classList.toggle('active', overlayBlur);

    const drivingAllowed = mode === 'DRIVE' && !activeBuilding && !placesOpen && !menuOpen;
    input.setDrivingEnabled(drivingAllowed);

    // Gently duck music by 35% and soften rain while inside a building panel
    const indoor = Boolean(activeBuilding);
    player.setDucked(indoor);
    audio.setIndoor(indoor);

    playerBar.setChillSubtle(mode === 'CHILL' && !activeBuilding && !placesOpen && !menuOpen);

    shell.syncState({
      mode,
      activeBuilding,
      placesOpen,
      menuOpen,
      nearbyLandmark: zoneLandmark,
      speedKmh: car.getSpeedKmh(),
    });
  };

  const setMode = (nextMode: AppMode) => {
    activeBuilding = null;
    placesOpen = false;
    menuOpen = false;
    mode = nextMode;
    syncAllUI();
  };

  const enterBuilding = (id: LandmarkId, teleport: boolean) => {
    const lm = LANDMARKS.find((l) => l.id === id);
    if (!lm) return;
    if (teleport) {
      car.placeAt(lm.parkPos.x, lm.parkPos.z, lm.parkHeading);
    }
    mode = 'DRIVE';
    placesOpen = false;
    menuOpen = false;
    activeBuilding = id;
    audio.playSoftChime();
    syncAllUI();
  };

  const exitBuilding = () => {
    activeBuilding = null;
    syncAllUI();
  };

  const shell = new AppShell(uiRoot, store, player, timer, {
    onSetMode: setMode,
    onTogglePlaces: (open) => {
      placesOpen = open;
      if (open) menuOpen = false;
      syncAllUI();
    },
    onToggleMenu: (open) => {
      menuOpen = open;
      if (open) placesOpen = false;
      syncAllUI();
    },
    onEnterBuilding: enterBuilding,
    onExitBuilding: exitBuilding,
    onJumpHighway: () => {
      activeBuilding = null;
      placesOpen = false;
      menuOpen = false;
      mode = 'DRIVE';
      car.placeAt(highway.overlookSpot.x, highway.overlookSpot.z, highway.overlookSpot.heading);
      cameraRig.snapBehind(car.root.position, car.heading);
      syncAllUI();
      shell.showToast('Pacific Hwy 99 · Bay Bridge');
    },
    onVolumeChange: (kind, val01) => {
      if (kind === 'music') {
        store.updatePrefs({ musicVolume: val01 });
        player.setBaseVolume(val01);
      } else if (kind === 'rain') {
        store.updatePrefs({ rainVolume: val01 });
        audio.setVolumes(val01, store.getPrefs().sfxVolume);
      } else {
        store.updatePrefs({ sfxVolume: val01 });
        audio.setVolumes(store.getPrefs().rainVolume, val01);
      }
    },
    onCarSelect: (id) => {
      store.updatePrefs({ carId: id });
      void car.setCar(id);
      shell.showToast('Vehicle updated');
    },
    onHeadlightsToggle: (on) => {
      store.updatePrefs({ headlightsOn: on });
      car.setHeadlights(on);
    },
    onWeatherSelect: (preset) => {
      store.updatePrefs({ weather: preset });
      applyWeather(preset);
    },
    onExportJson: () => {
      const json = store.exportBackupJson();
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `night-block-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      shell.showToast('Exported JSON backup');
    },
    onImportJson: (file) => {
      void file.text().then((raw) => {
        const res = store.importBackupJson(raw);
        if (!res.ok) {
          shell.showToast(res.error ?? 'Import failed');
          return;
        }
        player.syncPlaylist(store.getData().music);
        applyPreferences();
        void car.setCar(store.getPrefs().carId);
        playerBar.setCollapsed(store.getPrefs().videoCollapsed);
        shell.showToast('Backup restored');
      });
    },
    onResetDefaults: () => {
      store.resetToDefaults();
      player.syncPlaylist(store.getData().music);
      applyPreferences();
      void car.setCar(store.getPrefs().carId);
      playerBar.setCollapsed(store.getPrefs().videoCollapsed);
      shell.showToast('Reset to defaults');
    },
    onUnlockAudio: () => audio.unlock(),
  });

  // Load saved car model & preferences
  applyPreferences();
  void car.setCar(initialPrefs.carId);

  const unlockOnce = () => audio.unlock();
  window.addEventListener('pointerdown', unlockOnce, { once: true });
  window.addEventListener('keydown', unlockOnce, { once: true });

  // Universal ESC key works in every single mode and screen
  input.onKeyPress('Escape', () => {
    if (menuOpen) {
      menuOpen = false;
      syncAllUI();
    } else if (placesOpen) {
      placesOpen = false;
      syncAllUI();
    } else if (activeBuilding) {
      exitBuilding();
    } else {
      menuOpen = true;
      syncAllUI();
    }
  });

  input.onKeyPress('KeyE', () => {
    if (mode === 'DRIVE' && !activeBuilding && !placesOpen && !menuOpen && zoneLandmark) {
      audio.unlock();
      enterBuilding(zoneLandmark.id, false);
    }
  });

  input.onKeyPress('KeyC', () => {
    if (mode === 'DRIVE' && !activeBuilding && !placesOpen && !menuOpen) {
      cameraRig.cycleViewMode();
    }
  });

  // Debug hook for automated verification
  window.__NIGHT_HUB__ = {
    getState: () => {
      const p = player.getSnapshot();
      const d = store.getData();
      const prefs = store.getPrefs();
      return {
        mode,
        activeBuilding,
        placesOpen,
        menuOpen,
        carId: car.getCarId(),
        headlightsOn: car.isHeadlightsOn(),
        weather: prefs.weather,
        speedKmh: Math.round(car.getSpeedKmh()),
        carPos: {
          x: Math.round(car.root.position.x * 100) / 100,
          z: Math.round(car.root.position.z * 100) / 100,
          heading: Math.round(car.heading * 1000) / 1000,
        },
        nearbyLandmark: zoneLandmark?.id ?? null,
        player: {
          playing: p.playing,
          ready: p.ready,
          trackId: p.currentTrackId,
          title: p.currentTrack?.title ?? '',
          baseVolume: p.baseVolume,
          effectiveVolume: Math.round(p.effectiveVolume * 100) / 100,
          ducked: p.ducked,
          videoCollapsed: prefs.videoCollapsed,
        },
        timer: timer.getSnapshot(),
        counts: {
          movies: d.movies.length,
          music: d.music.length,
          japan: d.japan.length,
          study: d.study.length,
        },
      };
    },
    setMode,
    enterBuilding: (id, teleport = true) => enterBuilding(id, teleport),
    teleportTo: (id) => {
      const lm = LANDMARKS.find((l) => l.id === id);
      if (lm) car.placeAt(lm.parkPos.x, lm.parkPos.z, lm.parkHeading);
    },
    teleportToHighway: () => {
      activeBuilding = null;
      placesOpen = false;
      menuOpen = false;
      mode = 'DRIVE';
      car.placeAt(highway.overlookSpot.x, highway.overlookSpot.z, highway.overlookSpot.heading);
      cameraRig.snapBehind(car.root.position, car.heading);
      syncAllUI();
    },
    closeAll: () => {
      activeBuilding = null;
      placesOpen = false;
      menuOpen = false;
      syncAllUI();
    },
  };

  // Dynamic pool of warm streetlight PointLights tracking closest 6 fixtures across neighborhood + highway
  const sortedLights = [...hood.streetlights, ...highway.streetlights];
  const updateStreetlightPool = () => {
    const cx = car.root.position.x;
    const cz = car.root.position.z;
    sortedLights.sort(
      (a, b) =>
        (a.x - cx) * (a.x - cx) +
        (a.z - cz) * (a.z - cz) -
        ((b.x - cx) * (b.x - cx) + (b.z - cz) * (b.z - cz))
    );
    for (let i = 0; i < streetLightPool.length; i++) {
      const l = sortedLights[i];
      if (l) streetLightPool[i].position.set(l.x, l.y, l.z);
    }
  };

  const findParkingZone = (): LandmarkDef | null => {
    const x = car.root.position.x;
    const z = car.root.position.z;
    for (const lm of LANDMARKS) {
      if (
        Math.abs(x - lm.zoneCenter.x) <= lm.zoneHalfW &&
        Math.abs(z - lm.zoneCenter.z) <= lm.zoneHalfD
      ) {
        return lm;
      }
    }
    return null;
  };

  const findNearestLandmarkName = (): string => {
    const x = car.root.position.x;
    const z = car.root.position.z;
    let best = LANDMARKS[0];
    let bestD = Infinity;
    for (const lm of LANDMARKS) {
      const d = (x - lm.zoneCenter.x) ** 2 + (z - lm.zoneCenter.z) ** 2;
      if (d < bestD) {
        bestD = d;
        best = lm;
      }
    }
    return best.name;
  };

  window.addEventListener('resize', () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    composer.setSize(w, h);
    bloomPass.setSize(w, h);
  });

  syncAllUI();

  // ================= MAIN LOOP =================
  let lastTime = performance.now();
  let elapsed = 0;

  const tick = (now: number) => {
    requestAnimationFrame(tick);
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;
    elapsed += dt;

    timer.tick(dt);

    const driveInput = input.getDriveInput();
    if (activeBuilding) {
      car.smoothBrake(dt, hood.aabbs, highway.constrainCar);
      const lm = LANDMARKS.find((l) => l.id === activeBuilding)!;
      cameraRig.updateBuildingFocus(dt, lm.camPos, lm.camLookAt);
    } else if (mode === 'TITLE') {
      car.smoothBrake(dt, hood.aabbs, highway.constrainCar);
      cameraRig.updateTitleOrbit(dt, car.root.position);
    } else if (mode === 'CHILL') {
      const onHwy = highway.isOnHighway(car.root.position.x, car.root.position.z);
      car.updateAutopilot(
        dt,
        onHwy ? highway.grandLoop : AUTOPILOT_LOOP,
        hood.aabbs,
        highway.constrainCar,
        onHwy ? 15.5 : 8.8
      );
      cameraRig.updateChillDrift(dt, car.root.position, car.heading);
    } else if (placesOpen || menuOpen) {
      car.smoothBrake(dt, hood.aabbs, highway.constrainCar);
      cameraRig.updateChase(dt, car.root.position, car.heading, car.getSpeedMs(), car.vx, car.vz);
    } else {
      car.updateDrive(dt, driveInput, hood.aabbs, highway.constrainCar);
      cameraRig.updateChase(dt, car.root.position, car.heading, car.getSpeedMs(), car.vx, car.vz);
    }

    // Keep shadow frustum centered on the car across the entire coastal highway
    moonLight.position.set(car.root.position.x + 36, 62, car.root.position.z - 24);
    moonLight.target.position.set(car.root.position.x, 0, car.root.position.z);

    // Ease fog open smoothly on the coastal highway so bay, bridge & mountains read clearly
    const onHighwayNow = highway.isOnHighway(car.root.position.x, car.root.position.z);
    const weatherFog = weatherToSettings(store.getPrefs().weather).fogDensity;
    const targetFog = onHighwayNow ? weatherFog * 0.46 : weatherFog;
    fog.density += (targetFog - fog.density) * (1 - Math.exp(-2.2 * dt));

    zoneLandmark = onHighwayNow ? null : findParkingZone();
    const locationLabel = onHighwayNow
      ? highway.getZoneName(car.root.position.x, car.root.position.z)
      : findNearestLandmarkName();

    hood.update(elapsed, zoneLandmark?.id ?? null);
    highway.update(elapsed, fog.density);
    updateStreetlightPool();
    steam.update(dt);
    rain.update(elapsed, camera.position);
    nightSky.update(elapsed, camera.position);
    audio.update(car.getSpeedKmh(), driveInput.throttle, mode === 'DRIVE' || mode === 'CHILL');
    shell.updateHudFast(car.getSpeedKmh(), locationLabel, zoneLandmark);

    noirGradePass.uniforms.uTime.value = elapsed;
    composer.render();
  };

  requestAnimationFrame(tick);
}

bootstrap();
