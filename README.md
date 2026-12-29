# Night Block (formerly "5 stars or die" lol don't ask)

A completely unnecessary 3D rainy night neighborhood built with **Vite + TypeScript + Three.js** because making a normal HTML bookmarks page felt too mentally stable.

Instead of clicking links like a functioning human being, you drive a car around 6 wet blocks at 2 AM to check your movies, notes, study topics, and YouTube playlist.

> **Live demo (if GitHub Pages didn't break):** https://berrring.github.io/5startordie/  
> **Old chaotic 4-mode arcade game:** still buried alive on the `backup/v1-arcade` branch.

---

## Why does this exist?

It used to be an overloaded arcade game with a taxi, a hitman, UFOs, a glitch finale, race tracks, traffic cones, floating cyan arrows, and a bunch of stuff yelling `SMASH` and `NEAR MISS` at you.

Then one night I realized I actually just wanted to sit in the rain, listen to music, and type notes about movies without getting run over by an AI opponent. So I nuked 23,000 lines of chaos and turned it into a glorified personal Notion page with puddle reflections.

---

## Features (allegedly)

- **6 whole blocks** of dark brick Seattle/Chicago night energy: wet asphalt, planar reflector puddles, rain streaks, manhole steam, warm lit windows, and fog hiding the fact that nothing exists outside the perimeter.
- **5 buildings you park in front of** because walking interiors is above my pay grade:
  1. **CINEMA** — Movies, ratings (`1–10`), reviews, favorite quotes, optional poster URLs (with a fallback card when the URL inevitably breaks), and a *Pick Random Movie* button for decision paralysis.
  2. **BLUE MOON** — Global YouTube playlist manager. Paste `youtube.com/watch?v=...`, `youtu.be/...`, or `list=...` links, write short notes, and click to play. Comes with 33 starter tracks rescued from the old repo.
  3. **IZAKAYA** — Books, anime, culture, and places notes, filterable by tag (`Book`, `Anime`, `Culture`, `Place`).
  4. **NIGHT DINER** — Learning/curiosity board (`Learning` / `Up Next` / `Done`) with notes, reference links, and a `25m` / `50m` **Focus Timer** that keeps ticking even if you dip into `CHILL` mode.
  5. **GARAGE** — Switch between the 5 GLB cars (`Yellow Cab`, `Porsche 911 Turbo S`, `Ferrari 458 Italia`, `Xiaomi SU7 Max`, `Mercedes-AMG G63`), toggle headlights, and pick weather (`Heavy Rain`, `Drizzle`, `Wet Asphalt (No Rain)`).
- **3 modes:**
  - **`DRIVE`** — Cruise around with forgiving physics that gently slide off walls instead of trapping you forever.
  - **`CHILL`** — Hides the HUD, turns on autopilot, and lets the car loop around the block while it rains. Basically a live wallpaper for pretending you're productive.
  - **`PLACES`** — Teleports your car straight to any of the 5 buildings when you can't be bothered to hold `W`.
- **Global YouTube Player that refuses to die:**
  - Mounted above all modes and panels so switching modes or entering buildings never restarts your song.
  - Video starts collapsed as a slim bottom audio bar. When hidden, the `<iframe>` is shoved off-screen (`left: -400px; opacity: 0;`) instead of unmounted or `display: none` so the audio keeps playing without leaving a giant black rectangle on your screen.
  - Gently ducks music volume by ~35% while you're "inside" a building panel.
  - Separate sliders in `MENU` for **Music**, **Rain**, and **Engine / SFX** (the engine is now a soft purr instead of a lawnmower fighting your playlist).
- **Zero backend, zero accounts, zero database bills:**
  - Defaults live in `src/data/*.json` (`music.json`, `movies.json`, `japan.json`, `study.json`).
  - Your edits, ratings, notes, volume levels, car choice, weather preset, and collapsed video state persist in `localStorage`.
  - `MENU` has **Export JSON**, **Import JSON**, and **Reset to Defaults** so you don't cry when you clear browser data.

---

## Controls

| Key / Action | What it does |
|---|---|
| `W` `A` `S` `D` / Arrow Keys | Drive the car |
| `E` (or click prompt) | Enter the building whose glowing parking zone you're parked in |
| `C` | Cycle camera (`Close Chase` / `Far Chase` / `Hood`) |
| `ESC` | Close menu/panel, exit building, or open `MENU` (works everywhere, no F5 prison) |
| Top-right `MENU` | Switch modes, tweak audio sliders, export/import/reset JSON |

---

## Running locally (if you really want to)

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

It uses Vite + TypeScript (`strict` mode) + Three.js. No Docker, no Postgres, no Kubernetes, no microservices, no auth wall.

---

## Known vibes / disclaimers

- Browser autoplay policies exist, so you still have to click Play once after loading the page.
- Some YouTube videos block embedding — the player just shrugs and skips to the next one.
- Your personal notes live in *your* browser's `localStorage`. Export a JSON backup once in a while.
- Built with vibes, caffeine, and way too much rain shader tweaking.
