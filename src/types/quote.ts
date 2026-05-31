export interface ApiUser {
  name: string;
  lastName: string;
  birthDay: string;
}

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

export type QuoteTarget = 'self' | 'other';

export interface SelectedPlan {
  plan: ApiPlan;
  finalPrice: number;
  hasDiscount: boolean;
}

export interface Quote {
  form: QuoteForm | null;
  user: ApiUser | null;
  target: QuoteTarget | null;
  selectedPlan: SelectedPlan | null;
}
