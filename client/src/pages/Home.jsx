import { useEffect, useState, useCallback } from "react";
import UserList from "../components/UserList.jsx";
import { fetchUsers } from "../services/api.js";

export default function Home({ onGoToAddUser, refreshKey }) {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("none");

  const loadUsers = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const params = {};
      if (search) params.search = search;
      if (sort !== "none") params.sort = sort;
      const res = await fetchUsers(params);
      setUsers(res.data.users);
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not reach the server. Is the backend running?"
      );
    } finally {
      setIsLoading(false);
    }
  }, [search, sort]);

  useEffect(() => {
    const timeout = setTimeout(loadUsers, search ? 300 : 0);
    return () => clearTimeout(timeout);
  }, [loadUsers, refreshKey]);

  return (
    <section>
      <div className="mb-10 overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-primary-dark px-6 py-10 text-white sm:px-10 sm:py-14">
        <p className="font-mono text-xs uppercase tracking-widest text-white/70">
          GET /users · POST /users
        </p>
        <h1 className="mt-3 max-w-xl font-display text-3xl font-semibold leading-tight sm:text-4xl">
          Every user, one clean API away.
        </h1>
        <p className="mt-3 max-w-lg text-sm text-white/80 sm:text-base">
          A lightweight REST backend serving validated user records to this
          console in real time.
        </p>
      </div>

      <UserList
        users={users}
        isLoading={isLoading}
        error={error}
        onRetry={loadUsers}
        search={search}
        onSearchChange={setSearch}
        sort={sort}
        onSortChange={setSort}
        onGoToAddUser={onGoToAddUser}
      />
    </section>
  );
}
