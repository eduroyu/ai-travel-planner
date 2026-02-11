import { useEffect, useState } from 'react';
import type { AuthMode, User } from '../domain/auth.types';
import { authApi } from '../infrastructure/authApi';
import { tokenStorage } from '../../../shared/storage/tokenStorage';

type AuthState = {
  mode: AuthMode;
  name: string;
  email: string;
  password: string;
  token: string;
  user: User | null;
  message: string;
  error: string;
  isLoading: boolean;
};

const initialState: AuthState = {
  mode: 'login',
  name: '',
  email: '',
  password: '',
  token: '',
  user: null,
  message: '',
  error: '',
  isLoading: false
};

export const useAuth = () => {
  const [state, setState] = useState<AuthState>(initialState);

  useEffect(() => {
    const savedToken = tokenStorage.get();
    if (!savedToken) return;

    setState(prev => ({ ...prev, token: savedToken }));
    void loadCurrentUser(savedToken);
  }, []);

  const loadCurrentUser = async (token: string) => {
    try {
      const data = await authApi.me(token);
      setState(prev => ({ ...prev, user: data.user, error: '' }));
    } catch {
      tokenStorage.clear();
      setState(prev => ({ ...prev, token: '', user: null }));
    }
  };

  const setMode = (mode: AuthMode) => {
    setState(prev => ({ ...prev, mode, message: '', error: '' }));
  };

  const setField = (field: 'name' | 'email' | 'password', value: string) => {
    setState(prev => ({ ...prev, [field]: value }));
  };

  const submit = async () => {
    setState(prev => ({ ...prev, isLoading: true, error: '', message: '' }));

    try {
      const data =
        state.mode === 'login'
          ? await authApi.login({ email: state.email, password: state.password })
          : await authApi.register({ name: state.name, email: state.email, password: state.password });

      tokenStorage.set(data.token);

      setState(prev => ({
        ...prev,
        token: data.token,
        user: data.user,
        password: '',
        isLoading: false,
        message: prev.mode === 'login' ? 'Login correcto.' : 'Cuenta creada y sesión iniciada.'
      }));
    } catch (error) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'No se pudo completar la autenticación.'
      }));
    }
  };

  const logout = async () => {
    if (!state.token) return;

    setState(prev => ({ ...prev, isLoading: true }));
    try {
      await authApi.logout(state.token);
    } catch {
      // Keep local logout even if request fails.
    } finally {
      tokenStorage.clear();
      setState(prev => ({
        ...prev,
        token: '',
        user: null,
        name: '',
        email: '',
        password: '',
        isLoading: false,
        error: '',
        message: 'Sesión cerrada.'
      }));
    }
  };

  return {
    state,
    actions: {
      setMode,
      setField,
      submit,
      logout
    }
  };
};
