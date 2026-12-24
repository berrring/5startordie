import type { CarManifestEntry, HandlingPreset, PaintFinish } from './TrackCar';
import { CURATED_COLORS, PAINT_FINISHES } from './TrackCar';
import type { TrackDayLightingId } from './TrackDefinition';
import { TRACK_LIGHTING_LIST } from './TrackEnvironment';
import type { TrackAudioSettings } from './TrackAudio';
import type { RadioMode, RadioState } from '../core/RadioPlayer';

export interface TrackDayHudSnapshot {
  speedKmh: number;
  gear: number;
  rpmNorm: number;
  rpmDisplay: number;
  lapTimeSec: number;
  bestLapSec: number | null;
  lastDeltaSec: number | null;
  sectors: [number | null, number | null, number | null];
  camLabel: string;
  carName: string;
  lightingLabel: string;
  trackName: string;
  inTunnel: boolean;
  photoMode: boolean;
  frozen: boolean;
  minimapPath: string;
  playerDot: { x: number; y: number };
}

export interface TrackDayUICallbacks {
  onSelectCar: (id: string) => void;
  onSelectPaint: (color: string, finish: PaintFinish) => void;
  onSelectLighting: (id: TrackDayLightingId) => void;
  onSelectHandling: (h: HandlingPreset) => void;
  onResetCar: () => void;
  onResume: () => void;
  onBackToMenu: () => void;
  onTogglePhoto: () => void;
  onToggleFreeze: () => void;
  onToggleHud: () => void;
  onAudioChange: (partial: Partial<TrackAudioSettings>) => void;
  onRadioMode: (mode: RadioMode) => void;
  onRadioToggle: () => void;
  onRadioPrev: () => void;
  onRadioNext: () => void;
  onRadioSelectTrack: (idx: number) => void;
  onRadioShuffle: (on: boolean) => void;
  onRadioLoop: (mode: 'playlist' | 'track') => void;
  onRadioAddFiles: (files: FileList) => void;
}

function fmtLap(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec - m * 60;
  return `${String(m).padStart(2, '0')}:${s < 10 ? '0' : ''}${s.toFixed(2)}`;
}

export class TrackDayUI {
  readonly root: HTMLElement;
  private readonly cb: TrackDayUICallbacks;

  private readonly hudWrap: HTMLElement;
  private readonly speedEl: HTMLElement;
  private readonly gearEl: HTMLElement;
  private readonly rpmFillEl: HTMLElement;
  private readonly lapTimeEl: HTMLElement;
  private readonly bestLapEl: HTMLElement;
  private readonly deltaEl: HTMLElement;
  private readonly sEls: HTMLElement[] = [];
  private readonly mapPathEl: SVGPathElement;
  private readonly mapDotEl: SVGCircleElement;
  private readonly infoChipEl: HTMLElement;
  private readonly tunnelBadgeEl: HTMLElement;
  private readonly photoBarEl: HTMLElement;
  private readonly photoFreezeBtn: HTMLElement;

  private readonly mixerEl: HTMLElement;
  private readonly pauseEl: HTMLElement;
  private readonly pauseCarGrid: HTMLElement;
  private readonly mixerTrackSelect: HTMLSelectElement;
  private readonly mixerPlayBtn: HTMLElement;
  private readonly mixerShuffleBtn: HTMLElement;
  private readonly mixerLoopBtn: HTMLElement;
  private readonly mixerBassBtn: HTMLElement;
  private readonly mixerFileInput: HTMLInputElement;
  private readonly modeBtns: HTMLElement[] = [];
  private readonly volMusic: HTMLInputElement;
  private readonly volEngine: HTMLInputElement;
  private readonly volTire: HTMLInputElement;
  private readonly volEnv: HTMLInputElement;
  private readonly valMusic: HTMLElement;
  private readonly valEngine: HTMLElement;
  private readonly valTire: HTMLElement;
  private readonly valEnv: HTMLElement;

  private chipTimer: number | undefined;
  private currentColor = CURATED_COLORS[0].hex;
  private currentFinish: PaintFinish = 'gloss';
  private hudHidden = false;
  private lastTrackKey = '';

