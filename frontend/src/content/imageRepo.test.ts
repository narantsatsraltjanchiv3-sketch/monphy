import { IMAGES, TOPICS } from './images'
import { getGradeSummaries, getImage, getImages, getTopics, searchImages } from './imageRepo'
import { GRADES, type Grade } from './types'

describe('content model', () => {
  test('grades 6 to 12, each with at least 3 topics', async () => {
    const summaries = await getGradeSummaries()
    expect(summaries.map((s) => s.grade)).toEqual([6, 7, 8, 9, 10, 11, 12])
    for (const s of summaries) {
      expect(s.topicCount).toBeGreaterThanOrEqual(3)
      expect(s.imageCount).toBeGreaterThan(0)
    }
  })

  test('every image has all fields in both languages', () => {
    for (const img of IMAGES) {
      for (const field of [img.title, img.description]) {
        expect(field.mn.trim(), img.id).not.toBe('')
        expect(field.en.trim(), img.id).not.toBe('')
        expect(field.mn, `${img.id} mn should be Cyrillic`).toMatch(/[А-Яа-яӨөҮүЁё]/)
      }
      expect(img.src).toBeTruthy()
      expect(img.width).toBeGreaterThan(0)
      expect(img.height).toBeGreaterThan(0)
      expect(img.tags.length).toBeGreaterThan(0)
    }
  })

  test('ids follow the file naming rule grade-topic-number and are unique', () => {
    const ids = IMAGES.map((i) => i.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const img of IMAGES)
      expect(img.id).toMatch(new RegExp(`^${img.grade}-${img.topicId}-\\d{2}$`))
  })

  test('every image belongs to a topic of its own grade', () => {
    for (const img of IMAGES)
      expect(
        TOPICS.some((t) => t.grade === img.grade && t.id === img.topicId),
        img.id,
      ).toBe(true)
  })

  test('topic ids are unique within a grade and kebab-case', () => {
    for (const g of GRADES) {
      const ids = TOPICS.filter((t) => t.grade === g).map((t) => t.id)
      expect(new Set(ids).size).toBe(ids.length)
      for (const id of ids) expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
    }
  })
})

describe('getImages', () => {
  test('filters by grade and topic', async () => {
    const all7 = await getImages(7)
    expect(all7.length).toBeGreaterThan(0)
    expect(all7.every((i) => i.grade === 7)).toBe(true)

    const motion = await getImages(7, 'motion')
    expect(motion.length).toBeGreaterThan(0)
    expect(motion.every((i) => i.grade === 7 && i.topicId === 'motion')).toBe(true)
    expect(motion.length).toBeLessThan(all7.length)
  })

  test('unknown topic or grade gives an empty list', async () => {
    expect(await getImages(7, 'no-such-topic')).toEqual([])
    expect(await getImages(5 as Grade)).toEqual([])
  })

  test('getTopics and getImage', async () => {
    expect((await getTopics(9)).map((t) => t.id)).toEqual([
      'electric-current',
      'magnetism',
      'waves-sound',
    ])
    expect((await getImage('10-dynamics-01'))?.title.en).toBe("Newton's second law")
    expect(await getImage('nope')).toBeUndefined()
  })
})

describe('searchImages', () => {
  test('finds Mongolian and English words, case-insensitive', async () => {
    expect((await searchImages('Соронз')).some((i) => i.topicId === 'magnetism')).toBe(true)
    expect((await searchImages('PRISM')).map((i) => i.id)).toContain('12-wave-optics-02')
  })

  test('all words must match', async () => {
    const res = await searchImages('хурд график')
    expect(res.length).toBeGreaterThan(0)
    expect(res.every((i) => /график|graph/i.test(i.title.mn + i.title.en + i.tags.join(' ')))).toBe(
      true,
    )
  })

  test('can be limited to one grade; empty query returns nothing', async () => {
    expect((await searchImages('энерги', 10)).every((i) => i.grade === 10)).toBe(true)
    expect(await searchImages('   ')).toEqual([])
  })
})
