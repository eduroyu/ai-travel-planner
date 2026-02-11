const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');

const { AuthService } = require('../application/auth/AuthService');
const { TripService } = require('../application/trip/TripService');
const { PrismaUserRepository } = require('../infrastructure/persistence/prismaUserRepository');
const { PrismaSessionRepository } = require('../infrastructure/persistence/prismaSessionRepository');
const { PrismaTripRepository } = require('../infrastructure/persistence/prismaTripRepository');
const { Pbkdf2PasswordHasher } = require('../infrastructure/security/pbkdf2PasswordHasher');
const { authController } = require('../interfaces/http/controllers/authController');
const { tripController } = require('../interfaces/http/controllers/tripController');
const { buildAuthRoutes } = require('../interfaces/http/routes/authRoutes');
const { buildHealthRoutes } = require('../interfaces/http/routes/healthRoutes');
const { buildTripRoutes } = require('../interfaces/http/routes/tripRoutes');

const createApp = ({ frontendUrl, tokenTtlMs }) => {
  const app = express();
  const { PrismaPg } = require('@prisma/adapter-pg');
  const { Pool } = require('pg');

  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const adapter = new PrismaPg(pool);
  const prisma = new PrismaClient({ adapter });

  const userRepository = new PrismaUserRepository(prisma);
  const sessionRepository = new PrismaSessionRepository({ prisma, ttlMs: tokenTtlMs });
  const tripRepository = new PrismaTripRepository(prisma);
  const passwordHasher = new Pbkdf2PasswordHasher();

  const authService = new AuthService({
    userRepository,
    sessionRepository,
    passwordHasher
  });
  const tripService = new TripService({ tripRepository });

  const authHttpController = authController(authService);
  const tripHttpController = tripController(tripService);

  app.use(cors({ origin: frontendUrl }));
  app.use(express.json());

  app.use('/api', buildHealthRoutes(authHttpController));
  app.use('/api/auth', buildAuthRoutes({ controller: authHttpController, authService }));
  app.use('/api/trips', buildTripRoutes({ controller: tripHttpController, authService }));

  return { app, prisma, pool };
};

module.exports = { createApp };
