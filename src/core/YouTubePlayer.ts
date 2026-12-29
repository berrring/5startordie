import type { MusicTrack } from './HubStore';

export interface ParsedYouTube {
  videoId?: string;
  listId?: string;
}

export function parseYouTubeInput(raw: string): ParsedYouTube | null {
  const text = raw.trim();
  if (!text) return null;

  if (/^[A-Za-z0-9_-]{11}$/.test(text)) {
    return { videoId: text };
  }
  if (/^(PL|OLAK5uy_|RD|UU|FL)[A-Za-z0-9_-]{8,}$/.test(text)) {
    return { listId: text };
  }

  try {
    const url = new URL(text.startsWith('http') ? text : `https://${text}`);
    const host = url.hostname.replace(/^www\.|^m\.|^music\./, '');
    const listParam = url.searchParams.get('list') || undefined;

    if (host === 'youtu.be') {
      const id = url.pathname.replace(/^\//, '').split('/')[0];
      if (/^[A-Za-z0-9_-]{11}$/.test(id)) {
        return listParam ? { videoId: id, listId: listParam } : { videoId: id };
      }
      return listParam ? { listId: listParam } : null;
    }

    if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      const vParam = url.searchParams.get('v');
      if (vParam && /^[A-Za-z0-9_-]{11}$/.test(vParam)) {
        return listParam ? { videoId: vParam, listId: listParam } : { videoId: vParam };
      }
      const match = url.pathname.match(/^\/(shorts|embed|live)\/([A-Za-z0-9_-]{11})/);
      if (match) {
        return listParam ? { videoId: match[2], listId: listParam } : { videoId: match[2] };
      }
      if (listParam && /^[A-Za-z0-9_-]{8,}$/.test(listParam)) {
        return { listId: listParam };
      }
    }
  } catch {
    return null;
  }

  return null;
}

interface YTPlayerInstance {
  loadVideoById: (id: string) => void;
  cueVideoById: (id: string) => void;
  loadPlaylist: (opts: { list: string; listType: 'playlist'; index?: number }) => void;
  cuePlaylist: (opts: { list: string; listType: 'playlist'; index?: number }) => void;
  playVideo: () => void;
  pauseVideo: () => void;
  nextVideo: () => void;
  previousVideo: () => void;
  setVolume: (vol: number) => void;
  unMute: () => void;
  getVideoData?: () => { title?: string; author?: string };
}

interface YTApiNamespace {
  Player: new (
    el: HTMLElement | string,
    opts: {
      width?: string | number;
      height?: string | number;
      videoId?: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: () => void;
        onStateChange?: (e: { data: number }) => void;
        onError?: (e: { data: number }) => void;
      };
    }
  ) => YTPlayerInstance;
}

