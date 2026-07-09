export function InlineAlert({ message, onRetry, onDismiss }) {
  if (!message) return null;

  return (
    <div className="mb-md rounded-xl border border-error/30 bg-error-container/30 px-md py-sm flex items-center justify-between gap-sm">
      <p className="text-sm text-error font-medium">{message}</p>
      <div className="flex gap-xs">
        {onRetry && (
          <button type="button" onClick={onRetry} className="text-sm font-semibold text-primary hover:underline">
            Retry
          </button>
        )}
        {onDismiss && (
          <button type="button" onClick={onDismiss} className="text-sm text-on-surface-variant hover:underline">
            Dismiss
          </button>
        )}
      </div>
    </div>
  );
}
