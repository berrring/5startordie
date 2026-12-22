import type { GameActState, GameStateManager } from '../core/GameState';
import type { PassengerSnapshot } from '../entities/PassengerSystem';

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

  private readonly ratingValueEl: HTMLElement;
  private readonly starEls: HTMLElement[] = [];
  private readonly cashEl: HTMLElement;
  private readonly fareProgressEl: HTMLElement;
  private readonly objectiveBadgeEl: HTMLElement;
  private readonly objectiveTextEl: HTMLElement;

  private readonly compassArrowEl: HTMLElement;
  private readonly compassLabelEl: HTMLElement;
  private readonly compassDistEl: HTMLElement;
  private readonly timerPillEl: HTMLElement;
  private readonly slowdownPillEl: HTMLElement;

  private readonly audioPillEl: HTMLElement;
  private readonly speedNumEl: HTMLElement;
  private readonly speedFillEl: HTMLElement;
  private readonly driftBadgeEl: HTMLElement;

  private readonly toastEl: HTMLElement;
  private readonly dialogueBoxEl: HTMLElement;
  private readonly dialogueSpeakerEl: HTMLElement;
  private readonly dialogueLineEl: HTMLElement;

  private readonly teaserEyebrowEl: HTMLElement;
  private readonly teaserTitleEl: HTMLElement;
  private readonly teaserCopyEl: HTMLElement;
  private readonly summaryCashEl: HTMLElement;
  private readonly summaryRatingEl: HTMLElement;
  private readonly summaryWeirdEl: HTMLElement;

  private toastTimeout: number | undefined;
  private dialogueTimeout: number | undefined;
  private ratingFlashTimeout: number | undefined;

  constructor(
    root: HTMLElement,
    gameState: GameStateManager,
    callbacks: { onStartShift: () => void; onReplayAct: () => void }
  ) {
    this.root = root;
    this.gameState = gameState;

    this.root.innerHTML = `
      <div class="vignette"></div>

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
          <div class="hud-panel compass-card">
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
        </div>

        <div class="hud-top-right">
          <div class="hud-panel act-pill">ACT I &bull; NOIR TAXI</div>
          <div class="audio-pill" data-el="audio">SOUND ON [M]</div>
        </div>

        <div class="hud-bottom-center">
          <div class="toast-banner" data-el="toast"></div>
          <div class="dialogue-box" data-el="dialogueBox">
            <div class="dialogue-speaker" data-el="dialogueSpeaker"></div>
            <div class="dialogue-line" data-el="dialogueLine"></div>
          </div>
        </div>

        <div class="hud-bottom-left">
          WASD Drive &bull; SPACE Drift &bull; M Mute &bull; N Next Act &bull; R Restart
        </div>

        <div class="hud-panel hud-bottom-right">
          <div class="drift-badge" data-el="drift">DRIFT</div>
          <div class="speed-line">
            <span class="speed-num" data-el="speedNum">0</span>
            <span class="speed-unit">KM/H</span>
          </div>
          <div class="speed-bar-track">
            <div class="speed-bar-fill" data-el="speedFill"></div>
          </div>
        </div>
      </section>

      <!-- ACT TRANSITION / TEASER OVERLAY -->
      <section class="overlay-screen teaser-screen hidden" data-screen="teaser">
        <div class="teaser-card">
          <div class="teaser-eyebrow" data-el="teaserEyebrow">Coming Next</div>
          <h2 class="teaser-title" data-el="teaserTitle">ACT 2: THE SETUP</h2>
          <p class="teaser-copy" data-el="teaserCopy">
            The streetlamps flicker dead. Three sedans block the avenue. Whatever Mr. Grey signed tonight, you&rsquo;re no longer just the wheelman.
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
              <span class="summary-val" data-el="summaryWeird">0 / 6</span>
            </div>
          </div>
          <div class="teaser-hint">Press R to replay Act 1</div>
          <button type="button" class="noir-btn" data-action="replay">Replay Act 1</button>
        </div>
      </section>
    `;

    this.titleScreen = this.q('[data-screen="title"]');
    this.hudLayer = this.q('[data-screen="hud"]');
    this.teaserScreen = this.q('[data-screen="teaser"]');

    this.ratingValueEl = this.q('[data-el="rating"]');
    const starsWrap = this.q('[data-el="stars"]');
    this.starEls = Array.from(starsWrap.querySelectorAll('.star'));
    this.cashEl = this.q('[data-el="cash"]');
    this.fareProgressEl = this.q('[data-el="fares"]');
    this.objectiveBadgeEl = this.q('[data-el="objBadge"]');
    this.objectiveTextEl = this.q('[data-el="objText"]');

    this.compassArrowEl = this.q('[data-el="compassArrow"]');
    this.compassLabelEl = this.q('[data-el="compassLabel"]');
    this.compassDistEl = this.q('[data-el="compassDist"]');
    this.timerPillEl = this.q('[data-el="timer"]');
    this.slowdownPillEl = this.q('[data-el="slowdown"]');

    this.audioPillEl = this.q('[data-el="audio"]');
    this.speedNumEl = this.q('[data-el="speedNum"]');
    this.speedFillEl = this.q('[data-el="speedFill"]');
    this.driftBadgeEl = this.q('[data-el="drift"]');

    this.toastEl = this.q('[data-el="toast"]');
    this.dialogueBoxEl = this.q('[data-el="dialogueBox"]');
    this.dialogueSpeakerEl = this.q('[data-el="dialogueSpeaker"]');
    this.dialogueLineEl = this.q('[data-el="dialogueLine"]');

    this.teaserEyebrowEl = this.q('[data-el="teaserEyebrow"]');
    this.teaserTitleEl = this.q('[data-el="teaserTitle"]');
    this.teaserCopyEl = this.q('[data-el="teaserCopy"]');
    this.summaryCashEl = this.q('[data-el="summaryCash"]');
    this.summaryRatingEl = this.q('[data-el="summaryRating"]');
    this.summaryWeirdEl = this.q('[data-el="summaryWeird"]');

    this.q('[data-action="start"]').addEventListener('click', callbacks.onStartShift);
    this.q('[data-action="replay"]').addEventListener('click', callbacks.onReplayAct);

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
    this.hudLayer.classList.toggle('hidden', state !== 'ACT1_TAXI');
    const showTeaser =
      state === 'TRANSITION' ||
      state === 'ACT2_HITMAN' ||
      state === 'ACT3_UFO' ||
      state === 'ACT4_GLITCH';
    this.teaserScreen.classList.toggle('hidden', !showTeaser);

    if (showTeaser) {
      this.populateTeaser(teaserTarget ?? state);
      this.summaryCashEl.textContent = `$${this.gameState.cash}`;
      this.summaryRatingEl.textContent = `${this.gameState.rating.toFixed(1)} \u2605`;
      this.summaryWeirdEl.textContent = `${this.gameState.weirdness} / 6`;
    }

    if (state === 'ACT1_TAXI') {
      this.renderStats();
    }
  }

  private populateTeaser(target: GameActState): void {
    if (target === 'ACT3_UFO') {
      this.teaserEyebrowEl.textContent = 'Act III Teaser';
      this.teaserTitleEl.textContent = 'ACT 3: FIRST CONTACT';
      this.teaserCopyEl.textContent = 'The sky hums louder than the engine.';
      return;
    }
    if (target === 'ACT4_GLITCH') {
      this.teaserEyebrowEl.textContent = 'Act IV Teaser';
      this.teaserTitleEl.textContent = 'ACT 4: 50000 STARS';
      this.teaserCopyEl.textContent = 'The city forgets how shadows work.';
      return;
    }
    this.teaserEyebrowEl.textContent = 'Shift Over · Next Act Locked';
    this.teaserTitleEl.textContent = 'ACT 2: THE SETUP';
    this.teaserCopyEl.textContent =
      'The streetlamps flicker dead. Three black sedans block the avenue. Whatever Mr. Grey signed tonight, you are no longer just the wheelman.';
  }

  renderStats(): void {
    const rating = this.gameState.rating;
    this.ratingValueEl.textContent = `${rating.toFixed(1)} \u2605`;
    const filledCount = Math.round(rating);
    this.starEls.forEach((star, i) => {
      star.classList.toggle('filled', i < filledCount);
    });
    this.cashEl.textContent = `$${this.gameState.cash}`;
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
