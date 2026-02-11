const crypto = require('crypto');
const { User } = require('../../domain/auth/entities/User');
const {
  ensureValidRegistration,
  ensureValidLogin,
  normalizeEmail
} = require('../../domain/auth/services/authValidation');

class AuthService {
  constructor({ userRepository, sessionRepository, passwordHasher }) {
    this.userRepository = userRepository;
    this.sessionRepository = sessionRepository;
    this.passwordHasher = passwordHasher;
  }

  register({ name, email, password }) {
    const { cleanName, cleanEmail, cleanPassword } = ensureValidRegistration({
      name,
      email,
      password
    });

    if (this.userRepository.findByEmail(cleanEmail)) {
      const error = new Error('Ese email ya está registrado.');
      error.statusCode = 409;
      throw error;
    }

    const { hash, salt } = this.passwordHasher.hash(cleanPassword);
    const user = new User({
      id: crypto.randomUUID(),
      name: cleanName,
      email: cleanEmail,
      passwordHash: hash,
      salt
    });

    this.userRepository.save(user);
    const token = this.sessionRepository.create(user.id);

    return { token, user: user.toSafe() };
  }

  login({ email, password }) {
    const { cleanEmail, cleanPassword } = ensureValidLogin({ email, password });
    const user = this.userRepository.findByEmail(cleanEmail);

    if (!user || !this.passwordHasher.compare(cleanPassword, user.passwordHash, user.salt)) {
      const error = new Error('Credenciales inválidas.');
      error.statusCode = 401;
      throw error;
    }

    const token = this.sessionRepository.create(user.id);
    return { token, user: user.toSafe() };
  }

  getUserBySessionToken(token) {
    const session = this.sessionRepository.findByToken(token);

    if (!session) {
      const error = new Error('No autenticado.');
      error.statusCode = 401;
      throw error;
    }

    if (session.expiresAt < Date.now()) {
      this.sessionRepository.delete(token);
      const error = new Error('Sesión expirada.');
      error.statusCode = 401;
      throw error;
    }

    const user = this.userRepository.findById(session.userId);
    if (!user) {
      this.sessionRepository.delete(token);
      const error = new Error('Sesión inválida.');
      error.statusCode = 401;
      throw error;
    }

    return user.toSafe();
  }

  logout(token) {
    this.sessionRepository.delete(token);
  }

  getHealthMessage() {
    return 'API funcionando.';
  }

  normalizeToken(rawHeader) {
    const authHeader = String(rawHeader || '');
    if (!authHeader.startsWith('Bearer ')) return null;
    return authHeader.replace('Bearer ', '').trim();
  }

  normalizeEmailInput(email) {
    return normalizeEmail(email);
  }
}

module.exports = { AuthService };
