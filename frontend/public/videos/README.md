# MonPhy videos

This folder lists every animated video for MonPhy. The MP4 files are **not** in this repo (about 1.3 GB). They are in the separate repo **monphy-videos**, with the same folder layout:
https://github.com/narantsatsraltjanchiv3-sketch/monphy-videos
For local work, clone it next to this repo: `git clone https://github.com/narantsatsraltjanchiv3-sketch/monphy-videos`

## What is here

- `manifest.json`: the index of all videos. Start here.
  - `physics`: series "Амьдрал дахь физик (Physics in Our Life)", grade 6. Chapters → lessons → 120 Shorts (15–25 s each).
  - `careers`: series "Ирээдүйн инженер (Future Engineer)", grades 10–12. 65 career videos (about 62–66 s each).
- `physics/chapter-N/<lesson>/`: a poster `.jpg` and Mongolian captions (`.mn.vtt`, `.mn.srt`) for each Short.
- `careers/`: a poster and captions for each career video.

Every video entry has:

- `id`, `title_mn`, `title_en`
- `video_url`: direct MP4 link (raw.githubusercontent.com, monphy-videos repo)
- `video_path`: the MP4's path inside the monphy-videos repo
- `video_file`: the MP4's file name
- `poster`, `captions_vtt`, `captions_srt`: paths relative to this folder; Vite serves them at `/videos/<path>`
- `transcript_mn`: the full Mongolian narration
- `duration_s`, `size_bytes`, `width`, `height`, `fps`

All videos are vertical 9:16, H.264 video with AAC audio. Most are 720×1280 at 60 fps; career videos 16–65 are 360×640 at 30 fps.

## Playing a video

```html
<video src="{video_url}" poster="/videos/{poster}" controls playsinline preload="metadata">
  <track kind="captions" srclang="mn" label="Монгол" src="/videos/{captions_vtt}" default />
</video>
```

## Hosting note

The raw.githubusercontent.com links work for development and testing, but GitHub is not a video CDN. For production traffic, copy the MP4s to Cloudflare R2 (MonPhy already uses Cloudflare) and replace the `videos.raw_base_url` prefix in every `video_url` in `manifest.json`.

## Prompt for VS Code Claude

> Read `frontend/public/videos/README.md` and `frontend/public/videos/manifest.json`. Add a Videos section to MonPhy: a physics page (chapters → lessons → Shorts grid with posters and Mongolian/English titles) and a careers page, each opening a vertical 9:16 player using `video_url`, the poster and the `.mn.vtt` captions. Use the existing i18n (mn default, en) and Tailwind styles.
