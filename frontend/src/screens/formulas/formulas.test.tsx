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

test('formulas home lists 9 topics with counts and a favorites entry', async () => {
  renderApp('/formulas')
  expect(await screen.findByRole('link', { name: /^Механик\d/ })).toHaveAttribute(
    'href',
    '/formulas/mechanics',
  )
  expect(screen.getByRole('link', { name: /Харьцангуйн тусгай онол/ })).toBeInTheDocument()
  expect(screen.getAllByRole('link', { name: /томьёо$/ }).length).toBeGreaterThanOrEqual(9)
  expect(screen.getByRole('link', { name: /Дуртай томьёо/ })).toHaveAttribute(
    'href',
    '/formulas/favorites',
  )
})

test('topic → formula detail with KaTeX, variables, usage, example and grades', async () => {
  renderApp('/formulas/mechanics')
  fireEvent.click(await screen.findByRole('link', { name: /Ньютоны II хууль/ }))

  expect(await screen.findByRole('heading', { name: 'Ньютоны II хууль' })).toBeInTheDocument()
  const display = screen.getByTestId('formula-display')
  expect(display.querySelector('.katex-display')).not.toBeNull()
  expect(screen.getByText('биед үйлчлэх тэнцүү үйлчлэгч хүч')).toBeInTheDocument()
  expect(screen.getByText('м/с²')).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'Хэзээ хэрэглэх вэ?' })).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'Жишээ' })).toBeInTheDocument()
  expect(screen.getByText('9-р анги')).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /AI багшаар тайлбарлуулах/ })).toBeDisabled()
})

test('copy puts the LaTeX on the clipboard', async () => {
  const writeText = vi.fn(async () => {})
  Object.assign(navigator, { clipboard: { writeText } })
  renderApp('/formulas/mechanics/mechanics-newton-2')
  fireEvent.click(await screen.findByRole('button', { name: 'Томьёо хуулах' }))
  expect(await screen.findByRole('button', { name: /Хуулагдлаа/ })).toBeInTheDocument()
  expect(writeText).toHaveBeenCalledWith('F = m a')
})

test('favorites: star a formula, it appears in Favorites and is saved', async () => {
  renderApp('/formulas/optics/optics-thin-lens')
  fireEvent.click(await screen.findByRole('button', { name: 'Дуртайд нэмэх' }))
  expect(screen.getByRole('button', { name: 'Дуртайгаас хасах' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  expect(JSON.parse(localStorage.getItem('monphy.favorites.formulas')!)).toEqual([
    'optics-thin-lens',
  ])

  fireEvent.click(screen.getAllByRole('link', { name: 'Томьёо' })[0])
  fireEvent.click(await screen.findByRole('link', { name: /Дуртай томьёо/ }))
  const item = await screen.findByRole('link', { name: /Нимгэн линзийн томьёо/ })
  fireEvent.click(within(item.closest('li')!).getByRole('button', { name: 'Дуртайгаас хасах' }))
  expect(await screen.findByText(/Одоогоор хадгалсан томьёо алга/)).toBeInTheDocument()
})

test('search inside a topic and across all topics; English UI', async () => {
  renderApp('/formulas/electricity')
  fireEvent.change(await screen.findByLabelText('Томьёо хайх'), { target: { value: 'Ом' } })
  expect(
    await screen.findByRole('link', { name: /^Хэлхээний хэсгийн Омын хууль/ }),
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
