import { describe, expect, it } from 'vitest';
import { INITIAL_QUOTE, quoteReducer } from './quoteReducer';
import type { ApiPlan, ApiUser, Quote, QuoteForm } from '@/types/quote';

const FORM: QuoteForm = {
  documentType: 'DNI',
  documentNumber: '12345678',
  phone: '987654321',
  acceptedPrivacy: true,
  acceptedCommercial: true,
};

const USER: ApiUser = {
  name: 'Rocío',
  lastName: 'Miranda Díaz',
  birthDay: '02-04-1990',
};

const PLAN: ApiPlan = {
  name: 'Plan en Casa',
  price: 39,
  description: ['a', 'b'],
  age: 60,
};

describe('quoteReducer', () => {
  it('SET_FORM guarda el form sin tocar el resto', () => {
    const next = quoteReducer(INITIAL_QUOTE, { type: 'SET_FORM', form: FORM });
    expect(next.form).toEqual(FORM);
    expect(next.user).toBeNull();
    expect(next.target).toBeNull();
  });

  it('SET_USER guarda el user sin tocar el resto', () => {
    const next = quoteReducer(INITIAL_QUOTE, { type: 'SET_USER', user: USER });
    expect(next.user).toEqual(USER);
  });

  it('SELECT_PLAN sin target previo es no-op (defensa)', () => {
    const next = quoteReducer(INITIAL_QUOTE, { type: 'SELECT_PLAN', plan: PLAN });
    expect(next.selectedPlan).toBeNull();
  });

  it('SELECT_PLAN con target=self guarda precio sin descuento', () => {
    const withTarget = quoteReducer(INITIAL_QUOTE, { type: 'SET_TARGET', target: 'self' });
    const next = quoteReducer(withTarget, { type: 'SELECT_PLAN', plan: PLAN });
    expect(next.selectedPlan).toEqual({ plan: PLAN, finalPrice: 39, hasDiscount: false });
  });

  it('SELECT_PLAN con target=other aplica 5% de descuento', () => {
    const withTarget = quoteReducer(INITIAL_QUOTE, { type: 'SET_TARGET', target: 'other' });
    const next = quoteReducer(withTarget, { type: 'SELECT_PLAN', plan: PLAN });
    expect(next.selectedPlan).toEqual({ plan: PLAN, finalPrice: 37.05, hasDiscount: true });
  });

  it('SET_TARGET recomputa el finalPrice del plan ya seleccionado', () => {
    // Empieza self con plan elegido
    let state: Quote = quoteReducer(INITIAL_QUOTE, { type: 'SET_TARGET', target: 'self' });
    state = quoteReducer(state, { type: 'SELECT_PLAN', plan: PLAN });
    expect(state.selectedPlan?.finalPrice).toBe(39);

    // Cambia a other → mismo plan, precio actualizado
    state = quoteReducer(state, { type: 'SET_TARGET', target: 'other' });
    expect(state.selectedPlan?.finalPrice).toBe(37.05);
    expect(state.selectedPlan?.hasDiscount).toBe(true);
  });

  it('SET_TARGET con el mismo valor devuelve el state idéntico (memoización)', () => {
    const state = quoteReducer(INITIAL_QUOTE, { type: 'SET_TARGET', target: 'self' });
    const same = quoteReducer(state, { type: 'SET_TARGET', target: 'self' });
    expect(same).toBe(state);
  });

  it('RESET vuelve al estado inicial', () => {
    let state = quoteReducer(INITIAL_QUOTE, { type: 'SET_FORM', form: FORM });
    state = quoteReducer(state, { type: 'SET_USER', user: USER });
    expect(quoteReducer(state, { type: 'RESET' })).toEqual(INITIAL_QUOTE);
  });

  it('HYDRATE reemplaza completo el estado', () => {
    const hydrated: Quote = { form: FORM, user: USER, target: 'self', selectedPlan: null };
    expect(quoteReducer(INITIAL_QUOTE, { type: 'HYDRATE', state: hydrated })).toEqual(hydrated);
  });
});
