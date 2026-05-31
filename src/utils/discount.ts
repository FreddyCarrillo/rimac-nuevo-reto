import type { QuoteTarget } from '@/types/quote';

/**
 * Porcentaje de descuento aplicado cuando la cotización es "Para alguien más".
 * Confirmado leyendo el Figma (Plan en Casa: $39 → $37.05 = 39 * 0.95).
 */
export const OTHER_DISCOUNT_PERCENT = 5;

/**
 * Aplica el descuento al precio según el target de la cotización.
 * Devuelve { finalPrice, hasDiscount }. finalPrice queda con máximo 2 decimales
 * para evitar drift de punto flotante en la UI.
 */
export function applyDiscount(
  price: number,
  target: QuoteTarget,
): { finalPrice: number; hasDiscount: boolean } {
  if (target === 'self') {
    return { finalPrice: round2(price), hasDiscount: false };
  }
  const finalPrice = round2(price * (1 - OTHER_DISCOUNT_PERCENT / 100));
  return { finalPrice, hasDiscount: true };
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}
