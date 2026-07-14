export default function EmptyState({
  title = "No users yet",
  message = "Once users are added, they'll show up here.",
  actionLabel,
  onAction,
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-line bg-white/60 px-6 py-16 text-center animate-fadeIn">
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
        <circle cx="28" cy="28" r="27" stroke="#DCDFD6" strokeWidth="2" />
        <circle cx="28" cy="22" r="7" stroke="#1F6F50" strokeWidth="2" />
        <path d="M14 44c0-8 6.3-14 14-14s14 6 14 14" stroke="#1F6F50" strokeWidth="2" strokeLinecap="round" />
        <line x1="36" y1="14" x2="44" y2="14" stroke="#D98E3B" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="40" y1="10" x2="40" y2="18" stroke="#D98E3B" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <div>
        <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
        <p className="mt-1 max-w-sm text-sm text-muted">{message}</p>
      </div>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-base hover:bg-primary-dark"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
