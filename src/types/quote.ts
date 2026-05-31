/**
 * Shape returned by https://rimac-front-end-challenge.netlify.app/api/user.json
 * `birthDay` viene en formato DD-MM-YYYY (no es ISO).
 */
export interface ApiUser {
  name: string;
  lastName: string;
  birthDay: string;
}

/**
 * Shape returned by https://rimac-front-end-challenge.netlify.app/api/plans.json
 * `age` representa la edad MÁXIMA permitida para contratar el plan.
 */
export interface ApiPlan {
  name: string;
  price: number;
  description: string[];
  age: number;
}

export interface ApiPlansResponse {
  list: ApiPlan[];
}

export type DocumentType = 'DNI' | 'CE';

export interface QuoteForm {
  documentType: DocumentType;
  documentNumber: string;
  phone: string;
  acceptedPrivacy: boolean;
  acceptedCommercial: boolean;
}

/** "self" = Para mí · "other" = Para alguien más (aplica 5% de descuento). */
export type QuoteTarget = 'self' | 'other';

export interface SelectedPlan {
  plan: ApiPlan;
  finalPrice: number;
  hasDiscount: boolean;
}

/** Estado global del cotizador. */
export interface Quote {
  form: QuoteForm | null;
  user: ApiUser | null;
  target: QuoteTarget | null;
  selectedPlan: SelectedPlan | null;
}
