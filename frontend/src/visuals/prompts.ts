/** What we ask Gemini for when it draws diagrams, animations and illustrations. */
type Lang = 'mn' | 'en'

const language = (lang: Lang) =>
  lang === 'mn'
    ? 'Write every label and caption in Mongolian (Cyrillic), with units the Mongolian way (м/с, Н, Дж) and decimal commas.'
    : 'Write every label and caption in English with SI units.'

export const VISUAL_SYSTEM =
  'You are the MonPhy physics illustrator for grade 6 to 12 students in Mongolia. ' +
  'You produce correct, clear, textbook-quality physics visuals. Physics must be correct; use SI units. ' +
  'Only physics and school science. Reply with ONE code block and nothing else.'

export function diagramPrompt(topic: string, lang: Lang): string {
  return [
    `Draw ONE clean SVG diagram that explains this physics idea for a student:\n"""${topic.trim()}"""`,
    'Rules:',
    '- Output only one ```svg code block with a single <svg> element.',
    '- Use viewBox="0 0 800 500", width="800" height="500", a white background rectangle.',
    '- Clear labelled arrows (define arrowheads with <marker> in <defs>), forces, rays, circuits or graphs as appropriate.',
    '- Style: calm and clean. Black (#111111) lines and text, ONE accent colour red (#E11D2E) for the key quantity, light grey (#e6e6e6) helpers. font-family="sans-serif", font sizes 16-24.',
    '- Include the key formula as text in the diagram.',
    '- Do NOT use <script>, event handlers, <foreignObject>, <image>, <a>, animations, external fonts, links or URLs.',
    '- Keep it under 15 KB.',
    `- ${language(lang)}`,
  ].join('\n')
}

export function animationPrompt(topic: string, lang: Lang): string {
  return [
    `Make ONE small physics animation that shows this idea for a student:\n"""${topic.trim()}"""`,
    'Rules:',
    '- Output only one ```html code block with a complete, self-contained HTML document.',
    '- Use a single full-window <canvas> (resize with the window) and plain JavaScript with requestAnimationFrame and a time step dt in seconds.',
    '- Physically correct motion (SI units, g = 9.8 m/s²). Show the key formula and live values as text.',
    '- Style: white background, near-black text, red (#E11D2E) for the main object, blue (#2563eb) for vectors.',
    '- NO external scripts, fonts, images, network requests, storage, cookies, alert/prompt, or links.',
    '- REQUIRED control contract: define',
    '  window.MONPHY = { params: [ { name, label_mn, label_en, min, max, step, value, unit } ], play(), pause(), reset(), set(name, value) }',
    '  with 1 to 3 params for the main physical quantities (for example speed, angle, mass, length). set() must apply the new value and restart. Start playing.',
    '- Keep it under 250 lines.',
    `- ${language(lang)}`,
  ].join('\n')
}

export function illustrationPrompt(topic: string, lang: Lang): string {
  return [
    `Create a clear, friendly textbook-style illustration explaining this physics idea for a school student: ${topic.trim()}.`,
    'White background, clean flat style, labelled with arrows. Physically correct. No photos of real people.',
    language(lang),
  ].join(' ')
}
