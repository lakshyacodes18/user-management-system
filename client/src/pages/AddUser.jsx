import { useState } from "react";
import AddUserForm from "../components/AddUserForm.jsx";
import { createUser } from "../services/api.js";

export default function AddUser({ onUserAdded, onCancel }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverErrors, setServerErrors] = useState([]);

  const handleSubmit = async (payload) => {
    setIsSubmitting(true);
    setServerErrors([]);
    try {
      const res = await createUser(payload);
      onUserAdded(res.data);
      return true;
    } catch (err) {
      const data = err.response?.data;
      if (data?.errors) {
        setServerErrors(data.errors);
      } else {
        setServerErrors([data?.message || "Could not reach the server. Is the backend running?"]);
      }
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="mx-auto max-w-lg animate-fadeIn">
      <div className="mb-6">
        <button
          onClick={onCancel}
          className="mb-4 flex items-center gap-1.5 text-sm text-muted transition-base hover:text-ink"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M8.5 3 4 7l4.5 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back to users
        </button>
        <h1 className="font-display text-2xl font-semibold text-ink">Add a new user</h1>
        <p className="mt-1 text-sm text-muted">
          Fill in the details below. All fields are required and validated on the server.
        </p>
      </div>

      <div className="rounded-2xl border border-line bg-white p-6 shadow-soft sm:p-8">
        <AddUserForm onSubmit={handleSubmit} isSubmitting={isSubmitting} serverErrors={serverErrors} />
      </div>
    </section>
  );
}
