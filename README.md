# AI Travel Planner

Proyecto fullstack para portfolio, empezando por autenticacion (login/registro) como base.

## Stack actual
- Backend: Node.js + Express
- Frontend: React + TypeScript + Vite
- Auth inicial: sesiones en memoria por token (fase MVP)

## Arquitectura (DDD + capas)
### Backend
- `backend/src/domain`: entidades y reglas de negocio.
- `backend/src/application`: casos de uso (`AuthService`).
- `backend/src/infrastructure`: repositorios y seguridad (PBKDF2).
- `backend/src/interfaces/http`: controladores, middleware y rutas Express.
- `backend/src/app`: composición de dependencias y creación de la app.
- `backend/server.js`: bootstrap del servidor.

### Frontend
- `frontend/src/features/auth/domain`: tipos y contrato del módulo auth.
- `frontend/src/features/auth/application`: hook `useAuth` (estado y casos de uso UI).
- `frontend/src/features/auth/infrastructure`: cliente HTTP del módulo auth.
- `frontend/src/features/auth/presentation`: componente de interfaz.
- `frontend/src/app/App.tsx`: entrada de aplicación (sin lógica de negocio).

## Levantar en local
1. Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

2. Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

## Endpoints disponibles
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` (Bearer token)
- `POST /api/auth/logout` (Bearer token)

## Nota importante
La autenticacion actual guarda usuarios y sesiones en memoria del proceso (sin base de datos). Reiniciar el backend limpia todo. Es ideal para arrancar y luego migrar a DB + JWT/refresh tokens.
