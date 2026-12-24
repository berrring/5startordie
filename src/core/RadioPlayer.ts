export type RadioMode = 'fm' | 'local' | 'yt';
export type RadioLoopMode = 'playlist' | 'track';

export interface RadioState {
  mode: RadioMode;
  playing: boolean;
  muted: boolean;
  volume: number;
  shuffle: boolean;
  loopMode: RadioLoopMode;
  bassBoost: boolean;
  title: string;
  subtitle: string;
  isCustomTrack: boolean;
  ytActive: boolean;
  localCount: number;
  ytCount: number;
  customCount: number;
  trackIndex: number;
  totalTracks: number;
  statusMessage: string;
  tracks: Array<{ index: number; title: string; subtitle: string }>;
}

interface SynthStation {
  kind: 'synth';
  title: string;
  subtitle: string;
  bpm: number;
  bassNotes: number[];
  leadNotes: number[];
  style: 'phonk' | 'house' | 'lounge';
}

interface AudioTrackItem {
  kind: 'audio';
  title: string;
  subtitle: string;
  url: string;
}

interface YouTubeTrackItem {
  kind: 'youtube';
  title: string;
  subtitle: string;
  videoId?: string;
  listId?: string;
}

interface PlaylistJsonItem {
  title: string;
  artist?: string;
  file?: string;
  youtubeId?: string;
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
  mute: () => void;
  unMute: () => void;
  getVideoData?: () => { title?: string; author?: string };
  destroy?: () => void;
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
  PlayerState?: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
  };
}

