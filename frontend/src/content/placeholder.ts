/**
 * Generates simple placeholder SVG images (until the real images are uploaded).
 * Each shows the key symbol/formula and the file name it will be replaced by.
 */
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export const PLACEHOLDER_W = 800
export const PLACEHOLDER_H = 600

export function placeholderSvg(id: string, symbol: string, grade: number): string {
  const W = PLACEHOLDER_W
  const H = PLACEHOLDER_H
  const size = symbol.length > 10 ? 64 : symbol.length > 5 ? 88 : 120
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<defs><pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#ececec" stroke-width="2"/></pattern></defs>
<rect width="${W}" height="${H}" fill="#fff"/><rect width="${W}" height="${H}" fill="url(#g)"/>
<rect x="24" y="24" rx="20" width="96" height="44" fill="#E11D2E"/>
<text x="72" y="54" font-family="Inter,Arial,sans-serif" font-size="24" font-weight="700" fill="#fff" text-anchor="middle">${grade}</text>
<text x="${W / 2}" y="${H / 2 + size / 3}" font-family="Inter,Arial,sans-serif" font-size="${size}" font-weight="700" fill="#111" text-anchor="middle">${esc(symbol)}</text>
<text x="${W / 2}" y="${H - 40}" font-family="ui-monospace,Menlo,monospace" font-size="22" fill="#8a8a8a" text-anchor="middle">${esc(id)}.webp · placeholder</text>
</svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}
