import type { GameActState, GameStateManager } from '../core/GameState';
import type { PassengerSnapshot } from '../entities/PassengerSystem';
import type { Act2Snapshot } from '../acts/Act2Hitman';
import type { Act3Snapshot } from '../acts/Act3Ufo';
import type { Act4Snapshot } from '../acts/Act4Glitch';
import { VEHICLE_LIST, type VehicleId, type VehicleSpec } from '../entities/VehicleCatalog';
import type { RadioMode, RadioState } from '../core/RadioPlayer';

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
  private readonly carPillEls: HTMLElement[] = [];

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
      onStartFreeRoam: () => void;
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
    }
  ) {
    this.root = root;
    this.gameState = gameState;

    const carPillsHtml = VEHICLE_LIST.map(
      (v, idx) =>
        `<button type="button" class="car-pill${idx === 0 ? ' active' : ''}" data-car-id="${v.id}" style="--car-accent:${v.accentHex}">${v.shortName}</button>`
    ).join('');

    this.root.innerHTML = `
      <div class="vignette"></div>
      <div class="damage-flash" data-el="damageFlash"></div>

      <!-- TITLE SCREEN -->
      <section class="overlay-screen title-screen" data-screen="title">
        <div class="title-card">
          <div class="title-eyebrow">Act I &bull; Midnight Shift</div>
          <h1 class="title-logo">
            FIVE STARS
            <span class="or-die">OR DIE</span>
          </h1>
          <p class="title-subtitle">
            Rain-soaked streets. Five stars on the dash. Three late-night fares who know more about this city than you do.
          </p>
          <div class="garage-picker">
            <div class="garage-label">Select Vehicle</div>
            <div class="car-pills-row">${carPillsHtml}</div>
            <div class="garage-tagline" data-el="titleTagline">${VEHICLE_LIST[0].tagline}</div>
          </div>
          <div class="title-cta-row">
            <button type="button" class="noir-btn" data-action="start">Start Shift</button>
            <button type="button" class="noir-btn freeroam-btn" data-action="freeroam">Free Roam</button>
          </div>
          <div class="title-controls">
            <span><kbd class="kbd">WASD</kbd> Drive</span>
            <span><kbd class="kbd">SPACE</kbd> Drift</span>
            <span><kbd class="kbd">SHIFT</kbd> Nitro</span>
            <span><kbd class="kbd">V</kbd> Car</span>
            <span><kbd class="kbd">C</kbd> Cam</span>
            <span><kbd class="kbd">[ ]</kbd> Radio</span>
            <span><kbd class="kbd">M</kbd> Mute</span>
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
          <div class="hud-panel act-pill" data-el="actPill">ACT I &bull; NOIR TAXI</div>
          <div class="audio-pill" data-el="audio">SOUND ON [M]</div>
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
    this.carPillEls = Array.from(this.root.querySelectorAll('.car-pill'));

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

    this.q('[data-action="start"]').addEventListener('click', callbacks.onStartShift);
    this.q('[data-action="freeroam"]').addEventListener('click', callbacks.onStartFreeRoam);
    this.q('[data-action="frMenu"]').addEventListener('click', callbacks.onReturnToMenu);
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
    this.vehicleTagEl.textContent = spec.shortName;
    this.frCarNameEl.textContent = spec.name;
    this.frDrivetrainEl.textContent = spec.drivetrain;
    for (const pill of this.carPillEls) {
      pill.classList.toggle('active', pill.getAttribute('data-car-id') === id);
    }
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
    this.titleScreen.classList.toggle('hidden', state !== 'MENU');
    const inGame =
      state === 'FREE_ROAM' ||
      state === 'ACT1_TAXI' ||
      state === 'ACT2_HITMAN' ||
      state === 'ACT3_UFO' ||
      state === 'ACT4_GLITCH';
    this.hudLayer.classList.toggle('hidden', !inGame);

    const isFreeRoam = state === 'FREE_ROAM';
    this.freeRoamPanelEl.classList.toggle('hidden', !isFreeRoam);
    this.storyTopLeftEl.classList.toggle('hidden', isFreeRoam);
    this.radioWidgetEl.classList.toggle('hidden', !inGame);
    this.radioWidgetEl.classList.remove('fps-hidden');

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

    if (isFreeRoam) {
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
