import type { ApiPlansResponse, ApiUser } from '@/types/quote';
import { getJson } from './http';

const BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'https://rimac-front-end-challenge.netlify.app/api';

export function fetchUser(signal?: AbortSignal): Promise<ApiUser> {
  return getJson<ApiUser>(`${BASE_URL}/user.json`, signal);
}

export function fetchPlans(signal?: AbortSignal): Promise<ApiPlansResponse> {
  return getJson<ApiPlansResponse>(`${BASE_URL}/plans.json`, signal);
}
