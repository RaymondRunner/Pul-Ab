interface StatusMessageProps {
  type: 'initial' | 'loading' | 'success' | 'empty' | 'error'
  message: string
  onRetry?: () => void
}

function StatusMessage({
  type,
  message,
  onRetry,
}: StatusMessageProps) {
  return (
    <div
      className={`status-message ${type}`}
      role={type === 'error' ? 'alert' : 'status'}
    >
      <p>{message}</p>

      {type === 'error' && onRetry && (
        <button
          type="button"
          className="secondary-button"
          onClick={onRetry}
        >
          Reintentar
        </button>
      )}
    </div>
  )
}

export default StatusMessage