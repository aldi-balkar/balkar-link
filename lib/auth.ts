const TOKEN_KEY = 'auth_token';

export function getToken(): string | null {
  if (globalThis.window === undefined) return null;
  return localStorage.getItem('token');
}

export function setToken(token: string): void {
  if (globalThis.window === undefined) return;
  localStorage.setItem('token', token);
}

export function removeToken(): void {
  if (globalThis.window === undefined) return;
  localStorage.removeItem(TOKEN_KEY);
}

export function isAuthenticated(): boolean {
  return !!getToken();
}