  constructor(parent: HTMLElement, cb: TrackDayUICallbacks) {
    this.cb = cb;
    this.root = document.createElement('div');
    this.root.className = 'td-root hidden';
    this.root.innerHTML = `
      <div class="td-hud" data-el="hudWrap">
        <!-- Top-Left Lap Timing + Sectors -->
        <div class="td-panel td-timing">
          <div class="td-lap-main" data-el="lapTime">00:00.00</div>
          <div class="td-lap-meta">
            <span>BEST <strong data-el="bestLap">--:--.--</strong></span>
            <span class="td-delta" data-el="delta"></span>
          </div>
          <div class="td-sectors">
            <span data-el="s1">S1 --</span>
            <span data-el="s2">S2 --</span>
            <span data-el="s3">S3 --</span>
          </div>
        </div>

        <!-- Top-Center Auto-Fading Info Chip -->
        <div class="td-chip" data-el="infoChip">HAKONE TOUGE · WET NIGHT</div>
        <div class="td-tunnel-badge hidden" data-el="tunnelBadge">TUNNEL ACOUSTICS</div>

        <!-- Top-Right Compact SVG Track Minimap -->
        <div class="td-panel td-minimap-box">
          <svg viewBox="0 0 128 128" class="td-minimap-svg">
            <path class="td-map-outline" data-el="mapPath" d="" />
            <circle class="td-map-dot" data-el="mapDot" cx="64" cy="64" r="4.2" />
          </svg>
        </div>

        <!-- Bottom-Left Minimal Hints -->
        <div class="td-hints">
          <span><kbd>C</kbd> Cam</span>
          <span><kbd>P</kbd> Photo</span>
          <span><kbd>Tab</kbd> Mixer</span>
          <span><kbd>R</kbd> Reset</span>
          <span><kbd>H</kbd> Hide HUD</span>
          <span><kbd>Esc</kbd> Menu</span>
        </div>

        <!-- Photo Orbit Hint Bar -->
        <div class="td-photo-bar hidden" data-el="photoBar">
          <span>PHOTO ORBIT · Drag to orbit · Scroll to zoom</span>
          <button type="button" class="td-mini-btn" data-action="freeze" data-el="freezeBtn">FREEZE</button>
          <button type="button" class="td-mini-btn" data-action="hideHud">HIDE HUD [H]</button>
          <button type="button" class="td-mini-btn" data-action="exitPhoto">EXIT [P]</button>
        </div>

        <!-- Bottom-Right Numeric Speed, Gear & Slim RPM -->
        <div class="td-panel td-speedo">
          <div class="td-speed-row">
            <span class="td-speed-num" data-el="speed">0</span>
            <div class="td-speed-side">
              <span class="td-gear" data-el="gear">1</span>
              <span class="td-unit">KM/H</span>
            </div>
          </div>
          <div class="td-rpm-track"><div class="td-rpm-fill" data-el="rpmFill"></div></div>
        </div>
      </div>

      <!-- Collapsible Tab Audio Mixer -->
      <aside class="td-mixer hidden" data-el="mixer">
        <div class="td-drawer-head">
          <span>AUDIO MIXER</span>
          <button type="button" class="td-mini-btn" data-action="closeMixer">TAB</button>
        </div>
        <div class="td-mixer-modes">
          <button type="button" class="td-chip-btn" data-td-mode="fm">FM</button>
          <button type="button" class="td-chip-btn" data-td-mode="local">LOCAL</button>
          <button type="button" class="td-chip-btn" data-td-mode="yt">YT</button>
        </div>
        <select class="td-select" data-el="trackSelect"></select>
        <div class="td-transport">
          <button type="button" class="td-mini-btn" data-action="rPrev">&#9664;</button>
          <button type="button" class="td-mini-btn primary" data-action="rToggle" data-el="rPlay">&#9654;</button>
          <button type="button" class="td-mini-btn" data-action="rNext">&#9654;&#9654;</button>
          <button type="button" class="td-mini-btn" data-action="rShuffle" data-el="rShuffle">SHUF</button>
          <button type="button" class="td-mini-btn" data-action="rLoop" data-el="rLoop">ALL</button>
        </div>
        <div class="td-sliders">
          <label><span>Music</span><input type="range" min="0" max="100" data-el="vMusic" /><strong data-el="valMusic">92%</strong></label>
          <label><span>Engine</span><input type="range" min="0" max="100" data-el="vEngine" /><strong data-el="valEngine">78%</strong></label>
          <label><span>Tires</span><input type="range" min="0" max="100" data-el="vTire" /><strong data-el="valTire">65%</strong></label>
          <label><span>Env / Rain</span><input type="range" min="0" max="100" data-el="vEnv" /><strong data-el="valEnv">52%</strong></label>
        </div>
        <div class="td-mixer-foot">
          <button type="button" class="td-mini-btn" data-action="bass" data-el="bassBtn">BASS EQ</button>
          <button type="button" class="td-mini-btn primary" data-action="addTracks">+ ADD TRACKS</button>
          <input type="file" accept=".mp3,.wav,.ogg,.flac,.m4a,audio/*" multiple class="hidden-file-input" data-el="fileIn" />
        </div>
      </aside>

      <!-- Esc Pause Menu (live Car / Paint / Lighting / Handling switchers) -->
      <div class="td-pause hidden" data-el="pause">
        <div class="td-pause-card">
          <div class="td-drawer-head">
            <span>TRACK DAY PAUSED</span>
            <span class="td-sub-tag">HAKONE TOUGE</span>
          </div>

          <div class="td-sec-label">CAR</div>
          <div class="td-opt-grid" data-el="pauseCarGrid"></div>

          <div class="td-sec-label">PAINT FINISH &amp; COLOR</div>
          <div class="td-opt-row">
            ${PAINT_FINISHES.map((f) => `<button type="button" class="td-chip-btn" data-td-finish="${f.id}">${f.label.toUpperCase()}</button>`).join('')}
          </div>
          <div class="td-swatches">
            ${CURATED_COLORS.map((c) => `<button type="button" class="td-swatch" data-td-color="${c.hex}" title="${c.name}" style="background:${c.hex}"></button>`).join('')}
          </div>

          <div class="td-sec-label">LIGHTING &amp; WEATHER</div>
          <div class="td-opt-row">
            ${TRACK_LIGHTING_LIST.map((l) => `<button type="button" class="td-chip-btn" data-td-light="${l.id}">${l.label.toUpperCase()}</button>`).join('')}
          </div>

          <div class="td-sec-label">HANDLING</div>
          <div class="td-opt-row">
            <button type="button" class="td-chip-btn" data-td-handling="grip">GRIP</button>
            <button type="button" class="td-chip-btn" data-td-handling="drift">DRIFT</button>
          </div>

          <div class="td-pause-actions">
            <button type="button" class="td-mini-btn primary" data-action="resume">RESUME</button>
            <button type="button" class="td-mini-btn" data-action="openMixerFromPause">AUDIO MIXER</button>
            <button type="button" class="td-mini-btn" data-action="resetCar">RESET CAR</button>
            <button type="button" class="td-mini-btn" data-action="backMenu">BACK TO MENU</button>
          </div>
        </div>
      </div>
    `;
    parent.appendChild(this.root);

    this.hudWrap = this.q('[data-el="hudWrap"]');
    this.speedEl = this.q('[data-el="speed"]');
    this.gearEl = this.q('[data-el="gear"]');
    this.rpmFillEl = this.q('[data-el="rpmFill"]');
    this.lapTimeEl = this.q('[data-el="lapTime"]');
    this.bestLapEl = this.q('[data-el="bestLap"]');
    this.deltaEl = this.q('[data-el="delta"]');
    this.sEls = [this.q('[data-el="s1"]'), this.q('[data-el="s2"]'), this.q('[data-el="s3"]')];
    this.mapPathEl = this.q('[data-el="mapPath"]') as unknown as SVGPathElement;
    this.mapDotEl = this.q('[data-el="mapDot"]') as unknown as SVGCircleElement;
    this.infoChipEl = this.q('[data-el="infoChip"]');
    this.tunnelBadgeEl = this.q('[data-el="tunnelBadge"]');
    this.photoBarEl = this.q('[data-el="photoBar"]');
    this.photoFreezeBtn = this.q('[data-el="freezeBtn"]');

    this.mixerEl = this.q('[data-el="mixer"]');
    this.pauseEl = this.q('[data-el="pause"]');
    this.pauseCarGrid = this.q('[data-el="pauseCarGrid"]');
    this.mixerTrackSelect = this.q('[data-el="trackSelect"]') as HTMLSelectElement;
    this.mixerPlayBtn = this.q('[data-el="rPlay"]');
    this.mixerShuffleBtn = this.q('[data-el="rShuffle"]');
    this.mixerLoopBtn = this.q('[data-el="rLoop"]');
    this.mixerBassBtn = this.q('[data-el="bassBtn"]');
    this.mixerFileInput = this.q('[data-el="fileIn"]') as HTMLInputElement;
    this.modeBtns = Array.from(this.root.querySelectorAll('[data-td-mode]'));
    this.volMusic = this.q('[data-el="vMusic"]') as HTMLInputElement;
    this.volEngine = this.q('[data-el="vEngine"]') as HTMLInputElement;
    this.volTire = this.q('[data-el="vTire"]') as HTMLInputElement;
    this.volEnv = this.q('[data-el="vEnv"]') as HTMLInputElement;
    this.valMusic = this.q('[data-el="valMusic"]');
    this.valEngine = this.q('[data-el="valEngine"]');
    this.valTire = this.q('[data-el="valTire"]');
    this.valEnv = this.q('[data-el="valEnv"]');

    this.bindEvents();
  }