declare global {
  interface Window {
    YT?: YTApiNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const BUILT_IN_STATIONS: SynthStation[] = [
  {
    kind: 'synth',
    title: '94.5 NIGHT PHONK FM',
    subtitle: 'Built-in Drift Synth · 128 BPM',
    bpm: 128,
    bassNotes: [41.2, 41.2, 49.0, 41.2, 36.7, 36.7, 43.65, 38.89],
    leadNotes: [329.63, 392.0, 329.63, 493.88, 293.66, 329.63, 392.0, 261.63],
    style: 'phonk',
  },
  {
    kind: 'synth',
    title: '101.8 MIDNIGHT HOUSE FM',
    subtitle: 'Built-in Deep Club Groove · 122 BPM',
    bpm: 122,
    bassNotes: [55.0, 55.0, 65.41, 73.42, 49.0, 49.0, 65.41, 58.27],
    leadNotes: [220.0, 261.63, 329.63, 392.0, 246.94, 293.66, 329.63, 392.0],
    style: 'house',
  },
  {
    kind: 'synth',
    title: '88.2 NOIR LOUNGE FM',
    subtitle: 'Built-in Rainy Midnight R&B · 94 BPM',
    bpm: 94,
    bassNotes: [43.65, 43.65, 49.0, 55.0, 38.89, 38.89, 43.65, 49.0],
    leadNotes: [261.63, 311.13, 392.0, 466.16, 233.08, 293.66, 349.23, 415.3],
    style: 'lounge',
  },
];

export function parseYouTubeInput(raw: string): { videoId?: string; listId?: string } | null {
  const text = raw.trim();
  if (!text) return null;

  // Raw 11-char video ID
  if (/^[A-Za-z0-9_-]{11}$/.test(text)) {
    return { videoId: text };
  }
  // Raw playlist ID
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

export class RadioPlayer {
  private readonly fmEntries: SynthStation[] = [...BUILT_IN_STATIONS];
  private readonly localEntries: AudioTrackItem[] = [];
  private readonly ytEntries: YouTubeTrackItem[] = [];

  private mode: RadioMode = 'fm';
  private fmIndex = 0;
  private localIndex = 0;
  private ytIndex = 0;

  private playing = false;
  private muted = false;
  private volume = 0.95;
  private masterVolume = 0.88;
  private shuffle = false;
  private loopMode: RadioLoopMode = 'playlist';
  private bassBoost = false;
  private initialized = false;
  private statusMessage = '';

  // HTML5 Audio element for local MP3/WAV/OGG/M4A files
  private readonly audioEl: HTMLAudioElement;

  // Web Audio synth engine for built-in stations
  private ctx: AudioContext | null = null;
  private busGain: GainNode | null = null;
  private bassEQ: BiquadFilterNode | null = null;
  private stepTimer: number | null = null;
  private step = 0;

  // Official YouTube IFrame API state (lazy-loaded only when needed)
  private ytContainer: HTMLElement | null = null;
  private ytPlayer: YTPlayerInstance | null = null;
  private ytReady = false;
  private ytApiPromise: Promise<boolean> | null = null;
  private ytConsecutiveErrors = 0;

  private readonly listeners = new Set<(state: RadioState) => void>();
  private readonly noticeListeners = new Set<(text: string, tone: 'info' | 'gold' | 'warn') => void>();

  constructor() {
    this.audioEl = new Audio();
    this.audioEl.preload = 'auto';
    this.audioEl.volume = this.volume;
    this.audioEl.addEventListener('ended', () => {
      if (!this.playing || this.mode !== 'local') return;
      if (this.loopMode === 'track') {
        this.audioEl.currentTime = 0;
        void this.audioEl.play().catch(() => {});
      } else {
        this.next();
      }
    });
    this.audioEl.addEventListener('error', () => {
      if (this.mode === 'local' && this.localEntries.length > 0) {
        this.emitNotice('Local audio failed — switching to FM', 'warn');
        this.setMode('fm');
      }
    });
  }

  onChange(listener: (state: RadioState) => void): () => void {
    this.listeners.add(listener);
    listener(this.getState());
    return () => this.listeners.delete(listener);
  }

  onNotice(listener: (text: string, tone: 'info' | 'gold' | 'warn') => void): () => void {
    this.noticeListeners.add(listener);
    return () => this.noticeListeners.delete(listener);
  }

  private emitNotice(text: string, tone: 'info' | 'gold' | 'warn' = 'info'): void {
    this.statusMessage = text;
    for (const l of this.noticeListeners) l(text, tone);
  }

  private emit(): void {
    const snap = this.getState();
    for (const l of this.listeners) l(snap);
  }

  mountYouTubeContainer(el: HTMLElement): void {
    this.ytContainer = el;
  }

  async init(): Promise<void> {
    if (this.initialized) return;
    this.initialized = true;
    try {
      const res = await fetch(`${import.meta.env.BASE_URL}music/playlist.json`);
      if (!res.ok) return;
      const list = (await res.json()) as PlaylistJsonItem[];
      if (!Array.isArray(list)) return;

      let addedLocal = 0;
      let addedYt = 0;
      for (const item of list) {
        const file = item.file?.trim();
        if (file) {
          const url = `${import.meta.env.BASE_URL}music/${encodeURIComponent(file).replace(/%2F/g, '/')}`;
          try {
            const check = await fetch(url, { method: 'HEAD' });
            if (check.ok) {
              this.localEntries.push({
                kind: 'audio',
                title: item.title || file,
                subtitle: item.artist ? `${item.artist} · Local Track` : 'Local Playlist',
                url,
              });
              addedLocal++;
            }
          } catch {
            // Silently ignore missing local tracks
          }
        }

        const rawYt = item.youtubeId?.trim();
        if (rawYt) {
          const parsed = parseYouTubeInput(rawYt);
          if (parsed) {
            this.ytEntries.push({
              kind: 'youtube',
              title: item.title || 'YouTube Track',
              subtitle: item.artist ? `${item.artist} · YouTube` : 'YouTube Stream',
              videoId: parsed.videoId,
              listId: parsed.listId,
            });
            addedYt++;
          }
        }
      }
      if (addedLocal > 0 || addedYt > 0) {
        if (addedYt > 0 && this.mode === 'yt' && this.playing) {
          this.startCurrentEntry();
        }
        this.emit();
      }
    } catch {
      // Optional playlist.json unavailable — built-in FM stations remain ready
    }
  }

  addLocalFiles(files: FileList | File[]): number {
    const audioFiles = Array.from(files).filter((f) => {
      if (f.type.startsWith('audio/')) return true;
      return /\.(mp3|wav|ogg|m4a|flac|aac|webm)$/i.test(f.name);
    });
    if (audioFiles.length === 0) return 0;

    const firstNewIdx = this.localEntries.length;
    for (const file of audioFiles) {
      const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[_]+/g, ' ');
      this.localEntries.push({
        kind: 'audio',
        title: cleanName,
        subtitle: 'Custom Local Track',
        url: URL.createObjectURL(file),
      });
    }

    this.localIndex = firstNewIdx;
    this.mode = 'local';
    this.playing = true;
    this.statusMessage = '';
    this.startCurrentEntry();
    this.emit();
    return audioFiles.length;
  }

  loadYouTubeUrl(raw: string): { ok: true; label: string } | { ok: false; error: string } {
    const parsed = parseYouTubeInput(raw);
    if (!parsed) {
      this.emitNotice('Invalid YouTube URL or ID', 'warn');
      return { ok: false, error: 'Invalid YouTube URL or ID' };
    }

    const label = parsed.listId && !parsed.videoId
      ? 'YouTube Playlist'
      : `YouTube Track (${parsed.videoId ?? parsed.listId})`;

    const entry: YouTubeTrackItem = {
      kind: 'youtube',
      title: label,
      subtitle: parsed.listId ? 'Streaming Playlist · YouTube' : 'Streaming Audio · YouTube',
      videoId: parsed.videoId,
      listId: parsed.listId,
    };

    this.ytEntries.push(entry);
    this.ytIndex = this.ytEntries.length - 1;
    this.ytConsecutiveErrors = 0;
    this.mode = 'yt';
    this.playing = true;
    this.statusMessage = 'Connecting to YouTube...';
    this.emit();
    void this.startYouTubeEntry(entry, true);
    return { ok: true, label };
  }

  setMode(mode: RadioMode): void {
    if (this.mode === mode) return;
    this.stopSynth();
    this.audioEl.pause();
    this.pauseYouTube();

    this.mode = mode;
    this.statusMessage = '';
    this.ytConsecutiveErrors = 0;

    if (mode === 'local' && this.localEntries.length === 0) {
      this.emit();
      return;
    }
    if (mode === 'yt' && this.ytEntries.length === 0) {
      this.emit();
      return;
    }

    if (mode === 'yt' && this.ytEntries.length > 0) {
      this.playing = true;
      this.startCurrentEntry();
      this.emit();
      return;
    }

    if (this.playing) {
      this.startCurrentEntry();
    }
    this.emit();
  }

  private ensureAudioContext(): void {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -12;
      comp.knee.value = 14;
      comp.ratio.value = 4.5;
      this.bassEQ = this.ctx.createBiquadFilter();
      this.bassEQ.type = 'lowshelf';
      this.bassEQ.frequency.value = 110;
      this.bassEQ.gain.value = this.bassBoost ? 7.5 : 0;
      this.busGain = this.ctx.createGain();
      this.busGain.gain.value = this.muted ? 0 : this.getSynthGain();
      this.busGain.connect(this.bassEQ);
      this.bassEQ.connect(comp);
      comp.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  private ensureYouTubeApi(): Promise<boolean> {
    if (window.YT && typeof window.YT.Player === 'function') {
      return Promise.resolve(true);
    }
    if (this.ytApiPromise) return this.ytApiPromise;

    this.ytApiPromise = new Promise<boolean>((resolve) => {
      let settled = false;
      const finish = (ok: boolean) => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        if (!ok) this.ytApiPromise = null;
        resolve(ok);
      };

      const timer = window.setTimeout(() => finish(false), 6000);
      const prevCb = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof prevCb === 'function') prevCb();
        finish(Boolean(window.YT && typeof window.YT.Player === 'function'));
      };

      const existing = document.querySelector('script[data-yt-iframe-api="1"]');
      if (existing) return;

      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.dataset.ytIframeApi = '1';
      script.onerror = () => finish(false);
      document.head.appendChild(script);
    });

    return this.ytApiPromise;
  }

  private async startYouTubeEntry(entry: YouTubeTrackItem, autoplay: boolean): Promise<void> {
    if (!this.ytContainer) return;

    const apiOk = await this.ensureYouTubeApi();
    if (!apiOk || !window.YT) {
      if (this.mode === 'yt') {
        this.emitNotice('YouTube unavailable offline — falling back to FM', 'warn');
        this.mode = 'fm';
        this.playing = true;
        this.startCurrentEntry();
        this.emit();
      }
      return;
    }

    if (this.mode !== 'yt') return;

    if (!this.ytPlayer) {
      const mountChild = document.createElement('div');
      this.ytContainer.innerHTML = '';
      this.ytContainer.appendChild(mountChild);

      this.ytReady = false;
      this.ytPlayer = new window.YT.Player(mountChild, {
        width: '100%',
        height: '118',
        videoId: entry.listId ? undefined : entry.videoId,
        playerVars: {
          autoplay: autoplay ? 1 : 0,
          controls: 1,
          modestbranding: 1,
          rel: 0,
          playsinline: 1,
          origin: window.location.origin,
        },
        events: {
          onReady: () => {
            this.ytReady = true;
            this.applyYouTubeVolume();
            if (this.mode !== 'yt') {
              this.pauseYouTube();
              return;
            }
            const active = this.ytEntries[this.ytIndex];
            if (active) {
              this.dispatchYouTubeLoad(active, this.playing);
            }
          },
          onStateChange: (ev) => {
            // 0 = ENDED, 1 = PLAYING
            if (ev.data === 1) {
              this.ytConsecutiveErrors = 0;
              this.statusMessage = '';
              const data = this.ytPlayer?.getVideoData?.();
              const active = this.ytEntries[this.ytIndex];
              if (active && data?.title && active.title.startsWith('YouTube ')) {
                active.title = data.title;
                if (data.author) active.subtitle = `${data.author} · YouTube`;
              }
              this.emit();
            } else if (ev.data === 0 && this.playing && this.mode === 'yt') {
              if (this.loopMode === 'track') {
                const active = this.ytEntries[this.ytIndex];
                if (active) this.dispatchYouTubeLoad(active, true);
              } else {
                this.next();
              }
            }
          },
          onError: () => {
            this.handleYouTubeError();
          },
        },
      });
      return;
    }

    if (this.ytReady) {
      this.dispatchYouTubeLoad(entry, autoplay);
    }
  }

  private dispatchYouTubeLoad(entry: YouTubeTrackItem, autoplay: boolean): void {
    if (!this.ytPlayer || !this.ytReady) return;
    this.applyYouTubeVolume();
    if (entry.listId) {
      if (autoplay) {
        this.ytPlayer.loadPlaylist({ list: entry.listId, listType: 'playlist', index: 0 });
      } else {
        this.ytPlayer.cuePlaylist({ list: entry.listId, listType: 'playlist', index: 0 });
      }
    } else if (entry.videoId) {
      if (autoplay) {
        this.ytPlayer.loadVideoById(entry.videoId);
      } else {
        this.ytPlayer.cueVideoById(entry.videoId);
      }
    }
  }

  private handleYouTubeError(): void {
    if (this.mode !== 'yt') return;
    this.ytConsecutiveErrors++;
    if (this.ytEntries.length > 1 && this.ytConsecutiveErrors < this.ytEntries.length) {
      this.ytIndex = (this.ytIndex + 1) % this.ytEntries.length;
      const next = this.ytEntries[this.ytIndex];
      this.statusMessage = 'Track blocked — skipping...';
      this.emit();
      void this.startYouTubeEntry(next, this.playing);
      return;
    }

    this.ytConsecutiveErrors = 0;
    this.pauseYouTube();
    this.emitNotice('YouTube embed failed — falling back to FM', 'warn');
    this.mode = 'fm';
    this.playing = true;
    this.startCurrentEntry();
    this.emit();
  }

  private getSynthGain(): number {
    return Math.min(1.0, this.masterVolume * this.volume * 0.88);
  }

  private getLocalVolume(): number {
    return Math.min(1.0, this.masterVolume * this.volume);
  }

  private getYouTubeVolume(): number {
    // Allow YouTube music to hit full 100 loudness cleanly to match engine audio
    return Math.round(Math.min(1.0, this.masterVolume * this.volume * 1.18) * 100);
  }

  setMasterVolume(vol: number): void {
    this.masterVolume = Math.max(0, Math.min(1, vol));
    this.applyAllVolumes();
  }

  private applyAllVolumes(): void {
    this.audioEl.muted = this.muted;
    this.audioEl.volume = this.muted ? 0 : this.getLocalVolume();
    if (this.busGain && this.ctx) {
      this.busGain.gain.setTargetAtTime(
        this.muted ? 0 : this.getSynthGain(),
        this.ctx.currentTime,
        0.04
      );
    }
    this.applyYouTubeVolume();
  }

  private applyYouTubeVolume(): void {
    if (!this.ytPlayer || !this.ytReady) return;
    this.ytPlayer.setVolume(this.getYouTubeVolume());
    if (this.muted) this.ytPlayer.mute();
    else this.ytPlayer.unMute();
  }

  private pauseYouTube(): void {
    if (this.ytPlayer && this.ytReady) {
      try {
        this.ytPlayer.pauseVideo();
      } catch {
        // Ignore player teardown state errors
      }
    }
  }

  play(): void {
    this.playing = true;
    this.startCurrentEntry();
    this.emit();
  }

  pause(): void {
    this.playing = false;
    this.stopSynth();
    this.audioEl.pause();
    this.pauseYouTube();
    this.emit();
  }

  togglePlay(): boolean {
    if (this.playing) this.pause();
    else this.play();
    return this.playing;
  }

  setShuffle(on: boolean): void {
    this.shuffle = on;
    this.emit();
  }

  setLoopMode(mode: RadioLoopMode): void {
    this.loopMode = mode;
    this.emit();
  }

  setBassBoost(on: boolean): void {
    this.bassBoost = on;
    if (this.bassEQ && this.ctx) {
      this.bassEQ.gain.setTargetAtTime(on ? 7.5 : 0, this.ctx.currentTime, 0.05);
    }
    this.emit();
  }

  selectTrack(index: number): void {
    if (this.mode === 'fm') {
      this.fmIndex = Math.max(0, Math.min(this.fmEntries.length - 1, index));
    } else if (this.mode === 'local' && this.localEntries.length > 0) {
      this.localIndex = Math.max(0, Math.min(this.localEntries.length - 1, index));
    } else if (this.mode === 'yt' && this.ytEntries.length > 0) {
      this.ytIndex = Math.max(0, Math.min(this.ytEntries.length - 1, index));
    }
    if (this.playing) this.startCurrentEntry();
    this.emit();
  }

  next(): void {
    if (this.mode === 'fm') {
      this.fmIndex = this.shuffle
        ? Math.floor(Math.random() * this.fmEntries.length)
        : (this.fmIndex + 1) % this.fmEntries.length;
    } else if (this.mode === 'local') {
      if (this.localEntries.length === 0) return;
      this.localIndex = this.shuffle && this.localEntries.length > 1
        ? (this.localIndex + 1 + Math.floor(Math.random() * (this.localEntries.length - 1))) % this.localEntries.length
        : (this.localIndex + 1) % this.localEntries.length;
    } else {
      if (this.ytEntries.length === 0) return;
      const cur = this.ytEntries[this.ytIndex];
      if (cur?.listId && this.ytPlayer && this.ytReady && this.ytEntries.length === 1) {
        this.ytPlayer.nextVideo();
        this.emit();
        return;
      }
      this.ytIndex = this.shuffle && this.ytEntries.length > 1
        ? (this.ytIndex + 1 + Math.floor(Math.random() * (this.ytEntries.length - 1))) % this.ytEntries.length
        : (this.ytIndex + 1) % this.ytEntries.length;
    }

    if (this.playing) this.startCurrentEntry();
    this.emit();
  }

  prev(): void {
    if (this.mode === 'fm') {
      this.fmIndex = (this.fmIndex - 1 + this.fmEntries.length) % this.fmEntries.length;
    } else if (this.mode === 'local') {
      if (this.localEntries.length === 0) return;
      this.localIndex = (this.localIndex - 1 + this.localEntries.length) % this.localEntries.length;
    } else {
      if (this.ytEntries.length === 0) return;
      const cur = this.ytEntries[this.ytIndex];
      if (cur?.listId && this.ytPlayer && this.ytReady && this.ytEntries.length === 1) {
        this.ytPlayer.previousVideo();
        this.emit();
        return;
      }
      this.ytIndex = (this.ytIndex - 1 + this.ytEntries.length) % this.ytEntries.length;
    }

    if (this.playing) this.startCurrentEntry();
    this.emit();
  }

  setVolume(vol: number): void {
    this.volume = Math.max(0, Math.min(1, vol));
    this.applyAllVolumes();
    this.emit();
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
    this.applyAllVolumes();
    this.emit();
  }

  getState(): RadioState {
    if (this.mode === 'local') {
      const entry = this.localEntries[this.localIndex];
      return {
        mode: 'local',
        playing: this.playing && Boolean(entry),
        muted: this.muted,
        volume: this.volume,
        shuffle: this.shuffle,
        loopMode: this.loopMode,
        bassBoost: this.bassBoost,
        title: entry ? entry.title : 'LOCAL PLAYLIST EMPTY',
        subtitle: entry
          ? entry.subtitle
          : 'No local files yet — click + MP3 or drop files',
        isCustomTrack: Boolean(entry),
        ytActive: false,
        localCount: this.localEntries.length,
        ytCount: this.ytEntries.length,
        customCount: this.localEntries.length + this.ytEntries.length,
        trackIndex: entry ? this.localIndex : 0,
        totalTracks: this.localEntries.length,
        statusMessage: this.statusMessage,
        tracks: this.localEntries.map((t, index) => ({ index, title: t.title, subtitle: t.subtitle })),
      };
    }

    if (this.mode === 'yt') {
      const entry = this.ytEntries[this.ytIndex];
      const posLabel =
        entry && this.ytEntries.length > 1
          ? `${entry.subtitle} (${this.ytIndex + 1}/${this.ytEntries.length})`
          : entry?.subtitle ?? '';
      return {
        mode: 'yt',
        playing: this.playing && Boolean(entry),
        muted: this.muted,
        volume: this.volume,
        shuffle: this.shuffle,
        loopMode: this.loopMode,
        bassBoost: this.bassBoost,
        title: entry ? entry.title : 'YOUTUBE STREAM',
        subtitle: this.statusMessage
          ? this.statusMessage
          : entry
            ? posLabel
            : 'Paste a YouTube video or playlist URL below',
        isCustomTrack: Boolean(entry),
        ytActive: Boolean(entry),
        localCount: this.localEntries.length,
        ytCount: this.ytEntries.length,
        customCount: this.localEntries.length + this.ytEntries.length,
        trackIndex: entry ? this.ytIndex : 0,
        totalTracks: this.ytEntries.length,
        statusMessage: this.statusMessage,
        tracks: this.ytEntries.map((t, index) => ({ index, title: t.title, subtitle: t.subtitle })),
      };
    }

    const fm = this.fmEntries[this.fmIndex] ?? BUILT_IN_STATIONS[0];
    return {
      mode: 'fm',
      playing: this.playing,
      muted: this.muted,
      volume: this.volume,
      shuffle: this.shuffle,
      loopMode: this.loopMode,
      bassBoost: this.bassBoost,
      title: fm.title,
      subtitle: fm.subtitle,
      isCustomTrack: false,
      ytActive: false,
      localCount: this.localEntries.length,
      ytCount: this.ytEntries.length,
      customCount: this.localEntries.length + this.ytEntries.length,
      trackIndex: this.fmIndex,
      totalTracks: this.fmEntries.length,
      statusMessage: this.statusMessage,
      tracks: this.fmEntries.map((t, index) => ({ index, title: t.title, subtitle: t.subtitle })),
    };
  }

  private stopSynth(): void {
    if (this.stepTimer !== null) {
      window.clearInterval(this.stepTimer);
      this.stepTimer = null;
    }
  }

  private startCurrentEntry(): void {
    this.stopSynth();

    if (this.mode === 'local') {
      this.pauseYouTube();
      const entry = this.localEntries[this.localIndex];
      if (!entry) return;
      this.audioEl.src = entry.url;
      this.audioEl.muted = this.muted;
      this.audioEl.volume = this.muted ? 0 : this.getLocalVolume();
      void this.audioEl.play().catch(() => {
        // Autoplay blocked until next user gesture
      });
      return;
    }

    if (this.mode === 'yt') {
      this.audioEl.pause();
      const entry = this.ytEntries[this.ytIndex];
      if (!entry) return;
      if (this.ytPlayer && this.ytReady) {
        this.dispatchYouTubeLoad(entry, true);
      } else {
        void this.startYouTubeEntry(entry, true);
      }
      return;
    }

    // Built-in FM synth mode
    this.audioEl.pause();
    this.pauseYouTube();
    const entry = this.fmEntries[this.fmIndex] ?? BUILT_IN_STATIONS[0];
    this.ensureAudioContext();
    this.step = 0;
    const eighthMs = (60 / entry.bpm / 2) * 1000;
    this.triggerSynthStep(entry);
    this.stepTimer = window.setInterval(() => {
      if (this.playing && this.mode === 'fm') this.triggerSynthStep(entry);
    }, eighthMs);
  }

  private triggerSynthStep(st: SynthStation): void {
    if (!this.ctx || !this.busGain || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const s = this.step % 16;
    const barIdx = Math.floor(s / 2) % st.bassNotes.length;
    this.step++;

    const playKick =
      st.style === 'house'
        ? s % 2 === 0
        : st.style === 'phonk'
          ? s === 0 || s === 6 || s === 10
          : s === 0 || s === 7 || s === 10;
    if (playKick) {
      const k = this.ctx.createOscillator();
      const kg = this.ctx.createGain();
      k.type = 'sine';
      k.frequency.setValueAtTime(st.style === 'phonk' ? 135 : 112, now);
      k.frequency.exponentialRampToValueAtTime(34, now + 0.14);
      kg.gain.setValueAtTime(st.style === 'lounge' ? 0.34 : 0.48, now);
      kg.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      k.connect(kg);
      kg.connect(this.busGain);
      k.start(now);
      k.stop(now + 0.2);
    }

    if (s % 2 === 1 || (st.style === 'phonk' && s % 4 === 2)) {
      const buf = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * 0.035), this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (data.length * 0.3));
      }
      const n = this.ctx.createBufferSource();
      n.buffer = buf;
      const hp = this.ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = st.style === 'house' ? 7500 : 5800;
      const ng = this.ctx.createGain();
      ng.gain.setValueAtTime(st.style === 'lounge' ? 0.05 : 0.09, now);
      n.connect(hp);
      hp.connect(ng);
      ng.connect(this.busGain);
      n.start(now);
    }

    if (s === 4 || s === 12) {
      const buf = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * 0.11), this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (data.length * 0.32));
      }
      const n = this.ctx.createBufferSource();
      n.buffer = buf;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1850;
      const ng = this.ctx.createGain();
      ng.gain.setValueAtTime(st.style === 'lounge' ? 0.1 : 0.16, now);
      n.connect(bp);
      bp.connect(ng);
      ng.connect(this.busGain);
      n.start(now);
    }

    if (s % 2 === 0 || (st.style === 'house' && s % 4 === 3)) {
      const osc = this.ctx.createOscillator();
      const flt = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      osc.type = st.style === 'phonk' ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(st.bassNotes[barIdx], now);
      flt.type = 'lowpass';
      flt.frequency.setValueAtTime(st.style === 'phonk' ? 280 : 380, now);
      g.gain.setValueAtTime(0.28, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
      osc.connect(flt);
      flt.connect(g);
      g.connect(this.busGain);
      osc.start(now);
      osc.stop(now + 0.36);
    }

    const playLead =
      st.style === 'phonk'
        ? s === 0 || s === 3 || s === 6 || s === 10 || s === 14
        : st.style === 'house'
          ? s === 0 || s === 6 || s === 12
          : s === 0 || s === 8;
    if (playLead) {
      const freq = st.leadNotes[barIdx];
      const o = this.ctx.createOscillator();
      const flt = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      o.type = st.style === 'phonk' ? 'square' : st.style === 'house' ? 'sawtooth' : 'sine';
      o.frequency.setValueAtTime(freq, now);
      flt.type = 'lowpass';
      flt.frequency.value = st.style === 'phonk' ? 1450 : st.style === 'house' ? 1800 : 950;
      const dur = st.style === 'lounge' ? 0.85 : 0.24;
      g.gain.setValueAtTime(st.style === 'phonk' ? 0.08 : 0.09, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur);
      o.connect(flt);
      flt.connect(g);
      g.connect(this.busGain);
      o.start(now);
      o.stop(now + dur + 0.02);
    }
  }
}