declare global {
  interface Window {
    YT?: YTApiNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export interface PlayerSnapshot {
  tracks: MusicTrack[];
  currentTrack: MusicTrack | null;
  currentTrackId: string;
  playing: boolean;
  ready: boolean;
  baseVolume: number;
  effectiveVolume: number;
  ducked: boolean;
  status: string;
}

export class YouTubePlayer {
  private tracks: MusicTrack[] = [];
  private currentTrackId = '';
  private playing = false;
  private ready = false;
  private baseVolume = 0.7;
  private effectiveVolume = 0.7;
  private ducked = false;
  private status = '';
  private consecutiveErrors = 0;

  private stageEl: HTMLElement | null = null;
  private ytPlayer: YTPlayerInstance | null = null;
  private apiPromise: Promise<boolean> | null = null;
  private volumeRaf = 0;

  private listeners = new Set<(snap: PlayerSnapshot) => void>();
  private trackSelectListeners = new Set<(trackId: string) => void>();
  private metadataListeners = new Set<(trackId: string, title: string, artist?: string) => void>();

  constructor(initialTracks: MusicTrack[], initialTrackId: string, initialVolume: number) {
    this.tracks = [...initialTracks];
    this.baseVolume = Math.max(0, Math.min(1, initialVolume));
    this.effectiveVolume = this.baseVolume;
    const found = this.tracks.find((t) => t.id === initialTrackId);
    this.currentTrackId = found ? found.id : this.tracks[0]?.id ?? '';
  }

  onChange(fn: (snap: PlayerSnapshot) => void): () => void {
    this.listeners.add(fn);
    fn(this.getSnapshot());
    return () => this.listeners.delete(fn);
  }

  onTrackSelect(fn: (trackId: string) => void): () => void {
    this.trackSelectListeners.add(fn);
    return () => this.trackSelectListeners.delete(fn);
  }

  onMetadataDiscovered(fn: (trackId: string, title: string, artist?: string) => void): () => void {
    this.metadataListeners.add(fn);
    return () => this.metadataListeners.delete(fn);
  }

  getSnapshot(): PlayerSnapshot {
    const currentTrack = this.tracks.find((t) => t.id === this.currentTrackId) ?? null;
    return {
      tracks: this.tracks,
      currentTrack,
      currentTrackId: this.currentTrackId,
      playing: this.playing,
      ready: this.ready,
      baseVolume: this.baseVolume,
      effectiveVolume: this.effectiveVolume,
      ducked: this.ducked,
      status: this.status,
    };
  }

  private emit(): void {
    const snap = this.getSnapshot();
    for (const fn of this.listeners) fn(snap);
  }

  mount(stageEl: HTMLElement): void {
    if (this.stageEl === stageEl && this.ytPlayer) return;
    this.stageEl = stageEl;
    void this.initPlayer();
  }

  syncPlaylist(tracks: MusicTrack[]): void {
    this.tracks = [...tracks];
    if (!this.tracks.some((t) => t.id === this.currentTrackId)) {
      this.currentTrackId = this.tracks[0]?.id ?? '';
      const active = this.getCurrentTrack();
      if (active && this.ready) {
        this.dispatchTrack(active, this.playing);
      }
    }
    this.emit();
  }

  setBaseVolume(vol01: number): void {
    this.baseVolume = Math.max(0, Math.min(1, vol01));
    this.animateVolumeTo(this.getTargetVolume(), 80);
    this.emit();
  }

  setDucked(ducked: boolean): void {
    if (this.ducked === ducked) return;
    this.ducked = ducked;
    this.animateVolumeTo(this.getTargetVolume(), 260);
    this.emit();
  }

  private getTargetVolume(): number {
    return this.baseVolume * (this.ducked ? 0.65 : 1.0);
  }

  private animateVolumeTo(target: number, durationMs: number): void {
    if (this.volumeRaf) cancelAnimationFrame(this.volumeRaf);
    const startVal = this.effectiveVolume;
    const startTime = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / Math.max(1, durationMs));
      const eased = 1 - Math.pow(1 - t, 2);
      this.effectiveVolume = startVal + (target - startVal) * eased;
      this.applyVolumeImmediate();
      if (t < 1) {
        this.volumeRaf = requestAnimationFrame(step);
      } else {
        this.volumeRaf = 0;
      }
    };
    this.volumeRaf = requestAnimationFrame(step);
  }

  private applyVolumeImmediate(): void {
    if (!this.ytPlayer || !this.ready) return;
    try {
      const pct = Math.round(Math.max(0, Math.min(1, this.effectiveVolume)) * 100);
      this.ytPlayer.setVolume(pct);
      if (pct > 0) this.ytPlayer.unMute();
    } catch {
      // Player not fully ready
    }
  }

  play(): void {
    this.playing = true;
    this.status = '';
    const active = this.getCurrentTrack();
    if (!active) {
      this.playing = false;
      this.emit();
      return;
    }
    if (this.ytPlayer && this.ready) {
      try {
        this.applyVolumeImmediate();
        this.ytPlayer.playVideo();
      } catch {
        this.dispatchTrack(active, true);
      }
    } else {
      void this.initPlayer();
    }
    this.emit();
  }

  pause(): void {
    this.playing = false;
    if (this.ytPlayer && this.ready) {
      try {
        this.ytPlayer.pauseVideo();
      } catch {
        // Ignore
      }
    }
    this.emit();
  }

  togglePlay(): boolean {
    if (this.playing) this.pause();
    else this.play();
    return this.playing;
  }

  playTrackById(id: string): void {
    const track = this.tracks.find((t) => t.id === id);
    if (!track) return;
    this.currentTrackId = track.id;
    this.playing = true;
    this.consecutiveErrors = 0;
    this.status = '';
    for (const fn of this.trackSelectListeners) fn(track.id);
    if (this.ytPlayer && this.ready) {
      this.dispatchTrack(track, true);
    } else {
      void this.initPlayer();
    }
    this.emit();
  }

  next(): void {
    if (this.tracks.length === 0) return;
    const active = this.getCurrentTrack();
    if (active?.listId && this.tracks.length === 1 && this.ytPlayer && this.ready) {
      this.ytPlayer.nextVideo();
      this.emit();
      return;
    }
    const idx = this.tracks.findIndex((t) => t.id === this.currentTrackId);
    const nextTrack = this.tracks[(idx + 1) % this.tracks.length];
    this.currentTrackId = nextTrack.id;
    this.consecutiveErrors = 0;
    this.status = '';
    for (const fn of this.trackSelectListeners) fn(nextTrack.id);
    if (this.ytPlayer && this.ready) {
      this.dispatchTrack(nextTrack, this.playing);
    }
    this.emit();
  }

  prev(): void {
    if (this.tracks.length === 0) return;
    const active = this.getCurrentTrack();
    if (active?.listId && this.tracks.length === 1 && this.ytPlayer && this.ready) {
      this.ytPlayer.previousVideo();
      this.emit();
      return;
    }
    const idx = this.tracks.findIndex((t) => t.id === this.currentTrackId);
    const prevIdx = (idx - 1 + this.tracks.length) % this.tracks.length;
    const prevTrack = this.tracks[prevIdx];
    this.currentTrackId = prevTrack.id;
    this.consecutiveErrors = 0;
    this.status = '';
    for (const fn of this.trackSelectListeners) fn(prevTrack.id);
    if (this.ytPlayer && this.ready) {
      this.dispatchTrack(prevTrack, this.playing);
    }
    this.emit();
  }

  private getCurrentTrack(): MusicTrack | null {
    return this.tracks.find((t) => t.id === this.currentTrackId) ?? this.tracks[0] ?? null;
  }

  private ensureYouTubeApi(): Promise<boolean> {
    if (window.YT && typeof window.YT.Player === 'function') {
      return Promise.resolve(true);
    }
    if (this.apiPromise) return this.apiPromise;

    this.apiPromise = new Promise<boolean>((resolve) => {
      let done = false;
      const finish = (ok: boolean) => {
        if (done) return;
        done = true;
        window.clearTimeout(timer);
        if (!ok) this.apiPromise = null;
        resolve(ok);
      };

      const timer = window.setTimeout(() => finish(false), 7500);
      const prevCb = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof prevCb === 'function') prevCb();
        finish(Boolean(window.YT && typeof window.YT.Player === 'function'));
      };

      if (!document.querySelector('script[data-yt-iframe-api="1"]')) {
        const script = document.createElement('script');
        script.src = 'https://www.youtube.com/iframe_api';
        script.async = true;
        script.dataset.ytIframeApi = '1';
        script.onerror = () => finish(false);
        document.head.appendChild(script);
      }
    });

    return this.apiPromise;
  }

  private async initPlayer(): Promise<void> {
    if (!this.stageEl || this.ytPlayer) return;
    const ok = await this.ensureYouTubeApi();
    if (!ok || !window.YT || !this.stageEl || this.ytPlayer) {
      if (!ok) {
        this.status = 'YouTube unavailable offline';
        this.emit();
      }
      return;
    }

    const mountChild = document.createElement('div');
    mountChild.className = 'yt-player-frame';
    this.stageEl.innerHTML = '';
    this.stageEl.appendChild(mountChild);

    const active = this.getCurrentTrack();
    const initialVideoId = active?.videoId || parseYouTubeInput(active?.url ?? '')?.videoId;

    this.ytPlayer = new window.YT.Player(mountChild, {
      width: '320',
      height: '180',
      videoId: active?.listId ? undefined : initialVideoId,
      playerVars: {
        autoplay: this.playing ? 1 : 0,
        controls: 1,
        modestbranding: 1,
        rel: 0,
        playsinline: 1,
        origin: window.location.origin,
      },
      events: {
        onReady: () => {
          this.ready = true;
          this.effectiveVolume = this.getTargetVolume();
          this.applyVolumeImmediate();
          const current = this.getCurrentTrack();
          if (current) {
            this.dispatchTrack(current, this.playing);
          }
          this.emit();
        },
        onStateChange: (ev) => {
          // 1 = PLAYING, 2 = PAUSED, 0 = ENDED
          if (ev.data === 1) {
            this.playing = true;
            this.consecutiveErrors = 0;
            this.status = '';
            const current = this.getCurrentTrack();
            const info = this.ytPlayer?.getVideoData?.();
            if (current && info?.title && /^YouTube (Track|Playlist)/i.test(current.title)) {
              current.title = info.title;
              if (info.author) current.artist = info.author;
              for (const fn of this.metadataListeners) fn(current.id, current.title, current.artist);
            }
            this.emit();
          } else if (ev.data === 2) {
            // Only flip to paused if user paused directly in the iframe
            if (this.playing) {
              this.playing = false;
              this.emit();
            }
          } else if (ev.data === 0) {
            this.next();
          }
        },
        onError: () => {
          this.handleError();
        },
      },
    });
  }

  private dispatchTrack(track: MusicTrack, autoplay: boolean): void {
    if (!this.ytPlayer || !this.ready) return;
    const parsed = parseYouTubeInput(track.url || track.videoId || track.listId || '');
    const videoId = track.videoId || parsed?.videoId;
    const listId = track.listId || parsed?.listId;

    this.applyVolumeImmediate();
    try {
      if (listId && !videoId) {
        if (autoplay) this.ytPlayer.loadPlaylist({ list: listId, listType: 'playlist', index: 0 });
        else this.ytPlayer.cuePlaylist({ list: listId, listType: 'playlist', index: 0 });
      } else if (videoId) {
        if (autoplay) this.ytPlayer.loadVideoById(videoId);
        else this.ytPlayer.cueVideoById(videoId);
      }
    } catch {
      this.status = 'Could not load track';
      this.emit();
    }
  }

  private handleError(): void {
    if (this.tracks.length === 0) return;
    this.consecutiveErrors++;
    if (this.tracks.length > 1 && this.consecutiveErrors < Math.min(5, this.tracks.length)) {
      this.status = 'Skipping unavailable track…';
      this.next();
      return;
    }
    this.consecutiveErrors = 0;
    this.playing = false;
    this.status = 'Track cannot be embedded';
    this.emit();
  }
}
