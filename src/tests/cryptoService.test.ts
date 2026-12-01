
import { afterEach, describe, expect, it, vi } from 'vitest'
import { fetchCryptos } from '../services/cryptoService'

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('Servicio de criptomonedas', () => {
  it('procesa correctamente una respuesta HTTP exitosa', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        bitcoin: { usd: 65000 },
        ethereum: { usd: 3500 },
        solana: { usd: 150 },
      }),
    })

    vi.stubGlobal('fetch', fetchMock)

    const result = await fetchCryptos('usd')

    expect(result).toEqual([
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
    ])

    expect(fetchMock).toHaveBeenCalledTimes(1)

    const requestedUrl = new URL(
      fetchMock.mock.calls[0][0]
    )

    expect(
      requestedUrl.searchParams.get('vs_currencies')
    ).toBe('usd')

    expect(
      requestedUrl.searchParams.get('ids')
    ).toBe('bitcoin,ethereum,solana')
  })

  it('detecta una respuesta HTTP fallida', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
      })
    )

    await expect(
      fetchCryptos('usd')
    ).rejects.toThrow('Error HTTP 500')
  })

  it('omite criptomonedas sin precios válidos', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: async () => ({
          bitcoin: { usd: 65000 },
          ethereum: {},
          solana: { usd: null },
        }),
      })
    )

    const result = await fetchCryptos('usd')

    expect(result).toEqual([
      {
        id: 'bitcoin',
        name: 'Bitcoin',
        symbol: 'btc',
        price: 65000,
      },
    ])
  })
})
