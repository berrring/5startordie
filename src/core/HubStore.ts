import defaultMusic from '../data/music.json';
import defaultMovies from '../data/movies.json';
import defaultJapan from '../data/japan.json';
import defaultStudy from '../data/study.json';

export type MovieStatus = 'Watched' | 'Watchlist';
export type JapanTag = 'Book' | 'Anime' | 'Culture' | 'Place';
export type StudyStatus = 'Learning' | 'Up Next' | 'Done';
export type WeatherPreset = 'heavy_rain' | 'drizzle' | 'wet_asphalt';
export type CarModelId =
  | 'yellow_cab'
  | 'porsche_911'
  | 'ferrari_458'
  | 'xiaomi_su7'
  | 'amg_g63';

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  url: string;
  videoId?: string;
  listId?: string;
  note: string;
}

export interface MovieEntry {
  id: string;
  title: string;
  year: number;
  status: MovieStatus;
  rating: number | null;
  genre: string;
  review: string;
  quote: string;
  posterUrl: string;
}

export interface JapanEntry {
  id: string;
  title: string;
  subtitle: string;
  tag: JapanTag;
  note: string;
  link: string;
}

export interface StudyLink {
  label: string;
  url: string;
}

export interface StudyEntry {
  id: string;
  title: string;
  status: StudyStatus;
  notes: string;
  links: StudyLink[];
}

export interface HubData {
  music: MusicTrack[];
  movies: MovieEntry[];
  japan: JapanEntry[];
  study: StudyEntry[];
}

export interface HubPreferences {
  musicVolume: number;
  rainVolume: number;
  sfxVolume: number;
  videoCollapsed: boolean;
  lastTrackId: string;
  carId: CarModelId;
  headlightsOn: boolean;
  weather: WeatherPreset;
}

export interface HubBackupPayload {
  version: 1;
  exportedAt: string;
  data: HubData;
  prefs: HubPreferences;
}

const DATA_KEY = 'nightblock_hub_data_v1';
const PREFS_KEY = 'nightblock_hub_prefs_v1';

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function makeDefaultData(): HubData {
  return {
    music: clone(defaultMusic) as MusicTrack[],
    movies: clone(defaultMovies) as MovieEntry[],
    japan: clone(defaultJapan) as JapanEntry[],
    study: clone(defaultStudy) as StudyEntry[],
  };
}

function makeDefaultPrefs(): HubPreferences {
  const firstTrack = (defaultMusic as MusicTrack[])[0];
  return {
    musicVolume: 0.7,
    rainVolume: 0.55,
    sfxVolume: 0.22,
    videoCollapsed: true,
    lastTrackId: firstTrack ? firstTrack.id : '',
    carId: 'yellow_cab',
    headlightsOn: true,
    weather: 'heavy_rain',
  };
}

