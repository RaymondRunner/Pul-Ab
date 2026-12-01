import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { fetchCryptos } from '../services/cryptoService'
import type { Crypto } from '../types/crypto'
import { useFavoritesStore } from '../store/favoritesStores'

function CryptoDetailPage() {
  const { id } = useParams<{ id: string }>()

  const isFavorite = useFavoritesStore((state) => id ? state.favorites.includes(id) : false)

  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite)

  const [crypto, setCrypto] = useState<Crypto | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadCrypto() {
      setLoading(true)
      setError('')
      setCrypto(null)

      try {
        const data = await fetchCryptos('usd', controller.signal)

        if (controller.signal.aborted) return

        const selectedCrypto =
          data.find((item) => item.id === id) ?? null

        setCrypto(selectedCrypto)
      } catch (cause) {
        if (controller.signal.aborted) return

        setError(
          cause instanceof Error
            ? cause.message
            : 'No se pudo cargar la criptomoneda.',
        )
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    void loadCrypto()

    return () => controller.abort()
  }, [id])

  return (
    <main className="container main-content">
      {loading && (
        <p role="status">Cargando criptomoneda...</p>
      )}

      {!loading && error && (
        <section className="query-panel" role="alert">
          <h1>Error al cargar la criptomoneda</h1>
          <p>{error}</p>
          <Link to="/" className="secondary-button">
            Volver a cotizaciones
          </Link>
        </section>
      )}

      {!loading && !error && !crypto && (
        <section className="query-panel">
          <h1>Criptomoneda no encontrada</h1>
          <p>
            No encontramos una criptomoneda con el
            identificador solicitado.
          </p>
          <Link to="/" className="secondary-button">
            Volver a cotizaciones
          </Link>
        </section>
      )}

      {!loading && !error && crypto && (
        <>
          <section className="intro">
            <p className="eyebrow">
              DETALLE DE COTIZACIÓN
            </p>
            <h1>{crypto.name}</h1>
            <p className="intro-text">
              Información de la criptomoneda seleccionada.
            </p>
          </section>

          <section className="query-panel">
            <h2>{crypto.name}</h2>

            <p>
              <strong>Identificador:</strong> {crypto.id}
            </p>

            <p>
              <strong>Símbolo:</strong>{' '}
              {crypto.symbol.toUpperCase()}
            </p>

            
          <p>
            <strong>Precio:</strong>{' '}
            {new Intl.NumberFormat('es-AR', {
            style: 'currency',
            currency: 'USD',
            }).format(crypto.price)}
          </p>

          <p>
            <strong>Favorita:</strong>{' '}
            {isFavorite ? 'Sí' : 'No'}
          </p>

          <button
          type="button"
          className="secondary-button"
          aria-pressed={isFavorite}
          onClick={() => toggleFavorite(crypto.id)}
          >
            {isFavorite ? 'Favorita' : 'Marcar Favorita'}
          </button>

          <Link to="/" className="secondary-button">
            Volver a cotizaciones
          </Link>

          </section>
        </>
      )}
    </main>
  )
}

export default CryptoDetailPage