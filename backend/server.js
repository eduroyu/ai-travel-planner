require('dotenv').config();
const { createApp } = require('./src/app/createApp');

const PORT = Number(process.env.PORT || 5000);
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';
const TOKEN_TTL_MS = 1000 * 60 * 60 * 24 * 7;

const app = createApp({
  frontendUrl: FRONTEND_URL,
  tokenTtlMs: TOKEN_TTL_MS
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
