const { User } = require('../../domain/auth/entities/User');

const toDomainUser = userRecord => {
  if (!userRecord) return null;

  return new User({
    id: userRecord.id,
    name: userRecord.name,
    email: userRecord.email,
    passwordHash: userRecord.passwordHash,
    salt: userRecord.salt
  });
};

class PrismaUserRepository {
  constructor(prisma) {
    this.prisma = prisma;
  }

  async findByEmail(email) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    return toDomainUser(user);
  }

  async findById(id) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    return toDomainUser(user);
  }

  async save(user) {
    const savedUser = await this.prisma.user.create({
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        passwordHash: user.passwordHash,
        salt: user.salt
      }
    });

    return toDomainUser(savedUser);
  }
}

module.exports = { PrismaUserRepository };
