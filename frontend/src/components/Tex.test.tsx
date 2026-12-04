import { render } from '@testing-library/react'
import { MathText } from './Tex'

test('MathText renders inline math and keeps a Mongolian suffix attached', () => {
  const { container } = render(<MathText text="үр дүн хэзээ ч $c$-ээс хэтрэхгүй, $v = 5$ м/с." />)
  const groups = container.querySelectorAll('span.whitespace-nowrap')
  expect(groups).toHaveLength(1) // only math with a glued suffix is kept on one line
  expect(groups[0].textContent).toMatch(/-ээс$/)
  expect(container.querySelectorAll('.katex')).toHaveLength(2)
  expect(container.textContent).toContain('хэтрэхгүй')
})
