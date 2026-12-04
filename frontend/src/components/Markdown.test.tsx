import { render } from '@testing-library/react'
import { Markdown } from './Markdown'

const red = (c: HTMLElement) =>
  [...c.querySelectorAll('strong > span.text-accent')].map((s) => s.textContent)

test('step labels are red, the rest of the bold text is not', () => {
  const { container } = render(
    <Markdown
      text={[
        '**Өгөгдсөн:** $T = 4$ хоног',
        '**Олох:** $N$',
        '**Томьёо:** хагас задралын хууль',
        '**Бодолт:**',
        '**Хариу: C) 12,5%**',
        '**Answer**: 5 m/s²',
      ].join('\n\n')}
    />,
  )
  expect(red(container)).toEqual(['Өгөгдсөн:', 'Олох:', 'Томьёо:', 'Бодолт:', 'Хариу:', 'Answer'])
  // the answer itself stays bold in the normal colour
  const answer = [...container.querySelectorAll('strong')].find((s) =>
    s.textContent?.includes('12,5%'),
  )
  expect(answer?.textContent).toBe('Хариу: C) 12,5%')
  expect(answer?.querySelector('.text-accent')?.textContent).toBe('Хариу:')
})

test('other bold words are not coloured', () => {
  const { container } = render(<Markdown text={'**Хүч** бол **Хариуцлага** биш'} />)
  expect(red(container)).toEqual([])
  expect(container.querySelectorAll('strong')).toHaveLength(2)
})

test('a label at the start of a line is red even without bold', () => {
  const { container } = render(
    <Markdown text={'Олох: $N$\n\nХариу: **C) 12,5%**\n\nОлох нь хэцүү'} />,
  )
  const labels = [...container.querySelectorAll('strong.text-accent')].map((s) => s.textContent)
  expect(labels).toEqual(['Олох:', 'Хариу:'])
})
