# Videos: grade 6 Shorts and career videos

MonPhy shows two series of vertical 9:16 videos with Mongolian captions, both listed in one file,
`frontend/public/videos/manifest.json` (details: `frontend/public/videos/README.md`):

| Series | Where in the app | What |
|---|---|---|
| `physics`: «Амьдрал дахь физик» | **Ерөнхий боловсрол → 6-р анги → Animation** | 120 Shorts (15–25 s) in 8 lessons |
| `careers`: «Ирээдүйн инженер» | Home → **Ирээдүйн инженер** (`/careers`) | 65 career videos (≈62–66 s), grades 10–12 |

## What is where
- **Posters, captions and the manifest** (≈28 MB) are in git under `frontend/public/videos/` and ship with the app
  (served at `/videos/...`). They are not saved for offline use.
- **The MP4s** (≈3.5 GB) are not in git. Each manifest entry has a `video_url`, which is a GitHub Release asset
  (`videos-v1`). **The release must be published**, or the videos won't play (they show "The video couldn't load").

## Moving the MP4s to Cloudflare R2 (recommended for real traffic)
1. Create an R2 bucket (for example `monphy-videos`) and upload the MP4s.
2. Turn on its public address or connect a custom domain.
3. In `manifest.json`, replace the `https://github.com/.../releases/download/videos-v1/` prefix of every
   `video_url` with the bucket address.

Captions stay on MonPhy's own address, so the bucket needs no CORS setting.

## Another folder or bucket for everything
Build with `VITE_ANIMATIONS_URL=https://<address>` (no slash at the end). Its `manifest.json` is used instead of
`/videos/manifest.json`; relative paths are read from that address.

## Manifest layout
The reader (`frontend/src/content/animations.ts`) uses `physics` for the grade pages and `careers` for the
careers page. For each video it takes `video_url` (or any `.mp4` path), the poster (`.jpg`/`.png`/`.webp`),
captions (`.mn.vtt`), `title_mn` / `title_en`, `transcript_mn` and `duration_s`. Lessons come from `code`
(e.g. `1.1`) or the id prefix (`1.1-01` → `1.1`). The test `animations.test.ts` checks that the manifest gives
120 Shorts and 65 career videos and that every poster and caption file it names exists.
