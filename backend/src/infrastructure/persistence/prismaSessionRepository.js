const crypto = require('crypto');

class PrismaSessionRepository {
  constructor({ prisma, ttlMs }) {
    this.prisma = prisma;
    this.ttlMs = ttlMs;
  }

  async create(userId) {
    const token = crypto.randomBytes(32).toString('hex');

    await this.prisma.session.create({
      data: {
        token,
        userId,
        expiresAt: new Date(Date.now() + this.ttlMs)
      }
    });

    return token;
  }

  async findByToken(token) {
    return this.prisma.session.findUnique({ where: { token } });
  }

  async delete(token) {
    await this.prisma.session.deleteMany({ where: { token } });
  }
}

module.exports = { PrismaSessionRepository };
