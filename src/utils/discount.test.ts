import { describe, expect, it } from 'vitest';
import { applyDiscount, OTHER_DISCOUNT_PERCENT } from './discount';

describe('applyDiscount', () => {
  it('no aplica descuento cuando el target es "self"', () => {
    expect(applyDiscount(39, 'self')).toEqual({ finalPrice: 39, hasDiscount: false });
    expect(applyDiscount(99.5, 'self')).toEqual({ finalPrice: 99.5, hasDiscount: false });
  });

  it('aplica 5% de descuento cuando el target es "other"', () => {
    expect(OTHER_DISCOUNT_PERCENT).toBe(5);
    // Casos confirmados leyendo el Figma
    expect(applyDiscount(39, 'other')).toEqual({ finalPrice: 37.05, hasDiscount: true });
    expect(applyDiscount(99, 'other')).toEqual({ finalPrice: 94.05, hasDiscount: true });
    expect(applyDiscount(49, 'other')).toEqual({ finalPrice: 46.55, hasDiscount: true });
  });

  it('redondea a 2 decimales para evitar drift de punto flotante', () => {
    // 0.1 * 0.95 = 0.095, debe quedar 0.1 (no 0.09499999...)
    expect(applyDiscount(0.1, 'other').finalPrice).toBe(0.1);
    // 10 * 0.95 = 9.5 exacto
    expect(applyDiscount(10, 'other').finalPrice).toBe(9.5);
  });

  it('precio 0 sigue siendo 0 (caso borde)', () => {
    expect(applyDiscount(0, 'self').finalPrice).toBe(0);
    expect(applyDiscount(0, 'other').finalPrice).toBe(0);
  });
});
