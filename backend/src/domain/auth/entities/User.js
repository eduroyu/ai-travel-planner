class User {
  constructor({ id, name, email, passwordHash, salt }) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.passwordHash = passwordHash;
    this.salt = salt;
  }

  toSafe() {
    return {
      id: this.id,
      name: this.name,
      email: this.email
    };
  }
}

module.exports = { User };
