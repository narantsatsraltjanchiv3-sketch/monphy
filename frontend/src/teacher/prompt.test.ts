import {
  BASE_INSTRUCTION,
  buildSystemInstruction,
  CARE_RULE,
  buildUserParts,
  normalizeMath,
  quickPrompt,
  toGeminiContents,
  type ChatMsg,
} from './prompt'

const msg = (role: 'user' | 'model', text: string, extra: Partial<ChatMsg> = {}): ChatMsg => ({
  id: Math.random().toString(),
  role,
  text,
  createdAt: 0,
  ...extra,
})

describe('system instruction', () => {
  test('contains the MonPhy Teacher rules, the grade and the level', () => {
    const s = buildSystemInstruction(7, 'easy')
    expect(s).toContain(BASE_INSTRUCTION)
    expect(s).toContain('You are MonPhy Teacher')
    expect(s).toContain('Answer in the language the student writes in')
    expect(s).toContain('Stay on physics and school science only')
    expect(s).toContain('grade 7')
    expect(s).toContain('Level: EASY')
    expect(s).toContain('$...$')
  })

  test('answer styles: short by default, full only when chosen', () => {
    expect(buildSystemInstruction(9, 'medium')).toContain('Style: CALCULATION')
    expect(buildSystemInstruction(9, 'medium', 'answer')).toContain('Style: ANSWERS ONLY')
    const full = buildSystemInstruction(9, 'medium', 'full')
    expect(full).toContain('Style: FULL EXPLANATION')
    expect(full).toContain('guide them with hints first')
    expect(buildSystemInstruction(9, 'medium', 'answer')).not.toContain(
      'end with a short check question',
    )
    expect(buildSystemInstruction(9, 'medium')).toContain('Do not greet the student')
  })

  test('grade and difficulty change the instruction', () => {
    expect(buildSystemInstruction(12, 'hard')).toContain('grade 12')
    expect(buildSystemInstruction(12, 'hard')).toContain('Level: HARD')
    expect(buildSystemInstruction(9, 'medium')).toContain('Level: MEDIUM')
    expect(buildSystemInstruction(9, 'medium')).not.toBe(buildSystemInstruction(9, 'easy'))
  })
})

describe('quick buttons', () => {
  test('Mongolian and English texts, with the typed text appended', () => {
    expect(quickPrompt('solve', 'mn')).toBe('Энэ бодлогыг бодоход тусална уу.')
    expect(quickPrompt('check', 'en', '  v = 5 m/s  ')).toBe(
      'Please check my answer and tell me where any mistake is.\n\nv = 5 m/s',
    )
    expect(quickPrompt('similar', 'mn')).toContain('төстэй')
    expect(quickPrompt('simple', 'en')).toContain('simply')
  })
})

describe('user parts', () => {
  test('formula attachment adds its name, LaTeX and symbols as text', () => {
    const parts = buildUserParts(
      'Тайлбарлаач',
      [
        {
          kind: 'formula',
          formulaId: 'x',
          name: 'Ньютоны II хууль',
          latex: 'F = m a',
          symbols: ['$F$ — хүч (Н)'],
        },
      ],
      'mn',
    )
    expect(parts).toEqual([
      { text: 'Томьёо: Ньютоны II хууль\n$$F = m a$$\nТэмдэглэгээ:\n- $F$ — хүч (Н)' },
      { text: 'Тайлбарлаач' },
    ])
  })

  test('image attachment adds a caption line, then the image data', () => {
    const parts = buildUserParts(
      '',
      [{ kind: 'image', mimeType: 'image/jpeg', data: 'AAA', title: 'Speed', caption: 'v = s/t' }],
      'en',
    )
    expect(parts).toEqual([
      { text: 'Attached image (from the MonPhy library): Speed\nCaption: v = s/t' },
      { inlineData: { mimeType: 'image/jpeg', data: 'AAA' } },
    ])
  })

  test("a student's own photo is labelled as such", () => {
    const parts = buildUserParts(
      'Бодоорой',
      [{ kind: 'image', mimeType: 'image/jpeg', data: 'B' }],
      'mn',
    )
    expect(parts[0]).toEqual({ text: 'Хавсаргасан зураг (сурагчийн авсан):' })
    expect(parts[2]).toEqual({ text: 'Бодоорой' })
  })
})

describe('history sent to Gemini', () => {
  test('drops errors and empty answers, starts with the student, merges same-role turns', () => {
    const contents = toGeminiContents(
      [
        msg('model', 'old greeting'),
        msg('user', 'Q1'),
        msg('model', '', { error: 'server' }),
        msg('user', 'Q1 again'),
        msg('model', 'A1'),
        msg('user', 'Q2'),
      ],
      'en',
    )
    expect(contents).toEqual([
      { role: 'user', parts: [{ text: 'Q1' }, { text: 'Q1 again' }] },
      { role: 'model', parts: [{ text: 'A1' }] },
      { role: 'user', parts: [{ text: 'Q2' }] },
    ])
  })

  test('keeps only the last N messages', () => {
    const many = Array.from({ length: 50 }, (_, i) => msg(i % 2 ? 'model' : 'user', `m${i}`))
    const contents = toGeminiContents(many, 'en', 10)
    expect(contents.length).toBeLessThanOrEqual(10)
    expect(contents.at(-1)?.parts[0]).toEqual({ text: 'm49' })
    expect(contents[0].role).toBe('user')
  })
})

test('normalizeMath converts \\( \\) and \\[ \\] to dollars', () => {
  expect(normalizeMath('a \\(v = s/t\\) b \\[F = ma\\]')).toBe('a $v = s/t$ b $$F = ma$$')
})

test('a student in danger comes before physics: the care rule is last, with the helplines', () => {
  const s = buildSystemInstruction(9, 'medium', 'answer')
  expect(s.endsWith(CARE_RULE)).toBe(true)
  for (const n of ['108', '1800-2000', '102', '103']) expect(CARE_RULE).toContain(`**${n}**`)
})
