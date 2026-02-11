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

  async register({ name, email, password }) {
    const { cleanName, cleanEmail, cleanPassword } = ensureValidRegistration({
      name,
      email,
      password
    });

    if (await this.userRepository.findByEmail(cleanEmail)) {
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

    await this.userRepository.save(user);
    const token = await this.sessionRepository.create(user.id);

    return { token, user: user.toSafe() };
  }

  async login({ email, password }) {
    const { cleanEmail, cleanPassword } = ensureValidLogin({ email, password });
    const user = await this.userRepository.findByEmail(cleanEmail);

    if (!user || !this.passwordHasher.compare(cleanPassword, user.passwordHash, user.salt)) {
      const error = new Error('Credenciales inválidas.');
      error.statusCode = 401;
      throw error;
    }

    const token = await this.sessionRepository.create(user.id);
    return { token, user: user.toSafe() };
  }

  async getUserBySessionToken(token) {
    const session = await this.sessionRepository.findByToken(token);

    if (!session) {
      const error = new Error('No autenticado.');
      error.statusCode = 401;
      throw error;
    }

    const sessionExpiry = session.expiresAt instanceof Date
      ? session.expiresAt.getTime()
      : new Date(session.expiresAt).getTime();

    if (sessionExpiry < Date.now()) {
      await this.sessionRepository.delete(token);
      const error = new Error('Sesión expirada.');
      error.statusCode = 401;
      throw error;
    }

    const user = await this.userRepository.findById(session.userId);
    if (!user) {
      await this.sessionRepository.delete(token);
      const error = new Error('Sesión inválida.');
      error.statusCode = 401;
      throw error;
    }

    return user.toSafe();
  }

  async logout(token) {
    await this.sessionRepository.delete(token);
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
