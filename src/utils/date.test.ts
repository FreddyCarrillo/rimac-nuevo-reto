import { describe, expect, it } from 'vitest';
import { calculateAge } from './date';

describe('calculateAge', () => {
  it('calcula edad cuando el cumpleaños del año ya pasó', () => {
    // Nació 02-04-1990, hoy es 02-05-2026 → ya cumplió 36
    expect(calculateAge('02-04-1990', new Date(2026, 4, 2))).toBe(36);
  });

  it('resta un año si el cumpleaños del año aún no llega', () => {
    // Nació 02-04-1990, hoy es 01-04-2026 → aún tiene 35
    expect(calculateAge('02-04-1990', new Date(2026, 3, 1))).toBe(35);
  });

  it('cuenta el día exacto del cumpleaños como año cumplido', () => {
    expect(calculateAge('02-04-1990', new Date(2026, 3, 2))).toBe(36);
  });

  it('maneja años bisiestos (29-02 cumple en 28-02 en años no bisiestos)', () => {
    // Nacimiento el 29-02-2000; en 28-02-2025 aún tiene 24
    expect(calculateAge('29-02-2000', new Date(2025, 1, 28))).toBe(24);
    // En 01-03-2025 ya cumplió 25
    expect(calculateAge('29-02-2000', new Date(2025, 2, 1))).toBe(25);
  });

  it('lanza si el formato no es DD-MM-YYYY', () => {
    expect(() => calculateAge('1990-04-02')).toThrow(/Invalid birthDay format/);
    expect(() => calculateAge('2-4-1990')).toThrow(/Invalid birthDay format/);
    expect(() => calculateAge('')).toThrow(/Invalid birthDay format/);
  });

  it('lanza si la fecha es imposible (no se "normaliza" silenciosamente)', () => {
    // 31-02-1990 no existe; new Date(1990, 1, 31) lo normaliza a 03-03-1990
    expect(() => calculateAge('31-02-1990')).toThrow(/is not a real date/);
    expect(() => calculateAge('00-01-1990')).toThrow(/is not a real date/);
  });

  it('lanza si la fecha es futura', () => {
    expect(() => calculateAge('01-01-3000', new Date(2026, 0, 1))).toThrow(/is in the future/);
  });
});
