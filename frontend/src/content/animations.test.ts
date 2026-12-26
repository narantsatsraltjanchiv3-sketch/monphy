import { parseAnimationManifest, parseCareerVideos } from './animations'
import videosManifest from '../../public/videos/manifest.json'
import realManifest from './__fixtures__/animations-manifest.json'

test('nested chapters → lessons → shorts, with mn/en keys and relative paths', () => {
  const manifest = {
    chapters: [
      {
        id: 'chapter-1',
        title_mn: 'Энерги',
        lessons: [
          {
            id: '1.1',
            title: { mn: 'Энерги ба хөдөлгөөн', en: 'Energy and motion' },
            shorts: [
              {
                id: '1.1-02',
                title: { mn: 'Савлуур', en: 'A swing' },
                files: { video: 'chapter-1/1.1/1.1-02.mp4', poster: 'chapter-1/1.1/1.1-02.jpg' },
                captions: {
                  vtt: 'chapter-1/1.1/1.1-02.mn.vtt',
                  srt: 'chapter-1/1.1/1.1-02.mn.srt',
                },
                duration: 15.5,
                narration_mn: 'Савлуур дээшээ гарахад…',
              },
              {
                id: '1.1-01',
                title_mn: 'Дүүжин',
                title_en: 'Pendulum',
                mp4: 'chapter-1/1.1/1.1-01.mp4',
              },
            ],
          },
        ],
      },
    ],
  }
  const [lesson] = parseAnimationManifest(manifest, '/animations')
  expect(lesson.id).toBe('1.1')
  expect(lesson.title).toEqual({ mn: 'Энерги ба хөдөлгөөн', en: 'Energy and motion' })
  expect(lesson.items.map((a) => a.id)).toEqual(['1.1-01', '1.1-02'])
  expect(lesson.items[0].title).toEqual({ mn: 'Дүүжин', en: 'Pendulum' })
  expect(lesson.items[1]).toMatchObject({
    video: '/animations/chapter-1/1.1/1.1-02.mp4',
    poster: '/animations/chapter-1/1.1/1.1-02.jpg',
    captions: '/animations/chapter-1/1.1/1.1-02.mn.vtt',
    duration: 15.5,
    narration: 'Савлуур дээшээ гарахад…',
  })
})

test('flat list: lessons come from the id prefix and are sorted numerically', () => {
  const manifest = [
    { id: '2.1-01', titleMn: 'Түлхэх', video: '2.1-01.mp4' },
    { id: '10.2-01', titleMn: 'Б', video: 'https://cdn.example.com/10.2-01.mp4' },
    { id: '1.3-01', titleMn: 'А', video: '1.3-01.mp4' },
  ]
  const lessons = parseAnimationManifest(manifest, 'https://videos.example.com')
  expect(lessons.map((l) => l.id)).toEqual(['1.3', '2.1', '10.2'])
  expect(lessons[0].title.mn).toBe('Хичээл 1.3')
  expect(lessons[1].items[0].video).toBe('https://videos.example.com/2.1-01.mp4')
  expect(lessons[2].items[0].video).toBe('https://cdn.example.com/10.2-01.mp4')
})

test('lesson title "1.1 Энерги…" loses its number prefix; nothing without an mp4 counts', () => {
  const manifest = {
    lessons: [
      {
        lesson: '1.1',
        title: '1.1 Энерги ба хөдөлгөөн',
        items: [{ id: '1.1-01', video: 'a.mp4' }],
      },
      { lesson: '1.2', title: 'Хоосон', items: [{ id: '1.2-01', poster: 'b.jpg' }] },
    ],
  }
  const lessons = parseAnimationManifest(manifest, '/animations')
  expect(lessons).toHaveLength(1)
  expect(lessons[0].title.mn).toBe('Энерги ба хөдөлгөөн')
})

test('reads the real PhysicsInOurLife manifest: 8 lessons × 15 shorts', () => {
  const lessons = parseAnimationManifest(realManifest, '/animations')
  expect(lessons.map((l) => l.id)).toEqual(['1.1', '1.2', '1.3', '2.1', '2.2', '2.3', '3.1', '3.2'])
  for (const l of lessons) expect(l.items).toHaveLength(15)
  expect(lessons[0].title).toEqual({ mn: 'Энерги ба хөдөлгөөн', en: 'Energy and motion' })
  expect(lessons[5].title.mn).toBe('Үрэлт ба хөдөлгөөн')
  const first = lessons[0].items[0]
  const dir = '/animations/chapter-1/1.1-energy-and-motion/1.1-01-kinetic-energy-shagai'
  expect(first).toMatchObject({
    id: '1.1-01',
    lessonId: '1.1',
    duration: 25,
    video: `${dir}.mp4`,
    poster: `${dir}.jpg`,
    captions: `${dir}.mn.vtt`,
  })
  expect(first.narration).toMatch(/^Шагайгаа хоёр дахин/)
})

test('the combined manifest (public/videos): 120 grade 6 Shorts and 25 separate career videos', async () => {
  const json = videosManifest
  const lessons = parseAnimationManifest(json, '/videos')
  const shorts = lessons.flatMap((l) => l.items)
  expect(shorts).toHaveLength(120)
  expect(shorts.some((a) => a.id.startsWith('career'))).toBe(false) // careers stay out of grade 6
  expect(shorts[0].video).toMatch(/^https:\/\/.+\/1\.1-01-.+\.mp4$/) // video_url wins over video_file
  expect(shorts[0].poster).toMatch(/^\/videos\/physics\/chapter-1\/.+\.jpg$/)
  expect(lessons[0].title.mn).toBe('Энерги ба хөдөлгөөн')

  const careers = parseCareerVideos(json, '/videos')
  expect(careers).toHaveLength(65)
  expect(careers.map((c) => c.id)).toEqual(
    Array.from({ length: 65 }, (_, i) => `career-${String(i + 1).padStart(2, '0')}`),
  )
  expect(careers[0]).toMatchObject({
    title: { mn: 'Геофизикч', en: 'Geophysicist' },
    poster: '/videos/careers/career-01-geophysicist.jpg',
    captions: '/videos/careers/career-01-geophysicist.mn.vtt',
    duration: 62.5,
  })
  // every poster and caption file the manifest names is really in the folder
  const files = new Set(
    Object.keys(import.meta.glob('../../public/videos/**/*.{jpg,vtt}')).map((k) =>
      k.replace('../../public', ''),
    ),
  )
  for (const a of [...shorts, ...careers])
    for (const f of [a.poster!, a.captions!]) expect(files.has(f), f).toBe(true)
})
