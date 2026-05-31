import { describe, expect, it } from 'vitest';
import { isQuoteFormValid, validateQuoteForm } from './validation';
import type { QuoteForm } from '@/types/quote';

const VALID: QuoteForm = {
  documentType: 'DNI',
  documentNumber: '12345678',
  phone: '987654321',
  acceptedPrivacy: true,
  acceptedCommercial: true,
};

describe('validateQuoteForm', () => {
  it('un form completo y correcto no tiene errores', () => {
    expect(validateQuoteForm(VALID)).toEqual({});
    expect(isQuoteFormValid(VALID)).toBe(true);
  });

  it('exige número de documento', () => {
    const errors = validateQuoteForm({ ...VALID, documentNumber: '' });
    expect(errors.documentNumber).toMatch(/obligatorio/i);
  });

  it('rechaza no-dígitos en el documento', () => {
    const errors = validateQuoteForm({ ...VALID, documentNumber: '1234A678' });
    expect(errors.documentNumber).toMatch(/dígitos/i);
  });

  it('valida la longitud del DNI (8 dígitos)', () => {
    const errors = validateQuoteForm({ ...VALID, documentNumber: '1234567' });
    expect(errors.documentNumber).toMatch(/8 dígitos/);
  });

  it('valida la longitud del CE (9 dígitos)', () => {
    const errors = validateQuoteForm({
      ...VALID,
      documentType: 'CE',
      documentNumber: '12345678',
    });
    expect(errors.documentNumber).toMatch(/9 dígitos/);
  });

  it('exige celular de 9 dígitos que comience con 9', () => {
    expect(validateQuoteForm({ ...VALID, phone: '' }).phone).toMatch(/obligatorio/i);
    expect(validateQuoteForm({ ...VALID, phone: '12345678' }).phone).toMatch(/9 dígitos/);
    expect(validateQuoteForm({ ...VALID, phone: '887654321' }).phone).toMatch(/comenzar con 9/);
    expect(validateQuoteForm({ ...VALID, phone: 'abcdefghi' }).phone).toMatch(/dígitos/);
  });

  it('exige ambos checkboxes obligatorios', () => {
    const e1 = validateQuoteForm({ ...VALID, acceptedPrivacy: false });
    expect(e1.acceptedPrivacy).toMatch(/Política de Privacidad/);

    const e2 = validateQuoteForm({ ...VALID, acceptedCommercial: false });
    expect(e2.acceptedCommercial).toMatch(/Comunicaciones Comerciales/);

    expect(isQuoteFormValid({ ...VALID, acceptedPrivacy: false })).toBe(false);
  });
});
