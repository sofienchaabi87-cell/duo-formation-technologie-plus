import {
  ContactFormData,
  ContactMessageRecord,
  GalleryCategory,
  GalleryPhoto,
  InscriptionFormData,
  InscriptionRecord,
  InscriptionStatus,
  MessageStatus,
  ProgramItem,
} from '../types';
import { apiBaseUrl, clearAdminApiToken, getAdminApiToken } from './apiConfig';

async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
  requireAuth = false
): Promise<T> {
  if (!apiBaseUrl) {
    throw new Error('VITE_API_URL non configuré.');
  }

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };

  if (requireAuth) {
    const token = getAdminApiToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  const response = await fetch(`${apiBaseUrl}${path}`, {
    ...options,
    headers,
  });

  if (response.status === 401 && requireAuth) {
    clearAdminApiToken();
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error((data as { error?: string }).error || `Erreur serveur (${response.status})`);
  }

  return data as T;
}

// ============================================================================
// ENDPOINTS PUBLICS
// ============================================================================
export const fetchPublicPrograms = () => apiRequest<ProgramItem[]>('/programs');

export const fetchPublicGallery = () => apiRequest<GalleryPhoto[]>('/gallery');

export const createInscriptionApi = (payload: InscriptionFormData) =>
  apiRequest<{ id: string; dossierNumber: string }>('/inscriptions', {
    method: 'POST',
    body: JSON.stringify(payload),
  });

export const createMessageApi = (payload: ContactFormData) =>
  apiRequest<{ id: string }>('/messages', {
    method: 'POST',
    body: JSON.stringify(payload),
  });

// ============================================================================
// ENDPOINTS ADMIN (AUTHENTIFIÉS JWT)
// ============================================================================
export interface AdminLoginResponse {
  token: string;
  user: {
    id: number;
    email: string;
    fullName: string;
    role: string;
  };
}

export const adminLoginApi = (email: string, password: string) =>
  apiRequest<AdminLoginResponse>('/admin/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });

export const adminVerifySessionApi = () =>
  apiRequest<{ user: { sub: number; email: string; name: string; role: string } }>(
    '/admin/me',
    {},
    true
  );

export const adminFetchInscriptionsApi = () =>
  apiRequest<InscriptionRecord[]>('/admin/inscriptions', {}, true);

export const adminUpdateInscriptionStatusApi = (id: string, status: InscriptionStatus) =>
  apiRequest<{ ok: boolean }>(`/admin/inscriptions/${encodeURIComponent(id)}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  }, true);

export const adminDeleteInscriptionApi = (id: string) =>
  apiRequest<{ ok: boolean }>(`/admin/inscriptions/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  }, true);

export const adminFetchMessagesApi = () =>
  apiRequest<ContactMessageRecord[]>('/admin/messages', {}, true);

export const adminUpdateMessageStatusApi = (id: string, status: MessageStatus) =>
  apiRequest<{ ok: boolean }>(`/admin/messages/${encodeURIComponent(id)}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  }, true);

export const adminDeleteMessageApi = (id: string) =>
  apiRequest<{ ok: boolean }>(`/admin/messages/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  }, true);

export const adminFetchProgramsApi = () =>
  apiRequest<ProgramItem[]>('/admin/programs', {}, true);

export const adminSaveProgramApi = (program: ProgramItem) =>
  apiRequest<ProgramItem>(`/admin/programs/${encodeURIComponent(program.id)}`, {
    method: 'PUT',
    body: JSON.stringify(program),
  }, true);

export const adminReorderProgramsApi = (items: { id: string; order: number }[]) =>
  apiRequest<{ ok: boolean }>('/admin/programs/reorder', {
    method: 'PUT',
    body: JSON.stringify({ items }),
  }, true);

export const adminResetProgramsApi = () =>
  apiRequest<ProgramItem[]>('/admin/programs/reset', {
    method: 'POST',
  }, true);

export const adminDeleteProgramApi = (id: string) =>
  apiRequest<{ ok: boolean }>(`/admin/programs/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  }, true);

export const adminAddGalleryPhotoApi = (photo: {
  title: string;
  category: GalleryCategory;
  dateLabel?: string;
  caption?: string;
  imageUrl: string;
}) =>
  apiRequest<GalleryPhoto>('/admin/gallery', {
    method: 'POST',
    body: JSON.stringify(photo),
  }, true);

export const adminDeleteGalleryPhotoApi = (id: string) =>
  apiRequest<{ ok: boolean }>(`/admin/gallery/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  }, true);
