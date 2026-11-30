import { pickSample, sampleDoc, SAMPLES, sampleSource } from './samples'

test('there are exactly the 6 required samples, with names in both languages', () => {
  expect(SAMPLES.map((s) => s.id)).toEqual([
    'projectile',
    'pendulum',
    'spring',
    'freefall',
    'refraction',
    'circuit',
  ])
  for (const s of SAMPLES) {
    expect(s.name.mn).toMatch(/[А-Яа-яӨөҮү]/)
    expect(s.name.en).toBeTruthy()
  }
})

test.each(SAMPLES.map((s) => s.id))(
  '%s: follows the MONPHY contract and has bilingual labels',
  (id) => {
    const src = sampleSource(id)
    expect(src).toContain('window.SIM')
    expect(src).toContain('window.MONPHY = {')
    expect(src).toMatch(/label_mn: '[^']+', label_en: '[^']+'/)
    expect(src).toMatch(/L\('[^']+', '[^']+'\)/)
    expect(src).not.toMatch(/https?:\/\//)
    const doc = sampleDoc(id, 'mn')
    expect(doc).toContain('Content-Security-Policy')
    expect(doc).toContain('window.MONPHY_LANG = "mn"')
  },
)

test('pickSample matches topics in both languages', () => {
  expect(pickSample('Математик дүүжингийн үе')).toBe('pendulum')
  expect(pickSample('Snell refraction of light')).toBe('refraction')
  expect(pickSample("Ohm's law for a complete circuit")).toBe('circuit')
  expect(pickSample('Хэвтээ шидэлт')).toBe('projectile')
  expect(pickSample('Гукийн хууль, пүрш')).toBe('spring')
  expect(pickSample('Чөлөөт уналт')).toBe('freefall')
  expect(pickSample('Физикийн томьёо')).toBeNull() // "томьёо" must not match Ohm
  expect(pickSample('Энтропи')).toBeNull()
})
