export function Spinner({ className }: { className?: string }) {
  return (
    <span
      className={`inline-block animate-spin rounded-full border-2 border-brand-500 border-t-transparent ${className ?? ''}`}
      role="status"
      aria-label="Cargando"
    />
  );
}
