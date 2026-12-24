import type { GameActState, GameStateManager } from '../core/GameState';
import type { PassengerSnapshot } from '../entities/PassengerSystem';
import type { Act2Snapshot } from '../acts/Act2Hitman';
import type { Act3Snapshot } from '../acts/Act3Ufo';
import type { Act4Snapshot } from '../acts/Act4Glitch';
import { VEHICLE_LIST, type VehicleId, type VehicleSpec } from '../entities/VehicleCatalog';
import type { RadioMode, RadioState } from '../core/RadioPlayer';
import type { GameSettings, GraphicsPreset } from '../core/Settings';
import type { CameraViewMode } from '../core/CameraRig';
import { TRACK_LIST, type TrackId } from '../world/TrackGenerator';
import { loadBestLap, type RaceConfig, type RaceDifficulty, type RaceHudSnapshot } from '../acts/RaceMode';

function fmtRaceTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec - m * 60;
  return `${String(m).padStart(2, '0')}:${s < 10 ? '0' : ''}${s.toFixed(2)}`;
}

export interface HudTelemetry {
  speedKmh: number;
  driftIntensity: number;
  boostCharge: number;
  isBoosting: boolean;
  gear?: number;
  rpm?: number;
  vehicleName?: string;
  maxDisplayKmh?: number;
  taxiHeading: number;
  taxiX: number;
  taxiZ: number;
  passenger: PassengerSnapshot;
}

export interface FreeRoamTelemetry {
  speedKmh: number;
  maxSpeedKmh: number;
  driftIntensity: number;
  boostCharge: number;
  isBoosting: boolean;
  gear: number;
  rpm: number;
  vehicle: VehicleSpec;
  cameraModeLabel: string;
}

export class HUD {
  private readonly root: HTMLElement;
  private readonly gameState: GameStateManager;

  private readonly titleScreen: HTMLElement;
  private readonly hudLayer: HTMLElement;
  private readonly teaserScreen: HTMLElement;
  private readonly flatlinedScreen: HTMLElement;
  private readonly endingScreen: HTMLElement;
  private readonly cookieToastEl: HTMLElement;
  private readonly cookieTextEl: HTMLElement;
  private readonly endingCashEl: HTMLElement;
  private readonly endingTimeEl: HTMLElement;
  private readonly endingRatingEl: HTMLElement;
  private readonly damageFlashEl: HTMLElement;
  private cookieIdx = 0;

  private readonly ratingValueEl: HTMLElement;
  private readonly ratingTagEl: HTMLElement;
  private readonly starEls: HTMLElement[] = [];
  private readonly cashEl: HTMLElement;
  private readonly fareProgressEl: HTMLElement;
  private readonly objectiveBadgeEl: HTMLElement;
  private readonly objectiveTextEl: HTMLElement;

  private readonly compassCardEl: HTMLElement;
  private readonly compassArrowEl: HTMLElement;
  private readonly compassLabelEl: HTMLElement;
  private readonly compassDistEl: HTMLElement;
  private readonly timerPillEl: HTMLElement;
  private readonly slowdownPillEl: HTMLElement;
  private readonly contextPromptEl: HTMLElement;
  private readonly bossBarEl: HTMLElement;
  private readonly bossNameEl: HTMLElement;
  private readonly bossHpFillEl: HTMLElement;
  private readonly bossHpTextEl: HTMLElement;
  private readonly flatlinedHintEl: HTMLElement;
  private readonly flatlinedBtnEl: HTMLElement;

  private readonly actPillEl: HTMLElement;
  private readonly audioPillEl: HTMLElement;
  private readonly speedPanelEl: HTMLElement;
  private readonly speedNumEl: HTMLElement;
  private readonly speedFillEl: HTMLElement;
  private readonly vehicleTagEl: HTMLElement;
  private readonly gearBadgeEl: HTMLElement;
  private readonly rpmFillEl: HTMLElement;
  private readonly nitroFillEl: HTMLElement;
  private readonly nitroLabelEl: HTMLElement;
  private readonly driftBadgeEl: HTMLElement;
  private readonly storyTopLeftEl: HTMLElement;
  private readonly freeRoamPanelEl: HTMLElement;
  private readonly frCarNameEl: HTMLElement;
  private readonly frDrivetrainEl: HTMLElement;
  private readonly frTopSpeedEl: HTMLElement;
  private readonly frCamLabelEl: HTMLElement;
  private readonly radioWidgetEl: HTMLElement;
  private readonly radioTitleEl: HTMLElement;
  private readonly radioSubtitleEl: HTMLElement;
  private readonly radioPlayBtnEl: HTMLElement;
  private readonly radioEqEl: HTMLElement;
  private readonly radioVolInputEl: HTMLInputElement;
  private readonly radioFileInputEl: HTMLInputElement;
  private readonly radioYtMountEl: HTMLElement;
  private readonly radioYtBarEl: HTMLElement;
  private readonly radioYtInputEl: HTMLInputElement;
  private readonly radioModeEls: HTMLElement[] = [];
  private readonly comboBadgeEl: HTMLElement;
  private readonly comboMultEl: HTMLElement;
  private readonly comboFillEl: HTMLElement;
  private readonly popupStackEl: HTMLElement;
  private readonly overdriveBadgeEl: HTMLElement;
  private readonly controlsHintEl: HTMLElement;
  private readonly titleTaglineEl: HTMLElement;
  private readonly statSpeedEl: HTMLElement;
  private readonly statAccelEl: HTMLElement;
  private readonly statDriftEl: HTMLElement;
  private readonly carPillEls: HTMLElement[] = [];

  // Menu tabs + Race & Story selection + Settings drawer + Race HUD
  private readonly menuTabBtns: HTMLElement[] = [];
  private readonly menuTabPanels: HTMLElement[] = [];
  private readonly storyActBtns: HTMLElement[] = [];
  private readonly raceTrackCards: HTMLElement[] = [];
  private readonly raceLapBtns: HTMLElement[] = [];
  private readonly raceDiffBtns: HTMLElement[] = [];
  private readonly settingsDrawerEl: HTMLElement;
  private readonly fpsBadgeEl: HTMLElement;
  private readonly racePanelEl: HTMLElement;
  private readonly racePosEl: HTMLElement;
  private readonly raceLapEl: HTMLElement;
  private readonly raceTimerEl: HTMLElement;
  private readonly raceBestEl: HTMLElement;
  private readonly raceSplitEl: HTMLElement;
  private readonly raceTrackNameEl: HTMLElement;
  private readonly raceCountdownEl: HTMLElement;
  private readonly minimapCanvasEl: HTMLCanvasElement;
  private readonly raceFinishScreenEl: HTMLElement;
  private readonly rfRankEl: HTMLElement;
  private readonly rfTotalEl: HTMLElement;
  private readonly rfBestEl: HTMLElement;
  private readonly rfRecordEl: HTMLElement;

  // Settings drawer controls
  private readonly setPresetBtns: HTMLElement[] = [];
  private readonly setCamBtns: HTMLElement[] = [];
  private readonly setMasterInput: HTMLInputElement;
  private readonly setSfxInput: HTMLInputElement;
  private readonly setMusicInput: HTMLInputElement;
  private readonly setSteerInput: HTMLInputElement;
  private readonly setMasterVal: HTMLElement;
  private readonly setSfxVal: HTMLElement;
  private readonly setMusicVal: HTMLElement;
  private readonly setSteerVal: HTMLElement;
  private readonly setRadioToggle: HTMLInputElement;
  private readonly setMinimapToggle: HTMLInputElement;
  private readonly setSpeedoToggle: HTMLInputElement;
  private readonly setPopupsToggle: HTMLInputElement;
  private readonly setFpsToggle: HTMLInputElement;

  private selectedStoryAct: 'ACT1_TAXI' | 'ACT2_HITMAN' | 'ACT3_UFO' | 'ACT4_GLITCH' = 'ACT1_TAXI';
  private selectedRaceConfig: RaceConfig = { trackId: 'midnight_circuit', laps: 3, difficulty: 'MEDIUM' };
  private cachedSettings: GameSettings | null = null;
  private currentState: GameActState = 'MENU';

  private readonly crosshairEl: HTMLElement;
  private readonly hitmarkerEl: HTMLElement;
  private readonly combatPanelEl: HTMLElement;
  private readonly hpValEl: HTMLElement;
  private readonly hpFillEl: HTMLElement;
  private readonly ammoNumEl: HTMLElement;
  private readonly reloadBadgeEl: HTMLElement;
  private readonly targetsValEl: HTMLElement;

  private readonly toastEl: HTMLElement;
  private readonly dialogueBoxEl: HTMLElement;
  private readonly dialogueSpeakerEl: HTMLElement;
  private readonly dialogueLineEl: HTMLElement;

  private readonly teaserEyebrowEl: HTMLElement;
  private readonly teaserTitleEl: HTMLElement;
  private readonly teaserCopyEl: HTMLElement;
  private readonly teaserHintEl: HTMLElement;
  private readonly replayBtnEl: HTMLElement;
  private readonly summaryCashEl: HTMLElement;
  private readonly summaryRatingEl: HTMLElement;
  private readonly summaryWeirdEl: HTMLElement;

  private toastTimeout: number | undefined;
  private dialogueTimeout: number | undefined;
  private ratingFlashTimeout: number | undefined;
  private hitmarkerTimeout: number | undefined;
  private damageTimeout: number | undefined;

