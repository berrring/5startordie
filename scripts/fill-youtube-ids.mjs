#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const playlistPath = path.join(rootDir, 'public', 'music', 'playlist.json');
const YT_ID_RE = /^[A-Za-z0-9_-]{11}$/;

function checkYtDlp() {
  const res = spawnSync('yt-dlp', ['--version'], {
    stdio: 'pipe',
    encoding: 'utf8',
  });
  return !res.error && res.status === 0;
}

function savePlaylist(list) {
  fs.writeFileSync(playlistPath, JSON.stringify(list, null, 2) + '\n', 'utf8');
}

function main() {
  if (!checkYtDlp()) {
    console.log('yt-dlp is not installed.');
    console.log('Install it with:');
    console.log('  winget install yt-dlp.yt-dlp');
    process.exit(0);
  }

  if (!fs.existsSync(playlistPath)) {
    console.log(`[fill:yt] Playlist not found: ${playlistPath}`);
    process.exit(0);
  }

  const playlist = JSON.parse(fs.readFileSync(playlistPath, 'utf8'));
  if (!Array.isArray(playlist)) {
    throw new Error('public/music/playlist.json must be a JSON array.');
  }

  let alreadyFilled = 0;
  let newlyFilled = 0;
  let failed = 0;

  for (let i = 0; i < playlist.length; i++) {
    const entry = playlist[i];
    if (typeof entry.youtubeId === 'string' && entry.youtubeId.trim()) {
      alreadyFilled++;
      continue;
    }

    const artist = typeof entry.artist === 'string' ? entry.artist.trim() : '';
    const title = typeof entry.title === 'string' ? entry.title.trim() : '';
    if (!title) continue;

    const searchText = artist ? `${artist} ${title}` : title;
    const query = `ytsearch1:${searchText}`;
    process.stdout.write(`[${i + 1}/${playlist.length}] Searching: "${searchText}" ... `);

    // Only fetches the video ID — never downloads audio or video files.
    const res = spawnSync(
      'yt-dlp',
      ['--get-id', '--no-playlist', '--no-warnings', query],
      {
        stdio: 'pipe',
        encoding: 'utf8',
        timeout: 25000,
      }
    );

    if (res.error || res.status !== 0) {
      failed++;
      console.log('FAILED');
      continue;
    }

    const id = (res.stdout || '')
      .split(/\r?\n/)
      .map((line) => line.trim())
      .find((line) => YT_ID_RE.test(line));

    if (!id) {
      failed++;
      console.log('NO ID');
      continue;
    }

    entry.youtubeId = id;
    newlyFilled++;
    savePlaylist(playlist);
    console.log(id);
  }

  console.log(
    `[fill:yt] Done. Already filled: ${alreadyFilled}, newly filled: ${newlyFilled}, failed: ${failed}.`
  );
}

main();
