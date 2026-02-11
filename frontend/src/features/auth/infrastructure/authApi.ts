import { API_URL } from '../../../shared/config/env';
import type { AuthPayload, AuthResponse, User } from '../domain/auth.types';

const parseResponse = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.error || 'Error inesperado en la API.');
  }

  if (response.status === 204) {
    return null as T;
  }

  return response.json();
};

const request = async <T>(path: string, options?: RequestInit): Promise<T> => {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers || {})
    }
  });

  return parseResponse<T>(response);
};

export const authApi = {
  login(payload: AuthPayload): Promise<AuthResponse> {
    return request<AuthResponse>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },

  register(payload: AuthPayload): Promise<AuthResponse> {
    return request<AuthResponse>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },

  me(token: string): Promise<{ user: User }> {
    return request<{ user: User }>('/api/auth/me', {
      headers: { Authorization: `Bearer ${token}` }
    });
  },

  logout(token: string): Promise<void> {
    return request<void>('/api/auth/logout', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` }
    });
  }
};
