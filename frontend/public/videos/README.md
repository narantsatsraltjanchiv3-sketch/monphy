# MonPhy videos

This folder lists every animated video for MonPhy. The MP4 files are **not** in git (about 3.5 GB). They are assets of the GitHub Release `videos-v1`:
https://github.com/narantsatsraltjanchiv3-sketch/monphy/releases/tag/videos-v1

## What is here
- `manifest.json`: the index of all videos. Start here.
  - `physics`: series "Амьдрал дахь физик (Physics in Our Life)", grade 6. Chapters → lessons → 120 Shorts (15–25 s each).
  - `careers`: series "Ирээдүйн инженер (Future Engineer)", grades 10–12. 15 career videos (about 62 s each).
- `physics/chapter-N/<lesson>/`: a poster `.jpg` and Mongolian captions (`.mn.vtt`, `.mn.srt`) for each Short.
- `careers/`: a poster and captions for each career video.

Every video entry has:
- `id`, `title_mn`, `title_en`
- `video_url`: direct MP4 link (release asset)
- `video_file`: the asset's file name
- `poster`, `captions_vtt`, `captions_srt`: paths relative to this folder; Vite serves them at `/videos/<path>`
- `transcript_mn`: the full Mongolian narration
- `duration_s`, `size_bytes`, `width` (1080), `height` (1920), `fps` (30)

All videos are vertical 9:16 (1080×1920), H.264 video with AAC audio.

## Playing a video
```html
<video src="{video_url}" poster="/videos/{poster}" controls playsinline preload="metadata">
  <track kind="captions" srclang="mn" label="Монгол" src="/videos/{captions_vtt}" default>
</video>
```

## Hosting note
GitHub Release links work for development and testing. For production traffic it is better to copy the MP4s to Cloudflare R2 (MonPhy already uses Cloudflare) and replace the `release.base_url` prefix in `manifest.json`.

## Prompt for VS Code Claude
> Read `frontend/public/videos/README.md` and `frontend/public/videos/manifest.json`. Add a Videos section to MonPhy: a physics page (chapters → lessons → Shorts grid with posters and Mongolian/English titles) and a careers page, each opening a vertical 9:16 player using `video_url`, the poster and the `.mn.vtt` captions. Use the existing i18n (mn default, en) and Tailwind styles.
