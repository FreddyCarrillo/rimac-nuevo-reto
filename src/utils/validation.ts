import type { QuoteForm } from '@/types/quote';

export type FormErrors = Partial<Record<keyof QuoteForm, string>>;

/**
 * Reglas del Home:
 * - documentNumber: requerido y solo dígitos (DNI = 8 dígitos, CE = 9). Valida longitud por tipo.
 * - phone: requerido, 9 dígitos peruanos comenzando en 9.
 * - acceptedPrivacy y acceptedCommercial: ambos obligatorios.
 */
export function validateQuoteForm(form: QuoteForm): FormErrors {
  const errors: FormErrors = {};

  const digits = /^\d+$/;
  const docExpected = form.documentType === 'DNI' ? 8 : 9;

  if (!form.documentNumber.trim()) {
    errors.documentNumber = 'El número de documento es obligatorio.';
  } else if (!digits.test(form.documentNumber)) {
    errors.documentNumber = 'Solo se permiten dígitos.';
  } else if (form.documentNumber.length !== docExpected) {
    errors.documentNumber = `El ${form.documentType} debe tener ${docExpected} dígitos.`;
  }

  if (!form.phone.trim()) {
    errors.phone = 'El celular es obligatorio.';
  } else if (!digits.test(form.phone)) {
    errors.phone = 'Solo se permiten dígitos.';
  } else if (form.phone.length !== 9) {
    errors.phone = 'El celular debe tener 9 dígitos.';
  } else if (!form.phone.startsWith('9')) {
    errors.phone = 'El celular debe comenzar con 9.';
  }

  if (!form.acceptedPrivacy) {
    errors.acceptedPrivacy = 'Debes aceptar la Política de Privacidad.';
  }
  if (!form.acceptedCommercial) {
    errors.acceptedCommercial = 'Debes aceptar la Política de Comunicaciones Comerciales.';
  }

  return errors;
}

export function isQuoteFormValid(form: QuoteForm): boolean {
  return Object.keys(validateQuoteForm(form)).length === 0;
}
