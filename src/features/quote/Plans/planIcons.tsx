import type { ReactNode } from 'react';

/**
 * Mapping nombre del plan → asset PNG en /public.
 * Regla:
 * - Planes con "Clínica" / "Hospital" → IcHospitalLight (hospital).
 * - Resto (Casa, Casa + Chequeo, Casa + Bienestar, Casa + Fitness) → IcHomeLight.
 *
 * Si en el futuro la API expone `plan.icon`, se reemplaza esta función por
 * una lectura directa de ese campo.
 */
export function getPlanIcon(planName: string): ReactNode {
  const lower = planName.toLowerCase();
  const isHospital =
    lower.includes('clínica') || lower.includes('clinica') || lower.includes('hospital');
  const src = isHospital ? '/IcHospitalLight.png' : '/IcHomeLight.png';
  return <img src={src} alt="" width={56} height={56} className="h-14 w-14" />;
}

/**
 * Heurística para el badge "Plan recomendado": el plan más completo
 * (mayor precio entre los disponibles). El Figma marca "Plan en Casa y Clínica"
 * como recomendado y, casualmente, también es el más caro de la lista.
 */
export function pickRecommendedPlanName(
  plans: ReadonlyArray<{ name: string; price: number }>,
): string | null {
  if (plans.length === 0) return null;
  const top = plans.reduce((best, p) => (p.price > best.price ? p : best));
  return top.name;
}
