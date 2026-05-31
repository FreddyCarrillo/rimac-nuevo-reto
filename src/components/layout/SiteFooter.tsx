export function SiteFooter() {
  return (
    <footer className="w-full bg-ink text-white">
      <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-2 px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-12 lg:px-[120px]">
        <p className="font-sans text-[12px] leading-4 font-semibold tracking-[0.2px]">
          © {new Date().getFullYear()} Rimac Seguros y Reaseguros
        </p>
        <p className="font-sans text-[12px] leading-4 tracking-[0.2px] text-white/70">
          Reto técnico — Cotizador de Seguro Salud Flexible
        </p>
      </div>
    </footer>
  );
}
