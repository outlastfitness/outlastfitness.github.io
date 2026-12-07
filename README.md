# Outlast Fitness — You vs. You, for life.

Simple, safe workouts for beginners and adults 40+. Race Bib look, Mixed or Strength focus, skip-reason adjustments, a voice-guided timer, a Duolingo-style streak and optional leaderboards.

## Files
- `index.html` — the whole app. The name is set on the line `const APP_NAME = 'Outlast Fitness';`. Leaderboards turn on when `LB_URL` and `LB_KEY` are filled in (see the setup guide).
- `manifest.json` — makes it installable on phones (name shown under the icon: "Outlast")
- `sw.js` — offline support. Change `outlast-v5` to `outlast-v6` (and so on) every time you upload new files, so phones pick up the update.
- `fonts/` — Big Shoulders Display (800, 900) and Barlow (400, 600, 700) as `.woff2`. Both are free fonts under the SIL Open Font License 1.1. If the folder is missing, run `tools/get-fonts.sh`.
- `icon-*.png`, `apple-touch-icon.png` — app icons (placeholder kettlebell in track red; replace with your own, same filenames and sizes). Rebuild with `python3 tools/icons.py .`
- `videos/` — move demo videos (create this folder). Name each file `<move-id>.mp4`, e.g. `squat-to-sit.mp4`, `kettlebell-swing.mp4`. Keep them short, muted, under ~2 MB each.
- `images/` — optional still pictures, `<move-id>.png`. Used only when a move has no video.
- Until a move has a video or picture, the app shows a "Demo coming soon" placeholder. No code changes needed when you add files.
- `2026-12-07-outlast-leaderboard-setup-guide.md` and `2026-12-07-outlast-leaderboard-schema.sql` — how to turn on leaderboards (free Supabase + Google sign-in). Don't upload these two to GitHub Pages; they are for setup only.

## Put it online free with GitHub Pages
1. Sign up at github.com.
2. Tap **+ → New repository**, name it `outlast-fitness`, set it to **Public**, then tap **Create repository**.
3. Tap **uploading an existing file** (or **Add file → Upload files**) and upload the app files and folders (including `fonts/`). Leave `tools/` and the two leaderboard setup files out. Tap **Commit changes**.
4. Go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, branch **main**, folder **/(root)**, then **Save**.
5. Wait 1–2 minutes. Your app is at `https://YOUR-USERNAME.github.io/outlast-fitness/`.

## Install on a phone
- iPhone (Safari): Share → **Add to Home Screen**
- Android (Chrome): ⋮ menu → **Add to Home screen** / **Install app**

## Notes
- Saved workouts, history and streaks live in each phone's browser. Clearing browser data or switching phones resets them.
- Leaderboards are optional. Signing in (Google) only shares a nickname and per-workout date, minutes and type.
- Voice cues use the phone's built-in voice. Users can switch it off with the speaker button on the timer.
