export function RouteFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[40vh] items-center justify-center"
    >
      <span className="font-display text-n600 text-[14px] leading-5">Cargando…</span>
    </div>
  );
}
