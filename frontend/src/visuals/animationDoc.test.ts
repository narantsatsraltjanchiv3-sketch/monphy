import { ANIMATION_CSP, buildAnimationDoc } from './animationDoc'

const parse = (html: string) => new DOMParser().parseFromString(html, 'text/html')

describe('buildAnimationDoc', () => {
  const evil = `<!doctype html><html><head>
    <meta http-equiv="refresh" content="0;url=https://evil.example">
    <base href="https://evil.example/">
    <link rel="stylesheet" href="https://evil.example/a.css">
    <script src="https://evil.example/x.js"></script>
    <style>@import url(https://evil.example/b.css); body{color:red}</style>
  </head><body>
    <canvas id="c"></canvas>
    <img src="https://evil.example/pixel.png"><img src="data:image/png;base64,AAAA">
    <iframe src="https://evil.example"></iframe><object data="x"></object><embed src="y">
    <form action="https://evil.example"><input></form>
    <a href="https://evil.example" ping="https://evil.example/p">link</a>
    <script>window.MONPHY = { params: [] }</script>
  </body></html>`

  test('the Content-Security-Policy comes first and blocks the network', () => {
    const out = buildAnimationDoc(evil, 'mn')
    const head = parse(out).head
    expect(head.children[0].getAttribute('charset')).toBe('utf-8')
    expect(head.children[1].getAttribute('http-equiv')).toBe('Content-Security-Policy')
    expect(head.children[1].getAttribute('content')).toBe(ANIMATION_CSP)
    expect(ANIMATION_CSP).toContain("default-src 'none'")
    expect(ANIMATION_CSP).toContain("connect-src 'none'")
    expect(ANIMATION_CSP).toContain("form-action 'none'")
    expect(ANIMATION_CSP).not.toMatch(/https?:/)
  })

  test('strips everything that could navigate or load from the internet', () => {
    const out = buildAnimationDoc(evil, 'mn')
    expect(out).not.toContain('evil.example')
    const doc = parse(out)
    expect(
      doc.querySelector(
        'meta[http-equiv="refresh"], base, link, iframe, object, embed, form, script[src]',
      ),
    ).toBeNull()
    expect(doc.querySelector('img[src^="data:"]')).not.toBeNull() // local data images are fine
    expect(doc.querySelector('canvas#c')).not.toBeNull()
    expect(out).toContain('window.MONPHY = { params: [] }') // the animation code itself stays
  })

  test('injects the bridge with the language and blocks dialogs/popups', () => {
    const out = buildAnimationDoc('<canvas></canvas><script>1</script>', 'en')
    expect(out).toContain('window.MONPHY_LANG = "en"')
    expect(out).toContain("source = 'monphy-anim'")
    expect(out).toContain("d.source !== 'monphy-host'")
    expect(out).toContain('window.open = function(){ return null; }')
  })

  test('wraps a bare SVG animation in a document', () => {
    const out = buildAnimationDoc('<svg viewBox="0 0 10 10"><circle r="2"/></svg>', 'mn')
    expect(parse(out).querySelector('body > svg')).not.toBeNull()
  })

  test('rejects huge input', () => {
    expect(() => buildAnimationDoc('x'.repeat(200_000), 'mn')).toThrow(/too-big/)
  })
})