function uid(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function clamp01(n: number): number {
  if (!Number.isFinite(n)) return 0.5;
  return Math.max(0, Math.min(1, n));
}

function validCarId(id: unknown): id is CarModelId {
  return (
    id === 'yellow_cab' ||
    id === 'porsche_911' ||
    id === 'ferrari_458' ||
    id === 'xiaomi_su7' ||
    id === 'amg_g63'
  );
}

function validWeather(w: unknown): w is WeatherPreset {
  return w === 'heavy_rain' || w === 'drizzle' || w === 'wet_asphalt';
}

export class HubStore {
  private data: HubData;
  private prefs: HubPreferences;
  private listeners = new Set<() => void>();

  constructor() {
    this.data = this.loadData();
    this.prefs = this.loadPrefs();
  }

  private loadData(): HubData {
    const defaults = makeDefaultData();
    try {
      const raw = localStorage.getItem(DATA_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw) as Partial<HubData>;
      return {
        music: Array.isArray(parsed.music) ? parsed.music : defaults.music,
        movies: Array.isArray(parsed.movies) ? parsed.movies : defaults.movies,
        japan: Array.isArray(parsed.japan) ? parsed.japan : defaults.japan,
        study: Array.isArray(parsed.study) ? parsed.study : defaults.study,
      };
    } catch {
      return defaults;
    }
  }

  private loadPrefs(): HubPreferences {
    const defaults = makeDefaultPrefs();
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw) as Partial<HubPreferences>;
      return {
        musicVolume:
          typeof parsed.musicVolume === 'number' ? clamp01(parsed.musicVolume) : defaults.musicVolume,
        rainVolume:
          typeof parsed.rainVolume === 'number' ? clamp01(parsed.rainVolume) : defaults.rainVolume,
        sfxVolume:
          typeof parsed.sfxVolume === 'number' ? clamp01(parsed.sfxVolume) : defaults.sfxVolume,
        videoCollapsed:
          typeof parsed.videoCollapsed === 'boolean' ? parsed.videoCollapsed : defaults.videoCollapsed,
        lastTrackId:
          typeof parsed.lastTrackId === 'string' ? parsed.lastTrackId : defaults.lastTrackId,
        carId: validCarId(parsed.carId) ? parsed.carId : defaults.carId,
        headlightsOn:
          typeof parsed.headlightsOn === 'boolean' ? parsed.headlightsOn : defaults.headlightsOn,
        weather: validWeather(parsed.weather) ? parsed.weather : defaults.weather,
      };
    } catch {
      return defaults;
    }
  }

  private saveData(): void {
    try {
      localStorage.setItem(DATA_KEY, JSON.stringify(this.data));
    } catch {
      // Storage quota or restricted context
    }
  }

  private savePrefs(): void {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(this.prefs));
    } catch {
      // Storage quota or restricted context
    }
  }

  private emit(): void {
    for (const fn of this.listeners) fn();
  }

  onChange(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  getData(): HubData {
    return this.data;
  }

  getPrefs(): HubPreferences {
    return this.prefs;
  }

  updatePrefs(partial: Partial<HubPreferences>): void {
    const next: HubPreferences = { ...this.prefs };
    if (typeof partial.musicVolume === 'number') next.musicVolume = clamp01(partial.musicVolume);
    if (typeof partial.rainVolume === 'number') next.rainVolume = clamp01(partial.rainVolume);
    if (typeof partial.sfxVolume === 'number') next.sfxVolume = clamp01(partial.sfxVolume);
    if (typeof partial.videoCollapsed === 'boolean') next.videoCollapsed = partial.videoCollapsed;
    if (typeof partial.lastTrackId === 'string') next.lastTrackId = partial.lastTrackId;
    if (partial.carId && validCarId(partial.carId)) next.carId = partial.carId;
    if (typeof partial.headlightsOn === 'boolean') next.headlightsOn = partial.headlightsOn;
    if (partial.weather && validWeather(partial.weather)) next.weather = partial.weather;
    this.prefs = next;
    this.savePrefs();
    this.emit();
  }

  // ---- Movies CRUD ----
  addMovie(entry: Omit<MovieEntry, 'id'>): MovieEntry {
    const created: MovieEntry = { ...entry, id: uid('mov') };
    this.data.movies = [created, ...this.data.movies];
    this.saveData();
    this.emit();
    return created;
  }

  updateMovie(id: string, partial: Partial<Omit<MovieEntry, 'id'>>): void {
    this.data.movies = this.data.movies.map((m) => (m.id === id ? { ...m, ...partial } : m));
    this.saveData();
    this.emit();
  }

  deleteMovie(id: string): void {
    this.data.movies = this.data.movies.filter((m) => m.id !== id);
    this.saveData();
    this.emit();
  }

  // ---- Music CRUD ----
  addMusicTrack(entry: Omit<MusicTrack, 'id'>): MusicTrack {
    const created: MusicTrack = { ...entry, id: uid('yt') };
    this.data.music = [created, ...this.data.music];
    this.saveData();
    this.emit();
    return created;
  }

  updateMusicTrack(id: string, partial: Partial<Omit<MusicTrack, 'id'>>): void {
    this.data.music = this.data.music.map((t) => (t.id === id ? { ...t, ...partial } : t));
    this.saveData();
    this.emit();
  }

  deleteMusicTrack(id: string): void {
    this.data.music = this.data.music.filter((t) => t.id !== id);
    this.saveData();
    this.emit();
  }

  // ---- Japan CRUD ----
  addJapanEntry(entry: Omit<JapanEntry, 'id'>): JapanEntry {
    const created: JapanEntry = { ...entry, id: uid('jp') };
    this.data.japan = [created, ...this.data.japan];
    this.saveData();
    this.emit();
    return created;
  }

  updateJapanEntry(id: string, partial: Partial<Omit<JapanEntry, 'id'>>): void {
    this.data.japan = this.data.japan.map((j) => (j.id === id ? { ...j, ...partial } : j));
    this.saveData();
    this.emit();
  }

  deleteJapanEntry(id: string): void {
    this.data.japan = this.data.japan.filter((j) => j.id !== id);
    this.saveData();
    this.emit();
  }

  // ---- Study CRUD ----
  addStudyEntry(entry: Omit<StudyEntry, 'id'>): StudyEntry {
    const created: StudyEntry = { ...entry, id: uid('st') };
    this.data.study = [created, ...this.data.study];
    this.saveData();
    this.emit();
    return created;
  }

  updateStudyEntry(id: string, partial: Partial<Omit<StudyEntry, 'id'>>): void {
    this.data.study = this.data.study.map((s) => (s.id === id ? { ...s, ...partial } : s));
    this.saveData();
    this.emit();
  }

  deleteStudyEntry(id: string): void {
    this.data.study = this.data.study.filter((s) => s.id !== id);
    this.saveData();
    this.emit();
  }

  // ---- Backup / Import / Reset ----
  exportBackupJson(): string {
    const payload: HubBackupPayload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      data: clone(this.data),
      prefs: clone(this.prefs),
    };
    return JSON.stringify(payload, null, 2);
  }

  importBackupJson(raw: string): { ok: boolean; error?: string } {
    try {
      const parsed = JSON.parse(raw) as Partial<HubBackupPayload & HubData>;
      const incomingData = parsed.data ?? parsed;
      const hasAnyCollection =
        Array.isArray(incomingData.music) ||
        Array.isArray(incomingData.movies) ||
        Array.isArray(incomingData.japan) ||
        Array.isArray(incomingData.study);

      if (!hasAnyCollection) {
        return { ok: false, error: 'JSON file does not contain hub collections.' };
      }

      const defaults = makeDefaultData();
      this.data = {
        music: Array.isArray(incomingData.music) ? incomingData.music : defaults.music,
        movies: Array.isArray(incomingData.movies) ? incomingData.movies : defaults.movies,
        japan: Array.isArray(incomingData.japan) ? incomingData.japan : defaults.japan,
        study: Array.isArray(incomingData.study) ? incomingData.study : defaults.study,
      };
      this.saveData();

      if (parsed.prefs && typeof parsed.prefs === 'object') {
        this.updatePrefs(parsed.prefs);
      } else {
        this.emit();
      }
      return { ok: true };
    } catch {
      return { ok: false, error: 'Could not parse JSON file.' };
    }
  }

  resetToDefaults(): void {
    this.data = makeDefaultData();
    this.prefs = makeDefaultPrefs();
    this.saveData();
    this.savePrefs();
    this.emit();
  }
}
