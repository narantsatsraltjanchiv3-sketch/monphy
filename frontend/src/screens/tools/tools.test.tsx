import { fireEvent, screen, within } from '@testing-library/react'
import i18n from '../../i18n'
import { renderApp, signInStored } from '../../test/helpers'

beforeEach(async () => {
  localStorage.clear()
  document.documentElement.removeAttribute('data-theme')
  await i18n.changeLanguage('mn')
  signInStored()
})

test('home links to the tools and shows the tip or problem of the day', async () => {
  renderApp('/home')
  expect(await screen.findByRole('link', { name: /^Тооны машин/ })).toHaveAttribute(
    'href',
    '/tools',
  )
  const daily = screen.getByRole('region', { name: /Өнөөдрийн (зөвлөгөө|бодлого)/ })
  fireEvent.click(within(daily).getByRole('button', { name: 'Дараагийнх' }))
  // after "next" the heading no longer says "today"
  expect(within(daily).getByRole('heading', { name: /^(Зөвлөгөө|Бодлого)$/ })).toBeInTheDocument()
})

test('a problem of the day can show its answer', async () => {
  renderApp('/home')
  const daily = await screen.findByRole('region', { name: /Өнөөдрийн (зөвлөгөө|бодлого)/ })
  // tips and problems alternate, so one of the next two is a problem
  if (!within(daily).queryByRole('button', { name: 'Хариуг харах' }))
    fireEvent.click(within(daily).getByRole('button', { name: 'Дараагийнх' }))
  fireEvent.click(within(daily).getByRole('button', { name: 'Хариуг харах' }))
  expect(within(daily).getByText(/Хариу:/)).toBeInTheDocument()
  expect(within(daily).getByRole('button', { name: 'Хариуг нуух' })).toHaveAttribute(
    'aria-expanded',
    'true',
  )
})

test('tools hub links to the three tools', async () => {
  renderApp('/tools')
  expect(await screen.findByRole('link', { name: /Нэгж хувиргагч/ })).toHaveAttribute(
    'href',
    '/tools/converter',
  )
  expect(screen.getByRole('link', { name: /Тооны машин/ })).toHaveAttribute(
    'href',
    '/tools/calculator',
  )
  expect(screen.getByRole('link', { name: /толь бичиг/ })).toHaveAttribute(
    'href',
    '/tools/dictionary',
  )
})

test('unit converter: 72 km/h = 20 m/s, swap, and a decimal comma', async () => {
  renderApp('/tools/converter')
  fireEvent.change(await screen.findByLabelText('Хэмжигдэхүүн'), { target: { value: 'speed' } })
  fireEvent.change(screen.getByLabelText('Аль нэгжээс'), { target: { value: 'kmh' } })
  fireEvent.change(screen.getByLabelText('Аль нэгж рүү'), { target: { value: 'mps' } })
  fireEvent.change(screen.getByLabelText('Утга'), { target: { value: '72' } })
  expect(document.querySelector('output')).toHaveTextContent(/^20$/)
  fireEvent.click(screen.getByRole('button', { name: 'Солих' }))
  fireEvent.change(screen.getByLabelText('Утга'), { target: { value: '2,5' } })
  expect(document.querySelector('output')).toHaveTextContent('9')
  fireEvent.change(screen.getByLabelText('Утга'), { target: { value: 'abc' } })
  expect(screen.getByRole('alert')).toHaveTextContent(/Тоо бичнэ үү/)
})

test('unit converter: "In all units" lists mass from the heaviest unit to the lightest', async () => {
  renderApp('/tools/converter')
  fireEvent.change(await screen.findByLabelText('Хэмжигдэхүүн'), { target: { value: 'mass' } })
  const all = screen.getByRole('region', { name: 'Бүх нэгжээр' })
  const names = within(all)
    .getAllByRole('listitem')
    .map((li) => li.firstElementChild?.textContent)
  expect(names).toEqual(['тонн', 'килограмм', 'фунт', 'грамм', 'миллиграмм', 'атомын массын нэгж'])
})

