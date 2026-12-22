import type { GameActState, GameStateManager } from '../core/GameState';
import type { PassengerSnapshot } from '../entities/PassengerSystem';
import type { Act2Snapshot } from '../acts/Act2Hitman';
import type { Act3Snapshot } from '../acts/Act3Ufo';

export interface HudTelemetry {
  speedKmh: number;
  driftIntensity: number;
  taxiHeading: number;
  taxiX: number;
  taxiZ: number;
  passenger: PassengerSnapshot;
}

export class HUD {
  private readonly root: HTMLElement;
  private readonly gameState: GameStateManager;

  private readonly titleScreen: HTMLElement;
  private readonly hudLayer: HTMLElement;
  private readonly teaserScreen: HTMLElement;
  private readonly flatlinedScreen: HTMLElement;
  private readonly damageFlashEl: HTMLElement;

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
  private readonly driftBadgeEl: HTMLElement;
  private readonly controlsHintEl: HTMLElement;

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
    callbacks: { onStartShift: () => void; onReplayAct: () => void }
  ) {
    this.root = root;
    this.gameState = gameState;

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
          <button type="button" class="noir-btn" data-action="start">Start Shift</button>
          <div class="title-controls">
            <span><kbd class="kbd">WASD</kbd> / Arrows Drive</span>
            <span><kbd class="kbd">SPACE</kbd> Handbrake Drift</span>
            <span><kbd class="kbd">M</kbd> Mute</span>
            <span><kbd class="kbd">N</kbd> Next Act</span>
            <span><kbd class="kbd">R</kbd> Restart</span>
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

        <div class="hud-panel hud-top-left">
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

        <div class="hud-panel hud-bottom-right" data-el="speedPanel">
          <div class="drift-badge" data-el="drift">DRIFT</div>
          <div class="speed-line">
            <span class="speed-num" data-el="speedNum">0</span>
            <span class="speed-unit">KM/H</span>
          </div>
          <div class="speed-bar-track">
            <div class="speed-bar-fill" data-el="speedFill"></div>
          </div>
        </div>

        <div class="hud-panel hud-combat-panel hidden" data-el="combatPanel">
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
    `;

    this.titleScreen = this.q('[data-screen="title"]');
    this.hudLayer = this.q('[data-screen="hud"]');
    this.teaserScreen = this.q('[data-screen="teaser"]');
    this.flatlinedScreen = this.q('[data-screen="flatlined"]');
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
    this.driftBadgeEl = this.q('[data-el="drift"]');
    this.controlsHintEl = this.q('[data-el="controlsHint"]');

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
    this.replayBtnEl.addEventListener('click', callbacks.onReplayAct);
    this.q('[data-action="retry"]').addEventListener('click', callbacks.onReplayAct);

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

  syncScreens(state: GameActState, teaserTarget?: GameActState): void {
    this.titleScreen.classList.toggle('hidden', state !== 'MENU');
    const inGame = state === 'ACT1_TAXI' || state === 'ACT2_HITMAN' || state === 'ACT3_UFO';
    this.hudLayer.classList.toggle('hidden', !inGame);

    const showTeaser = state === 'TRANSITION' || state === 'ACT4_GLITCH';
    this.teaserScreen.classList.toggle('hidden', !showTeaser);
    this.flatlinedScreen.classList.add('hidden');
    this.bossBarEl.classList.add('hidden');

    if (showTeaser) {
      this.populateTeaser(teaserTarget ?? state);
      this.summaryCashEl.textContent = `$${this.gameState.cash}`;
      this.summaryRatingEl.textContent =
        this.gameState.ratingOverride || `${this.gameState.rating.toFixed(1)} \u2605`;
      this.summaryWeirdEl.textContent =
        this.gameState.weirdness >= 999 ? 'MAX' : `${this.gameState.weirdness} / 13`;
    }

    if (state === 'ACT1_TAXI') {
      this.actPillEl.textContent = 'ACT I \u2022 NOIR TAXI';
      this.controlsHintEl.innerHTML =
        'WASD Drive &bull; SPACE Drift &bull; M Mute &bull; N Next Act &bull; R Restart';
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
    }
  }

  setFlatlinedVisible(visible: boolean, actLabel = 'ACT 2'): void {
    this.flatlinedScreen.classList.toggle('hidden', !visible);
    const nice = actLabel === 'ACT 3' ? 'Act 3' : 'Act 2';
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
    this.ratingValueEl.textContent =
      this.gameState.ratingOverride && this.gameState.state === 'ACT3_UFO'
        ? this.gameState.ratingOverride
        : `${rating.toFixed(1)} \u2605`;
    const filledCount = this.gameState.state === 'ACT3_UFO' ? 5 : Math.round(rating);
    this.starEls.forEach((star, i) => {
      star.classList.toggle('filled', i < filledCount);
    });
    this.cashEl.textContent = `$${this.gameState.cash}`;
    if (
      this.gameState.ratingTag &&
      (this.gameState.state === 'ACT2_HITMAN' || this.gameState.state === 'ACT3_UFO')
    ) {
      this.ratingTagEl.textContent = this.gameState.ratingTag;
      this.ratingTagEl.classList.remove('hidden');
    } else {
      this.ratingTagEl.classList.add('hidden');
    }
  }

  updateAct3(s: Act3Snapshot): void {
    this.renderStats();
    const isBoss = s.stage === 'BOSS';
    this.fareProgressEl.textContent = isBoss ? 'BOSS FIGHT' : `PYLONS ${s.pylonsRemaining} / 3`;

    const onFoot = s.mode === 'ON_FOOT';
    this.crosshairEl.classList.toggle('hidden', !onFoot);
    this.combatPanelEl.classList.toggle('hidden', !onFoot);
    this.speedPanelEl.classList.toggle('hidden', onFoot);
    this.compassCardEl.classList.toggle('hidden', isBoss || onFoot);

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

      this.ammoNumEl.textContent = String(s.ammo);
      const showReload = s.isReloading || s.ammo <= 6;
      if (showReload) {
        this.reloadBadgeEl.textContent = s.isReloading ? 'RELOADING...' : 'LOW AMMO [F]';
      }
      this.reloadBadgeEl.classList.toggle('active', showReload);
      this.targetsValEl.textContent = isBoss
        ? `BOSS HP: ${s.bossHp}`
        : `PYLONS: ${s.pylonsRemaining}`;
    } else {
      this.controlsHintEl.innerHTML =
        'WASD Drive &bull; SPACE Drift &bull; E Exit Cab &bull; M Mute &bull; N Next Act &bull; R Retry';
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
      if (arrowPath) arrowPath.setAttribute('fill', '#28ff99');
      this.compassLabelEl.textContent = isBoss ? 'Boss' : 'UFO';
      this.compassDistEl.textContent = `${Math.round(s.distance)}m`;
    }

    this.contextPromptEl.textContent = s.promptText;
    this.contextPromptEl.classList.toggle('visible', s.promptText.length > 0);
  }

  updateAct2(s: Act2Snapshot): void {
    this.renderStats();
    const num = Math.min(s.contractIndex + 1, s.totalContracts);
    this.fareProgressEl.textContent = `HIT ${num} / ${s.totalContracts}`;

    const onFoot = s.phase === 'ON_FOOT';
    this.crosshairEl.classList.toggle('hidden', !onFoot);
    this.combatPanelEl.classList.toggle('hidden', !onFoot);
    this.speedPanelEl.classList.toggle('hidden', onFoot);
    this.compassCardEl.classList.toggle('hidden', onFoot && !s.contractCleared);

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

      this.ammoNumEl.textContent = String(s.ammo);
      const showReload = s.isReloading || s.ammo <= 6;
      if (showReload) {
        this.reloadBadgeEl.textContent = s.isReloading ? 'RELOADING...' : 'LOW AMMO [F]';
      }
      this.reloadBadgeEl.classList.toggle('active', showReload);
      this.targetsValEl.textContent = s.contractCleared
        ? 'AREA CLEAR'
        : `TARGETS: ${s.targetsRemaining}`;
    } else {
      this.controlsHintEl.innerHTML =
        'WASD Drive &bull; SPACE Drift &bull; E Exit Cab &bull; M Mute &bull; N Next Act &bull; R Retry';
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
      if (arrowPath) arrowPath.setAttribute('fill', '#ff2e44');
      this.compassLabelEl.textContent = 'Contract';
      this.compassDistEl.textContent = `${Math.round(s.distance)}m`;
    }

    this.contextPromptEl.textContent = s.promptText;
    this.contextPromptEl.classList.toggle('visible', s.promptText.length > 0);
  }

  update(t: HudTelemetry): void {
    this.renderStats();

    const kmh = Math.round(t.speedKmh);
    this.speedNumEl.textContent = String(kmh);
    this.speedFillEl.style.width = `${Math.min(100, (t.speedKmh / 122) * 100)}%`;
    this.driftBadgeEl.classList.toggle('active', t.driftIntensity > 0.24);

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
