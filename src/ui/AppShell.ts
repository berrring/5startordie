import type { HubStore } from '../core/HubStore';
import type { FocusTimer, FocusTimerSnapshot } from '../core/FocusTimer';
import type { YouTubePlayer } from '../core/YouTubePlayer';
import { LANDMARKS, type LandmarkDef, type LandmarkId } from '../world/Neighborhood';
import { BuildingPanels, type BuildingPanelsCallbacks } from './BuildingPanels';

export type AppMode = 'TITLE' | 'DRIVE' | 'CHILL';

export interface AppShellState {
  mode: AppMode;
  activeBuilding: LandmarkId | null;
  placesOpen: boolean;
  menuOpen: boolean;
  nearbyLandmark: LandmarkDef | null;
  speedKmh: number;
}

export interface AppShellCallbacks extends Omit<BuildingPanelsCallbacks, 'onClose'> {
  onSetMode: (mode: AppMode) => void;
  onTogglePlaces: (open: boolean) => void;
  onToggleMenu: (open: boolean) => void;
  onEnterBuilding: (id: LandmarkId, teleport: boolean) => void;
  onExitBuilding: () => void;
  onJumpHighway: () => void;
  onVolumeChange: (kind: 'music' | 'rain' | 'sfx', val01: number) => void;
  onExportJson: () => void;
  onImportJson: (file: File) => void;
  onResetDefaults: () => void;
}

