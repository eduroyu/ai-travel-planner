import type { FormEvent } from 'react';
import { useAuth } from '../application/useAuth';

export const AuthCard = () => {
  const { state, actions } = useAuth();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await actions.submit();
  };

  return (
    <main className="page">
      <section className="card">
        <p className="eyebrow">AI Travel Planner</p>
        <h1>Autenticación inicial</h1>
        <p className="subtitle">
          Primer paso del portfolio: base de login para después conectar itinerarios con IA.
        </p>

        {!state.user ? (
          <>
            <div className="mode-switch" role="tablist" aria-label="Modo autenticación">
              <button
                type="button"
                className={state.mode === 'login' ? 'active' : ''}
                onClick={() => actions.setMode('login')}
              >
                Login
              </button>
              <button
                type="button"
                className={state.mode === 'register' ? 'active' : ''}
                onClick={() => actions.setMode('register')}
              >
                Registro
              </button>
            </div>

            <form onSubmit={handleSubmit} className="form">
              {state.mode === 'register' && (
                <label>
                  Nombre
                  <input
                    type="text"
                    value={state.name}
                    onChange={event => actions.setField('name', event.target.value)}
                    required
                  />
                </label>
              )}

              <label>
                Email
                <input
                  type="email"
                  value={state.email}
                  onChange={event => actions.setField('email', event.target.value)}
                  required
                />
              </label>

              <label>
                Password
                <input
                  type="password"
                  value={state.password}
                  onChange={event => actions.setField('password', event.target.value)}
                  minLength={8}
                  required
                />
              </label>

              <button type="submit" disabled={state.isLoading}>
                {state.isLoading
                  ? 'Procesando...'
                  : state.mode === 'login'
                    ? 'Entrar'
                    : 'Crear cuenta'}
              </button>
            </form>
          </>
        ) : (
          <div className="logged-box">
            <p className="success">Login activo</p>
            <p>
              Bienvenido, <strong>{state.user.name}</strong>
            </p>
            <p className="muted">{state.user.email}</p>
            <button type="button" onClick={actions.logout} disabled={state.isLoading}>
              Cerrar sesión
            </button>
          </div>
        )}

        {state.message && <p className="message">{state.message}</p>}
        {state.error && <p className="error">{state.error}</p>}
      </section>
    </main>
  );
};
