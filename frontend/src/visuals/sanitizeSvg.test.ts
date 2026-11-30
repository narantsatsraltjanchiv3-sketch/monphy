import { VisualError } from './errors'
import { extractHtml, extractSvg } from './extract'
import { sanitizeSvg } from './sanitizeSvg'

const wrap = (inner: string, attrs = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" ${attrs}><rect width="100" height="100" fill="#fff"/>${inner}</svg>`

/** Real-world SVG attack tricks. None of these may survive. */
const ATTACKS: [string, string, RegExp][] = [
  ['<script>', wrap('<script>alert(1)</script>'), /<script|alert/i],
  [
    'script with CDATA',
    wrap('<script><![CDATA[fetch("https://evil.example")]]></script>'),
    /script|evil/i,
  ],
  ['onload on root', wrap('', 'onload="alert(1)"'), /onload|alert/i],
  ['onclick on shape', wrap('<circle r="5" onclick="steal()"/>'), /onclick|steal/i],
  ['onmouseover uppercase', wrap('<rect ONMOUSEOVER="x()" width="1" height="1"/>'), /onmouseover/i],
  [
    'javascript: link',
    wrap('<a href="javascript:alert(1)"><text>hi</text></a>'),
    /javascript|<a[\s>]/i,
  ],
  [
    'xlink javascript',
    wrap('<a xlink:href="javascript:alert(1)"><text>hi</text></a>'),
    /javascript/i,
  ],
  [
    'foreignObject + iframe',
    wrap('<foreignObject><iframe src="https://evil.example"></iframe></foreignObject>'),
    /foreignObject|iframe|evil/i,
  ],
  [
    'external <image>',
    wrap('<image href="https://evil.example/track.png" width="10" height="10"/>'),
    /<image|evil/i,
  ],
  ['<use> external sprite', wrap('<use href="https://evil.example/s.svg#x"/>'), /evil/i],
  [
    'SMIL sets href to javascript',
    wrap('<a><animate attributeName="href" to="javascript:alert(1)"/><text>x</text></a>'),
    /animate|javascript/i,
  ],
  [
    'SMIL <set> adds handler',
    wrap('<rect width="5" height="5"><set attributeName="onmouseover" to="alert(1)"/></rect>'),
    /<set|onmouseover|alert/i,
  ],
  [
    'style url() beacon',
    wrap('<rect width="5" height="5" style="fill:url(https://evil.example/x)"/>'),
    /evil/i,
  ],
  [
    'fill url() beacon',
    wrap('<rect width="5" height="5" fill="url(https://evil.example/x#g)"/>'),
    /evil/i,
  ],
  [
    '<style> @import',
    wrap('<style>@import url("https://evil.example/a.css"); rect{fill:red}</style>'),
    /evil|@import/i,
  ],
  [
    '<style> background url',
    wrap('<style>rect{fill:url(https://evil.example/p)}</style>'),
    /evil/i,
  ],
  [
    'data:text/html href',
    wrap('<a href="data:text/html,<script>alert(1)</script>"><text>x</text></a>'),
    /data:text\/html|alert/i,
  ],
  [
    'embedded <iframe>',
    wrap('<iframe srcdoc="<script>alert(1)</script>"></iframe>'),
    /iframe|alert/i,
  ],
]

describe('sanitizeSvg removes every attack', () => {
  test.each(ATTACKS)('%s', (_name, input, forbidden) => {
    const out = sanitizeSvg(input)
    expect(out).not.toMatch(forbidden)
    expect(out.startsWith('<svg')).toBe(true)
  })
})

describe('sanitizeSvg keeps good diagrams working', () => {
  test('keeps shapes, text, markers and local #references', () => {
    const good = wrap(
      '<defs><marker id="arr" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#E11D2E"/></marker><linearGradient id="g"><stop offset="0" stop-color="#fff"/></linearGradient></defs>' +
        '<line x1="10" y1="50" x2="90" y2="50" stroke="#111" marker-end="url(#arr)"/>' +
        '<rect x="5" y="5" width="20" height="20" fill="url(#g)"/>' +
        '<text x="50" y="90" font-family="sans-serif">F = ma — хүч</text>',
    )
    const out = sanitizeSvg(good)
    expect(out).toContain('marker-end="url(#arr)"')
    expect(out).toContain('fill="url(#g)"')
    expect(out).toContain('F = ma — хүч')
    expect(out).toContain('<marker')
  })

  test('adds xmlns and a size so it works inside <img>', () => {
    const out = sanitizeSvg('<svg viewBox="0 0 640 400"><circle cx="5" cy="5" r="3"/></svg>')
    expect(out).toContain('xmlns="http://www.w3.org/2000/svg"')
    expect(out).toContain('width="640"')
    expect(out).toContain('height="400"')
  })

  test('rejects things that are not SVG, empty SVG, or huge input', () => {
    expect(() => sanitizeSvg('<div>hello</div>')).toThrow(VisualError)
    expect(() =>
      sanitizeSvg('<svg xmlns="http://www.w3.org/2000/svg"><script>x</script></svg>'),
    ).toThrow(VisualError)
    expect(() => sanitizeSvg(wrap('<rect/>'.repeat(40000)))).toThrow(/too-big/)
  })
})

describe('extracting code from Gemini answers', () => {
  test('svg from a fenced block or bare text', () => {
    expect(extractSvg('Here:\n```svg\n<svg viewBox="0 0 1 1"><rect/></svg>\n```\nDone')).toBe(
      '<svg viewBox="0 0 1 1"><rect/></svg>',
    )
    expect(extractSvg('blah <svg><g/></svg> blah')).toBe('<svg><g/></svg>')
    expect(() => extractSvg('no diagram here')).toThrow(VisualError)
  })

  test('html from a fenced block', () => {
    expect(
      extractHtml('```html\n<!doctype html><html><body><canvas></canvas></body></html>\n```'),
    ).toContain('<canvas>')
    expect(() => extractHtml('Sorry, I cannot.')).toThrow(VisualError)
  })
})
