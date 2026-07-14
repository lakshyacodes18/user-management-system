const getInitials = (name = "") =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

const AVATAR_PALETTE = [
  { bg: "bg-primary-light", text: "text-primary-dark" },
  { bg: "bg-accent-light", text: "text-accent-dark" },
];

export default function UserCard({ user, index = 0 }) {
  const palette = AVATAR_PALETTE[index % AVATAR_PALETTE.length];

  return (
    <div className="group flex flex-col gap-4 rounded-2xl border border-line bg-white p-5 shadow-soft transition-base hover:-translate-y-1 hover:shadow-lift animate-fadeIn">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-display text-sm font-semibold ${palette.bg} ${palette.text}`}
          >
            {getInitials(user.name) || "?"}
          </div>
          <div>
            <h3 className="font-display text-sm font-semibold text-ink">{user.name}</h3>
            <p className="text-xs text-muted">{user.email}</p>
          </div>
        </div>
        <span className="rounded-full bg-canvas px-2 py-0.5 font-mono text-[11px] text-muted">
          #{user.id}
        </span>
      </div>

      <div className="flex items-center gap-2 border-t border-line pt-3 text-xs text-muted">
        <span className="flex items-center gap-1.5 rounded-md bg-canvas px-2 py-1">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <circle cx="6" cy="4" r="2" stroke="#5B675E" strokeWidth="1" />
            <path d="M2 10c0-2.2 1.8-4 4-4s4 1.8 4 4" stroke="#5B675E" strokeWidth="1" />
          </svg>
          {user.age} yrs
        </span>
        <span className="flex items-center gap-1.5 rounded-md bg-canvas px-2 py-1">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M6 1c-2 0-3.5 1.6-3.5 3.5C2.5 7 6 11 6 11s3.5-4 3.5-6.5C9.5 2.6 8 1 6 1Z" stroke="#5B675E" strokeWidth="1" />
            <circle cx="6" cy="4.5" r="1.2" stroke="#5B675E" strokeWidth="1" />
          </svg>
          {user.city}
        </span>
      </div>
    </div>
  );
}