  constructor(
    root: HTMLElement,
    gameState: GameStateManager,
    callbacks: {
      onStartShift: () => void;
      onStartAct: (act: 'ACT1_TAXI' | 'ACT2_HITMAN' | 'ACT3_UFO' | 'ACT4_GLITCH') => void;
      onStartFreeRoam: () => void;
      onStartRace: (config: RaceConfig) => void;
      onStartTrackDay: () => void;
      onSelectVehicle: (id: VehicleId) => void;
      onReplayAct: () => void;
      onReturnToMenu: () => void;
      onAcceptCookies: () => void;
      onRadioToggle: () => void;
      onRadioPrev: () => void;
      onRadioNext: () => void;
      onRadioVolume: (vol: number) => void;
      onRadioFiles: (files: FileList) => void;
      onRadioMode: (mode: RadioMode) => void;
      onRadioYouTubeUrl: (url: string) => void;
      onSettingsChange: (partial: Partial<GameSettings>) => void;
      onSettingsReset: () => void;
    }
  ) {
    this.root = root;
    this.gameState = gameState;

    const carPillsHtml = VEHICLE_LIST.map(
      (v, idx) =>
        `<button type="button" class="car-pill${idx === 0 ? ' active' : ''}" data-car-id="${v.id}" style="--car-accent:${v.accentHex}">${v.shortName}</button>`
    ).join('');

    const trackCardsHtml = TRACK_LIST.map((tr, idx) => {
      const best = loadBestLap(tr.id);
      return `<button type="button" class="track-card${idx === 0 ? ' active' : ''}" data-track-id="${tr.id}" style="--track-accent:${tr.accentHex}">
        <div class="track-card-top">
          <span class="track-name">${tr.name}</span>
          <span class="track-len">${tr.lengthHint}</span>
        </div>
        <div class="track-sub">${tr.subtitle}</div>
        <div class="track-best" data-track-best="${tr.id}">BEST ${best !== null ? fmtRaceTime(best) : '--:--.--'}</div>
      </button>`;
    }).join('');

    this.root.innerHTML = `
      <div class="vignette"></div>
      <div class="damage-flash" data-el="damageFlash"></div>

      <!-- MINIMALIST MAIN MENU OVERLAY -->
      <section class="overlay-screen title-screen minimal-menu" data-screen="title">
        <div class="menu-topbar">
          <div class="menu-brand">
            <div class="menu-eyebrow">Noir Racing &bull; Night Shift</div>
            <h1 class="menu-logo">FIVE STARS <span class="or-die">OR DIE</span></h1>
          </div>
          <button type="button" class="menu-icon-btn" data-action="openSettings">&#9881; SETTINGS</button>
        </div>

        <div class="menu-bottom-dock">
          <!-- Mode Selector Panel (Bottom-Left) -->
          <div class="hud-panel menu-mode-panel">
            <div class="mode-tabs">
              <button type="button" class="mode-tab active" data-menu-tab="story">STORY</button>
              <button type="button" class="mode-tab" data-menu-tab="race">RACE</button>
              <button type="button" class="mode-tab" data-menu-tab="freeroam">FREE ROAM</button>
              <button type="button" class="mode-tab td-tab-btn" data-action="launchTrackDay">TRACK DAY</button>
            </div>

            <div class="mode-pane" data-menu-pane="story">
              <div class="mode-copy">Four-act noir rampage: taxi shift, hitman setup, UFO boss, glitch finale.</div>
              <div class="act-pick-row">
                <button type="button" class="chip-btn active" data-story-act="ACT1_TAXI">ACT 1</button>
                <button type="button" class="chip-btn" data-story-act="ACT2_HITMAN">ACT 2</button>
                <button type="button" class="chip-btn" data-story-act="ACT3_UFO">ACT 3</button>
                <button type="button" class="chip-btn" data-story-act="ACT4_GLITCH">ACT 4</button>
              </div>
              <button type="button" class="noir-btn menu-play-btn" data-action="start">PLAY STORY</button>
            </div>

            <div class="mode-pane hidden" data-menu-pane="race">
              <div class="track-grid">${trackCardsHtml}</div>
              <div class="race-opts-row">
                <div class="opt-group">
                  <span class="opt-label">LAPS</span>
                  <button type="button" class="chip-btn" data-race-lap="1">1</button>
                  <button type="button" class="chip-btn active" data-race-lap="3">3</button>
                  <button type="button" class="chip-btn" data-race-lap="5">5</button>
                </div>
                <div class="opt-group">
                  <span class="opt-label">AI</span>
                  <button type="button" class="chip-btn" data-race-diff="EASY">EASY</button>
                  <button type="button" class="chip-btn active" data-race-diff="MEDIUM">MED</button>
                  <button type="button" class="chip-btn" data-race-diff="HARD">HARD</button>
                </div>
              </div>
              <button type="button" class="noir-btn freeroam-btn menu-play-btn" data-action="startRace">START RACE</button>
            </div>

            <div class="mode-pane hidden" data-menu-pane="freeroam">
              <div class="mode-copy">Open rainy streets, 24 traffic cars, drift combos, boost &amp; your own radio playlist.</div>
              <button type="button" class="noir-btn freeroam-btn menu-play-btn" data-action="freeroam">ENTER FREE ROAM</button>
            </div>
          </div>

          <!-- Garage Bar with Stat Bars (Bottom-Right) -->
          <div class="hud-panel menu-garage-panel">
            <div class="garage-header">
              <span class="garage-label">GARAGE</span>
              <span class="garage-tagline" data-el="titleTagline">${VEHICLE_LIST[0].tagline}</span>
            </div>
            <div class="car-pills-row compact">${carPillsHtml}</div>
            <div class="car-stats-grid">
              <div class="car-stat"><span>SPEED</span><div class="stat-track"><div class="stat-fill speed" data-el="statSpeed" style="width:${VEHICLE_LIST[0].stats.speed}%"></div></div></div>
              <div class="car-stat"><span>ACCEL</span><div class="stat-track"><div class="stat-fill accel" data-el="statAccel" style="width:${VEHICLE_LIST[0].stats.accel}%"></div></div></div>
              <div class="car-stat"><span>DRIFT</span><div class="stat-track"><div class="stat-fill drift" data-el="statDrift" style="width:${VEHICLE_LIST[0].stats.drift}%"></div></div></div>
            </div>
          </div>
        </div>
      </section>

      <!-- ACTIVE GAME HUD -->
      <section class="hud-layer hidden" data-screen="hud">
        <!-- Crosshair & hit-marker (Act 2 on-foot) -->
        <div class="crosshair hidden" data-el="crosshair">
          <span class="ch-tick ch-top"></span>
          <span class="ch-tick ch-bottom"></span>
          <span class="ch-tick ch-left"></span>
          <span class="ch-tick ch-right"></span>
          <span class="ch-dot"></span>
          <div class="hitmarker" data-el="hitmarker"></div>
        </div>

        <div class="hud-panel hud-top-left" data-el="storyTopLeft">
          <div class="rating-row">
            <div class="stars" data-el="stars">
              <span class="star filled">&#9733;</span>
              <span class="star filled">&#9733;</span>
              <span class="star filled">&#9733;</span>
              <span class="star filled">&#9733;</span>
              <span class="star filled">&#9733;</span>
            </div>
            <div class="rating-value" data-el="rating">5.0 &#9733;</div>
          </div>
          <div class="rating-tag hidden" data-el="ratingTag">NO WITNESSES</div>
          <div class="stats-row">
            <div class="cash-display" data-el="cash">$0</div>
            <div class="fare-progress" data-el="fares">FARE 1 / 3</div>
          </div>
          <div class="objective-badge" data-el="objBadge">
            <span class="objective-dot"></span>
            <span data-el="objText">Pick up passenger</span>
          </div>
        </div>

        <div class="hud-top-center">
          <div class="hud-panel compass-card" data-el="compassCard">
            <div class="compass-ring">
              <svg class="compass-arrow" data-el="compassArrow" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L20 20L12 15.8L4 20L12 2Z" fill="#4de3ff" stroke="#ffffff" stroke-width="1"/>
              </svg>
            </div>
            <div class="compass-meta">
              <span class="compass-label" data-el="compassLabel">Pickup</span>
              <span class="compass-dist" data-el="compassDist">0m</span>
            </div>
          </div>
          <div class="timer-pill hidden" data-el="timer">00:45</div>
          <div class="slowdown-pill" data-el="slowdown">SLOW DOWN TO STOP</div>
          <div class="boss-bar hidden" data-el="bossBar">
            <div class="boss-meta">
              <span data-el="bossName">DON CORLEONE PRIME</span>
              <span data-el="bossHpText">560 / 560</span>
            </div>
            <div class="boss-track">
              <div class="boss-fill" data-el="bossHpFill"></div>
            </div>
          </div>
          <div class="context-prompt" data-el="contextPrompt"></div>
        </div>

        <div class="hud-top-right">
          <div class="hud-top-right-row">
            <div class="fps-pill hidden" data-el="fpsBadge">60 FPS</div>
            <div class="hud-panel act-pill" data-el="actPill">ACT I &bull; NOIR TAXI</div>
            <button type="button" class="hud-gear-btn" data-action="openSettingsHud" title="Settings">&#9881;</button>
          </div>
          <div class="audio-pill" data-el="audio">SOUND ON [M]</div>
          <canvas width="144" height="144" class="minimap-canvas hidden" data-el="minimapCanvas"></canvas>
          <div class="cookie-toast hidden" data-el="cookieToast">
            <div class="cookie-title">PRIVACY SYNERGY NOTICE</div>
            <div class="cookie-text" data-el="cookieText">We use 4,291 tracking cookies &amp; 1 haunted soul to personalize your cab ride.</div>
            <button type="button" class="cookie-btn" data-action="acceptCookies">Accept All (+$5)</button>
          </div>
          <div class="combo-badge hidden" data-el="comboBadge">
            <div class="combo-top">
              <span class="combo-label">COMBO</span>
              <span class="combo-mult" data-el="comboMult">x1</span>
            </div>
            <div class="combo-track">
              <div class="combo-fill" data-el="comboFill"></div>
            </div>
          </div>
          <div class="popup-stack" data-el="popupStack"></div>
        </div>

        <div class="hud-bottom-center">
          <div class="toast-banner" data-el="toast"></div>
          <div class="dialogue-box" data-el="dialogueBox">
            <div class="dialogue-speaker" data-el="dialogueSpeaker"></div>
            <div class="dialogue-line" data-el="dialogueLine"></div>
          </div>
        </div>

        <div class="hud-bottom-left" data-el="controlsHint">
          WASD Drive &bull; SPACE Drift &bull; M Mute &bull; N Next Act &bull; R Restart
        </div>

        <div class="hud-panel hud-freeroam-panel hidden" data-el="freeRoamPanel">
          <div class="fr-header">
            <div>
              <div class="fr-car-name" data-el="frCarName">Yellow Cab</div>
              <div class="fr-drivetrain" data-el="frDrivetrain">RWD</div>
            </div>
            <button type="button" class="fr-menu-btn" data-action="frMenu">MENU</button>
          </div>
          <div class="fr-stats-row">
            <span>TOP SPEED <strong data-el="frTopSpeed">0 KM/H</strong></span>
            <span>CAM <strong data-el="frCamLabel">CLOSE CHASE</strong></span>
          </div>
          <div class="car-pills-row compact">${carPillsHtml}</div>
        </div>

        <div class="hud-panel hud-race-panel hidden" data-el="racePanel">
          <div class="fr-header">
            <div>
              <div class="race-pos-big" data-el="racePos">1 / 4</div>
              <div class="fr-drivetrain" data-el="raceTrackName">MIDNIGHT CIRCUIT</div>
            </div>
            <button type="button" class="fr-menu-btn" data-action="raceMenu">MENU</button>
          </div>
          <div class="race-metrics">
            <div><span>LAP</span><strong data-el="raceLap">1 / 3</strong></div>
            <div><span>TIME</span><strong data-el="raceTimer">00:00.00</strong></div>
            <div><span>BEST</span><strong data-el="raceBest">--:--.--</strong></div>
            <div class="race-split" data-el="raceSplit"></div>
          </div>
        </div>

        <div class="race-countdown hidden" data-el="raceCountdown">3</div>

        <div class="hud-panel radio-widget" data-el="radioWidget">
          <div class="radio-modes">
            <button type="button" class="radio-mode-pill active" data-radio-mode="fm">FM</button>
            <button type="button" class="radio-mode-pill" data-radio-mode="local">LOCAL</button>
            <button type="button" class="radio-mode-pill yt" data-radio-mode="yt">YT</button>
          </div>
          <div class="radio-yt-frame" data-el="radioYtMount"></div>
          <div class="radio-yt-bar hidden" data-el="radioYtBar">
            <input type="text" class="radio-yt-input" data-el="radioYtInput" placeholder="Paste YouTube video / playlist URL..." />
            <button type="button" class="radio-yt-go" data-action="radioYtLoad">GO</button>
          </div>
          <div class="radio-top">
            <div class="radio-eq" data-el="radioEq">
              <span></span><span></span><span></span><span></span>
            </div>
            <div class="radio-meta">
              <div class="radio-title" data-el="radioTitle">94.5 NIGHT PHONK FM</div>
              <div class="radio-sub" data-el="radioSubtitle">Built-in Drift Synth · 128 BPM</div>
            </div>
          </div>
          <div class="radio-controls">
            <button type="button" class="radio-btn" data-action="radioPrev" title="Previous [">&#9664;</button>
            <button type="button" class="radio-btn play" data-action="radioToggle" data-el="radioPlayBtn" title="Play/Pause [P]">&#9654;</button>
            <button type="button" class="radio-btn" data-action="radioNext" title="Next ]">&#9654;&#9654;</button>
            <input type="range" min="0" max="100" value="52" class="radio-vol" data-el="radioVol" title="Radio Volume" />
            <button type="button" class="radio-add-btn" data-action="radioAdd" title="Add local MP3/WAV/OGG files">+ MP3</button>
            <input type="file" accept="audio/*" multiple class="hidden-file-input" data-el="radioFileInput" />
          </div>
        </div>

        <div class="hud-panel hud-bottom-right" data-el="speedPanel">
          <div class="speed-header-row">
            <span class="vehicle-tag" data-el="vehicleTag">YELLOW CAB</span>
            <span class="gear-badge" data-el="gearBadge">G1</span>
          </div>
          <div class="rpm-bar-track">
            <div class="rpm-bar-fill" data-el="rpmFill"></div>
          </div>
          <div class="drift-badge" data-el="drift">DRIFT</div>
          <div class="speed-line">
            <span class="speed-num" data-el="speedNum">0</span>
            <span class="speed-unit">KM/H</span>
          </div>
          <div class="speed-bar-track">
            <div class="speed-bar-fill" data-el="speedFill"></div>
          </div>
          <div class="nitro-row">
            <span class="nitro-label" data-el="nitroLabel">NITRO [SHIFT]</span>
          </div>
          <div class="nitro-bar-track">
            <div class="nitro-bar-fill" data-el="nitroFill"></div>
          </div>
        </div>

        <div class="hud-panel hud-combat-panel hidden" data-el="combatPanel">
          <div class="overdrive-badge hidden" data-el="overdriveBadge">OVERDRIVE 2X</div>
          <div class="combat-row">
            <span class="combat-label">HP</span>
            <span class="combat-val" data-el="hpVal">100</span>
          </div>
          <div class="hp-bar-track">
            <div class="hp-bar-fill" data-el="hpFill"></div>
          </div>
          <div class="combat-ammo-line">
            <span class="ammo-num" data-el="ammoNum">24</span>
            <span class="ammo-sep">/ 24</span>
          </div>
          <div class="reload-badge" data-el="reloadBadge">LOW AMMO [F]</div>
          <div class="targets-pill" data-el="targetsVal">TARGETS: 4</div>
        </div>
      </section>

      <!-- FLATLINED DEATH OVERLAY -->
      <section class="overlay-screen teaser-screen hidden" data-screen="flatlined">
        <div class="teaser-card">
          <div class="teaser-eyebrow">Shift Terminated</div>
          <h2 class="teaser-title flatlined-title">FLATLINED</h2>
          <p class="teaser-copy">The rain washes the avenue clean. The cab meter keeps ticking.</p>
          <div class="teaser-hint" data-el="flatlinedHint">Press R to retry Act 2</div>
          <button type="button" class="noir-btn" data-action="retry">Retry Act 2</button>
        </div>
      </section>

      <!-- ACT TRANSITION / TEASER OVERLAY -->
      <section class="overlay-screen teaser-screen hidden" data-screen="teaser">
        <div class="teaser-card">
          <div class="teaser-eyebrow" data-el="teaserEyebrow">Coming Next</div>
          <h2 class="teaser-title" data-el="teaserTitle">ACT 3: FIRST CONTACT</h2>
          <p class="teaser-copy" data-el="teaserCopy">
            The sky hums louder than the engine.
          </p>
          <div class="teaser-summary">
            <div class="summary-item">
              <span class="summary-label">Cash</span>
              <span class="summary-val" data-el="summaryCash">$0</span>
            </div>
            <div class="summary-item">
              <span class="summary-label">Rating</span>
              <span class="summary-val" data-el="summaryRating">5.0 &#9733;</span>
            </div>
            <div class="summary-item">
              <span class="summary-label">Weirdness</span>
              <span class="summary-val" data-el="summaryWeird">0 / 13</span>
            </div>
          </div>
          <div class="teaser-hint" data-el="teaserHint">Press R to replay Act 2</div>
          <button type="button" class="noir-btn" data-action="replay">Replay Act 2</button>
        </div>
      </section>

      <!-- PARODY CORPORATE-REVIEW ENDING SCREEN -->
      <section class="overlay-screen ending-screen hidden" data-screen="ending">
        <div class="teaser-card ending-card">
          <div class="teaser-eyebrow">Algorithm Cab&trade; &bull; Shift Evaluation</div>
          <div class="ending-rating-badge" data-el="endingRating">5.00 &#9733; / 0.00 &#9733;</div>
          <h2 class="teaser-title">RIDE COMPLETED!</h2>
          <p class="teaser-copy">
            &ldquo;Driver was very prompt and only exploded one interdimensional mafia boss. Slight rain damage. GENERATED IN 0.04s &bull; NO REFUNDS.&rdquo;
          </p>
          <div class="teaser-summary">
            <div class="summary-item">
              <span class="summary-label">Total Cash</span>
              <span class="summary-val" data-el="endingCash">$0</span>
            </div>
            <div class="summary-item">
              <span class="summary-label">Shift Time</span>
              <span class="summary-val" data-el="endingTime">0:00</span>
            </div>
            <div class="summary-item">
              <span class="summary-label">Weirdness</span>
              <span class="summary-val">&infin;</span>
            </div>
          </div>
          <div class="ending-actions">
            <button type="button" class="noir-btn" data-action="replayEnding">Replay Act 4</button>
            <button type="button" class="noir-btn secondary-btn" data-action="backMenu">Back to Menu</button>
          </div>
          <div class="teaser-hint">Press R to replay Act 4</div>
        </div>
      </section>
      <!-- RACE FINISH OVERLAY -->
      <section class="overlay-screen teaser-screen hidden" data-screen="raceFinish">
        <div class="teaser-card race-finish-card">
          <div class="teaser-eyebrow">Checkered Flag</div>
          <h2 class="teaser-title" data-el="rfRank">1ST PLACE</h2>
          <div class="record-badge hidden" data-el="rfRecord">NEW LAP RECORD</div>
          <div class="teaser-summary">
            <div class="summary-item">
              <span class="summary-label">Total Time</span>
              <span class="summary-val" data-el="rfTotal">00:00.00</span>
            </div>
            <div class="summary-item">
              <span class="summary-label">Best Lap</span>
              <span class="summary-val" data-el="rfBest">--:--.--</span>
            </div>
            <div class="summary-item">
              <span class="summary-label">Racers</span>
              <span class="summary-val">4 CARS</span>
            </div>
          </div>
          <div class="ending-actions">
            <button type="button" class="noir-btn" data-action="raceAgain">Race Again</button>
            <button type="button" class="noir-btn freeroam-btn" data-action="switchTrack">Switch Track</button>
            <button type="button" class="noir-btn secondary-btn" data-action="rfMenu">Menu</button>
          </div>
        </div>
      </section>

      <!-- PERSISTENT SETTINGS DRAWER -->
      <aside class="settings-drawer hidden" data-screen="settings">
        <div class="settings-head">
          <div>
            <div class="settings-eyebrow">Preferences</div>
            <h3>SETTINGS</h3>
          </div>
          <button type="button" class="fr-menu-btn" data-action="closeSettings">CLOSE</button>
        </div>

        <div class="settings-section">
          <div class="settings-label">Graphics Preset</div>
          <div class="chip-row">
            <button type="button" class="chip-btn" data-set-preset="LOW">LOW</button>
            <button type="button" class="chip-btn" data-set-preset="MEDIUM">MEDIUM</button>
            <button type="button" class="chip-btn" data-set-preset="HIGH">HIGH</button>
          </div>
        </div>

        <div class="settings-section">
          <div class="settings-label">Audio Balance</div>
          <label class="slider-row"><span>Master</span><input type="range" min="0" max="100" data-el="setMaster" /><strong data-el="setMasterVal">88%</strong></label>
          <label class="slider-row"><span>Engine / SFX</span><input type="range" min="0" max="100" data-el="setSfx" /><strong data-el="setSfxVal">72%</strong></label>
          <label class="slider-row"><span>Radio / Music</span><input type="range" min="0" max="100" data-el="setMusic" /><strong data-el="setMusicVal">95%</strong></label>
        </div>

        <div class="settings-section">
          <div class="settings-label">HUD Visibility</div>
          <div class="toggle-grid">
            <label class="toggle-item"><input type="checkbox" data-el="setShowRadio" /><span>Radio</span></label>
            <label class="toggle-item"><input type="checkbox" data-el="setShowMinimap" /><span>Minimap</span></label>
            <label class="toggle-item"><input type="checkbox" data-el="setShowSpeedo" /><span>Speedometer</span></label>
            <label class="toggle-item"><input type="checkbox" data-el="setShowPopups" /><span>Combo Pop-ups</span></label>
            <label class="toggle-item"><input type="checkbox" data-el="setShowFps" /><span>FPS Counter</span></label>
          </div>
        </div>

        <div class="settings-section">
          <div class="settings-label">Default Camera</div>
          <div class="chip-row">
            <button type="button" class="chip-btn" data-set-cam="CHASE_CLOSE">CLOSE</button>
            <button type="button" class="chip-btn" data-set-cam="CHASE_FAR">FAR</button>
            <button type="button" class="chip-btn" data-set-cam="HOOD">HOOD</button>
          </div>
          <label class="slider-row"><span>Steering</span><input type="range" min="60" max="150" data-el="setSteer" /><strong data-el="setSteerVal">100%</strong></label>
        </div>

        <button type="button" class="noir-btn secondary-btn settings-reset-btn" data-action="resetSettings">Reset Defaults</button>
      </aside>
    `;

    this.titleScreen = this.q('[data-screen="title"]');
    this.hudLayer = this.q('[data-screen="hud"]');
    this.teaserScreen = this.q('[data-screen="teaser"]');
    this.flatlinedScreen = this.q('[data-screen="flatlined"]');
    this.endingScreen = this.q('[data-screen="ending"]');
    this.cookieToastEl = this.q('[data-el="cookieToast"]');
    this.cookieTextEl = this.q('[data-el="cookieText"]');
    this.endingCashEl = this.q('[data-el="endingCash"]');
    this.endingTimeEl = this.q('[data-el="endingTime"]');
    this.endingRatingEl = this.q('[data-el="endingRating"]');
    this.damageFlashEl = this.q('[data-el="damageFlash"]');

    this.ratingValueEl = this.q('[data-el="rating"]');
    this.ratingTagEl = this.q('[data-el="ratingTag"]');
    const starsWrap = this.q('[data-el="stars"]');
    this.starEls = Array.from(starsWrap.querySelectorAll('.star'));
    this.cashEl = this.q('[data-el="cash"]');
    this.fareProgressEl = this.q('[data-el="fares"]');
    this.objectiveBadgeEl = this.q('[data-el="objBadge"]');
    this.objectiveTextEl = this.q('[data-el="objText"]');

    this.compassCardEl = this.q('[data-el="compassCard"]');
    this.compassArrowEl = this.q('[data-el="compassArrow"]');
    this.compassLabelEl = this.q('[data-el="compassLabel"]');
    this.compassDistEl = this.q('[data-el="compassDist"]');
    this.timerPillEl = this.q('[data-el="timer"]');
    this.slowdownPillEl = this.q('[data-el="slowdown"]');
    this.bossBarEl = this.q('[data-el="bossBar"]');
    this.bossNameEl = this.q('[data-el="bossName"]');
    this.bossHpFillEl = this.q('[data-el="bossHpFill"]');
    this.bossHpTextEl = this.q('[data-el="bossHpText"]');
    this.contextPromptEl = this.q('[data-el="contextPrompt"]');
    this.flatlinedHintEl = this.q('[data-el="flatlinedHint"]');
    this.flatlinedBtnEl = this.q('[data-action="retry"]');

    this.actPillEl = this.q('[data-el="actPill"]');
    this.audioPillEl = this.q('[data-el="audio"]');
    this.speedPanelEl = this.q('[data-el="speedPanel"]');
    this.speedNumEl = this.q('[data-el="speedNum"]');
    this.speedFillEl = this.q('[data-el="speedFill"]');
    this.vehicleTagEl = this.q('[data-el="vehicleTag"]');
    this.gearBadgeEl = this.q('[data-el="gearBadge"]');
    this.rpmFillEl = this.q('[data-el="rpmFill"]');
    this.nitroFillEl = this.q('[data-el="nitroFill"]');
    this.nitroLabelEl = this.q('[data-el="nitroLabel"]');
    this.driftBadgeEl = this.q('[data-el="drift"]');
    this.storyTopLeftEl = this.q('[data-el="storyTopLeft"]');
    this.freeRoamPanelEl = this.q('[data-el="freeRoamPanel"]');
    this.frCarNameEl = this.q('[data-el="frCarName"]');
    this.frDrivetrainEl = this.q('[data-el="frDrivetrain"]');
    this.frTopSpeedEl = this.q('[data-el="frTopSpeed"]');
    this.frCamLabelEl = this.q('[data-el="frCamLabel"]');
    this.radioWidgetEl = this.q('[data-el="radioWidget"]');
    this.radioTitleEl = this.q('[data-el="radioTitle"]');
    this.radioSubtitleEl = this.q('[data-el="radioSubtitle"]');
    this.radioPlayBtnEl = this.q('[data-el="radioPlayBtn"]');
    this.radioEqEl = this.q('[data-el="radioEq"]');
    this.radioVolInputEl = this.q('[data-el="radioVol"]') as HTMLInputElement;
    this.radioFileInputEl = this.q('[data-el="radioFileInput"]') as HTMLInputElement;
    this.radioYtMountEl = this.q('[data-el="radioYtMount"]');
    this.radioYtBarEl = this.q('[data-el="radioYtBar"]');
    this.radioYtInputEl = this.q('[data-el="radioYtInput"]') as HTMLInputElement;
    this.radioModeEls = Array.from(this.root.querySelectorAll('.radio-mode-pill'));
    this.comboBadgeEl = this.q('[data-el="comboBadge"]');
    this.comboMultEl = this.q('[data-el="comboMult"]');
    this.comboFillEl = this.q('[data-el="comboFill"]');
    this.popupStackEl = this.q('[data-el="popupStack"]');
    this.overdriveBadgeEl = this.q('[data-el="overdriveBadge"]');
    this.controlsHintEl = this.q('[data-el="controlsHint"]');
    this.titleTaglineEl = this.q('[data-el="titleTagline"]');
    this.statSpeedEl = this.q('[data-el="statSpeed"]');
    this.statAccelEl = this.q('[data-el="statAccel"]');
    this.statDriftEl = this.q('[data-el="statDrift"]');
    this.carPillEls = Array.from(this.root.querySelectorAll('.car-pill'));

    this.menuTabBtns = Array.from(this.root.querySelectorAll('.mode-tab'));
    this.menuTabPanels = Array.from(this.root.querySelectorAll('.mode-pane'));
    this.storyActBtns = Array.from(this.root.querySelectorAll('[data-story-act]'));
    this.raceTrackCards = Array.from(this.root.querySelectorAll('[data-track-id]'));
    this.raceLapBtns = Array.from(this.root.querySelectorAll('[data-race-lap]'));
    this.raceDiffBtns = Array.from(this.root.querySelectorAll('[data-race-diff]'));
    this.settingsDrawerEl = this.q('[data-screen="settings"]');
    this.fpsBadgeEl = this.q('[data-el="fpsBadge"]');
    this.racePanelEl = this.q('[data-el="racePanel"]');
    this.racePosEl = this.q('[data-el="racePos"]');
    this.raceLapEl = this.q('[data-el="raceLap"]');
    this.raceTimerEl = this.q('[data-el="raceTimer"]');
    this.raceBestEl = this.q('[data-el="raceBest"]');
    this.raceSplitEl = this.q('[data-el="raceSplit"]');
    this.raceTrackNameEl = this.q('[data-el="raceTrackName"]');
    this.raceCountdownEl = this.q('[data-el="raceCountdown"]');
    this.minimapCanvasEl = this.q('[data-el="minimapCanvas"]') as HTMLCanvasElement;
    this.raceFinishScreenEl = this.q('[data-screen="raceFinish"]');
    this.rfRankEl = this.q('[data-el="rfRank"]');
    this.rfTotalEl = this.q('[data-el="rfTotal"]');
    this.rfBestEl = this.q('[data-el="rfBest"]');
    this.rfRecordEl = this.q('[data-el="rfRecord"]');

    this.setPresetBtns = Array.from(this.root.querySelectorAll('[data-set-preset]'));
    this.setCamBtns = Array.from(this.root.querySelectorAll('[data-set-cam]'));
    this.setMasterInput = this.q('[data-el="setMaster"]') as HTMLInputElement;
    this.setSfxInput = this.q('[data-el="setSfx"]') as HTMLInputElement;
    this.setMusicInput = this.q('[data-el="setMusic"]') as HTMLInputElement;
    this.setSteerInput = this.q('[data-el="setSteer"]') as HTMLInputElement;
    this.setMasterVal = this.q('[data-el="setMasterVal"]');
    this.setSfxVal = this.q('[data-el="setSfxVal"]');
    this.setMusicVal = this.q('[data-el="setMusicVal"]');
    this.setSteerVal = this.q('[data-el="setSteerVal"]');
    this.setRadioToggle = this.q('[data-el="setShowRadio"]') as HTMLInputElement;
    this.setMinimapToggle = this.q('[data-el="setShowMinimap"]') as HTMLInputElement;
    this.setSpeedoToggle = this.q('[data-el="setShowSpeedo"]') as HTMLInputElement;
    this.setPopupsToggle = this.q('[data-el="setShowPopups"]') as HTMLInputElement;
    this.setFpsToggle = this.q('[data-el="setShowFps"]') as HTMLInputElement;

    this.crosshairEl = this.q('[data-el="crosshair"]');
    this.hitmarkerEl = this.q('[data-el="hitmarker"]');
    this.combatPanelEl = this.q('[data-el="combatPanel"]');
    this.hpValEl = this.q('[data-el="hpVal"]');
    this.hpFillEl = this.q('[data-el="hpFill"]');
    this.ammoNumEl = this.q('[data-el="ammoNum"]');
    this.reloadBadgeEl = this.q('[data-el="reloadBadge"]');
    this.targetsValEl = this.q('[data-el="targetsVal"]');

    this.toastEl = this.q('[data-el="toast"]');
    this.dialogueBoxEl = this.q('[data-el="dialogueBox"]');
    this.dialogueSpeakerEl = this.q('[data-el="dialogueSpeaker"]');
    this.dialogueLineEl = this.q('[data-el="dialogueLine"]');

    this.teaserEyebrowEl = this.q('[data-el="teaserEyebrow"]');
    this.teaserTitleEl = this.q('[data-el="teaserTitle"]');
    this.teaserCopyEl = this.q('[data-el="teaserCopy"]');
    this.teaserHintEl = this.q('[data-el="teaserHint"]');
    this.replayBtnEl = this.q('[data-action="replay"]');
    this.summaryCashEl = this.q('[data-el="summaryCash"]');
    this.summaryRatingEl = this.q('[data-el="summaryRating"]');
    this.summaryWeirdEl = this.q('[data-el="summaryWeird"]');

    this.q('[data-action="start"]').addEventListener('click', () => {
      callbacks.onStartAct(this.selectedStoryAct);
    });
    this.q('[data-action="startRace"]').addEventListener('click', () => {
      callbacks.onStartRace({ ...this.selectedRaceConfig });
    });
    this.q('[data-action="freeroam"]').addEventListener('click', callbacks.onStartFreeRoam);
    this.q('[data-action="launchTrackDay"]').addEventListener('click', callbacks.onStartTrackDay);
    this.q('[data-action="frMenu"]').addEventListener('click', callbacks.onReturnToMenu);
    this.q('[data-action="raceMenu"]').addEventListener('click', callbacks.onReturnToMenu);
    this.q('[data-action="rfMenu"]').addEventListener('click', callbacks.onReturnToMenu);
    this.q('[data-action="raceAgain"]').addEventListener('click', () => {
      this.raceFinishScreenEl.classList.add('hidden');
      callbacks.onReplayAct();
    });
    this.q('[data-action="switchTrack"]').addEventListener('click', () => {
      this.selectedRaceConfig.trackId =
        this.selectedRaceConfig.trackId === 'midnight_circuit' ? 'harbor_touge' : 'midnight_circuit';
      this.syncRacePickers();
      this.raceFinishScreenEl.classList.add('hidden');
      callbacks.onStartRace({ ...this.selectedRaceConfig });
    });

    // Mode tabs (STORY / RACE / FREE ROAM)
    for (const tab of this.menuTabBtns) {
      tab.addEventListener('click', () => {
        const key = tab.getAttribute('data-menu-tab');
        for (const t of this.menuTabBtns) t.classList.toggle('active', t === tab);
        for (const p of this.menuTabPanels) p.classList.toggle('hidden', p.getAttribute('data-menu-pane') !== key);
      });
    }
    for (const btn of this.storyActBtns) {
      btn.addEventListener('click', () => {
        const act = btn.getAttribute('data-story-act') as typeof this.selectedStoryAct;
        this.selectedStoryAct = act;
        for (const b of this.storyActBtns) b.classList.toggle('active', b === btn);
      });
    }
    for (const card of this.raceTrackCards) {
      card.addEventListener('click', () => {
        const tid = card.getAttribute('data-track-id') as TrackId;
        this.selectedRaceConfig.trackId = tid;
        this.syncRacePickers();
      });
    }
    for (const btn of this.raceLapBtns) {
      btn.addEventListener('click', () => {
        this.selectedRaceConfig.laps = Number(btn.getAttribute('data-race-lap')) as 1 | 3 | 5;
        this.syncRacePickers();
      });
    }
    for (const btn of this.raceDiffBtns) {
      btn.addEventListener('click', () => {
        this.selectedRaceConfig.difficulty = btn.getAttribute('data-race-diff') as RaceDifficulty;
        this.syncRacePickers();
      });
    }

    // Settings drawer open/close & live bindings
    const toggleSettings = (open?: boolean) => {
      const next = open ?? this.settingsDrawerEl.classList.contains('hidden');
      this.settingsDrawerEl.classList.toggle('hidden', !next);
    };
    this.q('[data-action="openSettings"]').addEventListener('click', () => toggleSettings(true));
    this.q('[data-action="openSettingsHud"]').addEventListener('click', () => toggleSettings());
    this.q('[data-action="closeSettings"]').addEventListener('click', () => toggleSettings(false));
    this.q('[data-action="resetSettings"]').addEventListener('click', callbacks.onSettingsReset);

    for (const btn of this.setPresetBtns) {
      btn.addEventListener('click', () => {
        callbacks.onSettingsChange({ graphics: btn.getAttribute('data-set-preset') as GraphicsPreset });
      });
    }
    for (const btn of this.setCamBtns) {
      btn.addEventListener('click', () => {
        callbacks.onSettingsChange({ defaultCamera: btn.getAttribute('data-set-cam') as CameraViewMode });
      });
    }
    this.setMasterInput.addEventListener('input', () =>
      callbacks.onSettingsChange({ masterVolume: Number(this.setMasterInput.value) / 100 })
    );
    this.setSfxInput.addEventListener('input', () =>
      callbacks.onSettingsChange({ sfxVolume: Number(this.setSfxInput.value) / 100 })
    );
    this.setMusicInput.addEventListener('input', () =>
      callbacks.onSettingsChange({ musicVolume: Number(this.setMusicInput.value) / 100 })
    );
    this.setSteerInput.addEventListener('input', () =>
      callbacks.onSettingsChange({ steerSensitivity: Number(this.setSteerInput.value) / 100 })
    );
    this.setRadioToggle.addEventListener('change', () =>
      callbacks.onSettingsChange({ showRadio: this.setRadioToggle.checked })
    );
    this.setMinimapToggle.addEventListener('change', () =>
      callbacks.onSettingsChange({ showMinimap: this.setMinimapToggle.checked })
    );
    this.setSpeedoToggle.addEventListener('change', () =>
      callbacks.onSettingsChange({ showSpeedometer: this.setSpeedoToggle.checked })
    );
    this.setPopupsToggle.addEventListener('change', () =>
      callbacks.onSettingsChange({ showPopups: this.setPopupsToggle.checked })
    );
    this.setFpsToggle.addEventListener('change', () =>
      callbacks.onSettingsChange({ showFps: this.setFpsToggle.checked })
    );
    this.replayBtnEl.addEventListener('click', callbacks.onReplayAct);
    this.q('[data-action="retry"]').addEventListener('click', callbacks.onReplayAct);
    this.q('[data-action="replayEnding"]').addEventListener('click', callbacks.onReplayAct);
    this.q('[data-action="backMenu"]').addEventListener('click', callbacks.onReturnToMenu);
    this.q('[data-action="acceptCookies"]').addEventListener('click', () => {
      callbacks.onAcceptCookies();
      this.cycleCookieCopy();
    });

    for (const pill of this.carPillEls) {
      pill.addEventListener('click', () => {
        const id = pill.getAttribute('data-car-id') as VehicleId | null;
        if (id) callbacks.onSelectVehicle(id);
      });
    }

    this.q('[data-action="radioPrev"]').addEventListener('click', callbacks.onRadioPrev);
    this.q('[data-action="radioToggle"]').addEventListener('click', callbacks.onRadioToggle);
    this.q('[data-action="radioNext"]').addEventListener('click', callbacks.onRadioNext);
    this.radioVolInputEl.addEventListener('input', () => {
      callbacks.onRadioVolume(Number(this.radioVolInputEl.value) / 100);
    });
    this.q('[data-action="radioAdd"]').addEventListener('click', () => {
      this.radioFileInputEl.click();
    });
    this.radioFileInputEl.addEventListener('change', () => {
      if (this.radioFileInputEl.files && this.radioFileInputEl.files.length > 0) {
        callbacks.onRadioFiles(this.radioFileInputEl.files);
        this.radioFileInputEl.value = '';
      }
    });
    for (const btn of this.radioModeEls) {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-radio-mode') as RadioMode | null;
        if (mode) callbacks.onRadioMode(mode);
      });
    }
    const submitYt = () => {
      const val = this.radioYtInputEl.value.trim();
      if (!val) return;
      callbacks.onRadioYouTubeUrl(val);
      this.radioYtInputEl.value = '';
      this.radioYtInputEl.blur();
    };
    this.q('[data-action="radioYtLoad"]').addEventListener('click', submitYt);
    this.radioYtInputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        submitYt();
      } else if (e.key === 'Escape') {
        this.radioYtInputEl.blur();
      }
    });

    this.bindEvents();
  }

  private q(selector: string): HTMLElement {
    const el = this.root.querySelector(selector);
    if (!el) throw new Error(`Missing HUD element: ${selector}`);
    return el as HTMLElement;
  }

  private bindEvents(): void {
    this.gameState.events.on('state:change', ({ to, teaserTarget }) => {
      this.syncScreens(to, teaserTarget);
    });

    this.gameState.events.on('fare:dialogue', ({ speaker, line }) => {
      this.showDialogue(speaker, line);
    });

    this.gameState.events.on('hud:toast', ({ text, tone }) => {
      this.showToast(text, tone ?? 'info');
    });

    this.gameState.events.on('audio:mute', ({ muted }) => {
      this.audioPillEl.textContent = muted ? 'MUTED [M]' : 'SOUND ON [M]';
      this.audioPillEl.classList.toggle('muted', muted);
    });

    this.gameState.events.on('fare:dropoff', ({ ratingDelta }) => {
      if (ratingDelta > 0) this.flashRating('boost');
      this.renderStats();
    });

    this.gameState.events.on('act:restart', () => {
      this.clearTransients();
      this.renderStats();
    });

    this.gameState.events.on('combo:popup', ({ label, points, combo, tone }) => {
      this.spawnArcadePopup(`${label} +${points}`, combo, tone);
    });
  }

  private spawnArcadePopup(text: string, combo: number, tone: 'gold' | 'cyan' | 'crimson'): void {
    if (this.cachedSettings && !this.cachedSettings.showPopups) return;
    const el = document.createElement('div');
    el.className = `arcade-popup ${tone}`;
    el.textContent = combo >= 2 ? `${text} (x${combo})` : text;
    this.popupStackEl.prepend(el);
    while (this.popupStackEl.children.length > 4) {
      this.popupStackEl.lastElementChild?.remove();
    }
    window.setTimeout(() => el.remove(), 1250);
  }

  private updateNitroBar(charge: number, isBoosting: boolean): void {
    const pct = Math.max(0, Math.min(100, charge * 100));
    this.nitroFillEl.style.width = `${pct.toFixed(1)}%`;
    this.nitroFillEl.classList.toggle('boosting', isBoosting);
    this.nitroFillEl.classList.toggle('ready', !isBoosting && charge >= 0.25);
    this.nitroLabelEl.textContent = isBoosting ? 'TURBO BOOST!' : charge >= 0.25 ? 'NITRO [SHIFT]' : 'CHARGING [SPACE]';
    this.nitroLabelEl.classList.toggle('boosting', isBoosting);
  }

  private updateComboDisplay(): void {
    const combo = this.gameState.combo;
    const timer = this.gameState.comboTimer;
    const active = timer > 0 && combo >= 1;
    this.comboBadgeEl.classList.toggle('hidden', !active);
    if (!active) return;
    this.comboMultEl.textContent = `x${combo}`;
    const pct = Math.max(0, Math.min(100, (timer / this.gameState.comboMaxTime) * 100));
    this.comboFillEl.style.width = `${pct.toFixed(1)}%`;
  }

  flashRating(kind: 'hurt' | 'boost'): void {
    this.ratingValueEl.classList.remove('hurt', 'boost');
    void this.ratingValueEl.offsetWidth;
    this.ratingValueEl.classList.add(kind);
    window.clearTimeout(this.ratingFlashTimeout);
    this.ratingFlashTimeout = window.setTimeout(() => {
      this.ratingValueEl.classList.remove('hurt', 'boost');
    }, 520);
  }

  showToast(text: string, tone: 'info' | 'gold' | 'warn' = 'info'): void {
    this.toastEl.textContent = text;
    this.toastEl.className = `toast-banner visible ${tone}`;
    window.clearTimeout(this.toastTimeout);
    this.toastTimeout = window.setTimeout(() => {
      this.toastEl.classList.remove('visible');
    }, 3100);
  }

  showDialogue(speaker: string, line: string): void {
    this.dialogueSpeakerEl.textContent = speaker;
    this.dialogueLineEl.textContent = line;
    this.dialogueBoxEl.classList.add('visible');
    window.clearTimeout(this.dialogueTimeout);
    this.dialogueTimeout = window.setTimeout(() => {
      this.dialogueBoxEl.classList.remove('visible');
    }, 5200);
  }

  clearTransients(): void {
    window.clearTimeout(this.toastTimeout);
    window.clearTimeout(this.dialogueTimeout);
    this.toastEl.classList.remove('visible');
    this.dialogueBoxEl.classList.remove('visible');
  }

  setActiveVehicleUI(id: VehicleId): void {
    const spec = VEHICLE_LIST.find((v) => v.id === id) ?? VEHICLE_LIST[0];
    this.titleTaglineEl.textContent = spec.tagline;
    this.statSpeedEl.style.width = `${spec.stats.speed}%`;
    this.statAccelEl.style.width = `${spec.stats.accel}%`;
    this.statDriftEl.style.width = `${spec.stats.drift}%`;
    this.vehicleTagEl.textContent = spec.shortName;
    this.frCarNameEl.textContent = spec.name;
    this.frDrivetrainEl.textContent = spec.drivetrain;
    for (const pill of this.carPillEls) {
      pill.classList.toggle('active', pill.getAttribute('data-car-id') === id);
    }
  }

  private syncRacePickers(): void {
    for (const c of this.raceTrackCards) {
      const tid = c.getAttribute('data-track-id') as TrackId;
      c.classList.toggle('active', tid === this.selectedRaceConfig.trackId);
      const bestEl = c.querySelector('[data-track-best]');
      const best = loadBestLap(tid);
      if (bestEl) bestEl.textContent = `BEST ${best !== null ? fmtRaceTime(best) : '--:--.--'}`;
    }
    for (const b of this.raceLapBtns) {
      b.classList.toggle('active', Number(b.getAttribute('data-race-lap')) === this.selectedRaceConfig.laps);
    }
    for (const b of this.raceDiffBtns) {
      b.classList.toggle('active', b.getAttribute('data-race-diff') === this.selectedRaceConfig.difficulty);
    }
  }

  applySettings(s: GameSettings): void {
    this.cachedSettings = s;
    for (const b of this.setPresetBtns) {
      b.classList.toggle('active', b.getAttribute('data-set-preset') === s.graphics);
    }
    for (const b of this.setCamBtns) {
      b.classList.toggle('active', b.getAttribute('data-set-cam') === s.defaultCamera);
    }
    this.setMasterInput.value = String(Math.round(s.masterVolume * 100));
    this.setSfxInput.value = String(Math.round(s.sfxVolume * 100));
    this.setMusicInput.value = String(Math.round(s.musicVolume * 100));
    this.setSteerInput.value = String(Math.round(s.steerSensitivity * 100));
    this.setMasterVal.textContent = `${Math.round(s.masterVolume * 100)}%`;
    this.setSfxVal.textContent = `${Math.round(s.sfxVolume * 100)}%`;
    this.setMusicVal.textContent = `${Math.round(s.musicVolume * 100)}%`;
    this.setSteerVal.textContent = `${Math.round(s.steerSensitivity * 100)}%`;

    this.setRadioToggle.checked = s.showRadio;
    this.setMinimapToggle.checked = s.showMinimap;
    this.setSpeedoToggle.checked = s.showSpeedometer;
    this.setPopupsToggle.checked = s.showPopups;
    this.setFpsToggle.checked = s.showFps;

    this.fpsBadgeEl.classList.toggle('hidden', !s.showFps);
    this.radioWidgetEl.classList.toggle('settings-hidden', !s.showRadio);
    this.speedPanelEl.classList.toggle('settings-hidden', !s.showSpeedometer);
    this.popupStackEl.classList.toggle('hidden', !s.showPopups);
    if (this.currentState === 'RACE') {
      this.minimapCanvasEl.classList.toggle('hidden', !s.showMinimap);
    }
  }

  updateFps(fps: number): void {
    if (!this.cachedSettings?.showFps) return;
    this.fpsBadgeEl.textContent = `${Math.round(fps)} FPS`;
  }

  setRaceFinishVisible(
    visible: boolean,
    rank = 1,
    totalSec = 0,
    bestLapSec: number | null = null,
    isNewRecord = false
  ): void {
    this.raceFinishScreenEl.classList.toggle('hidden', !visible);
    if (!visible) return;
    const ord = rank === 1 ? '1ST PLACE' : rank === 2 ? '2ND PLACE' : rank === 3 ? '3RD PLACE' : '4TH PLACE';
    this.rfRankEl.textContent = ord;
    this.rfTotalEl.textContent = fmtRaceTime(totalSec);
    this.rfBestEl.textContent = bestLapSec !== null ? fmtRaceTime(bestLapSec) : '--:--.--';
    this.rfRecordEl.classList.toggle('hidden', !isNewRecord);
    this.syncRacePickers();
  }

  updateRace(t: RaceHudSnapshot): void {
    this.updateComboDisplay();
    this.speedNumEl.textContent = String(Math.round(t.speedKmh));
    this.speedFillEl.style.width = `${Math.min(100, (t.speedKmh / (t.vehicle.maxDisplayKmh * 1.24)) * 100)}%`;
    this.driftBadgeEl.classList.toggle('active', t.driftIntensity > 0.24);
    this.updateNitroBar(t.boostCharge, t.isBoosting);
    this.updateGearRpm(t.gear, t.rpm, t.vehicle.shortName);

    this.racePosEl.textContent = `${t.position} / ${t.totalRacers}`;
    this.raceTrackNameEl.textContent = t.trackName.toUpperCase();
    this.raceLapEl.textContent = `${t.lap} / ${t.totalLaps}`;
    this.raceTimerEl.textContent = fmtRaceTime(t.lapTimeSec);
    this.raceBestEl.textContent = t.bestLapSec !== null ? fmtRaceTime(t.bestLapSec) : '--:--.--';
    if (t.splitDeltaSec !== null) {
      const sign = t.splitDeltaSec <= 0 ? '' : '+';
      this.raceSplitEl.textContent = `${sign}${t.splitDeltaSec.toFixed(2)}s`;
      this.raceSplitEl.className = `race-split ${t.splitDeltaSec <= 0 ? 'ahead' : 'behind'}`;
    } else {
      this.raceSplitEl.textContent = '';
    }

    this.raceCountdownEl.classList.toggle('hidden', !t.countdownText);
    if (t.countdownText) {
      this.raceCountdownEl.textContent = t.countdownText;
      this.raceCountdownEl.classList.toggle('go', t.countdownText === 'GO!');
    }

    if (!this.cachedSettings || this.cachedSettings.showMinimap) {
      this.minimapCanvasEl.classList.remove('hidden');
      this.drawMinimap(t.minimap);
    } else {
      this.minimapCanvasEl.classList.add('hidden');
    }
  }

  private drawMinimap(mm: RaceHudSnapshot['minimap']): void {
    const ctx = this.minimapCanvasEl.getContext('2d');
    if (!ctx || mm.points.length < 2) return;
    const w = this.minimapCanvasEl.width;
    const h = this.minimapCanvasEl.height;
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = 'rgba(6, 10, 20, 0.78)';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(53, 230, 255, 0.35)';
    ctx.lineWidth = 1;
    ctx.strokeRect(0.5, 0.5, w - 1, h - 1);

    // Track loop spline
    ctx.beginPath();
    mm.points.forEach((p, idx) => {
      if (idx === 0) ctx.moveTo(p.x * w, p.y * h);
      else ctx.lineTo(p.x * w, p.y * h);
    });
    ctx.closePath();
    ctx.strokeStyle = 'rgba(200, 220, 250, 0.52)';
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.strokeStyle = '#35e6ff';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Start/finish dot
    ctx.fillStyle = '#f5b942';
    ctx.beginPath();
    ctx.arc(mm.points[0].x * w, mm.points[0].y * h, 3.2, 0, Math.PI * 2);
    ctx.fill();

    // AI rivals
    for (const r of mm.rivals) {
      ctx.fillStyle = r.color;
      ctx.beginPath();
      ctx.arc(r.x * w, r.y * h, 3.4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Player chevron
    ctx.fillStyle = '#fff6df';
    ctx.strokeStyle = '#ff3da6';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(mm.player.x * w, mm.player.y * h, 4.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  getYouTubeMountElement(): HTMLElement {
    return this.radioYtMountEl;
  }

  updateRadioState(s: RadioState): void {
    this.radioTitleEl.textContent = s.title;
    this.radioSubtitleEl.textContent = s.subtitle;
    this.radioPlayBtnEl.innerHTML = s.playing ? '&#10074;&#10074;' : '&#9654;';
    this.radioEqEl.classList.toggle('playing', s.playing && !s.muted);
    this.radioVolInputEl.value = String(Math.round(s.volume * 100));
    this.radioYtBarEl.classList.toggle('hidden', s.mode !== 'yt');
    this.radioYtMountEl.classList.toggle('open', s.mode === 'yt' && s.ytActive);
    for (const btn of this.radioModeEls) {
      btn.classList.toggle('active', btn.getAttribute('data-radio-mode') === s.mode);
    }
  }

  private updateGearRpm(gear: number, rpm: number, vehicleName?: string): void {
    this.gearBadgeEl.textContent = `G${gear}`;
    const pct = Math.max(8, Math.min(100, rpm * 100));
    this.rpmFillEl.style.width = `${pct.toFixed(1)}%`;
    this.rpmFillEl.classList.toggle('redline', rpm > 0.84);
    if (vehicleName) this.vehicleTagEl.textContent = vehicleName;
  }

  updateFreeRoam(t: FreeRoamTelemetry): void {
    this.updateComboDisplay();
    this.speedNumEl.textContent = String(Math.round(t.speedKmh));
    this.speedFillEl.style.width = `${Math.min(100, (t.speedKmh / t.vehicle.maxDisplayKmh) * 100)}%`;
    this.driftBadgeEl.classList.toggle('active', t.driftIntensity > 0.24);
    this.updateNitroBar(t.boostCharge, t.isBoosting);
    this.updateGearRpm(t.gear, t.rpm, t.vehicle.shortName);
    this.frTopSpeedEl.textContent = `${Math.round(t.maxSpeedKmh)} KM/H`;
    this.frCamLabelEl.textContent = t.cameraModeLabel;
  }

  syncScreens(state: GameActState, teaserTarget?: GameActState): void {
    this.currentState = state;
    this.titleScreen.classList.toggle('hidden', state !== 'MENU');
    if (state === 'MENU') this.syncRacePickers();
    const inGame =
      state === 'FREE_ROAM' ||
      state === 'RACE' ||
      state === 'ACT1_TAXI' ||
      state === 'ACT2_HITMAN' ||
      state === 'ACT3_UFO' ||
      state === 'ACT4_GLITCH';
    this.hudLayer.classList.toggle('hidden', !inGame);

    const isFreeRoam = state === 'FREE_ROAM';
    const isRace = state === 'RACE';
    this.freeRoamPanelEl.classList.toggle('hidden', !isFreeRoam);
    this.racePanelEl.classList.toggle('hidden', !isRace);
    this.storyTopLeftEl.classList.toggle('hidden', isFreeRoam || isRace);
    this.radioWidgetEl.classList.toggle('hidden', !inGame);
    this.radioWidgetEl.classList.remove('fps-hidden');
    this.minimapCanvasEl.classList.toggle('hidden', !isRace || (this.cachedSettings ? !this.cachedSettings.showMinimap : false));
    this.raceCountdownEl.classList.add('hidden');
    this.raceFinishScreenEl.classList.add('hidden');

    const showTeaser = state === 'TRANSITION';
    this.teaserScreen.classList.toggle('hidden', !showTeaser);
    this.endingScreen.classList.toggle('hidden', state !== 'ENDING');
    this.flatlinedScreen.classList.add('hidden');
    this.bossBarEl.classList.add('hidden');
    if (state !== 'ACT4_GLITCH') {
      this.cookieToastEl.classList.add('hidden');
    }

    if (showTeaser) {
      this.populateTeaser(teaserTarget ?? state);
      this.summaryCashEl.textContent = `$${this.gameState.cash}`;
      this.summaryRatingEl.textContent =
        this.gameState.ratingOverride || `${this.gameState.rating.toFixed(1)} \u2605`;
      this.summaryWeirdEl.textContent =
        this.gameState.weirdness >= 999 ? 'MAX' : `${this.gameState.weirdness} / 13`;
    }

    if (state === 'ENDING') {
      const secs = this.gameState.getElapsedSeconds();
      const mm = Math.floor(secs / 60);
      const ss = String(secs % 60).padStart(2, '0');
      this.endingCashEl.textContent = `$${this.gameState.cash}`;
      this.endingTimeEl.textContent = `${mm}:${ss}`;
      this.endingRatingEl.textContent = '5.00 \u2605 / 0.00 \u2605';
    }

    if (isRace) {
      this.actPillEl.textContent = 'RACE MODE \u2022 NIGHT GP';
      this.controlsHintEl.innerHTML =
        'WASD Drive &bull; SPACE Drift &bull; SHIFT Nitro &bull; C Cam &bull; [ ] Radio &bull; R Restart';
      this.crosshairEl.classList.add('hidden');
      this.combatPanelEl.classList.add('hidden');
      this.speedPanelEl.classList.remove('hidden');
      this.compassCardEl.classList.add('hidden');
      this.timerPillEl.classList.add('hidden');
      this.slowdownPillEl.classList.remove('visible');
      this.contextPromptEl.classList.remove('visible');
      this.ratingTagEl.classList.add('hidden');
    } else if (isFreeRoam) {
      this.actPillEl.textContent = 'FREE ROAM \u2022 MIDNIGHT CRUISE';
      this.controlsHintEl.innerHTML =
        'WASD Drive &bull; SPACE Drift &bull; SHIFT Nitro &bull; V Car &bull; C Cam &bull; [ ] Radio &bull; M Mute';
      this.crosshairEl.classList.add('hidden');
      this.combatPanelEl.classList.add('hidden');
      this.speedPanelEl.classList.remove('hidden');
      this.compassCardEl.classList.add('hidden');
      this.timerPillEl.classList.add('hidden');
      this.slowdownPillEl.classList.remove('visible');
      this.contextPromptEl.classList.remove('visible');
      this.ratingTagEl.classList.add('hidden');
    } else if (state === 'ACT1_TAXI') {
      this.actPillEl.textContent = 'ACT I \u2022 NOIR TAXI';
      this.controlsHintEl.innerHTML =
        'WASD Drive &bull; SPACE Drift &bull; SHIFT Nitro &bull; V Car &bull; C Cam &bull; [ ] Radio &bull; N Next Act';
      this.crosshairEl.classList.add('hidden');
      this.combatPanelEl.classList.add('hidden');
      this.speedPanelEl.classList.remove('hidden');
      this.compassCardEl.classList.remove('hidden');
      this.contextPromptEl.classList.remove('visible');
      this.ratingTagEl.classList.add('hidden');
      this.renderStats();
    } else if (state === 'ACT2_HITMAN') {
      this.actPillEl.textContent = 'ACT II \u2022 THE SETUP';
      this.timerPillEl.classList.add('hidden');
      this.slowdownPillEl.classList.remove('visible');
      this.renderStats();
    } else if (state === 'ACT3_UFO') {
      this.actPillEl.textContent = 'ACT III \u2022 FIRST CONTACT';
      this.timerPillEl.classList.add('hidden');
      this.slowdownPillEl.classList.remove('visible');
      this.renderStats();
    } else if (state === 'ACT4_GLITCH') {
      this.actPillEl.textContent = 'ACT IV \u2022 AI-SLOP APOCALYPSE';
      this.timerPillEl.classList.add('hidden');
      this.slowdownPillEl.classList.remove('visible');
      this.renderStats();
    }
  }

  setCookieSpamVisible(visible: boolean): void {
    this.cookieToastEl.classList.toggle('hidden', !visible);
  }

  private cycleCookieCopy(): void {
    const msgs = [
      'Thank you! Now consenting to 9,812 extra hallucinated cookies.',
      'By braking near a curb you agreed to our 6-finger arbitration clause.',
      'NEW TOS: All five-star reviews are legally binding until heat death.',
    ];
    this.cookieIdx = (this.cookieIdx + 1) % msgs.length;
    this.cookieTextEl.textContent = msgs[this.cookieIdx];
  }

  setFlatlinedVisible(visible: boolean, actLabel = 'ACT 2'): void {
    this.flatlinedScreen.classList.toggle('hidden', !visible);
    const nice = actLabel === 'ACT 4' ? 'Act 4' : actLabel === 'ACT 3' ? 'Act 3' : 'Act 2';
    this.flatlinedHintEl.textContent = `Press R to retry ${nice}`;
    this.flatlinedBtnEl.textContent = `Retry ${nice}`;
    if (visible) {
      this.crosshairEl.classList.add('hidden');
      this.contextPromptEl.classList.remove('visible');
    }
  }

  triggerHitMarker(isKill: boolean): void {
    this.hitmarkerEl.classList.remove('visible', 'kill');
    void this.hitmarkerEl.offsetWidth;
    this.hitmarkerEl.classList.add('visible');
    if (isKill) this.hitmarkerEl.classList.add('kill');
    window.clearTimeout(this.hitmarkerTimeout);
    this.hitmarkerTimeout = window.setTimeout(() => {
      this.hitmarkerEl.classList.remove('visible', 'kill');
    }, isKill ? 180 : 110);
  }

  flashDamage(): void {
    this.damageFlashEl.classList.remove('visible');
    void this.damageFlashEl.offsetWidth;
    this.damageFlashEl.classList.add('visible');
    window.clearTimeout(this.damageTimeout);
    this.damageTimeout = window.setTimeout(() => {
      this.damageFlashEl.classList.remove('visible');
    }, 240);
  }

  private populateTeaser(target: GameActState): void {
    if (target === 'ACT3_UFO') {
      this.teaserEyebrowEl.textContent = 'Act II Complete · Next Act Locked';
      this.teaserTitleEl.textContent = 'ACT 3: FIRST CONTACT';
      this.teaserCopyEl.textContent =
        'The gunsmoke barely settles before the sky hums louder than the engine. Searchlights pierce the rain—and they aren\'t police.';
      this.teaserHintEl.textContent = 'Press R to replay Act 2';
      this.replayBtnEl.textContent = 'Replay Act 2';
      return;
    }
    if (target === 'ACT4_GLITCH') {
      this.teaserEyebrowEl.textContent = 'Reality Integrity: 0%';
      this.teaserTitleEl.textContent = 'ACT 4: AI-SLOP APOCALYPSE';
      this.teaserCopyEl.textContent =
        'The mothership erupts in green pixels. The Don\'s fedora dissolves into polygons. Five stars wasn\'t a rating—it was a prompt.';
      this.teaserHintEl.textContent = 'Press R to replay Act 3';
      this.replayBtnEl.textContent = 'Replay Act 3';
      return;
    }
    this.teaserEyebrowEl.textContent = 'Shift Over · Next Act Locked';
    this.teaserTitleEl.textContent = 'ACT 2: THE SETUP';
    this.teaserCopyEl.textContent =
      'The streetlamps flicker dead. Three black sedans block the avenue. Whatever Mr. Grey signed tonight, you are no longer just the wheelman.';
    this.teaserHintEl.textContent = 'Press R to replay Act 1';
    this.replayBtnEl.textContent = 'Replay Act 1';
  }

  renderStats(): void {
    const rating = this.gameState.rating;
    const isSurreal =
      this.gameState.state === 'ACT3_UFO' || this.gameState.state === 'ACT4_GLITCH';
    this.ratingValueEl.textContent =
      this.gameState.ratingOverride && isSurreal
        ? this.gameState.ratingOverride
        : `${rating.toFixed(1)} \u2605`;
    const filledCount = isSurreal ? 5 : Math.round(rating);
    this.starEls.forEach((star, i) => {
      star.classList.toggle('filled', i < filledCount);
    });
    this.cashEl.textContent = `$${this.gameState.cash}`;
    if (
      this.gameState.ratingTag &&
      (this.gameState.state === 'ACT2_HITMAN' || isSurreal)
    ) {
      this.ratingTagEl.textContent = this.gameState.ratingTag;
      this.ratingTagEl.classList.remove('hidden');
    } else {
      this.ratingTagEl.classList.add('hidden');
    }
  }

  updateAct4(s: Act4Snapshot): void {
    this.renderStats();
    const isCore = s.stage === 'STAGE2_CORE';
    this.fareProgressEl.textContent = isCore
      ? s.coreExposed ? 'CORE EXPOSED' : `NODES ${s.nodesRemaining} / 3`
      : `DRONES ${s.dronesRemaining}`;

    const onFoot = s.mode === 'ON_FOOT';
    this.crosshairEl.classList.toggle('hidden', !onFoot);
    this.combatPanelEl.classList.toggle('hidden', !onFoot);
    this.speedPanelEl.classList.toggle('hidden', onFoot);
    this.radioWidgetEl.classList.toggle('fps-hidden', onFoot);
    this.compassCardEl.classList.toggle('hidden', isCore || onFoot);

    this.bossBarEl.classList.toggle('hidden', !isCore);
    if (isCore) {
      this.bossNameEl.textContent = s.coreExposed
        ? 'THE PROMPT CORE [EXPOSED]'
        : 'THE PROMPT CORE [SHIELDED]';
      this.bossHpTextEl.textContent = `${s.coreHp} / ${s.coreMaxHp}`;
      this.bossHpFillEl.style.width = `${Math.max(0, (s.coreHp / s.coreMaxHp) * 100)}%`;
    }

    this.objectiveBadgeEl.classList.toggle('contract', true);
    this.objectiveBadgeEl.classList.remove('dropoff');
    this.objectiveTextEl.textContent = isCore
      ? s.coreExposed ? 'Shatter the Prompt Core!' : `Destroy ${s.nodesRemaining} Hallucination Nodes`
      : `Purge glitch drones (${s.dronesRemaining})`;

    if (onFoot) {
      this.controlsHintEl.innerHTML =
        'WASD Move &bull; SHIFT Sprint &bull; LMB Shoot &bull; F Reload &bull; E Cab &bull; R Retry';
      this.hpValEl.textContent = `${s.hp}`;
      this.hpFillEl.style.width = `${Math.max(0, (s.hp / s.maxHp) * 100)}%`;
      this.hpFillEl.classList.toggle('low', s.hp <= 30);

      this.ammoNumEl.textContent = String(s.ammo);
      const showReload = s.isReloading || s.ammo <= 6;
      if (showReload) {
        this.reloadBadgeEl.textContent = s.isReloading ? 'RELOADING...' : 'LOW AMMO [F]';
      }
      this.reloadBadgeEl.classList.toggle('active', showReload);
      this.targetsValEl.textContent = isCore
        ? s.coreExposed ? `CORE HP: ${s.coreHp}` : `NODES: ${s.nodesRemaining}`
        : `DRONES: ${s.dronesRemaining}`;
    } else {
      this.controlsHintEl.innerHTML =
        'WASD Drive &bull; SPACE Drift &bull; E Exit Cab &bull; M Mute &bull; N Ending &bull; R Retry';
      this.speedNumEl.textContent = String(Math.round(s.speedKmh));
      this.speedFillEl.style.width = `${Math.min(100, (s.speedKmh / 122) * 100)}%`;
      this.driftBadgeEl.classList.toggle('active', s.driftIntensity > 0.24);

      const dx = s.targetX - s.taxiX;
      const dz = s.targetZ - s.taxiZ;
      const sinH = Math.sin(s.taxiHeading);
      const cosH = Math.cos(s.taxiHeading);
      const localForward = dx * sinH + dz * cosH;
      const localRight = dx * -cosH + dz * sinH;
      const angleDeg = Math.atan2(localRight, localForward) * (180 / Math.PI);
      this.compassArrowEl.style.transform = `rotate(${angleDeg.toFixed(1)}deg)`;
      const arrowPath = this.compassArrowEl.querySelector('path');
      if (arrowPath) arrowPath.setAttribute('fill', '#ff3da6');
      this.compassLabelEl.textContent = 'Core';
      this.compassDistEl.textContent = `${Math.round(s.distance)}m`;
    }

    this.contextPromptEl.textContent = s.promptText;
    this.contextPromptEl.classList.toggle('visible', s.promptText.length > 0);
  }

  updateAct3(s: Act3Snapshot): void {
    this.renderStats();
    this.updateComboDisplay();
    const isBoss = s.stage === 'BOSS';
    this.fareProgressEl.textContent = isBoss ? 'BOSS FIGHT' : `PYLONS ${s.pylonsRemaining} / 3`;

    const onFoot = s.mode === 'ON_FOOT';
    this.crosshairEl.classList.toggle('hidden', !onFoot);
    this.combatPanelEl.classList.toggle('hidden', !onFoot);
    this.speedPanelEl.classList.toggle('hidden', onFoot);
    this.radioWidgetEl.classList.toggle('fps-hidden', onFoot);
    this.compassCardEl.classList.toggle('hidden', isBoss || onFoot);
    this.overdriveBadgeEl.classList.toggle('hidden', s.overdriveRemaining <= 0);

    this.bossBarEl.classList.toggle('hidden', !isBoss);
    if (isBoss) {
      this.bossNameEl.textContent = s.bossName;
      this.bossHpTextEl.textContent = `${s.bossHp} / ${s.bossMaxHp}`;
      this.bossHpFillEl.style.width = `${Math.max(0, (s.bossHp / s.bossMaxHp) * 100)}%`;
    }

    this.objectiveBadgeEl.classList.toggle('contract', true);
    this.objectiveBadgeEl.classList.remove('dropoff');
    this.objectiveTextEl.textContent = isBoss
      ? 'Defeat Don Corleone Prime'
      : `UFO Shields: ${Math.round((s.ufoHp / s.ufoMaxHp) * 100)}%`;

    if (onFoot) {
      this.controlsHintEl.innerHTML =
        'WASD Move &bull; SHIFT Sprint &bull; LMB Shoot &bull; F Reload &bull; E Cab &bull; R Retry';
      this.hpValEl.textContent = `${s.hp}`;
      this.hpFillEl.style.width = `${Math.max(0, (s.hp / s.maxHp) * 100)}%`;
      this.hpFillEl.classList.toggle('low', s.hp <= 30);

      this.ammoNumEl.textContent = s.overdriveRemaining > 0 ? '\u221e' : String(s.ammo);
      const showReload = s.overdriveRemaining <= 0 && (s.isReloading || s.ammo <= 6);
      if (showReload) {
        this.reloadBadgeEl.textContent = s.isReloading ? 'RELOADING...' : 'LOW AMMO [F]';
      }
      this.reloadBadgeEl.classList.toggle('active', showReload);
      this.targetsValEl.textContent = isBoss
        ? `BOSS HP: ${s.bossHp}`
        : `PYLONS: ${s.pylonsRemaining}`;
    } else {
      this.controlsHintEl.innerHTML =
        'WASD Drive &bull; SPACE Drift &bull; SHIFT Nitro &bull; E Exit Cab &bull; N Next Act &bull; R Retry';
      this.speedNumEl.textContent = String(Math.round(s.speedKmh));
      this.speedFillEl.style.width = `${Math.min(100, (s.speedKmh / 160) * 100)}%`;
      this.driftBadgeEl.classList.toggle('active', s.driftIntensity > 0.24);
      this.updateNitroBar(s.boostCharge, s.isBoosting);

      const dx = s.targetX - s.taxiX;
      const dz = s.targetZ - s.taxiZ;
      const sinH = Math.sin(s.taxiHeading);
      const cosH = Math.cos(s.taxiHeading);
      const localForward = dx * sinH + dz * cosH;
      const localRight = dx * -cosH + dz * sinH;
      const angleDeg = Math.atan2(localRight, localForward) * (180 / Math.PI);
      this.compassArrowEl.style.transform = `rotate(${angleDeg.toFixed(1)}deg)`;
      const arrowPath = this.compassArrowEl.querySelector('path');
      if (arrowPath) arrowPath.setAttribute('fill', '#28ff99');
      this.compassLabelEl.textContent = isBoss ? 'Boss' : 'UFO';
      this.compassDistEl.textContent = `${Math.round(s.distance)}m`;
    }

    this.contextPromptEl.textContent = s.promptText;
    this.contextPromptEl.classList.toggle('visible', s.promptText.length > 0);
  }

  updateAct2(s: Act2Snapshot): void {
    this.renderStats();
    this.updateComboDisplay();
    const num = Math.min(s.contractIndex + 1, s.totalContracts);
    this.fareProgressEl.textContent = `HIT ${num} / ${s.totalContracts}`;

    const onFoot = s.phase === 'ON_FOOT';
    this.crosshairEl.classList.toggle('hidden', !onFoot);
    this.combatPanelEl.classList.toggle('hidden', !onFoot);
    this.speedPanelEl.classList.toggle('hidden', onFoot);
    this.radioWidgetEl.classList.toggle('fps-hidden', onFoot);
    this.compassCardEl.classList.toggle('hidden', onFoot && !s.contractCleared);
    this.overdriveBadgeEl.classList.toggle('hidden', s.overdriveRemaining <= 0);

    this.objectiveBadgeEl.classList.toggle('contract', true);
    this.objectiveBadgeEl.classList.remove('dropoff');
    this.objectiveTextEl.textContent = s.contractCleared
      ? 'Return to cab [E]'
      : onFoot
        ? `Eliminate targets (${s.targetsRemaining})`
        : `Hit · ${s.contractLocation}`;

    if (onFoot) {
      this.controlsHintEl.innerHTML =
        'WASD Move &bull; SHIFT Sprint &bull; LMB Shoot &bull; F Reload &bull; E Cab &bull; R Retry';
      this.hpValEl.textContent = `${s.hp}`;
      this.hpFillEl.style.width = `${Math.max(0, (s.hp / s.maxHp) * 100)}%`;
      this.hpFillEl.classList.toggle('low', s.hp <= 30);

      this.ammoNumEl.textContent = s.overdriveRemaining > 0 ? '\u221e' : String(s.ammo);
      const showReload = s.overdriveRemaining <= 0 && (s.isReloading || s.ammo <= 6);
      if (showReload) {
        this.reloadBadgeEl.textContent = s.isReloading ? 'RELOADING...' : 'LOW AMMO [F]';
      }
      this.reloadBadgeEl.classList.toggle('active', showReload);
      this.targetsValEl.textContent = s.contractCleared
        ? 'AREA CLEAR'
        : `TARGETS: ${s.targetsRemaining}`;
    } else {
      this.controlsHintEl.innerHTML =
        'WASD Drive &bull; SPACE Drift &bull; SHIFT Nitro &bull; E Exit Cab &bull; N Next Act &bull; R Retry';
      this.speedNumEl.textContent = String(Math.round(s.speedKmh));
      this.speedFillEl.style.width = `${Math.min(100, (s.speedKmh / 160) * 100)}%`;
      this.driftBadgeEl.classList.toggle('active', s.driftIntensity > 0.24);
      this.updateNitroBar(s.boostCharge, s.isBoosting);

      const dx = s.targetX - s.taxiX;
      const dz = s.targetZ - s.taxiZ;
      const sinH = Math.sin(s.taxiHeading);
      const cosH = Math.cos(s.taxiHeading);
      const localForward = dx * sinH + dz * cosH;
      const localRight = dx * -cosH + dz * sinH;
      const angleDeg = Math.atan2(localRight, localForward) * (180 / Math.PI);
      this.compassArrowEl.style.transform = `rotate(${angleDeg.toFixed(1)}deg)`;
      const arrowPath = this.compassArrowEl.querySelector('path');
      if (arrowPath) arrowPath.setAttribute('fill', '#ff2e44');
      this.compassLabelEl.textContent = 'Contract';
      this.compassDistEl.textContent = `${Math.round(s.distance)}m`;
    }

    this.contextPromptEl.textContent = s.promptText;
    this.contextPromptEl.classList.toggle('visible', s.promptText.length > 0);
  }

  update(t: HudTelemetry): void {
    this.renderStats();
    this.updateComboDisplay();

    const kmh = Math.round(t.speedKmh);
    const maxKmh = t.maxDisplayKmh ?? 175;
    this.speedNumEl.textContent = String(kmh);
    this.speedFillEl.style.width = `${Math.min(100, (t.speedKmh / maxKmh) * 100)}%`;
    this.driftBadgeEl.classList.toggle('active', t.driftIntensity > 0.24);
    this.updateNitroBar(t.boostCharge, t.isBoosting);
    if (t.gear !== undefined && t.rpm !== undefined) {
      this.updateGearRpm(t.gear, t.rpm, t.vehicleName);
    }

    const p = t.passenger;
    const fareNum = Math.min(p.fareIndex + 1, p.totalFares);
    this.fareProgressEl.textContent = `FARE ${fareNum} / ${p.totalFares}`;

    const isDropoff = p.phase === 'DROPOFF';
    this.objectiveBadgeEl.classList.toggle('dropoff', isDropoff);
    this.objectiveTextEl.textContent =
      p.phase === 'COMPLETE'
        ? 'Shift complete'
        : isDropoff
          ? `Drop off · ${p.targetLabel}`
          : `Pickup · ${p.targetLabel}`;

    // Mini-compass rotation using exact coordinate convention:
    // forward = (sin(h), cos(h)), right = (-cos(h), sin(h))
    const dx = p.targetX - t.taxiX;
    const dz = p.targetZ - t.taxiZ;
    const sinH = Math.sin(t.taxiHeading);
    const cosH = Math.cos(t.taxiHeading);
    const localForward = dx * sinH + dz * cosH;
    const localRight = dx * -cosH + dz * sinH;
    const angleDeg = Math.atan2(localRight, localForward) * (180 / Math.PI);

    this.compassArrowEl.style.transform = `rotate(${angleDeg.toFixed(1)}deg)`;
    const arrowPath = this.compassArrowEl.querySelector('path');
    if (arrowPath) {
      arrowPath.setAttribute('fill', isDropoff ? '#f5b942' : '#4de3ff');
    }

    this.compassLabelEl.textContent = isDropoff ? 'Dropoff' : 'Pickup';
    this.compassDistEl.textContent = `${Math.round(p.distance)}m`;

    // Fare timer (shown during active ride)
    if (isDropoff) {
      const secs = Math.ceil(p.timerRemaining);
      const mm = String(Math.floor(secs / 60)).padStart(2, '0');
      const ss = String(secs % 60).padStart(2, '0');
      this.timerPillEl.textContent = `${mm}:${ss}`;
      this.timerPillEl.classList.remove('hidden');
      this.timerPillEl.classList.toggle('urgent', secs <= 10);
    } else {
      this.timerPillEl.classList.add('hidden');
    }

    this.slowdownPillEl.classList.toggle('visible', p.tooFastInZone);
  }
}
