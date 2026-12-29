import type { PlayerSnapshot, YouTubePlayer } from '../core/YouTubePlayer';

function esc(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export interface GlobalPlayerBarOptions {
  initialCollapsed: boolean;
  onCollapsedChange: (collapsed: boolean) => void;
  onVolumeChange: (vol01: number) => void;
  onUnlockAudio: () => void;
}

export class GlobalPlayerBar {
  private readonly root: HTMLElement;
  private readonly player: YouTubePlayer;
  private readonly opts: GlobalPlayerBarOptions;

  private collapsed: boolean;
  private playlistOpen = false;
  private readonly ytDrawer: HTMLElement;
  private readonly ytStage: HTMLElement;
  private readonly playlistPopover: HTMLElement;
  private readonly audioBar: HTMLElement;

  private readonly titleEl: HTMLElement;
  private readonly artistEl: HTMLElement;
  private readonly playBtn: HTMLButtonElement;
  private readonly volSlider: HTMLInputElement;
  private readonly videoToggleBtn: HTMLButtonElement;
  private readonly playlistBtn: HTMLButtonElement;
  private readonly statusEl: HTMLElement;

  constructor(root: HTMLElement, player: YouTubePlayer, opts: GlobalPlayerBarOptions) {
    this.root = root;
    this.player = player;
    this.opts = opts;
    this.collapsed = opts.initialCollapsed;

    this.root.innerHTML = `
      <div class="yt-drawer" data-el="ytDrawer">
        <div class="yt-drawer-header">
          <span>YouTube Video</span>
          <button type="button" class="yt-mini-btn" data-el="ytHideBtn">Hide</button>
        </div>
        <div class="yt-stage" data-el="ytStage"></div>
      </div>

      <div class="yt-playlist-popover" data-el="playlistPopover"></div>

      <div class="global-audio-bar" data-el="audioBar">
        <div class="gab-transport">
          <button type="button" class="gab-btn" data-el="prevBtn" title="Previous track" aria-label="Previous">⟨</button>
          <button type="button" class="gab-btn gab-play" data-el="playBtn" title="Play / Pause" aria-label="Play or pause">▶</button>
          <button type="button" class="gab-btn" data-el="nextBtn" title="Next track" aria-label="Next">⟩</button>
        </div>

        <div class="gab-meta">
          <div class="gab-title" data-el="title">Loading playlist…</div>
          <div class="gab-sub">
            <span data-el="artist"></span>
            <span class="gab-status" data-el="status"></span>
          </div>
        </div>

        <div class="gab-controls">
          <label class="gab-vol" title="Music volume">
            <span class="gab-vol-label">♫</span>
            <input type="range" min="0" max="100" value="70" data-el="volSlider" />
          </label>
          <button type="button" class="gab-pill" data-el="videoToggleBtn">Video</button>
          <button type="button" class="gab-pill" data-el="playlistBtn">Playlist</button>
        </div>
      </div>
    `;

    this.ytDrawer = this.root.querySelector('[data-el="ytDrawer"]')!;
    this.ytStage = this.root.querySelector('[data-el="ytStage"]')!;
    this.playlistPopover = this.root.querySelector('[data-el="playlistPopover"]')!;
    this.audioBar = this.root.querySelector('[data-el="audioBar"]')!;
    this.titleEl = this.root.querySelector('[data-el="title"]')!;
    this.artistEl = this.root.querySelector('[data-el="artist"]')!;
    this.statusEl = this.root.querySelector('[data-el="status"]')!;
    this.playBtn = this.root.querySelector('[data-el="playBtn"]')!;
    this.volSlider = this.root.querySelector('[data-el="volSlider"]')!;
    this.videoToggleBtn = this.root.querySelector('[data-el="videoToggleBtn"]')!;
    this.playlistBtn = this.root.querySelector('[data-el="playlistBtn"]')!;

    const prevBtn = this.root.querySelector('[data-el="prevBtn"]')!;
    const nextBtn = this.root.querySelector('[data-el="nextBtn"]')!;
    const ytHideBtn = this.root.querySelector('[data-el="ytHideBtn"]')!;

    prevBtn.addEventListener('click', () => {
      this.opts.onUnlockAudio();
      this.player.prev();
    });
    this.playBtn.addEventListener('click', () => {
      this.opts.onUnlockAudio();
      this.player.togglePlay();
    });
    nextBtn.addEventListener('click', () => {
      this.opts.onUnlockAudio();
      this.player.next();
    });
    this.volSlider.addEventListener('input', () => {
      const vol = Number(this.volSlider.value) / 100;
      this.opts.onVolumeChange(vol);
    });
    this.videoToggleBtn.addEventListener('click', () => this.setCollapsed(!this.collapsed));
    ytHideBtn.addEventListener('click', () => this.setCollapsed(true));
    this.playlistBtn.addEventListener('click', () => {
      this.playlistOpen = !this.playlistOpen;
      this.syncPlaylistPopover(this.player.getSnapshot());
    });

    this.applyCollapsedState();
    this.player.mount(this.ytStage);
    this.player.onChange((snap) => this.render(snap));
  }

  setCollapsed(collapsed: boolean): void {
    this.collapsed = collapsed;
    this.applyCollapsedState();
    this.opts.onCollapsedChange(collapsed);
  }

  setChillSubtle(subtle: boolean): void {
    this.audioBar.classList.toggle('chill-subtle', subtle);
  }

  private applyCollapsedState(): void {
    // IMPORTANT: Never use display:none or unmount — keep iframe mounted at opacity:0
    this.ytDrawer.classList.toggle('collapsed', this.collapsed);
    this.videoToggleBtn.textContent = this.collapsed ? 'Show Video' : 'Hide Video';
    this.videoToggleBtn.classList.toggle('active', !this.collapsed);
  }

  private render(snap: PlayerSnapshot): void {
    this.titleEl.textContent = snap.currentTrack ? snap.currentTrack.title : 'No tracks in playlist';
    this.artistEl.textContent = snap.currentTrack?.artist || '';
    this.statusEl.textContent = snap.status ? ` · ${snap.status}` : snap.ducked ? ' · Indoor mix' : '';
    this.playBtn.textContent = snap.playing ? '❚❚' : '▶';
    this.playBtn.classList.toggle('playing', snap.playing);

    const sliderTarget = String(Math.round(snap.baseVolume * 100));
    if (document.activeElement !== this.volSlider && this.volSlider.value !== sliderTarget) {
      this.volSlider.value = sliderTarget;
    }

    if (this.playlistOpen) {
      this.syncPlaylistPopover(snap);
    }
  }

  private syncPlaylistPopover(snap: PlayerSnapshot): void {
    this.playlistPopover.classList.toggle('open', this.playlistOpen);
    this.playlistBtn.classList.toggle('active', this.playlistOpen);
    if (!this.playlistOpen) return;

    const rows = snap.tracks
      .map((t) => {
        const active = t.id === snap.currentTrackId;
        return `
          <button type="button" class="yt-pl-row ${active ? 'active' : ''}" data-track-id="${esc(t.id)}">
            <span class="yt-pl-dot">${active && snap.playing ? '♫' : active ? '●' : ''}</span>
            <span class="yt-pl-text">
              <strong>${esc(t.title)}</strong>
              <small>${esc(t.artist || 'YouTube')}</small>
            </span>
          </button>
        `;
      })
      .join('');

    this.playlistPopover.innerHTML = `
      <div class="yt-pl-header">
        <span>Playlist (${snap.tracks.length})</span>
        <button type="button" class="yt-mini-btn" data-el="closePl">Close</button>
      </div>
      <div class="yt-pl-list">${rows || '<div class="empty-note">Add tracks inside Blue Moon.</div>'}</div>
    `;

    this.playlistPopover.querySelector('[data-el="closePl"]')?.addEventListener('click', () => {
      this.playlistOpen = false;
      this.syncPlaylistPopover(this.player.getSnapshot());
    });
    this.playlistPopover.querySelectorAll<HTMLButtonElement>('[data-track-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.opts.onUnlockAudio();
        const id = btn.dataset.trackId!;
        this.player.playTrackById(id);
      });
    });
  }
}
