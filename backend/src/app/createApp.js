const express = require('express');
const cors = require('cors');

const { AuthService } = require('../application/auth/AuthService');
const { InMemoryUserRepository } = require('../infrastructure/persistence/inMemoryUserRepository');
const { InMemorySessionRepository } = require('../infrastructure/persistence/inMemorySessionRepository');
const { Pbkdf2PasswordHasher } = require('../infrastructure/security/pbkdf2PasswordHasher');
const { authController } = require('../interfaces/http/controllers/authController');
const { buildAuthRoutes } = require('../interfaces/http/routes/authRoutes');
const { buildHealthRoutes } = require('../interfaces/http/routes/healthRoutes');

const createApp = ({ frontendUrl, tokenTtlMs }) => {
  const app = express();

  const userRepository = new InMemoryUserRepository();
  const sessionRepository = new InMemorySessionRepository({ ttlMs: tokenTtlMs });
  const passwordHasher = new Pbkdf2PasswordHasher();

  const authService = new AuthService({
    userRepository,
    sessionRepository,
    passwordHasher
  });

  const controller = authController(authService);

  app.use(cors({ origin: frontendUrl }));
  app.use(express.json());

  app.use('/api', buildHealthRoutes(controller));
  app.use('/api/auth', buildAuthRoutes({ controller, authService }));

  return app;
};

module.exports = { createApp };
