import { API_URL } from '../../../shared/config/env';
import type { CreateTripInput, Trip } from '../domain/trip.types';

const request = async <T>(path: string, token: string, options?: RequestInit): Promise<T> => {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      ...(options?.headers || {})
    }
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.error || 'Error inesperado en la API.');
  }

  return response.json();
};

export const dashboardApi = {
  async listTrips(token: string): Promise<Trip[]> {
    const data = await request<{ trips: Trip[] }>('/api/trips', token);
    return data.trips;
  },

  async createTrip(token: string, payload: CreateTripInput): Promise<Trip> {
    const data = await request<{ trip: Trip }>('/api/trips', token, {
      method: 'POST',
      body: JSON.stringify(payload)
    });

    return data.trip;
  }
};
