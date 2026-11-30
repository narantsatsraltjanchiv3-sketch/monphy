import { render } from '@testing-library/react'
import { MathText } from './Tex'

test('MathText renders inline math and keeps a Mongolian suffix attached', () => {
  const { container } = render(<MathText text="үр дүн хэзээ ч $c$-ээс хэтрэхгүй, $v = 5$ м/с." />)
  const groups = container.querySelectorAll('span.whitespace-nowrap')
  expect(groups).toHaveLength(2)
  expect(groups[0].textContent).toMatch(/-ээс$/)
  expect(groups[1].textContent).not.toMatch(/м\/с/) // space before the unit: normal wrapping
  expect(container.querySelectorAll('.katex')).toHaveLength(2)
  expect(container.textContent).toContain('хэтрэхгүй')
})
