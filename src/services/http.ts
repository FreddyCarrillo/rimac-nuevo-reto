/** Mínimo wrapper sobre fetch: maneja status no-2xx y JSON tipado. */
export async function getJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(url, { signal, headers: { Accept: 'application/json' } });
  if (!res.ok) {
    throw new HttpError(res.status, `Request failed: ${res.status} ${res.statusText}`);
  }
  return (await res.json()) as T;
}

export class HttpError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
  }
}
