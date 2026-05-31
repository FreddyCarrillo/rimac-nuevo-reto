/**
 * Fallback que pintamos mientras llega el chunk de una ruta lazy.
 * Mínimo deliberado: el bundle inicial es chico (~80 KB gzip) y la red local
 * resuelve en pocos ms, así que un spinner aparatoso parpadea peor que un texto.
 */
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