  private q(sel: string): HTMLElement {
    const el = this.root.querySelector(sel);
    if (!el) throw new Error(`TrackDayUI missing: ${sel}`);
    return el as HTMLElement;
  }

  private bindEvents(): void {
    this.q('[data-action="closeMixer"]').addEventListener('click', () => this.toggleMixer(false));
    this.q('[data-action="openMixerFromPause"]').addEventListener('click', () => {
      this.setPauseVisible(false);
      this.cb.onResume();
      this.toggleMixer(true);
    });
    this.q('[data-action="resume"]').addEventListener('click', () => this.cb.onResume());
    this.q('[data-action="resetCar"]').addEventListener('click', () => {
      this.cb.onResetCar();
      this.cb.onResume();
    });
    this.q('[data-action="backMenu"]').addEventListener('click', () => this.cb.onBackToMenu());
    this.q('[data-action="freeze"]').addEventListener('click', () => this.cb.onToggleFreeze());
    this.q('[data-action="hideHud"]').addEventListener('click', () => this.cb.onToggleHud());
    this.q('[data-action="exitPhoto"]').addEventListener('click', () => this.cb.onTogglePhoto());

    this.q('[data-action="rPrev"]').addEventListener('click', () => this.cb.onRadioPrev());
    this.q('[data-action="rToggle"]').addEventListener('click', () => this.cb.onRadioToggle());
    this.q('[data-action="rNext"]').addEventListener('click', () => this.cb.onRadioNext());
    this.q('[data-action="rShuffle"]').addEventListener('click', () => {
      const active = !this.mixerShuffleBtn.classList.contains('active');
      this.cb.onRadioShuffle(active);
    });
    this.q('[data-action="rLoop"]').addEventListener('click', () => {
      const isTrack = this.mixerLoopBtn.textContent === 'ALL';
      this.cb.onRadioLoop(isTrack ? 'track' : 'playlist');
    });
    this.q('[data-action="bass"]').addEventListener('click', () => {
      const on = !this.mixerBassBtn.classList.contains('active');
      this.cb.onAudioChange({ bassBoost: on });
    });
    this.q('[data-action="addTracks"]').addEventListener('click', () => this.mixerFileInput.click());
    this.mixerFileInput.addEventListener('change', () => {
      if (this.mixerFileInput.files && this.mixerFileInput.files.length > 0) {
        this.cb.onRadioAddFiles(this.mixerFileInput.files);
        this.mixerFileInput.value = '';
      }
    });
    this.mixerTrackSelect.addEventListener('change', () => {
      this.cb.onRadioSelectTrack(Number(this.mixerTrackSelect.value));
    });
    for (const b of this.modeBtns) {
      b.addEventListener('click', () => this.cb.onRadioMode(b.getAttribute('data-td-mode') as RadioMode));
    }

    const bindVol = (inp: HTMLInputElement, label: HTMLElement, key: 'musicVol' | 'engineVol' | 'tireVol' | 'envVol') => {
      inp.addEventListener('input', () => {
        const v = Number(inp.value) / 100;
        label.textContent = `${inp.value}%`;
        this.cb.onAudioChange({ [key]: v });
      });
    };
    bindVol(this.volMusic, this.valMusic, 'musicVol');
    bindVol(this.volEngine, this.valEngine, 'engineVol');
    bindVol(this.volTire, this.valTire, 'tireVol');
    bindVol(this.volEnv, this.valEnv, 'envVol');

    for (const b of Array.from(this.root.querySelectorAll('[data-td-finish]'))) {
      b.addEventListener('click', () => {
        this.currentFinish = b.getAttribute('data-td-finish') as PaintFinish;
        this.cb.onSelectPaint(this.currentColor, this.currentFinish);
        this.syncOptionChips(this.currentFinish, undefined, undefined);
      });
    }
    for (const s of Array.from(this.root.querySelectorAll('[data-td-color]'))) {
      s.addEventListener('click', () => {
        this.currentColor = s.getAttribute('data-td-color') || '#c81d25';
        this.cb.onSelectPaint(this.currentColor, this.currentFinish);
      });
    }
    for (const b of Array.from(this.root.querySelectorAll('[data-td-light]'))) {
      b.addEventListener('click', () => {
        const id = b.getAttribute('data-td-light') as TrackDayLightingId;
        this.cb.onSelectLighting(id);
        this.syncOptionChips(undefined, id, undefined);
      });
    }
    for (const b of Array.from(this.root.querySelectorAll('[data-td-handling]'))) {
      b.addEventListener('click', () => {
        const h = b.getAttribute('data-td-handling') as HandlingPreset;
        this.cb.onSelectHandling(h);
        this.syncOptionChips(undefined, undefined, h);
      });
    }
  }

