const crypto = require('crypto');

class InMemorySessionRepository {
  constructor({ ttlMs }) {
    this.ttlMs = ttlMs;
    this.sessions = new Map();
  }

  create(userId) {
    const token = crypto.randomBytes(32).toString('hex');
    this.sessions.set(token, { userId, expiresAt: Date.now() + this.ttlMs });
    return token;
  }

  findByToken(token) {
    return this.sessions.get(token) || null;
  }

  delete(token) {
    this.sessions.delete(token);
  }
}

module.exports = { InMemorySessionRepository };
