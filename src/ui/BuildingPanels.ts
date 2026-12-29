import type {
  CarModelId,
  HubStore,
  JapanEntry,
  JapanTag,
  MovieEntry,
  MovieStatus,
  MusicTrack,
  StudyEntry,
  StudyStatus,
  WeatherPreset,
} from '../core/HubStore';
import type { FocusTimer, FocusTimerSnapshot } from '../core/FocusTimer';
import { parseYouTubeInput, type YouTubePlayer } from '../core/YouTubePlayer';
import { CAR_CATALOG } from '../entities/CarController';
import { LANDMARKS, type LandmarkId } from '../world/Neighborhood';

function esc(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function safeHref(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export interface BuildingPanelsCallbacks {
  onClose: () => void;
  onCarSelect: (id: CarModelId) => void;
  onHeadlightsToggle: (on: boolean) => void;
  onWeatherSelect: (preset: WeatherPreset) => void;
  onUnlockAudio: () => void;
}

export class BuildingPanels {
  private readonly host: HTMLElement;
  private readonly store: HubStore;
  private readonly player: YouTubePlayer;
  private readonly timer: FocusTimer;
  private readonly cb: BuildingPanelsCallbacks;

  private activeId: LandmarkId | null = null;
  private movieFilter: 'All' | MovieStatus = 'All';
  private randomHighlightId: string | null = null;
  private editingMovieId: string | null = null;
  private showMovieForm = false;

  private japanFilter: 'All' | JapanTag = 'All';
  private editingJapanId: string | null = null;
  private showJapanForm = false;

  private studyFilter: 'All' | StudyStatus = 'All';
  private editingStudyId: string | null = null;
  private showStudyForm = false;

  private editingMusicId: string | null = null;
  private musicSearch = '';
  private musicError = '';

  constructor(
    host: HTMLElement,
    store: HubStore,
    player: YouTubePlayer,
    timer: FocusTimer,
    cb: BuildingPanelsCallbacks
  ) {
    this.host = host;
    this.store = store;
    this.player = player;
    this.timer = timer;
    this.cb = cb;

    this.store.onChange(() => {
      if (this.activeId) this.render();
    });
    this.player.onChange(() => {
      if (this.activeId === 'music') this.render();
    });
    this.timer.onChange((snap) => {
      if (this.activeId === 'study') this.updateTimerDigits(snap);
    });
  }

  open(id: LandmarkId): void {
    this.activeId = id;
    this.musicError = '';
    this.render();
  }

  close(): void {
    this.activeId = null;
    this.host.innerHTML = '';
    this.host.classList.remove('open');
  }

  private updateTimerDigits(snap: FocusTimerSnapshot): void {
    const digits = this.host.querySelector('[data-el="timerDigits"]');
    const toggle = this.host.querySelector('[data-el="timerToggle"]');
    if (digits) digits.textContent = snap.formatted;
    if (toggle) toggle.textContent = snap.running ? 'Pause' : 'Start';
    this.host.querySelectorAll<HTMLButtonElement>('[data-timer-preset]').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.timerPreset) === snap.presetMinutes);
    });
  }

  private render(): void {
    if (!this.activeId) {
      this.host.classList.remove('open');
      this.host.innerHTML = '';
      return;
    }

    const lm = LANDMARKS.find((l) => l.id === this.activeId)!;
    this.host.classList.add('open');

    let bodyHtml = '';
    if (this.activeId === 'cinema') bodyHtml = this.buildCinemaHtml();
    else if (this.activeId === 'music') bodyHtml = this.buildMusicHtml();
    else if (this.activeId === 'japan') bodyHtml = this.buildJapanHtml();
    else if (this.activeId === 'study') bodyHtml = this.buildStudyHtml();
    else if (this.activeId === 'garage') bodyHtml = this.buildGarageHtml();

    this.host.innerHTML = `
      <div class="building-panel" style="--accent: ${lm.accentHex}">
        <div class="bp-header">
          <div>
            <div class="bp-title">${esc(lm.name)}</div>
            <div class="bp-subtitle">${esc(lm.subtitle)}</div>
          </div>
          <button type="button" class="bp-close" data-el="bpClose" title="Close (ESC)">Close · ESC</button>
        </div>
        <div class="bp-body">${bodyHtml}</div>
      </div>
    `;

    this.host.querySelector('[data-el="bpClose"]')?.addEventListener('click', () => this.cb.onClose());

    if (this.activeId === 'cinema') this.bindCinema();
    else if (this.activeId === 'music') this.bindMusic();
    else if (this.activeId === 'japan') this.bindJapan();
    else if (this.activeId === 'study') this.bindStudy();
    else if (this.activeId === 'garage') this.bindGarage();
  }

  // ==================== CINEMA ====================
  private buildCinemaHtml(): string {
    const all = this.store.getData().movies;
    const filtered = this.movieFilter === 'All' ? all : all.filter((m) => m.status === this.movieFilter);
    const editing = this.editingMovieId ? all.find((m) => m.id === this.editingMovieId) ?? null : null;

    const formHtml =
      this.showMovieForm || editing
        ? `
      <form class="hub-form" data-el="movieForm">
        <div class="form-row">
          <input name="title" placeholder="Movie title" required value="${esc(editing?.title ?? '')}" />
          <input name="year" type="number" min="1900" max="2100" placeholder="Year" value="${editing?.year ?? new Date().getFullYear()}" />
          <select name="status">
            <option value="Watched" ${(editing?.status ?? 'Watched') === 'Watched' ? 'selected' : ''}>Watched</option>
            <option value="Watchlist" ${editing?.status === 'Watchlist' ? 'selected' : ''}>Watchlist</option>
          </select>
          <input name="rating" type="number" min="1" max="10" placeholder="1–10" value="${editing?.rating ?? ''}" />
        </div>
        <div class="form-row">
          <input name="genre" placeholder="Genre / mood tag" value="${esc(editing?.genre ?? '')}" />
          <input name="posterUrl" placeholder="Optional poster URL (https://...)" value="${esc(editing?.posterUrl ?? '')}" />
        </div>
        <input name="quote" placeholder="Favorite quote (optional)" value="${esc(editing?.quote ?? '')}" />
        <textarea name="review" rows="3" placeholder="Personal review or notes…">${esc(editing?.review ?? '')}</textarea>
        <div class="form-actions">
          <button type="submit" class="btn-amber">${editing ? 'Save Changes' : 'Add Movie'}</button>
          <button type="button" class="btn-ghost" data-el="cancelMovie">Cancel</button>
        </div>
      </form>
    `
        : '';

    const cards = filtered
      .map((m) => {
        const isPicked = m.id === this.randomHighlightId;
        const poster = m.posterUrl.trim()
          ? `<img src="${esc(safeHref(m.posterUrl))}" alt="${esc(m.title)}" class="movie-poster-img" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
             <div class="movie-poster-fallback" style="display:none"><span>${esc(m.title)}</span><small>${m.year}</small></div>`
          : `<div class="movie-poster-fallback"><span>${esc(m.title)}</span><small>${m.year}</small></div>`;

        return `
        <article class="movie-card ${isPicked ? 'highlighted' : ''}" data-movie-card="${esc(m.id)}">
          <div class="movie-poster">${poster}</div>
          <div class="movie-info">
            <div class="movie-top">
              <h3>${esc(m.title)} <span class="muted">(${m.year})</span></h3>
              <div class="movie-badges">
                <span class="pill-tag ${m.status === 'Watched' ? 'warm' : ''}">${esc(m.status)}</span>
                ${m.rating ? `<span class="pill-rating">★ ${m.rating}/10</span>` : ''}
              </div>
            </div>
            ${m.genre ? `<div class="movie-genre">${esc(m.genre)}</div>` : ''}
            ${m.review ? `<p class="card-text">${esc(m.review)}</p>` : ''}
            ${m.quote ? `<blockquote class="movie-quote">“${esc(m.quote)}”</blockquote>` : ''}
            <div class="card-actions">
              <button type="button" class="btn-tiny" data-edit-movie="${esc(m.id)}">Edit</button>
              <button type="button" class="btn-tiny danger" data-del-movie="${esc(m.id)}">Delete</button>
            </div>
          </div>
        </article>
      `;
      })
      .join('');

    return `
      <div class="panel-toolbar">
        <div class="filter-pills">
          ${(['All', 'Watched', 'Watchlist'] as const)
            .map(
              (f) =>
                `<button type="button" class="pill-btn ${this.movieFilter === f ? 'active' : ''}" data-movie-filter="${f}">${f}</button>`
            )
            .join('')}
        </div>
        <div class="toolbar-right">
          <button type="button" class="btn-ghost" data-el="pickRandomMovie">Pick Random Movie</button>
          <button type="button" class="btn-amber" data-el="addMovieBtn">+ Add Movie</button>
        </div>
      </div>
      ${formHtml}
      <div class="movie-list">${cards || '<div class="empty-note">No movies match this filter yet.</div>'}</div>
    `;
  }

  private bindCinema(): void {
    this.host.querySelectorAll<HTMLButtonElement>('[data-movie-filter]').forEach((b) => {
      b.addEventListener('click', () => {
        this.movieFilter = b.dataset.movieFilter as 'All' | MovieStatus;
        this.render();
      });
    });
    this.host.querySelector('[data-el="addMovieBtn"]')?.addEventListener('click', () => {
      this.editingMovieId = null;
      this.showMovieForm = !this.showMovieForm;
      this.render();
    });
    this.host.querySelector('[data-el="pickRandomMovie"]')?.addEventListener('click', () => {
      const list = this.store.getData().movies;
      const pool = this.movieFilter === 'All' ? list : list.filter((m) => m.status === this.movieFilter);
      if (pool.length === 0) return;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      this.randomHighlightId = pick.id;
      this.render();
      const el = this.host.querySelector(`[data-movie-card="${pick.id}"]`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    this.host.querySelector('[data-el="cancelMovie"]')?.addEventListener('click', () => {
      this.showMovieForm = false;
      this.editingMovieId = null;
      this.render();
    });
    this.host.querySelector('[data-el="movieForm"]')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target as HTMLFormElement);
      const ratingRaw = String(fd.get('rating') ?? '').trim();
      const payload: Omit<MovieEntry, 'id'> = {
        title: String(fd.get('title') ?? '').trim(),
        year: Number(fd.get('year')) || new Date().getFullYear(),
        status: (fd.get('status') as MovieStatus) || 'Watched',
        rating: ratingRaw ? Math.max(1, Math.min(10, Number(ratingRaw))) : null,
        genre: String(fd.get('genre') ?? '').trim(),
        posterUrl: String(fd.get('posterUrl') ?? '').trim(),
        quote: String(fd.get('quote') ?? '').trim(),
        review: String(fd.get('review') ?? '').trim(),
      };
      if (!payload.title) return;
      if (this.editingMovieId) {
        this.store.updateMovie(this.editingMovieId, payload);
        this.editingMovieId = null;
      } else {
        this.store.addMovie(payload);
        this.showMovieForm = false;
      }
    });
    this.host.querySelectorAll<HTMLButtonElement>('[data-edit-movie]').forEach((b) => {
      b.addEventListener('click', () => {
        this.editingMovieId = b.dataset.editMovie!;
        this.showMovieForm = true;
        this.render();
      });
    });
    this.host.querySelectorAll<HTMLButtonElement>('[data-del-movie]').forEach((b) => {
      b.addEventListener('click', () => {
        this.store.deleteMovie(b.dataset.delMovie!);
      });
    });
  }

  // ==================== BLUE MOON (MUSIC) ====================
  private buildMusicHtml(): string {
    const snap = this.player.getSnapshot();
    const all = this.store.getData().music;
    const q = this.musicSearch.trim().toLowerCase();
    const filtered = q
      ? all.filter(
          (t) =>
            t.title.toLowerCase().includes(q) ||
            t.artist.toLowerCase().includes(q) ||
            t.note.toLowerCase().includes(q)
        )
      : all;
    const editing = this.editingMusicId ? all.find((t) => t.id === this.editingMusicId) ?? null : null;

    const editForm = editing
      ? `
      <form class="hub-form" data-el="editMusicForm">
        <div class="form-row">
          <input name="title" placeholder="Track title" required value="${esc(editing.title)}" />
          <input name="artist" placeholder="Artist" value="${esc(editing.artist)}" />
        </div>
        <textarea name="note" rows="2" placeholder="Personal note on this track…">${esc(editing.note)}</textarea>
        <div class="form-actions">
          <button type="submit" class="btn-amber">Save Note</button>
          <button type="button" class="btn-ghost" data-el="cancelMusicEdit">Cancel</button>
        </div>
      </form>
    `
      : '';

    const rows = filtered
      .map((t: MusicTrack) => {
        const active = t.id === snap.currentTrackId;
        return `
        <div class="music-row ${active ? 'active' : ''}">
          <button type="button" class="music-play-btn" data-play-track="${esc(t.id)}" title="Play">
            ${active && snap.playing ? '❚❚' : '▶'}
          </button>
          <div class="music-meta">
            <div class="music-title">${esc(t.title)} <span class="muted">· ${esc(t.artist || 'YouTube')}</span></div>
            ${t.note ? `<div class="music-note">${esc(t.note)}</div>` : ''}
          </div>
          <div class="card-actions">
            <button type="button" class="btn-tiny" data-edit-music="${esc(t.id)}">Note</button>
            <button type="button" class="btn-tiny danger" data-del-music="${esc(t.id)}">Delete</button>
          </div>
        </div>
      `;
      })
      .join('');

    return `
      <form class="hub-form" data-el="addMusicForm">
        <div class="form-row">
          <input name="url" placeholder="Paste YouTube URL, youtu.be link, or list=... ID" required />
          <button type="submit" class="btn-amber">+ Add Track</button>
        </div>
        <div class="form-row">
          <input name="title" placeholder="Title (optional)" />
          <input name="artist" placeholder="Artist (optional)" />
          <input name="note" placeholder="Short note (optional)" />
        </div>
        ${this.musicError ? `<div class="form-error">${esc(this.musicError)}</div>` : ''}
      </form>
      ${editForm}
      <div class="panel-toolbar">
        <input class="search-input" data-el="musicSearch" placeholder="Filter ${all.length} tracks…" value="${esc(this.musicSearch)}" />
        <div class="muted">${snap.playing ? 'Now playing' : 'Paused'}: ${esc(snap.currentTrack?.title ?? '—')}</div>
      </div>
      <div class="music-list">${rows || '<div class="empty-note">No tracks match.</div>'}</div>
    `;
  }

  private bindMusic(): void {
    this.host.querySelector('[data-el="addMusicForm"]')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target as HTMLFormElement);
      const url = String(fd.get('url') ?? '').trim();
      const parsed = parseYouTubeInput(url);
      if (!parsed) {
        this.musicError = 'Please enter a valid YouTube video URL, youtu.be link, or playlist ID.';
        this.render();
        return;
      }
      this.musicError = '';
      const created = this.store.addMusicTrack({
        title:
          String(fd.get('title') ?? '').trim() ||
          (parsed.listId && !parsed.videoId ? 'YouTube Playlist' : `YouTube Track (${parsed.videoId ?? parsed.listId})`),
        artist: String(fd.get('artist') ?? '').trim() || 'YouTube',
        url,
        videoId: parsed.videoId,
        listId: parsed.listId,
        note: String(fd.get('note') ?? '').trim(),
      });
      this.player.syncPlaylist(this.store.getData().music);
      this.cb.onUnlockAudio();
      this.player.playTrackById(created.id);
    });

    const search = this.host.querySelector<HTMLInputElement>('[data-el="musicSearch"]');
    search?.addEventListener('input', () => {
      this.musicSearch = search.value;
      const pos = search.selectionStart ?? search.value.length;
      this.render();
      const next = this.host.querySelector<HTMLInputElement>('[data-el="musicSearch"]');
      next?.focus();
      next?.setSelectionRange(pos, pos);
    });

    this.host.querySelector('[data-el="cancelMusicEdit"]')?.addEventListener('click', () => {
      this.editingMusicId = null;
      this.render();
    });
    this.host.querySelector('[data-el="editMusicForm"]')?.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!this.editingMusicId) return;
      const fd = new FormData(e.target as HTMLFormElement);
      this.store.updateMusicTrack(this.editingMusicId, {
        title: String(fd.get('title') ?? '').trim(),
        artist: String(fd.get('artist') ?? '').trim(),
        note: String(fd.get('note') ?? '').trim(),
      });
      this.editingMusicId = null;
    });

    this.host.querySelectorAll<HTMLButtonElement>('[data-play-track]').forEach((b) => {
      b.addEventListener('click', () => {
        this.cb.onUnlockAudio();
        const id = b.dataset.playTrack!;
        const snap = this.player.getSnapshot();
        if (id === snap.currentTrackId) this.player.togglePlay();
        else this.player.playTrackById(id);
      });
    });
    this.host.querySelectorAll<HTMLButtonElement>('[data-edit-music]').forEach((b) => {
      b.addEventListener('click', () => {
        this.editingMusicId = b.dataset.editMusic!;
        this.render();
      });
    });
    this.host.querySelectorAll<HTMLButtonElement>('[data-del-music]').forEach((b) => {
      b.addEventListener('click', () => {
        this.store.deleteMusicTrack(b.dataset.delMusic!);
        this.player.syncPlaylist(this.store.getData().music);
      });
    });
  }

  // ==================== IZAKAYA (JAPAN, BOOKS & CULTURE) ====================
  private buildJapanHtml(): string {
    const all = this.store.getData().japan;
    const filtered = this.japanFilter === 'All' ? all : all.filter((j) => j.tag === this.japanFilter);
    const editing = this.editingJapanId ? all.find((j) => j.id === this.editingJapanId) ?? null : null;

    const formHtml =
      this.showJapanForm || editing
        ? `
      <form class="hub-form" data-el="japanForm">
        <div class="form-row">
          <input name="title" placeholder="Title" required value="${esc(editing?.title ?? '')}" />
          <input name="subtitle" placeholder="Author / Japanese / year" value="${esc(editing?.subtitle ?? '')}" />
          <select name="tag">
            ${(['Book', 'Anime', 'Culture', 'Place'] as JapanTag[])
              .map((t) => `<option value="${t}" ${(editing?.tag ?? 'Culture') === t ? 'selected' : ''}>${t}</option>`)
              .join('')}
          </select>
        </div>
        <textarea name="note" rows="3" placeholder="Personal reflection or note…">${esc(editing?.note ?? '')}</textarea>
        <input name="link" placeholder="Optional link (https://...)" value="${esc(editing?.link ?? '')}" />
        <div class="form-actions">
          <button type="submit" class="btn-amber">${editing ? 'Save Note' : 'Add Note'}</button>
          <button type="button" class="btn-ghost" data-el="cancelJapan">Cancel</button>
        </div>
      </form>
    `
        : '';

    const cards = filtered
      .map(
        (j: JapanEntry) => `
      <article class="note-card">
        <div class="note-top">
          <div>
            <h3>${esc(j.title)}</h3>
            ${j.subtitle ? `<div class="muted">${esc(j.subtitle)}</div>` : ''}
          </div>
          <span class="pill-tag">${esc(j.tag)}</span>
        </div>
        ${j.note ? `<p class="card-text">${esc(j.note)}</p>` : ''}
        <div class="card-footer">
          <div>
            ${j.link ? `<a class="ref-link" href="${esc(safeHref(j.link))}" target="_blank" rel="noopener noreferrer">Open link ↗</a>` : ''}
          </div>
          <div class="card-actions">
            <button type="button" class="btn-tiny" data-edit-japan="${esc(j.id)}">Edit</button>
            <button type="button" class="btn-tiny danger" data-del-japan="${esc(j.id)}">Delete</button>
          </div>
        </div>
      </article>
    `
      )
      .join('');

    return `
      <div class="panel-toolbar">
        <div class="filter-pills">
          ${(['All', 'Book', 'Anime', 'Culture', 'Place'] as const)
            .map(
              (f) =>
                `<button type="button" class="pill-btn ${this.japanFilter === f ? 'active' : ''}" data-japan-filter="${f}">${f}</button>`
            )
            .join('')}
        </div>
        <button type="button" class="btn-amber" data-el="addJapanBtn">+ Add Note</button>
      </div>
      ${formHtml}
      <div class="card-grid">${cards || '<div class="empty-note">No notes in this tag yet.</div>'}</div>
    `;
  }

  private bindJapan(): void {
    this.host.querySelectorAll<HTMLButtonElement>('[data-japan-filter]').forEach((b) => {
      b.addEventListener('click', () => {
        this.japanFilter = b.dataset.japanFilter as 'All' | JapanTag;
        this.render();
      });
    });
    this.host.querySelector('[data-el="addJapanBtn"]')?.addEventListener('click', () => {
      this.editingJapanId = null;
      this.showJapanForm = !this.showJapanForm;
      this.render();
    });
    this.host.querySelector('[data-el="cancelJapan"]')?.addEventListener('click', () => {
      this.showJapanForm = false;
      this.editingJapanId = null;
      this.render();
    });
    this.host.querySelector('[data-el="japanForm"]')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target as HTMLFormElement);
      const payload: Omit<JapanEntry, 'id'> = {
        title: String(fd.get('title') ?? '').trim(),
        subtitle: String(fd.get('subtitle') ?? '').trim(),
        tag: (fd.get('tag') as JapanTag) || 'Culture',
        note: String(fd.get('note') ?? '').trim(),
        link: String(fd.get('link') ?? '').trim(),
      };
      if (!payload.title) return;
      if (this.editingJapanId) {
        this.store.updateJapanEntry(this.editingJapanId, payload);
        this.editingJapanId = null;
      } else {
        this.store.addJapanEntry(payload);
        this.showJapanForm = false;
      }
    });
    this.host.querySelectorAll<HTMLButtonElement>('[data-edit-japan]').forEach((b) => {
      b.addEventListener('click', () => {
        this.editingJapanId = b.dataset.editJapan!;
        this.showJapanForm = true;
        this.render();
      });
    });
    this.host.querySelectorAll<HTMLButtonElement>('[data-del-japan]').forEach((b) => {
      b.addEventListener('click', () => {
        this.store.deleteJapanEntry(b.dataset.delJapan!);
      });
    });
  }

  // ==================== NIGHT DINER (STUDY & FOCUS TIMER) ====================
  private buildStudyHtml(): string {
    const snap = this.timer.getSnapshot();
    const all = this.store.getData().study;
    const filtered = this.studyFilter === 'All' ? all : all.filter((s) => s.status === this.studyFilter);
    const editing = this.editingStudyId ? all.find((s) => s.id === this.editingStudyId) ?? null : null;

    const firstLink = editing?.links[0];
    const formHtml =
      this.showStudyForm || editing
        ? `
      <form class="hub-form" data-el="studyForm">
        <div class="form-row">
          <input name="title" placeholder="Topic (e.g. Shaders, Soldering)" required value="${esc(editing?.title ?? '')}" />
          <select name="status">
            ${(['Learning', 'Up Next', 'Done'] as StudyStatus[])
              .map((st) => `<option value="${st}" ${(editing?.status ?? 'Learning') === st ? 'selected' : ''}>${st}</option>`)
              .join('')}
          </select>
        </div>
        <textarea name="notes" rows="3" placeholder="What to practice, questions, progress notes…">${esc(editing?.notes ?? '')}</textarea>
        <div class="form-row">
          <input name="linkLabel" placeholder="Reference label (optional)" value="${esc(firstLink?.label ?? '')}" />
          <input name="linkUrl" placeholder="Reference URL (https://...)" value="${esc(firstLink?.url ?? '')}" />
        </div>
        <div class="form-actions">
          <button type="submit" class="btn-amber">${editing ? 'Save Topic' : 'Add Topic'}</button>
          <button type="button" class="btn-ghost" data-el="cancelStudy">Cancel</button>
        </div>
      </form>
    `
        : '';

    const cards = filtered
      .map(
        (s: StudyEntry) => `
      <article class="note-card">
        <div class="note-top">
          <h3>${esc(s.title)}</h3>
          <button type="button" class="pill-tag clickable ${s.status === 'Learning' ? 'warm' : s.status === 'Done' ? 'done' : ''}" data-cycle-study="${esc(s.id)}" title="Click to cycle status">
            ${esc(s.status)}
          </button>
        </div>
        ${s.notes ? `<p class="card-text">${esc(s.notes)}</p>` : ''}
        <div class="card-footer">
          <div class="ref-links">
            ${s.links
              .map(
                (l) =>
                  `<a class="ref-link" href="${esc(safeHref(l.url))}" target="_blank" rel="noopener noreferrer">${esc(l.label || l.url)} ↗</a>`
              )
              .join('')}
          </div>
          <div class="card-actions">
            <button type="button" class="btn-tiny" data-edit-study="${esc(s.id)}">Edit</button>
            <button type="button" class="btn-tiny danger" data-del-study="${esc(s.id)}">Delete</button>
          </div>
        </div>
      </article>
    `
      )
      .join('');

    return `
      <div class="focus-timer-card">
        <div class="ft-left">
          <div class="ft-label">Focus Timer · Keeps running in CHILL</div>
          <div class="ft-digits" data-el="timerDigits">${snap.formatted}</div>
        </div>
        <div class="ft-controls">
          <button type="button" class="pill-btn ${snap.presetMinutes === 25 ? 'active' : ''}" data-timer-preset="25">25m</button>
          <button type="button" class="pill-btn ${snap.presetMinutes === 50 ? 'active' : ''}" data-timer-preset="50">50m</button>
          <button type="button" class="btn-amber" data-el="timerToggle">${snap.running ? 'Pause' : 'Start'}</button>
          <button type="button" class="btn-ghost" data-el="timerReset">Reset</button>
        </div>
      </div>

      <div class="panel-toolbar">
        <div class="filter-pills">
          ${(['All', 'Learning', 'Up Next', 'Done'] as const)
            .map(
              (f) =>
                `<button type="button" class="pill-btn ${this.studyFilter === f ? 'active' : ''}" data-study-filter="${f}">${f}</button>`
            )
            .join('')}
        </div>
        <button type="button" class="btn-amber" data-el="addStudyBtn">+ Add Topic</button>
      </div>
      ${formHtml}
      <div class="card-grid">${cards || '<div class="empty-note">No topics yet.</div>'}</div>
    `;
  }

  private bindStudy(): void {
    this.host.querySelectorAll<HTMLButtonElement>('[data-timer-preset]').forEach((b) => {
      b.addEventListener('click', () => {
        this.timer.setPreset(Number(b.dataset.timerPreset) === 50 ? 50 : 25);
      });
    });
    this.host.querySelector('[data-el="timerToggle"]')?.addEventListener('click', () => {
      this.cb.onUnlockAudio();
      this.timer.toggle();
    });
    this.host.querySelector('[data-el="timerReset"]')?.addEventListener('click', () => {
      this.timer.reset();
    });

    this.host.querySelectorAll<HTMLButtonElement>('[data-study-filter]').forEach((b) => {
      b.addEventListener('click', () => {
        this.studyFilter = b.dataset.studyFilter as 'All' | StudyStatus;
        this.render();
      });
    });
    this.host.querySelector('[data-el="addStudyBtn"]')?.addEventListener('click', () => {
      this.editingStudyId = null;
      this.showStudyForm = !this.showStudyForm;
      this.render();
    });
    this.host.querySelector('[data-el="cancelStudy"]')?.addEventListener('click', () => {
      this.showStudyForm = false;
      this.editingStudyId = null;
      this.render();
    });
    this.host.querySelector('[data-el="studyForm"]')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target as HTMLFormElement);
      const label = String(fd.get('linkLabel') ?? '').trim();
      const url = String(fd.get('linkUrl') ?? '').trim();
      const links = url ? [{ label: label || url, url }] : [];
      const payload: Omit<StudyEntry, 'id'> = {
        title: String(fd.get('title') ?? '').trim(),
        status: (fd.get('status') as StudyStatus) || 'Learning',
        notes: String(fd.get('notes') ?? '').trim(),
        links,
      };
      if (!payload.title) return;
      if (this.editingStudyId) {
        this.store.updateStudyEntry(this.editingStudyId, payload);
        this.editingStudyId = null;
      } else {
        this.store.addStudyEntry(payload);
        this.showStudyForm = false;
      }
    });
    this.host.querySelectorAll<HTMLButtonElement>('[data-cycle-study]').forEach((b) => {
      b.addEventListener('click', () => {
        const id = b.dataset.cycleStudy!;
        const entry = this.store.getData().study.find((s) => s.id === id);
        if (!entry) return;
        const order: StudyStatus[] = ['Learning', 'Up Next', 'Done'];
        const next = order[(order.indexOf(entry.status) + 1) % order.length];
        this.store.updateStudyEntry(id, { status: next });
      });
    });
    this.host.querySelectorAll<HTMLButtonElement>('[data-edit-study]').forEach((b) => {
      b.addEventListener('click', () => {
        this.editingStudyId = b.dataset.editStudy!;
        this.showStudyForm = true;
        this.render();
      });
    });
    this.host.querySelectorAll<HTMLButtonElement>('[data-del-study]').forEach((b) => {
      b.addEventListener('click', () => {
        this.store.deleteStudyEntry(b.dataset.delStudy!);
      });
    });
  }

  // ==================== GARAGE ====================
  private buildGarageHtml(): string {
    const prefs = this.store.getPrefs();
    const cars = CAR_CATALOG.map(
      (c) => `
      <button type="button" class="garage-card ${prefs.carId === c.id ? 'active' : ''}" data-car-id="${c.id}">
        <span class="car-swatch" style="background:${c.accentHex}"></span>
        <span class="car-meta">
          <strong>${esc(c.name)}</strong>
          <small>${esc(c.subtitle)}</small>
        </span>
      </button>
    `
    ).join('');

    const weathers: Array<{ id: WeatherPreset; label: string; desc: string }> = [
      { id: 'heavy_rain', label: 'Heavy Rain', desc: 'Dense streaks & full puddle ripples' },
      { id: 'drizzle', label: 'Drizzle', desc: 'Light misting midnight rain' },
      { id: 'wet_asphalt', label: 'Wet Asphalt (No Rain)', desc: 'Quiet post-rain reflections' },
    ];

    return `
      <div class="garage-section">
        <div class="section-label">Vehicles</div>
        <div class="garage-grid">${cars}</div>
      </div>

      <div class="garage-section">
        <div class="section-label">Lights</div>
        <button type="button" class="toggle-btn ${prefs.headlightsOn ? 'active' : ''}" data-el="headlightsBtn">
          Headlights: ${prefs.headlightsOn ? 'ON' : 'OFF'}
        </button>
      </div>

      <div class="garage-section">
        <div class="section-label">Weather Preset</div>
        <div class="weather-grid">
          ${weathers
            .map(
              (w) => `
            <button type="button" class="weather-card ${prefs.weather === w.id ? 'active' : ''}" data-weather="${w.id}">
              <strong>${esc(w.label)}</strong>
              <small>${esc(w.desc)}</small>
            </button>
          `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  private bindGarage(): void {
    this.host.querySelectorAll<HTMLButtonElement>('[data-car-id]').forEach((b) => {
      b.addEventListener('click', () => {
        this.cb.onCarSelect(b.dataset.carId as CarModelId);
      });
    });
    this.host.querySelector('[data-el="headlightsBtn"]')?.addEventListener('click', () => {
      const next = !this.store.getPrefs().headlightsOn;
      this.cb.onHeadlightsToggle(next);
    });
    this.host.querySelectorAll<HTMLButtonElement>('[data-weather]').forEach((b) => {
      b.addEventListener('click', () => {
        this.cb.onWeatherSelect(b.dataset.weather as WeatherPreset);
      });
    });
  }
}
