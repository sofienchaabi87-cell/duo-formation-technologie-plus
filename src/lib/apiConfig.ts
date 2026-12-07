const rawApiUrl = (import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '');

export const apiBaseUrl: string = rawApiUrl;
export const isMysqlApiConfigured: boolean = Boolean(rawApiUrl);

const ADMIN_TOKEN_STORAGE_KEY = 'duo_formation_mysql_admin_token';

export const getAdminApiToken = (): string | null => {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(ADMIN_TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
};

export const setAdminApiToken = (token: string): void => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(ADMIN_TOKEN_STORAGE_KEY, token);
  } catch {
    // ignore storage error
  }
};

export const clearAdminApiToken = (): void => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(ADMIN_TOKEN_STORAGE_KEY);
  } catch {
    // ignore storage error
  }
};
