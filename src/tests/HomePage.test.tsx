
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'

import HomePage from '../pages/HomePage'
import { fetchCryptos } from '../services/cryptoService'
import { useFavoritesStore } from '../store/favoritesStores'

import type { Crypto } from '../types/crypto'

vi.mock('../services/cryptoService', () => ({
  fetchCryptos: vi.fn(),
}))

const mockCryptos: Crypto[] = [
  {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'btc',
    price: 65000,
  },
  {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'eth',
    price: 3500,
  },
  {
    id: 'solana',
    name: 'Solana',
    symbol: 'sol',
    price: 150,
  },
]

beforeEach(() => {
  vi.resetAllMocks()
  useFavoritesStore.setState({ favorites: [] })
  localStorage.clear()
})

function renderHomePage() {
  return render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>
  )
}

describe('Consulta de criptomonedas', () => {
  it('muestra la carga y posteriormente los resultados', async () => {
    const user = userEvent.setup()

    let resolveRequest!: (data: Crypto[]) => void

    const pendingRequest = new Promise<Crypto[]>((resolve) => {
      resolveRequest = resolve
    })

    vi.mocked(fetchCryptos).mockReturnValueOnce(pendingRequest)

    renderHomePage()

    await user.click(
      screen.getByRole('button', { name: 'Buscar' })
    )

    expect(
      screen.getByRole('status')
    ).toHaveTextContent('Consultando criptomonedas...')

    await act(async () => {
      resolveRequest(mockCryptos)
    })

    expect(
      await screen.findByRole('heading', { name: 'Bitcoin' })
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', { name: 'Ethereum' })
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', { name: 'Solana' })
    ).toBeInTheDocument()
  })

  it('muestra un mensaje cuando no existen resultados', async () => {
    const user = userEvent.setup()

    vi.mocked(fetchCryptos).mockResolvedValueOnce([])

    renderHomePage()

    await user.click(
      screen.getByRole('button', { name: 'Buscar' })
    )

    expect(
      await screen.findByText('No se encontraron criptomonedas.')
    ).toBeInTheDocument()
  })

  it('muestra un error y permite recuperar la consulta', async () => {
    const user = userEvent.setup()

    vi.mocked(fetchCryptos)
      .mockRejectedValueOnce(
        new Error('No se pudieron obtener las cotizaciones')
      )
      .mockResolvedValueOnce(mockCryptos)

    renderHomePage()

    await user.click(
      screen.getByRole('button', { name: 'Buscar' })
    )

    expect(
      await screen.findByRole('alert')
    ).toHaveTextContent(
      'No se pudieron obtener las cotizaciones'
    )

    await user.click(
      screen.getByRole('button', { name: 'Reintentar' })
    )

    expect(
      await screen.findByRole('heading', { name: 'Bitcoin' })
    ).toBeInTheDocument()

    expect(
      screen.queryByRole('alert')
    ).not.toBeInTheDocument()

    expect(fetchCryptos).toHaveBeenCalledTimes(2)
  })
})
