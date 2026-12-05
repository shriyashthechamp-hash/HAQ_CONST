# HAQ — Benefits, Unlocked | Product Film Production Studio (`film/`)

**Team:** The Underdocs — Shriyash Deshmukh · Aarushi Singh · Krisha Jogiya  
**Institution:** Newton School of Technology, Pune, India  
**Runtime:** `2:05` (`3750` frames @ `30 FPS`)  
**Master Specification:** `3840 × 2160` (4K UHD 16:9), H.264 MP4 (`yuv420p`), original `-18 LUFS` stereo soundtrack (no AI narration — ready for future English voiceover).

## Directory Structure
- `src/` — Remotion 4 + React 18 + TypeScript composition (`HaqProductFilm.tsx`), reusable components (`ArchitecturalLineReveal`, `DeviceShowcase`, `HeritageCanvas`, `KineticTypography`), and 5 narrative chapter scenes (`Chapter1People` – `Chapter5Vision`).
- `footage/` — Unedited original iOS Simulator H.264 screen recording (`01_dashboard_ios_raw.mp4`).
- `audio/` — Procedural soundtrack synthesizer (`generate_soundtrack.py`), separated WAV stems (`music_bed.wav`, `sfx_track.wav`), and `narration_README.md`.
- `research/` — Evaluation of all 5 cloned animation repositories (`REPOSITORY_RESEARCH_REPORT.md`).
- `STORYBOARD.md` — Frame-accurate 5-chapter production storyboard.
- `renders/` — Exported MP4 masters & QA keyframe stills.

## Reproducing & Rendering
```bash
cd film
npm install
# Fast 720p QA preview
npm run render:preview
# Full 1080p HD export
npm run render:1080p
# 4K UHD (3840x2160) Master MP4
npm run render:4k
```
