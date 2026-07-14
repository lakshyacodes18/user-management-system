import { useState } from "react";

const initialForm = { name: "", email: "", age: "", city: "" };

export default function AddUserForm({ onSubmit, isSubmitting, serverErrors = [] }) {
  const [form, setForm] = useState(initialForm);
  const [touched, setTouched] = useState({});

  const clientErrors = {
    name: !form.name
      ? ""
      : form.name.trim().length < 3
      ? "Name must be at least 3 characters."
      : "",
    email: !form.email
      ? ""
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
      ? "Enter a valid email address."
      : "",
    age: !form.age
      ? ""
      : Number(form.age) < 18 || Number(form.age) > 80
      ? "Age must be between 18 and 80."
      : "",
    city: "",
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleBlur = (field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, age: true, city: true });

    const hasClientErrors = Object.values(clientErrors).some(Boolean);
    const hasEmptyField = Object.values(form).some((v) => String(v).trim() === "");
    if (hasClientErrors || hasEmptyField) return;

    const success = await onSubmit({ ...form, age: Number(form.age) });
    if (success) {
      setForm(initialForm);
      setTouched({});
    }
  };

  const fieldClasses = (field) =>
    `w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition-base placeholder:text-muted/60 focus:border-primary ${
      touched[field] && clientErrors[field] ? "border-danger" : "border-line"
    }`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {serverErrors.length > 0 && (
        <div className="rounded-xl border border-danger/20 bg-danger-light px-4 py-3 text-sm text-danger animate-fadeIn">
          <p className="font-semibold">Please fix the following:</p>
          <ul className="mt-1 list-inside list-disc space-y-0.5">
            {serverErrors.map((err, i) => (
              <li key={i}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-ink">
          Full name
        </label>
        <input
          id="name"
          type="text"
          value={form.name}
          onChange={handleChange("name")}
          onBlur={handleBlur("name")}
          placeholder="Ananya Sharma"
          className={fieldClasses("name")}
        />
        {touched.name && clientErrors.name && (
          <p className="mt-1 text-xs text-danger">{clientErrors.name}</p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink">
          Email address
        </label>
        <input
          id="email"
          type="email"
          value={form.email}
          onChange={handleChange("email")}
          onBlur={handleBlur("email")}
          placeholder="ananya@example.com"
          className={fieldClasses("email")}
        />
        {touched.email && clientErrors.email && (
          <p className="mt-1 text-xs text-danger">{clientErrors.email}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="age" className="mb-1.5 block text-sm font-medium text-ink">
            Age
          </label>
          <input
            id="age"
            type="number"
            min="18"
            max="80"
            value={form.age}
            onChange={handleChange("age")}
            onBlur={handleBlur("age")}
            placeholder="24"
            className={fieldClasses("age")}
          />
          {touched.age && clientErrors.age && (
            <p className="mt-1 text-xs text-danger">{clientErrors.age}</p>
          )}
        </div>

        <div>
          <label htmlFor="city" className="mb-1.5 block text-sm font-medium text-ink">
            City
          </label>
          <input
            id="city"
            type="text"
            value={form.city}
            onChange={handleChange("city")}
            onBlur={handleBlur("city")}
            placeholder="Kanpur"
            className={fieldClasses("city")}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-base hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            Adding user...
          </>
        ) : (
          "Add user"
        )}
      </button>
    </form>
  );
}
