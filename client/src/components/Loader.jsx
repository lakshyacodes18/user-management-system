export default function Loader({ label = "Loading users..." }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16" role="status" aria-live="polite">
      <div className="h-9 w-9 rounded-full border-2 border-line border-t-primary animate-spin" />
      <p className="text-sm text-muted font-mono">{label}</p>
    </div>
  );
}