  populateCars(cars: CarManifestEntry[], activeId: string): void {
    this.pauseCarGrid.innerHTML = cars
      .map((c) => `<button type="button" class="td-chip-btn${c.id === activeId ? ' active' : ''}" data-td-car="${c.id}">${c.name}</button>`)
      .join('');
    for (const b of Array.from(this.pauseCarGrid.querySelectorAll('[data-td-car]'))) {
      b.addEventListener('click', () => {
        const id = b.getAttribute('data-td-car')!;
        this.cb.onSelectCar(id);
        for (const x of Array.from(this.pauseCarGrid.querySelectorAll('[data-td-car]'))) {
          x.classList.toggle('active', x.getAttribute('data-td-car') === id);
        }
      });
    }
  }

  syncOptionChips(finish?: PaintFinish, lighting?: TrackDayLightingId, handling?: HandlingPreset): void {
    if (finish) {
      this.currentFinish = finish;
      for (const b of Array.from(this.root.querySelectorAll('[data-td-finish]'))) {
        b.classList.toggle('active', b.getAttribute('data-td-finish') === finish);
      }
    }
    if (lighting) {
      for (const b of Array.from(this.root.querySelectorAll('[data-td-light]'))) {
        b.classList.toggle('active', b.getAttribute('data-td-light') === lighting);
      }
    }
    if (handling) {
      for (const b of Array.from(this.root.querySelectorAll('[data-td-handling]'))) {
        b.classList.toggle('active', b.getAttribute('data-td-handling') === handling);
      }
    }
  }

