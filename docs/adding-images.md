# Adding physics images (Section 1)

Images are grouped as **grade → topic → image**. Each image has a title and a short
explanation in **Mongolian and English**.

Right now the images are generated placeholders (white cards with the key formula and the
file name they are waiting for). Replace them with real images like this.

## 1. File naming rule

```
<grade>-<topic-id>-<number>.webp
```

| Part | Rule | Example |
|---|---|---|
| grade | 6 to 12 | `7` |
| topic-id | the topic's id from `frontend/src/content/images.ts`, lowercase with dashes | `motion` |
| number | two digits, in the order you want them shown | `01` |

Examples: `7-motion-01.webp`, `12-wave-optics-02.webp`, `9-electric-current-01.webp`.

The file name (without `.webp`) is the image **id**. It must be unique.

## 2. Prepare the image
- **Format:** WebP (smaller than PNG/JPG, works on all modern phones). Export from Figma,
  Photoshop or Canva, or convert with <https://squoosh.app>.
- **Size:** 1600 × 1200 px (4:3). Keep the important part in the middle; the gallery crops tiles to 4:3.
- **Weight:** aim for **under 200 KB**. Students in Mongolia are often on slow mobile data.
- **Optional smaller copy:** also export an 800 × 600 version named `…-800.webp` (e.g. `7-motion-01-800.webp`).
  Phones load the small one, tablets/desktop the big one.
- **Text inside the image:** keep it minimal or use symbols/formulas, so one image works in both languages.
  Put explanations in the description instead.
- **Rights:** only use images you made yourself or that are licensed for reuse (e.g. CC BY, with credit).

## 3. Add it to the app (local, now)
1. Put the file in `frontend/public/images/` (create the folder the first time).
2. In `frontend/src/content/images.ts`, find the grade and topic and add an entry to its `images`
   list. The first entry becomes `-01`, the second `-02`, and so on.

   ```ts
   {
     symbol: 'v = s / t', // only used for the placeholder
     title: { mn: 'Хурд', en: 'Speed' },
     description: {
       mn: 'Хурд нь туулсан замыг хугацаанд харьцуулсан харьцаа: v = s / t. Нэгж нь м/с.',
       en: 'Speed is distance divided by time: v = s / t. The unit is m/s.',
     },
     tags: ['хурд', 'зам', 'speed', 'distance'], // extra words for search, both languages
   },
   ```
3. To use your real file instead of the placeholder, add `src` (and optionally `srcSet`) when the list
   is built at the bottom of `images.ts`, e.g. use `/images/${id}.webp` when the file exists.
   (In Prompt 10 this moves to S3, so you won't edit code for each image any more.)
4. Run `make test`. The tests check that every image has both languages, a correct id, and belongs
   to a topic of its grade.

## 4. Adding a new topic
Add a new block to the grade in `images.ts`:

```ts
{
  topic: 'thermal-expansion',            // lowercase-with-dashes, unique in this grade
  name: { mn: 'Дулааны тэлэлт', en: 'Thermal expansion' },
  images: [ /* … */ ],
},
```

## 5. Later: images on AWS (Prompt 10)
Images will be uploaded to an **S3 bucket** with the same file names, and their titles/descriptions
stored in **DynamoDB**. The screens already get images only through `getImages(grade, topic)` in
`frontend/src/content/imageRepo.ts`, so switching to the API won't change any screen.

## Writing good descriptions
- 1 to 3 short sentences, school-textbook language.
- Say what the picture shows, then the rule or formula, with SI units.
- Mongolian first, written naturally (not translated word by word).
