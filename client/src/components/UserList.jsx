import UserCard from "./UserCard.jsx";
import Loader from "./Loader.jsx";
import EmptyState from "./EmptyState.jsx";
import ErrorMessage from "./ErrorMessage.jsx";

export default function UserList({
  users,
  isLoading,
  error,
  onRetry,
  search,
  onSearchChange,
  sort,
  onSortChange,
  onGoToAddUser,
}) {
  if (isLoading) return <Loader />;
  if (error) return <ErrorMessage message={error} onRetry={onRetry} />;

  return (
    <div className="animate-fadeIn">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <svg
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.4" />
            <line x1="11" y1="11" x2="14.5" y2="14.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by name..."
            className="w-full rounded-lg border border-line bg-white py-2 pl-9 pr-3 text-sm text-ink outline-none transition-base placeholder:text-muted/70 focus:border-primary"
          />
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="sort" className="text-xs font-medium text-muted">
            Sort
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => onSortChange(e.target.value)}
            className="rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink outline-none transition-base focus:border-primary"
          >
            <option value="none">Default</option>
            <option value="asc">Name (A–Z)</option>
            <option value="desc">Name (Z–A)</option>
          </select>
        </div>
      </div>

      {users.length === 0 ? (
        search ? (
          <EmptyState
            title="No matches found"
            message={`No users match "${search}". Try a different search term.`}
          />
        ) : (
          <EmptyState
            title="No users yet"
            message="Add your first user to see them appear here."
            actionLabel="Add a user"
            onAction={onGoToAddUser}
          />
        )
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {users.map((user, index) => (
            <UserCard key={user.id} user={user} index={index} />
          ))}
        </div>
      )}
    </div>
  );
}
