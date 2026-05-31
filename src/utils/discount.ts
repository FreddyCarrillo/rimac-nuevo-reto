import type { QuoteTarget } from '@/types/quote';

export const OTHER_DISCOUNT_PERCENT = 5;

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
