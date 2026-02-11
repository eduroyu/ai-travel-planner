const isValidEmail = email => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const normalizeEmail = email => String(email || '').trim().toLowerCase();
const normalizeName = name => String(name || '').trim();
const normalizePassword = password => String(password || '');

const ensureValidRegistration = ({ name, email, password }) => {
  const cleanName = normalizeName(name);
  const cleanEmail = normalizeEmail(email);
  const cleanPassword = normalizePassword(password);

  if (!cleanName || !isValidEmail(cleanEmail) || cleanPassword.length < 8) {
    const error = new Error(
      'Datos inválidos. Usa nombre, email válido y password de mínimo 8 caracteres.'
    );
    error.statusCode = 400;
    throw error;
  }

  return { cleanName, cleanEmail, cleanPassword };
};

const ensureValidLogin = ({ email, password }) => {
  const cleanEmail = normalizeEmail(email);
  const cleanPassword = normalizePassword(password);

  if (!isValidEmail(cleanEmail) || cleanPassword.length < 8) {
    const error = new Error('Credenciales inválidas.');
    error.statusCode = 401;
    throw error;
  }

  return { cleanEmail, cleanPassword };
};

module.exports = {
  ensureValidRegistration,
  ensureValidLogin,
  normalizeEmail
};
