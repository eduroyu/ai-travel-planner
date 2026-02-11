import type { FormEvent } from 'react';
import type { AuthMode } from '../domain/auth.types';

type AuthCardProps = {
  mode: AuthMode;
  name: string;
  email: string;
  password: string;
  message: string;
  error: string;
  isLoading: boolean;
  onModeChange: (mode: AuthMode) => void;
  onFieldChange: (field: 'name' | 'email' | 'password', value: string) => void;
  onSubmit: () => Promise<void>;
};

export const AuthCard = ({
  mode,
  name,
  email,
  password,
  message,
  error,
  isLoading,
  onModeChange,
  onFieldChange,
  onSubmit
}: AuthCardProps) => {
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await onSubmit();
  };

  return (
    <main className="page">
      <section className="card">
        <p className="eyebrow">AI Travel Planner</p>
        <h1>Autenticación inicial</h1>
        <p className="subtitle">
          Bienvenido a tu asistente de planificación de viajes impulsado por IA.
        </p>

        <div className="mode-switch" role="tablist" aria-label="Modo autenticación">
          <button
            type="button"
            className={mode === 'login' ? 'active' : ''}
            onClick={() => onModeChange('login')}
          >
            Login
          </button>
          <button
            type="button"
            className={mode === 'register' ? 'active' : ''}
            onClick={() => onModeChange('register')}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="form">
          {mode === 'register' && (
            <label>
              Nombre
              <input
                type="text"
                value={name}
                onChange={event => onFieldChange('name', event.target.value)}
                required
              />
            </label>
          )}

          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={event => onFieldChange('email', event.target.value)}
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={event => onFieldChange('password', event.target.value)}
              minLength={8}
              required
            />
          </label>

          <button type="submit" disabled={isLoading}>
            {isLoading ? 'Procesando...' : mode === 'login' ? 'Entrar' : 'Crear cuenta'}
          </button>
        </form>

        {message && <p className="message">{message}</p>}
        {error && <p className="error">{error}</p>}
      </section>
    </main>
  );
};
