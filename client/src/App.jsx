import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Toast from "./components/Toast.jsx";
import Home from "./pages/Home.jsx";
import AddUser from "./pages/AddUser.jsx";
import { fetchUsers } from "./services/api.js";

export default function App() {
  const [page, setPage] = useState("home");
  const [refreshKey, setRefreshKey] = useState(0);
  const [userCount, setUserCount] = useState(0);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    let isMounted = true;
    fetchUsers()
      .then((res) => {
        if (isMounted) setUserCount(res.data.count);
      })
      .catch(() => {});
    return () => {
      isMounted = false;
    };
  }, [refreshKey]);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleUserAdded = (user) => {
    setRefreshKey((k) => k + 1);
    setPage("home");
    showToast(`${user.name} was added successfully.`);
  };

  return (
    <div className="min-h-screen bg-canvas">
      <Navbar page={page} onNavigate={setPage} userCount={userCount} />

      <main className="mx-auto max-w-5xl px-6 py-10">
        {page === "home" ? (
          <Home onGoToAddUser={() => setPage("add")} refreshKey={refreshKey} />
        ) : (
          <AddUser onUserAdded={handleUserAdded} onCancel={() => setPage("home")} />
        )}
      </main>

      <footer className="border-t border-line py-6 text-center text-xs text-muted">
        Built for the DecodeLabs backend development internship project.
      </footer>

      <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />
    </div>
  );
}