  setVisible(visible: boolean): void {
    this.root.classList.toggle('hidden', !visible);
    if (!visible) {
      this.mixerEl.classList.add('hidden');
      this.pauseEl.classList.add('hidden');
    }
  }

  showChip(text: string): void {
    this.infoChipEl.textContent = text;
    this.infoChipEl.classList.add('visible');
    window.clearTimeout(this.chipTimer);
    this.chipTimer = window.setTimeout(() => {
      this.infoChipEl.classList.remove('visible');
    }, 3200);
  }

  toggleMixer(force?: boolean): boolean {
    const show = force ?? this.mixerEl.classList.contains('hidden');
    this.mixerEl.classList.toggle('hidden', !show);
    return show;
  }

  setPauseVisible(visible: boolean): void {
    this.pauseEl.classList.toggle('hidden', !visible);
  }

  toggleHudHidden(): boolean {
    this.hudHidden = !this.hudHidden;
    this.hudWrap.classList.toggle('opacity-zero', this.hudHidden);
    return this.hudHidden;
  }

  syncAudioSettings(s: TrackAudioSettings): void {
    this.volMusic.value = String(Math.round(s.musicVol * 100));
    this.volEngine.value = String(Math.round(s.engineVol * 100));
    this.volTire.value = String(Math.round(s.tireVol * 100));
    this.volEnv.value = String(Math.round(s.envVol * 100));
    this.valMusic.textContent = `${this.volMusic.value}%`;
    this.valEngine.textContent = `${this.volEngine.value}%`;
    this.valTire.textContent = `${this.volTire.value}%`;
    this.valEnv.textContent = `${this.volEnv.value}%`;
    this.mixerBassBtn.classList.toggle('active', s.bassBoost);
  }

