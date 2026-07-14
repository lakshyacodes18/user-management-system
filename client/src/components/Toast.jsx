export default function Toast({ message, type = "success", onClose }) {
  if (!message) return null;

  const styles =
    type === "success"
      ? "bg-primary text-white"
      : "bg-danger text-white";

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl px-4 py-3 shadow-lift animate-fadeIn ${styles}`}
      role="status"
    >
      <span className="text-sm font-medium">{message}</span>
      <button
        onClick={onClose}
        aria-label="Dismiss notification"
        className="text-white/80 transition-base hover:text-white"
      >
        ✕
      </button>
    </div>
  );
}
