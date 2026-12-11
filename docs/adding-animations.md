# Adding animations (grade 6 Shorts)

The app shows short 9:16 animation videos under **Зураг ба анимац → 6-р анги → Анимац**.
The videos are not part of the app build (about 2.3 GB). The app reads them from one folder:

```
<animations folder>/
  manifest.json          ← the export's manifest
  chapter-1/1.1/1.1-01.mp4, .jpg, .mn.vtt, .mn.srt
  …
```

## On this computer (development)

1. Unzip all 8 lesson zips into `frontend/public/animations/` (they merge into one tree).
2. Check that `frontend/public/animations/manifest.json` exists.
3. `npm run dev` in `frontend/` → open 6-р анги. The «Анимац» section appears.

This folder is git-ignored and is not uploaded to the Cloudflare Worker (`public/.assetsignore`),
because Worker static files are limited to 25 MiB each.

## Online (Cloudflare)

1. Create an R2 bucket (for example `monphy-animations`), and upload the same folder to it.
2. Turn on its public `r2.dev` address or connect a custom domain, and allow CORS `GET` from the app's address
   (needed for the caption files).
3. Build with `VITE_ANIMATIONS_URL=https://<bucket address>` (no slash at the end).

## Manifest layout

The reader (`frontend/src/content/animations.ts`) is tolerant: any object that points to an `.mp4`
is one animation. It also picks up:
- the poster (`.jpg`/`.png`/`.webp`) and captions (`.mn.vtt`) by file extension
- titles from `title` / `title_mn` / `title.en`
- the narration from a `narration`/`script`/`text` key
- the lesson from `lesson`, or the id prefix (`1.1-01` → `1.1`)

Paths are relative to the manifest. If the section stays empty, open
`<animations folder>/manifest.json` in the browser to check that it loads.
