import { Routes, Route, Navigate } from 'react-router';

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Placeholder name="Home" />} />
      <Route path="/planes" element={<Placeholder name="Planes" />} />
      <Route path="/resumen" element={<Placeholder name="Resumen" />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function Placeholder({ name }: { name: string }) {
  return (
    <main className="grid min-h-screen place-items-center bg-n50 p-6 text-n700">
      <div className="text-center">
        <h1 className="font-display text-3xl font-bold">Rimac · Cotizador</h1>
        <p className="mt-2 text-n600">Bloque 0 OK — ruta: {name}</p>
      </div>
    </main>
  );
}