function esc(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export class AppShell {
  private readonly root: HTMLElement;
  private readonly store: HubStore;
  private readonly timer: FocusTimer;
  private readonly cb: AppShellCallbacks;
  private readonly panels: BuildingPanels;

  private readonly topMenuBtn: HTMLButtonElement;
  private readonly timerPill: HTMLElement;
  private readonly titleOverlay: HTMLElement;
  private readonly driveHud: HTMLElement;
  private readonly speedEl: HTMLElement;
  private readonly nearestEl: HTMLElement;
  private readonly enterPrompt: HTMLButtonElement;
  private readonly placesOverlay: HTMLElement;
  private readonly menuDrawer: HTMLElement;
  private readonly toastEl: HTMLElement;
  private readonly importInput: HTMLInputElement;

  private toastTimer = 0;
  private confirmReset = false;
  private state: AppShellState = {
    mode: 'TITLE',
    activeBuilding: null,
    placesOpen: false,
    menuOpen: false,
    nearbyLandmark: null,
    speedKmh: 0,
  };

  constructor(
    root: HTMLElement,
    store: HubStore,
    player: YouTubePlayer,
    timer: FocusTimer,
    cb: AppShellCallbacks
  ) {
    this.root = root;
    this.store = store;
    this.timer = timer;
    this.cb = cb;

    this.root.innerHTML = `
      <button type="button" class="top-menu-btn" data-el="menuBtn">MENU</button>
      <div class="mini-timer-pill" data-el="timerPill" title="Open Night Diner">
        <span class="mt-dot"></span>
        <span data-el="timerPillText">25:00</span>
      </div>

      <section class="title-overlay" data-el="titleOverlay">
        <div class="title-stack">
          <h1 class="hero-title">Night Block</h1>
          <div class="title-actions">
            <button type="button" class="title-btn primary" data-mode="DRIVE">DRIVE</button>
            <button type="button" class="title-btn" data-mode="CHILL">CHILL</button>
            <button type="button" class="title-btn" data-action="places">PLACES</button>
          </div>
        </div>
      </section>

      <div class="drive-hud" data-el="driveHud">
        <div class="hud-corner">
          <span class="hud-speed"><strong data-el="speedVal">0</strong> km/h</span>
          <span class="hud-sep">·</span>
          <span class="hud-nearest" data-el="nearestVal">BLUE MOON</span>
        </div>
        <button type="button" class="enter-prompt" data-el="enterPrompt">
          Press <kbd>E</kbd> or click to enter <strong data-el="enterName">BLUE MOON</strong>
        </button>
      </div>

      <div class="places-overlay" data-el="placesOverlay">
        <div class="places-card">
          <div class="bp-header">
            <div>
              <div class="bp-title">PLACES</div>
              <div class="bp-subtitle">Jump straight to any corner of the block</div>
            </div>
            <button type="button" class="bp-close" data-el="closePlaces">Close · ESC</button>
          </div>
          <div class="places-list">
            ${LANDMARKS.map(
              (lm) => `
              <button type="button" class="place-row" data-jump="${lm.id}" style="--accent:${lm.accentHex}">
                <span class="place-dot"></span>
                <span class="place-meta">
                  <strong>${esc(lm.name)}</strong>
                  <small>${esc(lm.subtitle)}</small>
                </span>
                <span class="place-go">Enter →</span>
              </button>
            `
            ).join('')}
            <button type="button" class="place-row" data-jump-highway="1" style="--accent:#58c4dd">
              <span class="place-dot"></span>
              <span class="place-meta">
                <strong>SCENIC HIGHWAY</strong>
                <small>Pacific Hwy 99 · Coastal Loop &amp; Bay Bridge</small>
              </span>
              <span class="place-go">Drive →</span>
            </button>
          </div>
        </div>
      </div>

      <div class="building-panel-host" data-el="panelHost"></div>
      <div class="menu-drawer-host" data-el="menuDrawer"></div>
      <div class="hub-toast" data-el="toast"></div>
      <input type="file" accept=".json,application/json" style="display:none" data-el="importInput" />
    `;

    this.topMenuBtn = this.root.querySelector('[data-el="menuBtn"]')!;
    this.timerPill = this.root.querySelector('[data-el="timerPill"]')!;
    this.titleOverlay = this.root.querySelector('[data-el="titleOverlay"]')!;
    this.driveHud = this.root.querySelector('[data-el="driveHud"]')!;
    this.speedEl = this.root.querySelector('[data-el="speedVal"]')!;
    this.nearestEl = this.root.querySelector('[data-el="nearestVal"]')!;
    this.enterPrompt = this.root.querySelector('[data-el="enterPrompt"]')!;
    this.placesOverlay = this.root.querySelector('[data-el="placesOverlay"]')!;
    this.menuDrawer = this.root.querySelector('[data-el="menuDrawer"]')!;
    this.toastEl = this.root.querySelector('[data-el="toast"]')!;
    this.importInput = this.root.querySelector('[data-el="importInput"]')!;

    const panelHost = this.root.querySelector<HTMLElement>('[data-el="panelHost"]')!;
    this.panels = new BuildingPanels(panelHost, store, player, timer, {
      onClose: () => this.cb.onExitBuilding(),
      onCarSelect: cb.onCarSelect,
      onHeadlightsToggle: cb.onHeadlightsToggle,
      onWeatherSelect: cb.onWeatherSelect,
      onUnlockAudio: cb.onUnlockAudio,
    });

    this.topMenuBtn.addEventListener('click', () => {
      this.confirmReset = false;
      this.cb.onToggleMenu(!this.state.menuOpen);
    });
    this.timerPill.addEventListener('click', () => this.cb.onEnterBuilding('study', true));
    this.titleOverlay.querySelectorAll<HTMLButtonElement>('[data-mode]').forEach((b) => {
      b.addEventListener('click', () => {
        this.cb.onUnlockAudio();
        this.cb.onSetMode(b.dataset.mode as AppMode);
      });
    });
    this.titleOverlay.querySelector('[data-action="places"]')?.addEventListener('click', () => {
      this.cb.onUnlockAudio();
      this.cb.onTogglePlaces(true);
    });
    this.placesOverlay.querySelector('[data-el="closePlaces"]')?.addEventListener('click', () => {
      this.cb.onTogglePlaces(false);
    });
    this.placesOverlay.querySelectorAll<HTMLButtonElement>('[data-jump]').forEach((b) => {
      b.addEventListener('click', () => {
        this.cb.onUnlockAudio();
        this.cb.onEnterBuilding(b.dataset.jump as LandmarkId, true);
      });
    });
    this.placesOverlay.querySelector('[data-jump-highway]')?.addEventListener('click', () => {
      this.cb.onUnlockAudio();
      this.cb.onJumpHighway();
    });
    this.enterPrompt.addEventListener('click', () => {
      if (this.state.nearbyLandmark) {
        this.cb.onUnlockAudio();
        this.cb.onEnterBuilding(this.state.nearbyLandmark.id, false);
      }
    });
    this.importInput.addEventListener('change', () => {
      const file = this.importInput.files?.[0];
      if (file) {
        this.cb.onImportJson(file);
        this.importInput.value = '';
      }
    });

    this.timer.onChange((snap) => this.syncTimerPill(snap));
    this.store.onChange(() => {
      if (this.state.menuOpen) this.renderMenu();
    });
  }

  syncState(next: AppShellState): void {
    const prevBuilding = this.state.activeBuilding;
    const prevMenu = this.state.menuOpen;
    this.state = next;

    this.topMenuBtn.classList.toggle('chill-subtle', next.mode === 'CHILL' && !next.menuOpen && !next.placesOpen);
    this.topMenuBtn.textContent = next.menuOpen ? 'CLOSE' : 'MENU';

    this.titleOverlay.classList.toggle(
      'open',
      next.mode === 'TITLE' && !next.activeBuilding && !next.placesOpen && !next.menuOpen
    );

    const showDriveHud =
      next.mode === 'DRIVE' && !next.activeBuilding && !next.placesOpen && !next.menuOpen;
    this.driveHud.classList.toggle('open', showDriveHud);
    this.speedEl.textContent = String(Math.round(next.speedKmh));
    this.nearestEl.textContent = next.nearbyLandmark?.name ?? 'Main St';

    const showEnter = showDriveHud && Boolean(next.nearbyLandmark);
    this.enterPrompt.classList.toggle('open', showEnter);
    if (next.nearbyLandmark) {
      this.enterPrompt.style.setProperty('--accent', next.nearbyLandmark.accentHex);
      const nameEl = this.enterPrompt.querySelector('[data-el="enterName"]');
      if (nameEl) nameEl.textContent = next.nearbyLandmark.name;
    }

    this.placesOverlay.classList.toggle('open', next.placesOpen);

    if (next.activeBuilding !== prevBuilding) {
      if (next.activeBuilding) this.panels.open(next.activeBuilding);
      else this.panels.close();
    }

    if (next.menuOpen !== prevMenu) {
      if (next.menuOpen) this.renderMenu();
      else {
        this.menuDrawer.classList.remove('open');
        this.menuDrawer.innerHTML = '';
      }
    }

    this.syncTimerPill(this.timer.getSnapshot());
  }

  updateHudFast(speedKmh: number, nearestName: string, zoneLandmark: LandmarkDef | null): void {
    this.state.speedKmh = speedKmh;
    this.state.nearbyLandmark = zoneLandmark;
    if (this.driveHud.classList.contains('open')) {
      this.speedEl.textContent = String(Math.round(speedKmh));
      this.nearestEl.textContent = nearestName;
      const showEnter = Boolean(zoneLandmark);
      this.enterPrompt.classList.toggle('open', showEnter);
      if (zoneLandmark) {
        this.enterPrompt.style.setProperty('--accent', zoneLandmark.accentHex);
        const nameEl = this.enterPrompt.querySelector('[data-el="enterName"]');
        if (nameEl && nameEl.textContent !== zoneLandmark.name) {
          nameEl.textContent = zoneLandmark.name;
        }
      }
    }
  }

  showToast(message: string): void {
    this.toastEl.textContent = message;
    this.toastEl.classList.add('open');
    window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.toastEl.classList.remove('open');
    }, 2600);
  }

  private syncTimerPill(snap: FocusTimerSnapshot): void {
    const show = snap.running && this.state.activeBuilding !== 'study';
    this.timerPill.classList.toggle('open', show);
    this.timerPill.classList.toggle('chill-subtle', this.state.mode === 'CHILL');
    const txt = this.timerPill.querySelector('[data-el="timerPillText"]');
    if (txt) txt.textContent = snap.formatted;
  }

  private renderMenu(): void {
    const prefs = this.store.getPrefs();
    this.menuDrawer.classList.add('open');
    this.menuDrawer.innerHTML = `
      <div class="menu-card">
        <div class="bp-header">
          <div>
            <div class="bp-title">MENU</div>
            <div class="bp-subtitle">Modes, audio mix & backup</div>
          </div>
          <button type="button" class="bp-close" data-el="closeMenu">Close · ESC</button>
        </div>

        <div class="menu-section">
          <div class="section-label">Mode</div>
          <div class="menu-mode-grid">
            <button type="button" class="pill-btn ${this.state.mode === 'DRIVE' && !this.state.activeBuilding ? 'active' : ''}" data-mmode="DRIVE">DRIVE</button>
            <button type="button" class="pill-btn ${this.state.mode === 'CHILL' ? 'active' : ''}" data-mmode="CHILL">CHILL</button>
            <button type="button" class="pill-btn" data-maction="places">PLACES</button>
            <button type="button" class="pill-btn ${this.state.mode === 'TITLE' ? 'active' : ''}" data-mmode="TITLE">TITLE</button>
          </div>
        </div>

        <div class="menu-section">
          <div class="section-label">Audio Mix</div>
          <label class="slider-row">
            <span>Music</span>
            <input type="range" min="0" max="100" value="${Math.round(prefs.musicVolume * 100)}" data-vol="music" />
            <strong>${Math.round(prefs.musicVolume * 100)}%</strong>
          </label>
          <label class="slider-row">
            <span>Rain</span>
            <input type="range" min="0" max="100" value="${Math.round(prefs.rainVolume * 100)}" data-vol="rain" />
            <strong>${Math.round(prefs.rainVolume * 100)}%</strong>
          </label>
          <label class="slider-row">
            <span>Engine / SFX</span>
            <input type="range" min="0" max="100" value="${Math.round(prefs.sfxVolume * 100)}" data-vol="sfx" />
            <strong>${Math.round(prefs.sfxVolume * 100)}%</strong>
          </label>
        </div>

        <div class="menu-section">
          <div class="section-label">Personal Data (localStorage)</div>
          <div class="menu-data-actions">
            <button type="button" class="btn-ghost" data-el="exportBtn">Export JSON</button>
            <button type="button" class="btn-ghost" data-el="importBtn">Import JSON</button>
            <button type="button" class="btn-tiny danger" data-el="resetBtn">
              ${this.confirmReset ? 'Click again to Reset' : 'Reset to Defaults'}
            </button>
          </div>
        </div>

        <div class="menu-hint">
          Drive: <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or Arrows · Enter spot: <kbd>E</kbd> · Camera: <kbd>C</kbd> · Menu/Back: <kbd>ESC</kbd>
        </div>
      </div>
    `;

    this.menuDrawer.querySelector('[data-el="closeMenu"]')?.addEventListener('click', () => {
      this.confirmReset = false;
      this.cb.onToggleMenu(false);
    });
    this.menuDrawer.querySelectorAll<HTMLButtonElement>('[data-mmode]').forEach((b) => {
      b.addEventListener('click', () => {
        this.cb.onUnlockAudio();
        this.cb.onToggleMenu(false);
        this.cb.onSetMode(b.dataset.mmode as AppMode);
      });
    });
    this.menuDrawer.querySelector('[data-maction="places"]')?.addEventListener('click', () => {
      this.cb.onToggleMenu(false);
      this.cb.onTogglePlaces(true);
    });
    this.menuDrawer.querySelectorAll<HTMLInputElement>('[data-vol]').forEach((input) => {
      input.addEventListener('input', () => {
        const kind = input.dataset.vol as 'music' | 'rain' | 'sfx';
        const val = Number(input.value) / 100;
        const pct = input.parentElement?.querySelector('strong');
        if (pct) pct.textContent = `${input.value}%`;
        this.cb.onUnlockAudio();
        this.cb.onVolumeChange(kind, val);
      });
    });
    this.menuDrawer.querySelector('[data-el="exportBtn"]')?.addEventListener('click', () => {
      this.cb.onExportJson();
    });
    this.menuDrawer.querySelector('[data-el="importBtn"]')?.addEventListener('click', () => {
      this.importInput.click();
    });
    this.menuDrawer.querySelector('[data-el="resetBtn"]')?.addEventListener('click', () => {
      if (!this.confirmReset) {
        this.confirmReset = true;
        this.renderMenu();
        return;
      }
      this.confirmReset = false;
      this.cb.onResetDefaults();
    });
  }
}