  syncRadioState(r: RadioState): void {
    this.mixerPlayBtn.innerHTML = r.playing ? '&#10074;&#10074;' : '&#9654;';
    this.mixerShuffleBtn.classList.toggle('active', r.shuffle);
    this.mixerLoopBtn.textContent = r.loopMode === 'track' ? 'ONE' : 'ALL';
    this.mixerLoopBtn.classList.toggle('active', r.loopMode === 'track');
    for (const b of this.modeBtns) {
      b.classList.toggle('active', b.getAttribute('data-td-mode') === r.mode);
    }
    const key = `${r.mode}:${r.tracks.length}`;
    if (key !== this.lastTrackKey) {
      this.lastTrackKey = key;
      this.mixerTrackSelect.innerHTML =
        r.tracks.length > 0
          ? r.tracks.map((t) => `<option value="${t.index}">${t.title}</option>`).join('')
          : `<option value="0">No tracks loaded</option>`;
    }
    this.mixerTrackSelect.value = String(r.trackIndex);
  }

  update(snap: TrackDayHudSnapshot): void {
    this.speedEl.textContent = String(Math.round(snap.speedKmh));
    this.gearEl.textContent = String(snap.gear);
    this.rpmFillEl.style.width = `${Math.max(5, Math.min(100, snap.rpmNorm * 100))}%`;
    this.rpmFillEl.classList.toggle('red', snap.rpmNorm > 0.85);

    this.lapTimeEl.textContent = fmtLap(snap.lapTimeSec);
    this.bestLapEl.textContent = snap.bestLapSec !== null ? fmtLap(snap.bestLapSec) : '--:--.--';
    if (snap.lastDeltaSec !== null) {
      const sign = snap.lastDeltaSec <= 0 ? '' : '+';
      this.deltaEl.textContent = `${sign}${snap.lastDeltaSec.toFixed(2)}s`;
      this.deltaEl.className = `td-delta ${snap.lastDeltaSec <= 0 ? 'good' : 'bad'}`;
    } else {
      this.deltaEl.textContent = '';
    }
    for (let i = 0; i < 3; i++) {
      this.sEls[i].textContent = snap.sectors[i] !== null ? `S${i + 1} ${snap.sectors[i]!.toFixed(1)}` : `S${i + 1} --`;
    }

    if (snap.minimapPath && this.mapPathEl.getAttribute('d') !== snap.minimapPath) {
      this.mapPathEl.setAttribute('d', snap.minimapPath);
    }
    this.mapDotEl.setAttribute('cx', snap.playerDot.x.toFixed(1));
    this.mapDotEl.setAttribute('cy', snap.playerDot.y.toFixed(1));

    this.tunnelBadgeEl.classList.toggle('hidden', !snap.inTunnel);
    this.photoBarEl.classList.toggle('hidden', !snap.photoMode);
    this.photoFreezeBtn.textContent = snap.frozen ? 'LIVE' : 'FREEZE';
  }
}
