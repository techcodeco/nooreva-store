const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export class ApiError extends Error {
  constructor(message: string, public status: number) { super(message); this.name = 'ApiError'; }
}

/** API client boundary for the future standalone backend. Not used by demo repositories yet. */
export async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  if (!API_BASE_URL) throw new Error('NEXT_PUBLIC_API_BASE_URL is not configured. The current storefront uses mock repositories.');
  const response = await fetch(`${API_BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init?.headers }
  });
  if (!response.ok) throw new ApiError(`API request failed: ${response.status}`, response.status);
  return response.json() as Promise<T>;
}
