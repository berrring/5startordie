FIVE STARS OR DIE — MUSIC & RADIO SETUP
========================================

The in-car radio supports 3 modes (switch anytime via FM / LOCAL / YT buttons):

1. FM (Built-in Procedural Synth — Always Works Offline)
   - 94.5 NIGHT PHONK FM (128 BPM)
   - 101.8 MIDNIGHT HOUSE FM (122 BPM)
   - 88.2 NOIR LOUNGE FM (94 BPM)

2. LOCAL (Your Own Audio Files)
   Option A (Instant): Click "+ MP3" on the radio widget or drag & drop
     .mp3 / .m4a / .wav / .ogg files onto the game window.
   Option B (Auto-Sync):
     1. Drop your audio files into public/music/
     2. Run: npm run sync:music
     3. Refresh the game — matched filenames auto-fill playlist.json!

3. YT (Official YouTube IFrame Stream Mode)
   - Click "YT" on the radio widget and paste ANY YouTube video or playlist URL
     (or raw video/playlist ID) and press GO / Enter.
   - Or run: npm run fill:yt (uses yt-dlp --get-id, no downloads) to auto-fill
     "youtubeId" entries in public/music/playlist.json.
   - Automatically falls back to FM synth if offline or if an embed is blocked.

Controls: [ Prev | ] Next | P Play/Pause | M Mute All
