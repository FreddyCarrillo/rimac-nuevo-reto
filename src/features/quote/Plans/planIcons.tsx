import type { ReactNode } from 'react';

export function getPlanIcon(planName: string): ReactNode {
  const lower = planName.toLowerCase();
  const isHospital =
    lower.includes('clínica') || lower.includes('clinica') || lower.includes('hospital');
  const src = isHospital ? '/IcHospitalLight.png' : '/IcHomeLight.png';
  return <img src={src} alt="" width={56} height={56} className="h-14 w-14" />;
}

export function pickRecommendedPlanName(
  plans: ReadonlyArray<{ name: string; price: number }>,
): string | null {
  if (plans.length === 0) return null;
  const top = plans.reduce((best, p) => (p.price > best.price ? p : best));
  return top.name;
}
