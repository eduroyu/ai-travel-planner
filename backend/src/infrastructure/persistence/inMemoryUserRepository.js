class InMemoryUserRepository {
  constructor() {
    this.usersByEmail = new Map();
    this.usersById = new Map();
  }

  findByEmail(email) {
    return this.usersByEmail.get(email) || null;
  }

  findById(id) {
    return this.usersById.get(id) || null;
  }

  save(user) {
    this.usersByEmail.set(user.email, user);
    this.usersById.set(user.id, user);
    return user;
  }
}

module.exports = { InMemoryUserRepository };
