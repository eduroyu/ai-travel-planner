import { useEffect, useState } from 'react';
import type { User } from '../../auth/domain/auth.types';
import type { CreateTripInput, Trip, TripStatus } from '../domain/trip.types';
import { dashboardApi } from '../infrastructure/dashboardApi';

type TripForm = {
  destination: string;
  title: string;
  travelers: string;
  budgetLevel: 'low' | 'medium' | 'high';
  tripStyle: 'relax' | 'adventure' | 'culture' | 'food';
  transport: 'plane' | 'train' | 'car' | 'mixed';
  accommodation: 'hotel' | 'apartment' | 'hostel' | 'resort';
  interests: string;
  notes: string;
  startDate: string;
  endDate: string;
  status: TripStatus;
};

export type DashboardView = 'trips' | 'create';

const today = new Date();
const initialStartDate = new Date(today);
initialStartDate.setDate(today.getDate() + 14);

const initialEndDate = new Date(initialStartDate);
initialEndDate.setDate(initialStartDate.getDate() + 5);

const initialForm: TripForm = {
  destination: '',
  title: '',
  travelers: '2',
  budgetLevel: 'medium',
  tripStyle: 'culture',
  transport: 'plane',
  accommodation: 'hotel',
  interests: '',
  notes: '',
  startDate: initialStartDate.toISOString().slice(0, 10),
  endDate: initialEndDate.toISOString().slice(0, 10),
  status: 'draft'
};

const buildTripSummary = (form: TripForm): string => {
  const blocks = [
    form.title ? `Plan: ${form.title}` : '',
    `Viajeros: ${form.travelers}`,
    `Presupuesto: ${form.budgetLevel}`,
    `Estilo: ${form.tripStyle}`,
    `Transporte: ${form.transport}`,
    `Alojamiento: ${form.accommodation}`,
    form.interests ? `Intereses: ${form.interests}` : '',
    form.notes ? `Notas: ${form.notes}` : ''
  ].filter(Boolean);

  return blocks.join(' | ');
};

export const useDashboardTrips = (user: User | null, token: string) => {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState<TripForm>(initialForm);
  const [view, setView] = useState<DashboardView>('trips');

  useEffect(() => {
    if (!user || !token) {
      setTrips([]);
      setError('');
      setView('trips');
      return;
    }

    setIsLoading(true);
    setError('');

    void dashboardApi
      .listTrips(token)
      .then(setTrips)
      .catch(apiError => {
        setError(apiError instanceof Error ? apiError.message : 'No se pudieron cargar los viajes.');
      })
      .finally(() => setIsLoading(false));
  }, [user, token]);

  const setField = <K extends keyof TripForm>(field: K, value: TripForm[K]) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const createTrip = async () => {
    if (!token) return;

    setIsCreating(true);
    setError('');

    try {
      const payload: CreateTripInput = {
        destination: form.destination,
        summary: buildTripSummary(form),
        startDate: form.startDate,
        endDate: form.endDate,
        status: form.status
      };

      const trip = await dashboardApi.createTrip(token, payload);
      setTrips(prev => [trip, ...prev]);
      setForm(prev => ({
        ...prev,
        destination: '',
        title: '',
        interests: '',
        notes: ''
      }));
      setView('trips');
    } catch (apiError) {
      setError(apiError instanceof Error ? apiError.message : 'No se pudo crear el viaje.');
    } finally {
      setIsCreating(false);
    }
  };

  return {
    trips,
    view,
    isLoading,
    isCreating,
    error,
    form,
    actions: {
      showTrips: () => setView('trips'),
      showCreate: () => setView('create'),
      setField,
      createTrip
    }
  };
};
