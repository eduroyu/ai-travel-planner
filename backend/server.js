require('dotenv').config();
const { createApp } = require('./src/app/createApp');

const PORT = Number(process.env.PORT || 5000);
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';
const TOKEN_TTL_MS = 1000 * 60 * 60 * 24 * 7;

const { app, prisma, pool } = createApp({
  frontendUrl: FRONTEND_URL,
  tokenTtlMs: TOKEN_TTL_MS
});

const server = app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

const shutdown = async () => {
  await prisma.$disconnect();
  await pool.end();
  server.close(() => process.exit(0));
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
