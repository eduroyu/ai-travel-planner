import type { FormEvent } from 'react';
import type { User } from '../../auth/domain/auth.types';
import type { Trip, TripStatus } from '../domain/trip.types';
import type { DashboardView } from '../application/useDashboardTrips';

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

type DashboardPageProps = {
  user: User;
  view: DashboardView;
  trips: Trip[];
  isLoadingTrips: boolean;
  isCreatingTrip: boolean;
  isLoggingOut: boolean;
  tripsError: string;
  form: TripForm;
  onShowTrips: () => void;
  onShowCreate: () => void;
  onTripFieldChange: <K extends keyof TripForm>(field: K, value: TripForm[K]) => void;
  onCreateTrip: () => Promise<void>;
  onLogout: () => Promise<void>;
};

export const DashboardPage = ({
  user,
  view,
  trips,
  isLoadingTrips,
  isCreatingTrip,
  isLoggingOut,
  tripsError,
  form,
  onShowTrips,
  onShowCreate,
  onTripFieldChange,
  onCreateTrip,
  onLogout
}: DashboardPageProps) => {
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await onCreateTrip();
  };

  return (
    <main className="dashboard-page">
      <section className="dashboard-shell">
        <header className="dashboard-header">
          <div>
            <p className="eyebrow">AI Travel Planner</p>
            <h1>Hola, {user.name}</h1>
            <p className="subtitle">Aquí puedes crear y revisar tus viajes reales.</p>
          </div>
          <div className="dashboard-header-actions">
            {view === 'trips' ? (
              <button type="button" className="secondary-btn" onClick={onShowCreate}>
                Crear viaje nuevo
              </button>
            ) : (
              <button type="button" className="secondary-btn" onClick={onShowTrips}>
                Ver mis viajes
              </button>
            )}
            <button type="button" onClick={onLogout} disabled={isLoggingOut}>
              {isLoggingOut ? 'Cerrando...' : 'Cerrar sesión'}
            </button>
          </div>
        </header>

        {tripsError && <p className="error">{tripsError}</p>}

        {view === 'create' ? (
          <section className="create-trip-panel">
            <h2>Planear nuevo viaje</h2>
            <p className="subtitle">Define los detalles principales y preferencias del viaje.</p>
            <form className="trip-form" onSubmit={handleSubmit}>
              <div className="form-block">
                <h3>Plan base</h3>
                <label>
                  Destino
                  <input
                    type="text"
                    value={form.destination}
                    onChange={event => onTripFieldChange('destination', event.target.value)}
                    placeholder="Ej. Kyoto, Japón"
                    required
                  />
                </label>

                <label>
                  Nombre del plan
                  <input
                    type="text"
                    value={form.title}
                    onChange={event => onTripFieldChange('title', event.target.value)}
                    placeholder="Ej. Primavera en Kyoto"
                    required
                  />
                </label>

                <label>
                  Fecha inicio
                  <input
                    type="date"
                    value={form.startDate}
                    onChange={event => onTripFieldChange('startDate', event.target.value)}
                    required
                  />
                </label>

                <label>
                  Fecha fin
                  <input
                    type="date"
                    value={form.endDate}
                    onChange={event => onTripFieldChange('endDate', event.target.value)}
                    required
                  />
                </label>

                <label>
                  Estado
                  <select
                    value={form.status}
                    onChange={event => onTripFieldChange('status', event.target.value as TripStatus)}
                  >
                    <option value="draft">Borrador</option>
                    <option value="confirmed">Confirmado</option>
                  </select>
                </label>
              </div>

              <div className="form-block">
                <h3>Preferencias</h3>
                <label>
                  Viajeros
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={form.travelers}
                    onChange={event => onTripFieldChange('travelers', event.target.value)}
                    required
                  />
                </label>

                <label>
                  Presupuesto
                  <select
                    value={form.budgetLevel}
                    onChange={event =>
                      onTripFieldChange('budgetLevel', event.target.value as TripForm['budgetLevel'])
                    }
                  >
                    <option value="low">Ajustado</option>
                    <option value="medium">Medio</option>
                    <option value="high">Alto</option>
                  </select>
                </label>

                <label>
                  Estilo
                  <select
                    value={form.tripStyle}
                    onChange={event =>
                      onTripFieldChange('tripStyle', event.target.value as TripForm['tripStyle'])
                    }
                  >
                    <option value="culture">Cultural</option>
                    <option value="adventure">Aventura</option>
                    <option value="relax">Relax</option>
                    <option value="food">Gastronómico</option>
                  </select>
                </label>

                <label>
                  Transporte
                  <select
                    value={form.transport}
                    onChange={event =>
                      onTripFieldChange('transport', event.target.value as TripForm['transport'])
                    }
                  >
                    <option value="plane">Avión</option>
                    <option value="train">Tren</option>
                    <option value="car">Coche</option>
                    <option value="mixed">Mixto</option>
                  </select>
                </label>

                <label>
                  Alojamiento
                  <select
                    value={form.accommodation}
                    onChange={event =>
                      onTripFieldChange(
                        'accommodation',
                        event.target.value as TripForm['accommodation']
                      )
                    }
                  >
                    <option value="hotel">Hotel</option>
                    <option value="apartment">Apartamento</option>
                    <option value="hostel">Hostal</option>
                    <option value="resort">Resort</option>
                  </select>
                </label>

                <label className="trip-form-full">
                  Intereses
                  <input
                    type="text"
                    value={form.interests}
                    onChange={event => onTripFieldChange('interests', event.target.value)}
                    placeholder="Ej. templos, senderismo, comida callejera"
                  />
                </label>

                <label className="trip-form-full">
                  Notas adicionales
                  <textarea
                    value={form.notes}
                    onChange={event => onTripFieldChange('notes', event.target.value)}
                    rows={3}
                    placeholder="Restricciones, ritmo del viaje, requisitos especiales..."
                  />
                </label>
              </div>

              <div className="trip-form-actions">
                <button type="button" className="secondary-btn" onClick={onShowTrips}>
                  Cancelar
                </button>
                <button type="submit" disabled={isCreatingTrip}>
                  {isCreatingTrip ? 'Guardando viaje...' : 'Guardar viaje'}
                </button>
              </div>
            </form>
          </section>
        ) : isLoadingTrips ? (
          <p className="subtitle">Cargando viajes...</p>
        ) : trips.length === 0 ? (
          <section className="empty-state">
            <h2>Aún no tienes viajes planificados</h2>
            <p className="subtitle">Pulsa \"Crear viaje nuevo\" para empezar.</p>
            <button type="button" onClick={onShowCreate}>
              Crear viaje nuevo
            </button>
          </section>
        ) : (
          <section className="trips-grid" aria-label="Viajes planificados">
            {trips.map(trip => (
              <article key={trip.id} className="trip-card">
                <p className="trip-status">{trip.status === 'draft' ? 'Borrador' : 'Confirmado'}</p>
                <h2>{trip.destination}</h2>
                <p className="subtitle">{trip.summary}</p>
                <p className="trip-dates">
                  {trip.startDate} - {trip.endDate}
                </p>
              </article>
            ))}
          </section>
        )}
      </section>
    </main>
  );
};
