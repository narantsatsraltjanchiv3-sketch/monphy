import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import './i18n'
import App from './App'

test('renders the MonPhy name', () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>,
  )
  expect(screen.getByRole('heading', { name: 'MonPhy' })).toBeInTheDocument()
})
