const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api';

interface FetchOptions extends RequestInit {
  token?: string;
}

export async function apiFetch<T>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<T> {
  const { token, ...fetchOptions } = options;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(fetchOptions.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...fetchOptions,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Request failed' }));
    throw new Error(error.message || 'Request failed');
  }

  return response.json();
}

export const api = {
  // Auth endpoints
  login: (email: string, password: string) =>
    apiFetch('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  register: (email: string, password: string, username: string) =>
    apiFetch('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, username }),
    }),

  forgotPassword: (email: string) =>
    apiFetch('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),

  // User endpoints
  getProfile: (token: string) =>
    apiFetch('/user/profile', { token }),

  updateProfile: (token: string, data: any) =>
    apiFetch('/user/profile', {
      method: 'PUT',
      token,
      body: JSON.stringify(data),
    }),

  // Links endpoints
  getLinks: (token: string) =>
    apiFetch('/links', { token }),

  createLink: (token: string, data: any) =>
    apiFetch('/links', {
      method: 'POST',
      token,
      body: JSON.stringify(data),
    }),

  updateLink: (token: string, id: string, data: any) =>
    apiFetch(`/links/${id}`, {
      method: 'PUT',
      token,
      body: JSON.stringify(data),
    }),

  deleteLink: (token: string, id: string) =>
    apiFetch(`/links/${id}`, {
      method: 'DELETE',
      token,
    }),

  // Public profile
  getPublicProfile: (username: string) =>
    apiFetch(`/public/${username}`),
};
