
import { useEffect, useRef, useState } from 'react'
import type { Crypto } from '../types/crypto'
import type { AppStatus } from '../types/app'
import type { Currency } from '../types/api'

import QueryControls from '../components/QueryControls'
import StatusMessage from '../components/StatusMessage'
import CryptoList from '../components/CryptoList'

import { fetchCryptos } from '../services/cryptoService'
import { useFavoritesStore } from '../store/favoritesStores'

import '../index.css'

function HomePage() {
  const [cryptos, setCryptos] = useState<Crypto[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>('usd')
  const [resultCurrency, setResultCurrency] = useState<Currency>('usd')
  const [onlyFavorites, setOnlyFavorites] = useState(false)

  const [status, setStatus] = useState<AppStatus>('initial')
  const [errorMessage, setErrorMessage] = useState('')

  const controllerRef = useRef<AbortController | null>(null)

  const favorites = useFavoritesStore(
    (state) => state.favorites
  )

  const favoriteCount = favorites.length

  const filteredCryptos = cryptos.filter((crypto) => {
    const matchesSearch = crypto.name
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase())

    const matchesFavorites =
      !onlyFavorites || favorites.includes(crypto.id)

    return matchesSearch && matchesFavorites
  })

  const visibleCount = filteredCryptos.length

  const visibleStatus =
    status === 'success' && visibleCount === 0
      ? 'empty'
      : status

  useEffect(() => {
    return () => controllerRef.current?.abort()
  }, [])

  async function handleSearch() {
    controllerRef.current?.abort()

    const controller = new AbortController()
    controllerRef.current = controller

    const currency = selectedCurrency

    setStatus('loading')
    setErrorMessage('')
    setCryptos([])

    try {
      const data = await fetchCryptos(
        currency,
        controller.signal
      )

      if (controller.signal.aborted) return

      setCryptos(data)
      setResultCurrency(currency)
      setStatus('success')
    } catch (cause) {
      if (controller.signal.aborted) return

      setErrorMessage(
        cause instanceof Error
          ? cause.message
          : 'No se pudo realizar la consulta.'
      )

      setStatus('error')
    }
  }

  function handleRetry() {
    void handleSearch()
  }

  return (
    <main className="container main-content">
      <section className="intro">
        <p className="eyebrow">MERCADO CRIPTO</p>

        <h1>
          El mercado cripto
          <br />
          en un solo lugar.
        </h1>

        <p className="intro-text">
          Consulta los precios de Bitcoin, Ethereum y Solana
          en distintas monedas de cotización.
        </p>
      </section>

      <QueryControls
        searchTerm={searchTerm}
        selectedCurrency={selectedCurrency}
        onlyFavorites={onlyFavorites}
        onSearchChange={setSearchTerm}
        onCurrencyChange={setSelectedCurrency}
        onFavoritesChange={setOnlyFavorites}
        onSearch={handleSearch}
      />

      <section className="results-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">MERCADO ACTUAL</p>
            <h2>Cotizaciones Disponibles</h2>
          </div>

          <span className="currency-label">
            {resultCurrency.toUpperCase()}
          </span>
        </div>

        <p>Favoritos: {favoriteCount}</p>

        {visibleStatus === 'success' && (
          <p className="status-message">
            Se encontraron {visibleCount} criptomonedas.
          </p>
        )}

        {visibleStatus !== 'initial' && (
          <StatusMessage
            type={visibleStatus}
            message={
              visibleStatus === 'loading'
                ? 'Consultando criptomonedas...'
                : visibleStatus === 'empty'
                  ? 'No se encontraron criptomonedas.'
                  : visibleStatus === 'success'
                    ? 'Consulta realizada correctamente.'
                    : errorMessage
            }
            onRetry={handleRetry}
          />
        )}

        {visibleStatus === 'success' && (
          <CryptoList
            cryptos={filteredCryptos}
            currency={resultCurrency}
          />
        )}
      </section>
    </main>
  )
}

export default HomePage