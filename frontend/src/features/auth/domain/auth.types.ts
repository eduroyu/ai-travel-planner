export type User = {
  id: string;
  name: string;
  email: string;
};

export type AuthMode = 'login' | 'register';

export type AuthPayload = {
  name?: string;
  email: string;
  password: string;
};

export type AuthResponse = {
  token: string;
  user: User;
};
