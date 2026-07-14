export default function ErrorMessage({ title = "Something went wrong", message, onRetry }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-danger/20 bg-danger-light px-4 py-3 text-danger animate-fadeIn" role="alert">
      <svg className="mt-0.5 h-5 w-5 shrink-0" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.5" />
        <line x1="10" y1="6" x2="10" y2="11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="10" cy="14" r="1" fill="currentColor" />
      </svg>
      <div className="flex-1">
        <p className="text-sm font-semibold">{title}</p>
        {message && <p className="mt-0.5 text-sm opacity-90">{message}</p>}
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="whitespace-nowrap rounded-md border border-danger/30 px-3 py-1 text-xs font-medium transition-base hover:bg-danger/10"
        >
          Try again
        </button>
      )}
    </div>
  );
}