test('calculator: keys, live result, errors and constants', async () => {
  renderApp('/tools/calculator')
  const input = await screen.findByLabelText('Илэрхийлэл')
  fireEvent.change(input, { target: { value: '2 × sin(30) + 5^2' } })
  expect(screen.getByText('= 26')).toBeInTheDocument()
  fireEvent.keyDown(input, { key: 'Enter' })
  expect(input).toHaveValue('26')
  expect(screen.getByRole('region', { name: 'Түүх' })).toHaveTextContent('26')
  fireEvent.click(screen.getByRole('button', { name: 'Бүгдийг арилгах' }))
  fireEvent.change(input, { target: { value: '1/0' } })
  fireEvent.click(screen.getByRole('button', { name: '=' }))
  expect(screen.getByText('Тэгд хуваах боломжгүй')).toBeInTheDocument()
  // RAD mode
  fireEvent.click(screen.getByRole('button', { name: 'РАД' }))
  fireEvent.change(input, { target: { value: 'cos(π)' } })
  expect(screen.getByText('= -1')).toBeInTheDocument()
})

test('dictionary: search in either language and filter by topic', async () => {
  renderApp('/tools/dictionary')
  fireEvent.change(await screen.findByRole('searchbox'), { target: { value: 'density' } })
  expect(screen.getByRole('heading', { name: 'Нягт' })).toBeInTheDocument()
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'zzzz' } })
  expect(screen.getByText(/Нэр томьёо олдсонгүй/)).toBeInTheDocument()
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: '' } })
  fireEvent.click(screen.getByRole('button', { name: 'Гэрэл' }))
  expect(screen.getByRole('button', { name: 'Гэрэл' })).toHaveAttribute('aria-pressed', 'true')
  expect(screen.queryByRole('heading', { name: 'Нягт' })).not.toBeInTheDocument()
})

test('settings: dark mode switch sets the theme and remembers it', async () => {
  renderApp('/settings')
  fireEvent.click(await screen.findByRole('button', { name: 'Бараан' }))
  expect(document.documentElement.dataset.theme).toBe('dark')
  expect(localStorage.getItem('monphy.theme')).toBe('dark')
  fireEvent.click(screen.getByRole('button', { name: 'Цайвар' }))
  expect(document.documentElement.dataset.theme).toBe('light')
  fireEvent.click(screen.getByRole('button', { name: 'Автомат' }))
  expect(localStorage.getItem('monphy.theme')).toBeNull()
  expect(screen.queryByText('Интернэтгүй горим')).not.toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'Апп суулгах' })).toBeInTheDocument()
})

test('formulas page has the SI units table and the vectors topic', async () => {
  renderApp('/formulas')
  const units = await screen.findByRole('region', { name: 'Нэгжүүд (SI)' })
  expect(within(units).getByText('ньютон')).toBeInTheDocument()
  // other common units, non-SI units with their SI value, and every prefix from tera to pico
  expect(within(units).getByText('Бусад түгээмэл нэгжүүд')).toBeInTheDocument()
  expect(within(units).getByText('Нягт')).toBeInTheDocument()
  expect(within(units).getByText('Системийн бус нэгжүүд ба СИ рүү шилжүүлэх')).toBeInTheDocument()
  expect(within(units).getByText('= 1/3,6 м/с (36 км/ц = 10 м/с)')).toBeInTheDocument()
  expect(within(units).getByText('T = t + 273 К')).toBeInTheDocument()
  expect(within(units).getByText('= 3,6·10⁶ Ж')).toBeInTheDocument()
  expect(within(units).getByText(/^дека/)).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /^Вектор/ })).toHaveAttribute('href', '/formulas/vectors')
})

test('no 18+ note on the welcome screen; the safety page still opens', async () => {
  localStorage.clear()
  renderApp('/welcome')
  expect(await screen.findByRole('heading', { level: 1 })).toBeInTheDocument()
  expect(screen.queryByRole('complementary', { name: '18 нас хүрээгүй сурагчдад' })).toBeNull()
  renderApp('/safety')
  expect(
    await screen.findByRole('heading', { name: /18 нас хүрээгүй сурагчид болон эцэг эхчүүдэд/ }),
  ).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'AI багш' })).toBeInTheDocument()
})
