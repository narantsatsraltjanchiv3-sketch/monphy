import { fireEvent, screen, waitFor, within } from '@testing-library/react'
import i18n from '../../i18n'
import { resetFavoritesCache } from '../../lib/favorites'
import { renderApp, signInStored } from '../../test/helpers'

beforeEach(async () => {
  localStorage.clear()
  resetFavoritesCache()
  await i18n.changeLanguage('mn')
  signInStored()
})

test('formulas home lists the 12 topics, favorites and the physical constants', async () => {
  renderApp('/formulas')
  expect(await screen.findByRole('link', { name: /^Механик: Кинематик\d/ })).toHaveAttribute(
    'href',
    '/formulas/kinematics',
  )
  expect(screen.getByRole('link', { name: /Астрофизик ба Космологи/ })).toHaveAttribute(
    'href',
    '/formulas/astrophysics',
  )
  expect(screen.getAllByRole('link', { name: /томьёо$/ }).length).toBeGreaterThanOrEqual(12)
  expect(screen.getByRole('link', { name: /Дуртай томьёо/ })).toHaveAttribute(
    'href',
    '/formulas/favorites',
  )
  const constants = await screen.findByRole('region', { name: 'Физикийн тогтмолууд' })
  expect(within(constants).getByText('Гравитацийн тогтмол')).toBeInTheDocument()
  expect(within(constants).getAllByRole('listitem')).toHaveLength(12)
})

test('topic shows its description; formula detail with KaTeX, variables, usage, example and grades', async () => {
  renderApp('/formulas/kinematics')
  expect(await screen.findByText(/Хүчний үйлчлэлийг тооцохгүйгээр/)).toBeInTheDocument()
  fireEvent.click(await screen.findByRole('link', { name: /Жигд хөдөлгөөний хурд/ }))

  expect(await screen.findByRole('heading', { name: 'Жигд хөдөлгөөний хурд' })).toBeInTheDocument()
  expect(screen.getByTestId('formula-display').querySelector('.katex-display')).not.toBeNull()
  expect(screen.getByText('туулах зам')).toBeInTheDocument()
  expect(screen.getAllByText('м/с').length).toBeGreaterThan(0)
  expect(screen.getByRole('heading', { name: 'Хэзээ хэрэглэх вэ?' })).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'Жишээ' })).toBeInTheDocument()
  expect(screen.getByText('7-р анги')).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /AI багшаар тайлбарлуулах/ })).toBeEnabled()
})

test('formulas without a worked example simply hide those sections', async () => {
  renderApp('/formulas/dynamics/dynamics-06')
  expect(await screen.findByRole('heading', { name: 'Нэгдүгээр сансрын хурд' })).toBeInTheDocument()
  expect(screen.getByText('тойрог замын хурд')).toBeInTheDocument()
  expect(screen.queryByRole('heading', { name: 'Жишээ' })).not.toBeInTheDocument()
  expect(screen.queryByText(/Ихэвчлэн судалдаг/)).not.toBeInTheDocument()
})

test('copy puts the LaTeX on the clipboard; English view uses English subscripts', async () => {
  const writeText = vi.fn(async () => {})
  Object.assign(navigator, { clipboard: { writeText } })
  renderApp('/formulas/dynamics/dynamics-03')
  fireEvent.click(await screen.findByRole('button', { name: 'Томьёо хуулах' }))
  expect(await screen.findByRole('button', { name: /Хуулагдлаа/ })).toBeInTheDocument()
  expect(writeText).toHaveBeenLastCalledWith('F_{\\text{үр}} = \\mu N')

  await i18n.changeLanguage('en')
  // the button shows "Copied" for 2 s first
  fireEvent.click(await screen.findByRole('button', { name: 'Copy formula' }, { timeout: 3000 }))
  await waitFor(() => expect(writeText).toHaveBeenLastCalledWith('F_{\\text{f}} = \\mu N'))
  expect(screen.getByRole('heading', { name: 'Kinetic Friction Force' })).toBeInTheDocument()
})

test('favorites: star a formula, it appears in Favorites and is saved', async () => {
  renderApp('/formulas/optics/optics-04')
  fireEvent.click(await screen.findByRole('button', { name: 'Дуртайд нэмэх' }))
  expect(screen.getByRole('button', { name: 'Дуртайгаас хасах' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  expect(JSON.parse(localStorage.getItem('monphy.favorites.formulas')!)).toEqual(['optics-04'])

  fireEvent.click(screen.getAllByRole('link', { name: 'Томьёо' })[0])
  fireEvent.click(await screen.findByRole('link', { name: /Дуртай томьёо/ }))
  const item = await screen.findByRole('link', { name: /Нимгэн линзийн томьёо/ })
  fireEvent.click(within(item.closest('li')!).getByRole('button', { name: 'Дуртайгаас хасах' }))
  expect(await screen.findByText(/Одоогоор хадгалсан томьёо алга/)).toBeInTheDocument()
})

test('search inside a topic and across all topics; English UI', async () => {
  renderApp('/formulas/electromagnetism')
  fireEvent.change(await screen.findByLabelText('Томьёо хайх'), { target: { value: 'Омын' } })
  expect(
    await screen.findByRole('link', { name: /^Гүйдлийн хүч ба Омын хууль/ }),
  ).toBeInTheDocument()
  await waitFor(() =>
    expect(screen.queryByRole('link', { name: /Кулоны хууль/ })).not.toBeInTheDocument(),
  )

  await i18n.changeLanguage('en')
  fireEvent.change(screen.getByLabelText('Search formulas'), { target: { value: 'zzzz' } })
  expect(await screen.findByText(/No formulas found/)).toBeInTheDocument()
})

test('unknown topic or formula goes back safely', async () => {
  renderApp('/formulas/nope')
  expect(await screen.findByRole('heading', { name: 'Физикийн томьёо' })).toBeInTheDocument()
})
