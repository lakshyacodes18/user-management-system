export default function Navbar({ page, onNavigate, userCount }) {
  const navItem = (id, label) => (
    <button
      onClick={() => onNavigate(id)}
      className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-base ${
        page === id
          ? "bg-primary text-white shadow-soft"
          : "text-ink/70 hover:bg-primary-light hover:text-primary-dark"
      }`}
    >
      {label}
    </button>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <button
          onClick={() => onNavigate("home")}
          className="flex items-center gap-2.5"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white">
            U
          </span>
          <span className="font-display text-base font-semibold tracking-tight text-ink">
            User Management System
          </span>
        </button>

        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1 font-mono text-xs text-muted sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            {userCount} {userCount === 1 ? "user" : "users"}
          </span>
          <nav className="flex items-center gap-1 rounded-xl border border-line bg-white p-1">
            {navItem("home", "Home")}
            {navItem("add", "Add User")}
          </nav>
        </div>
      </div>
    </header>
  );
}
