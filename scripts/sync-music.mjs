#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const musicDir = path.join(rootDir, 'public', 'music');
const playlistPath = path.join(musicDir, 'playlist.json');

const AUDIO_EXTS = new Set(['.mp3', '.m4a', '.wav', '.ogg', '.flac', '.aac', '.webm']);

function normalize(text) {
  return String(text ?? '')
    .toLowerCase()
    .replace(/\([^)]*\)|\[[^\]]*\]/g, ' ') // strip (feat. ...), [Official Video], etc.
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(text) {
  const norm = normalize(text);
  return norm ? norm.split(' ').filter((t) => t.length >= 2 || /\d/.test(t)) : [];
}

function bigrams(str) {
  const compact = str.replace(/\s+/g, '');
  const set = new Set();
  for (let i = 0; i < compact.length - 1; i++) {
    set.add(compact.slice(i, i + 2));
  }
  return set;
}

function diceSimilarity(a, b) {
  if (!a || !b) return 0;
  if (a === b) return 1;
  const bgA = bigrams(a);
  const bgB = bigrams(b);
  if (bgA.size === 0 || bgB.size === 0) return 0;
  let overlap = 0;
  for (const g of bgA) {
    if (bgB.has(g)) overlap++;
  }
  return (2 * overlap) / (bgA.size + bgB.size);
}

function scoreMatch(entry, relFile) {
  const baseName = path.basename(relFile, path.extname(relFile));
  const normFile = normalize(baseName);
  const normTitle = normalize(entry.title);
  const normArtist = normalize(entry.artist ?? '');
  const normCombined = normalize(`${entry.artist ?? ''} ${entry.title}`);

  if (!normFile || !normTitle) return 0;
  if (normFile === normTitle || normFile === normCombined) return 1.0;

  let score = Math.max(
    diceSimilarity(normFile, normTitle),
    diceSimilarity(normFile, normCombined)
  );

  // Substring containment boost
  if (normTitle.length >= 3 && normFile.includes(normTitle)) {
    score = Math.max(score, 0.86);
  }

  // Token overlap boost (handles "Artist - Title" order variations)
  const fileTokens = new Set(tokenize(baseName));
  const titleTokens = tokenize(entry.title);
  if (titleTokens.length > 0) {
    let hit = 0;
    for (const tk of titleTokens) {
      if (fileTokens.has(tk)) hit++;
    }
    const titleRatio = hit / titleTokens.length;
    if (titleRatio === 1) score = Math.max(score, 0.82);
    else score += titleRatio * 0.14;
  }

  // Small artist match bonus
  const artistTokens = tokenize(normArtist);
  if (artistTokens.length > 0 && artistTokens.some((tk) => fileTokens.has(tk))) {
    score += 0.08;
  }

  return Math.min(1, score);
}

function scanAudioFiles(dir, baseDir = dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, item.name);
    if (item.isDirectory()) {
      results.push(...scanAudioFiles(full, baseDir));
    } else {
      const ext = path.extname(item.name).toLowerCase();
      if (AUDIO_EXTS.has(ext)) {
        const rel = path.relative(baseDir, full).replace(/\\/g, '/');
        results.push(rel);
      }
    }
  }
  return results.sort((a, b) => a.localeCompare(b));
}

function parseArtistTitle(relFile) {
  const base = path.basename(relFile, path.extname(relFile)).replace(/[_]+/g, ' ').trim();
  const parts = base.split(/\s+-\s+/);
  if (parts.length >= 2) {
    return {
      artist: parts[0].trim(),
      title: parts.slice(1).join(' - ').trim(),
    };
  }
  return { artist: '', title: base };
}

function main() {
  if (!fs.existsSync(musicDir)) {
    fs.mkdirSync(musicDir, { recursive: true });
  }

  let playlist = [];
  if (fs.existsSync(playlistPath)) {
    playlist = JSON.parse(fs.readFileSync(playlistPath, 'utf8'));
    if (!Array.isArray(playlist)) {
      throw new Error('public/music/playlist.json must be a JSON array.');
    }
  }

  const diskFiles = scanAudioFiles(musicDir);
  const diskSet = new Set(diskFiles);
  const usedFiles = new Set();

  // Clear stale file paths that no longer exist on disk, preserve valid ones
  let cleared = 0;
  for (const entry of playlist) {
    if (typeof entry.youtubeId !== 'string') entry.youtubeId = '';
    if (entry.file && !diskSet.has(entry.file)) {
      entry.file = '';
      cleared++;
    } else if (entry.file && diskSet.has(entry.file)) {
      usedFiles.add(entry.file);
    } else {
      entry.file = entry.file ?? '';
    }
  }

  // Fuzzy match remaining disk files to unmatched playlist entries (best score first)
  const candidates = [];
  for (let ei = 0; ei < playlist.length; ei++) {
    if (playlist[ei].file) continue;
    for (const relFile of diskFiles) {
      if (usedFiles.has(relFile)) continue;
      const score = scoreMatch(playlist[ei], relFile);
      if (score >= 0.45) {
        candidates.push({ ei, relFile, score });
      }
    }
  }
  candidates.sort((a, b) => b.score - a.score);

  let matched = 0;
  for (const c of candidates) {
    if (playlist[c.ei].file || usedFiles.has(c.relFile)) continue;
    playlist[c.ei].file = c.relFile;
    usedFiles.add(c.relFile);
    matched++;
    console.log(`  MATCH (${(c.score * 100).toFixed(0)}%): "${playlist[c.ei].title}" <- ${c.relFile}`);
  }

  // Append any leftover audio files found on disk
  let added = 0;
  for (const relFile of diskFiles) {
    if (usedFiles.has(relFile)) continue;
    const { artist, title } = parseArtistTitle(relFile);
    playlist.push({ title, artist, file: relFile, youtubeId: '' });
    usedFiles.add(relFile);
    added++;
    console.log(`  ADDED: "${title}"${artist ? ` (${artist})` : ''} <- ${relFile}`);
  }

  fs.writeFileSync(playlistPath, JSON.stringify(playlist, null, 2) + '\n', 'utf8');

  const stillEmpty = playlist.filter((e) => !e.file && !e.youtubeId).length;
  console.log(
    `[sync-music] Done. Scanned ${diskFiles.length} file(s): ${matched} matched, ${added} added, ${cleared} stale cleared, ${stillEmpty} playlist track(s) awaiting file or youtubeId.`
  );
}

main();
