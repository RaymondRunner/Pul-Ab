
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Routes, Route } from 'react-router-dom'

import CryptoCard from '../components/CryptoCard'
import CryptoDetailPage from '../pages/CryptoDetailPage'
import { useFavoritesStore } from '../store/favoritesStores'
import { fetchCryptos } from '../services/cryptoService'

import type { Crypto } from '../types/crypto'

vi.mock('../services/cryptoService', () => ({
  fetchCryptos: vi.fn(),
}))

const bitcoin: Crypto = {
  id: 'bitcoin',
  name: 'Bitcoin',
  symbol: 'btc',
  price: 65000,
}

beforeEach(() => {
  vi.resetAllMocks()
  useFavoritesStore.setState({ favorites: [] })
  localStorage.clear()
})

describe('Favoritos', () => {
  it('permite marcar y desmarcar una criptomoneda', async () => {
    const user = userEvent.setup()

    render(
      <MemoryRouter>
        <CryptoCard crypto={bitcoin} currency="usd" />
      </MemoryRouter>
    )

    await user.click(
      screen.getByRole('button', { name: 'Marcar Favorita' })
    )

    expect(
      screen.getByRole('button', { name: 'Favorita' })
    ).toHaveAttribute('aria-pressed', 'true')

    await user.click(
      screen.getByRole('button', { name: 'Favorita' })
    )

    expect(
      screen.getByRole('button', { name: 'Marcar Favorita' })
    ).toHaveAttribute('aria-pressed', 'false')
  })

  it('comparte los favoritos entre listado y detalle', async () => {
    const user = userEvent.setup()

    vi.mocked(fetchCryptos).mockResolvedValue([bitcoin])

    render(
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route
            path="/"
            element={
              <CryptoCard crypto={bitcoin} currency="usd" />
            }
          />

          <Route
            path="/cryptomonedas/:id"
            element={<CryptoDetailPage />}
          />
        </Routes>
      </MemoryRouter>
    )

    await user.click(
      screen.getByRole('button', { name: 'Marcar Favorita' })
    )

    await user.click(
      screen.getByRole('link', { name: 'Ver detalles' })
    )

    expect(
      await screen.findByRole('button', { name: 'Favorita' })
    ).toHaveAttribute('aria-pressed', 'true')

    await user.click(
      screen.getByRole('button', { name: 'Favorita' })
    )

    await user.click(
      screen.getByRole('link', { name: 'Volver a cotizaciones' })
    )

    expect(
      screen.getByRole('button', { name: 'Marcar Favorita' })
    ).toHaveAttribute('aria-pressed', 'false')
  })
})
