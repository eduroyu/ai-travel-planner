const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');

const { AuthService } = require('../application/auth/AuthService');
const { PrismaUserRepository } = require('../infrastructure/persistence/prismaUserRepository');
const { PrismaSessionRepository } = require('../infrastructure/persistence/prismaSessionRepository');
const { Pbkdf2PasswordHasher } = require('../infrastructure/security/pbkdf2PasswordHasher');
const { authController } = require('../interfaces/http/controllers/authController');
const { buildAuthRoutes } = require('../interfaces/http/routes/authRoutes');
const { buildHealthRoutes } = require('../interfaces/http/routes/healthRoutes');

const createApp = ({ frontendUrl, tokenTtlMs }) => {
  const app = express();
  let PrismaPg;
  let Pool;

  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const adapter = new PrismaPg(pool);
  const prisma = new PrismaClient({ adapter });

  const userRepository = new PrismaUserRepository(prisma);
  const sessionRepository = new PrismaSessionRepository({ prisma, ttlMs: tokenTtlMs });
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

  return { app, prisma, pool };
};

module.exports = { createApp };
